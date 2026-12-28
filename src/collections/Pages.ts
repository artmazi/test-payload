import { APIError, type CollectionConfig, type PayloadHandler } from 'payload'
import { revalidatePath } from 'next/cache'

import { contentField } from '../fields/contentField'


// Drop row ids so copied blocks get fresh ones instead of sharing ids with the source
const stripIds = (value: any): any =>
  Array.isArray(value)
    ? value.map(stripIds)
    : value && typeof value === 'object'
      ? Object.fromEntries(Object.entries(value).filter(([k]) => k !== 'id').map(([k, v]) => [k, stripIds(v)]))
      : value

// Replaces Payload's /:id/duplicate. "Duplicate Selected Locales" sends `selectedLocales`: copy the current locale's content
// into those locales of this same page. Without it ("Duplicate"), create a new page as usual.
const duplicate: PayloadHandler = async (req) => {
  const { payload, query, locale } = req
  const target = { collection: 'pages', id: req.routeParams?.id as string, depth: 0, overrideAccess: false, req } as const
  const selected = [query.selectedLocales ?? []].flat().filter((l) => l !== locale) as ('de' | 'en' | 'fr' | 'it')[]

  if (!query.selectedLocales) {
    const doc = await payload.duplicate(target)
    return Response.json({ doc, message: req.t('general:successfullyDuplicated', { label: 'Page' }) })
  }

  const all = (await payload.findByID({ ...target, locale: 'all' })) as any
  const from = locale as string
  if (!selected.length) throw new APIError('Select at least one other locale.', 400)
  if (!all.title?.[from] || !all.content?.[from]?.length) throw new APIError(`This page has no "${from}" content to copy.`, 400)
  // Pages have no version history, so never overwrite a translation here
  const taken = selected.filter((l) => all.content[l]?.length)
  if (taken.length) throw new APIError(`Already has content: ${taken.join(', ')}. Use "Copy to locale" to overwrite it.`, 400)

  let doc
  for (const to of selected) {
    const pick = (value: any) => value?.[to] || value?.[from]
    doc = await payload.update({
      ...target,
      locale: to,
      data: {
        title: pick(all.title),
        meta: { title: pick(all.meta?.title), description: pick(all.meta?.description) },
        content: stripIds(all.content[from]),
      },
    })
  }
  return Response.json({ doc, message: `Content copied from ${from} to ${selected.join(', ')}.` })
}

