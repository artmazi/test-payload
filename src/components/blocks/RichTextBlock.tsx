"use client";

import React from 'react'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { payloadEditable } from '@payload-inline-visual-editor/react'
import { DocumentLayout } from './ProductWysiwyg'
import { lexicalToMarkdown } from '@/helpers/lexicalToMarkdown'

export const RichTextBlock = ({ content, layout, blockIndex }: any) => {
  if (!content) return null
  // Same look as productWysiwyg's Document layout: reuse it on the serialized content
  if (layout === 'document') return <DocumentLayout data={{ content: lexicalToMarkdown(content), blockIndex }} />
  return (
    <section
      // Same heading sizes on phones as the other landing sections (globals.css)
      className="container w-full max-w-[1200px] mx-auto pt-16 px-4 md:px-16 xl:px-30 text-teal break-words max-md:[--text-h1:36px] max-md:[--text-h2:28px] [&_:is(h1,h2,h3)]:leading-[1.2] [&_h1]:text-h1 [&_h1]:font-black [&_h2]:text-h2 [&_h2]:font-black [&_h3]:text-h3 [&_h3]:text-gray [&_p]:text-b1 [&_p]:text-gray"
      {...payloadEditable(`content.${blockIndex}.content`)}>
      <RichText data={content} className="flex flex-col gap-8" />
    </section>
  )
}
