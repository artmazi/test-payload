"use client";

import Image from 'next/image';
import { payloadEditable } from '@payload-inline-visual-editor/react';
import React from 'react';

import LinkButtons from '@/components/LinkButtons';
import { hasRichText, richTextToHtml } from '@/helpers/richText';

const ProductInfo = ({ data }: { data: any }) => {
	return (
		<section id="prod-info" className="flex flex-col bg-blackTeal">
			<div className="flex w-full max-w-[1600px] py-16 md:px-16 xl:px-32 px-4 text-white mx-auto gap-8 lg:flex-row flex-col">
				<div className="flex flex-1 justify-center flex-col gap-8 lg:order-1 order-2">
					<h1 className="text-h1 font-black" {...payloadEditable(`content.${data.blockIndex}.title`)}>{data.title}</h1>
					{data.sub_title && <p className="text-b1 text-sky" {...payloadEditable(`content.${data.blockIndex}.sub_title`)}>{data.sub_title}</p>}
					{hasRichText(data.text) && (
						<p className="text-b2" {...payloadEditable(`content.${data.blockIndex}.text`)} dangerouslySetInnerHTML={{ __html: richTextToHtml(data.text) }} />
					)}
					<LinkButtons buttons={data.buttons} path={`content.${data.blockIndex}.buttons`} />
				</div>
				<div className="flex flex-1 lg:order-2 order-1 justify-center">
					{data.image?.url && (
						<Image src={data.image.url} alt={data.image.alt || ''} className="max-h-[450px] w-auto object-contain" width={data.image.width || 800} height={data.image.height || 600} />
					)}
				</div>
			</div>
		</section>
	);
};

export default ProductInfo;
