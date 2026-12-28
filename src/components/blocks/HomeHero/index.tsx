"use client";

import Image from 'next/image';
import { payloadEditable } from '@payload-inline-visual-editor/react';
import React from 'react';

import LinkButtons from '@/components/LinkButtons';

const HomeHero = ({ data }: { data: any }) => {
	return (
		<section
			id="hero"
			className="grid w-full max-w-[1600px] mx-auto py-16 md:px-16 xl:px-32 px-4 gap-8 lg:grid-cols-2 lg:gap-x-16">
			{/* Phones: titles, image, text. Desktop: titles and text meet in the left column, image spans the right */}
			<div className="lg:self-end">
				<h1 className="text-h1 font-black whitespace-pre-wrap" {...payloadEditable(`content.${data.blockIndex}.title`)}>{data.title}</h1>
				<p className="text-h3 leading-[1.2] font-medium italic text-sky whitespace-pre-wrap" {...payloadEditable(`content.${data.blockIndex}.description`)}>{data.description}</p>
			</div>
			<div className="flex justify-center items-center lg:col-start-2 lg:row-start-1 lg:row-span-2">
				{ (data.heroImg?.url || data.heroImg) ? <Image alt={data.heroImg?.alt || ''} loading="eager" fetchPriority="high" src={data.heroImg?.url || data.heroImg} className="max-h-[500px]" width={800} height={600} /> : null }
			</div>
			<div className="flex flex-col gap-8 lg:self-start">
				<p className="text-b1 text-gray whitespace-pre-wrap" {...payloadEditable(`content.${data.blockIndex}.content`)}>{data.content}</p>
				<LinkButtons buttons={data.buttons} path={`content.${data.blockIndex}.buttons`} secondaryClassName="!text-sky" />
			</div>
		</section>
	);
};

export default HomeHero;