export const Pages: CollectionConfig = {
  slug: 'pages',
  // The same slug may exist once per category
  indexes: [{ fields: ['category', 'slug'], unique: true }],
  admin: {
    useAsTitle: 'title',
    groupBy: true,
    defaultColumns: ['title', 'category', 'locales', '_status', 'updatedAt'],
    components: { beforeListTable: ['/src/components/admin/PageListCells#PageGroupIcons'] },
    livePreview: {
      url: async ({ data, locale, payload, req }) => {
        // Same origin as the admin by default (works on localhost, Vercel previews and production); PAYLOAD_URL overrides
        const host = req.headers.get('x-forwarded-host') || req.headers.get('host')
        const proto = req.headers.get('x-forwarded-proto') || (host?.startsWith('localhost') ? 'http' : 'https')
        const baseUrl = process.env.PAYLOAD_URL || (host ? `${proto}://${host}` : 'http://localhost:3000')
        const categoryId = typeof data?.category === 'object' ? data.category?.id : data?.category
        const category = categoryId
          ? await payload.findByID({ collection: 'categories', id: categoryId, depth: 0 }).catch(() => null)
          : null
        // The site route is /[locale]/[[...slug]] with an optional category first; the home page has no slug segment
        const path = !data?.slug || data.slug === 'home' ? '' : `/${data.slug}`
        // Through /preview, which turns on Draft Mode so the static site shows drafts to the editor
        return `${baseUrl}/preview?path=${encodeURIComponent(`/${locale?.code || 'de'}${category ? `/${category.slug}` : ''}${path}`)}`
      },
    },
  },
  endpoints: [{ path: '/:id/duplicate', method: 'post', handler: duplicate }],
  access: {
    read: ({ req: { user } }) => {
      // Allow public access to published pages
      if (!user) {
        return { _status: { equals: 'published' } }
      }
      return true
    },
  },
  hooks: {
    beforeChange: [
      async ({ data, operation, req }) => {
        // Start a new page from a template, unless blocks were already provided
        if (operation === 'create' && data.template && !data.content?.length) {
          const id = typeof data.template === 'object' ? data.template.id : data.template
          const tpl = await req.payload.findByID({ collection: 'templates', id, depth: 0, locale: req.locale, req })
          data.content = stripIds(tpl.content)
        }
        // Defer saving as a template until the page itself saved successfully
        if (data.saveAsTemplate && data.templateTitle) {
          req.context.newTemplate = { title: data.templateTitle, content: stripIds(data.content ?? []) }
        }
        delete data.template
        delete data.saveAsTemplate
        delete data.templateTitle
        return data
      },
    ],
    afterChange: [
      async ({ doc, req }) => {
        const newTemplate = req.context.newTemplate as { title: string; content: unknown } | undefined
        if (newTemplate) {
          delete req.context.newTemplate
          await req.payload.create({ collection: 'templates', data: newTemplate as any, locale: req.locale, req })
        }
        return doc
      },
      ({ doc, previousDoc, req: { payload, context } }) => {
        // Scripts run outside Next, where revalidatePath throws
        if (context.disableRevalidate) return doc
        if (doc._status === 'published' || previousDoc?._status === 'published') {
          // Paths depend on the category and locale, so invalidate the whole site
          payload.logger.info('Revalidating site cache')
          revalidatePath('/', 'layout')
        }
        return doc
      },
    ],
    afterDelete: [
      ({ doc, req: { context } }) => {
        // Pages are cached statically, so a deleted page must drop out of the cache too
        if (doc._status === 'published' && !context.disableRevalidate) revalidatePath('/', 'layout')
        return doc
      },
    ],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      localized: true,
      admin: { components: { Cell: '/src/components/admin/PageListCells#PageTitleCell' } },
      hooks: {
        beforeDuplicate: [
          // Title is required in the admin's current locale, so untranslated ones borrow the default (or any) translation
          ({ value, siblingData }) => value || siblingData.title?.de || Object.values(siblingData.title ?? {}).find(Boolean),
        ],
      },
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      hooks: {
        beforeDuplicate: [
          // Payload only renames `unique` fields, not ones covered by the category + slug index above
          async ({ value, req }) => {
            if (!value) return value
            let slug = `${value}-copy`
            for (let n = 2; (await req.payload.count({ collection: 'pages', where: { slug: { equals: slug } }, req })).totalDocs; n++) {
              slug = `${value}-copy-${n}`
            }
            return slug
          },
        ],
      },
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'categories',
      index: true,
      admin: {
        position: 'sidebar',
        description: 'Leave empty for global pages shared by all categories.',
        components: { Cell: '/src/components/admin/PageListCells#PageCategoryCell' },
      },
    },
    {
      name: 'template',
      type: 'relationship',
      relationTo: 'templates',
      // Not stored: the beforeChange hook consumes it (a `virtual` field would be read-only in the admin)
      admin: {
        position: 'sidebar',
        description: 'Start this page from a template (only applied when creating).',
        condition: (data) => !data?.id,
      },
    },
    {
      name: 'saveAsTemplate',
      type: 'checkbox',
      admin: {
        position: 'sidebar',
        description: 'On save, store this page\'s blocks as a new template.',
      },
    },
    {
      name: 'templateTitle',
      type: 'text',
      admin: {
        position: 'sidebar',
        condition: (data) => !!data?.saveAsTemplate,
      },
    },
    {
      name: '_status',
      type: 'select',
      label: 'Status',
      options: [
        { label: 'Draft', value: 'draft' },
        { label: 'Published', value: 'published' },
      ],
      defaultValue: 'draft',
      // A copy of a published page must not go live by itself
      hooks: { beforeDuplicate: [() => 'draft'] },
      admin: {
        position: 'sidebar',
        components: { Cell: '/src/components/admin/PageListCells#PageStatusCell' },
      },
    },
    {
      name: 'meta',
      type: 'group',
      fields: [
        {
          name: 'title',
          type: 'text',
          localized: true,
        },
        {
          name: 'description',
          type: 'textarea',
          localized: true,
        },
      ],
      admin: {
        position: 'sidebar',
      },
    },
    contentField,
    {
      // List column only: which locales have content
      name: 'locales',
      type: 'ui',
      label: 'Languages',
      admin: { components: { Cell: '/src/components/admin/PageListCells#PageLocalesCell', Field: false } },
    },
  ],
}
