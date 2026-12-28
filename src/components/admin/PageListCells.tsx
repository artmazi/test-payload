import { Fragment, cache, isValidElement, type ReactNode } from 'react'
import type { DefaultServerCellComponentProps, Payload } from 'payload'
import { RenderDefaultCell } from '@payloadcms/ui'
import { CategoryIcon, categoryIcons } from './categoryIcons'

// Cells of the pages list. Payload still renders the table, so search, filters, sorting, grouping and bulk edit keep working.

// The list only loads the current locale, so all locales are read once per render and shared by every row
// shortcut: loads every page's blocks, store the filled locales on the page if the site grows past a few hundred pages
const getPages = cache(async (payload: Payload) => {
  const { docs } = await payload.find({ collection: 'pages', depth: 0, pagination: false, locale: 'all', select: { title: true, content: true } })
  return new Map(docs.map((d: any) => [d.id, d as { title?: Record<string, string>; content?: Record<string, unknown[]> }]))
})
const getCategories = cache(async (payload: Payload) => (await payload.find({ collection: 'categories', depth: 0, pagination: false, select: { icon: true, slug: true } })).docs)

// Payload's own cell, which links to the page or selects it when the list is open in a drawer
const DefaultCell = ({ cellData, collectionSlug, columnIndex, customCellProps, field, link, linkURL, rowData, viewType }: Omit<DefaultServerCellComponentProps, 'field'> & { field: any }) => (
  <RenderDefaultCell
    clientProps={{ cellData, collectionSlug, customCellProps, field, link, linkURL, rowData, viewType }}
    columnIndex={columnIndex ?? 0}
    enableRowSelections
    isLinkedColumn={!!link}
  />
)

// Title over its URL path; an untranslated title shows another locale's instead of "<No Title>"
export async function PageTitleCell(props: DefaultServerCellComponentProps) {
  const { cellData, payload, rowData } = props
  const [pages, categories] = await Promise.all([getPages(payload), getCategories(payload)])
  const titles = pages.get(rowData.id)?.title ?? {}
  const category = categories.find((c) => c.id === rowData.category)
  const path = [category?.slug, rowData.slug === 'home' ? null : rowData.slug].filter(Boolean).join('/')
  return (
    <div className="i3d-page-title">
      <DefaultCell {...props} cellData={cellData || titles.de || Object.values(titles).find(Boolean)} field={{ name: 'title', type: 'text', label: 'Title' }} />
      <span className="i3d-page-title__path">/{path}</span>
    </div>
  )
}

export async function PageCategoryCell(props: DefaultServerCellComponentProps) {
  if (!props.cellData) return <span className="i3d-page-cat i3d-page-cat--none">All categories</span>
  const category = (await getCategories(props.payload)).find((c) => c.id === props.cellData)
  return (
    <span className="i3d-page-cat">
      <span className="i3d-page-cat__icon"><CategoryIcon name={category?.icon} size={16} /></span>
      <DefaultCell {...props} field={{ name: 'category', type: 'relationship', label: 'Category', relationTo: 'categories' }} />
    </span>
  )
}

// One badge per site locale: filled when the page has blocks in it, dashed when it is missing
export async function PageLocalesCell({ payload, rowData }: DefaultServerCellComponentProps) {
  const content = (await getPages(payload)).get(rowData.id)?.content ?? {}
  const { localization } = payload.config
  return (
    <span className="i3d-page-locales">
      {(localization ? localization.localeCodes : []).map((code) => {
        const filled = !!content[code]?.length
        const label = `${code}: ${filled ? 'has content' : 'missing'}`
        return <span key={code} role="img" aria-label={label} title={label} className={`i3d-page-locale${filled ? '' : ' i3d-page-locale--missing'}`}>{code}</span>
      })}
    </span>
  )
}

export function PageStatusCell({ cellData }: DefaultServerCellComponentProps) {
  const published = cellData === 'published'
  return <span className={`i3d-page-status${published ? ' i3d-page-status--published' : ''}`}>{published ? 'Published' : 'Draft'}</span>
}

const toSvg = (node: ReactNode): string => {
  if (Array.isArray(node)) return node.map(toSvg).join('')
  if (!isValidElement<Record<string, any>>(node)) return ''
  if (node.type === Fragment) return toSvg(node.props.children)
  return `<${node.type} ${Object.entries(node.props).map(([k, v]) => `${k}='${v}'`).join(' ')}/>`
}

// Grouped by category, Payload prints plain-text headings tagged with the category id; this gives each one its icon
export async function PageGroupIcons({ payload }: { payload: Payload }) {
  const css = (await getCategories(payload)).map((c) => {
    const { svg } = categoryIcons[c.icon || ''] || categoryIcons.layers
    const url = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'>${toSvg(svg)}</svg>`)}")`
    return `.group-by-header__heading[data-group-id="${c.id}"]::before{content:'';--i3d-icon:${url}}`
  })
  return <style dangerouslySetInnerHTML={{ __html: css.join('') }} />
}
