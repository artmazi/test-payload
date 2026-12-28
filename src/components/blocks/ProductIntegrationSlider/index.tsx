"use client";

import clsx from 'clsx';
import Image from 'next/image';
import { payloadEditable } from '@payload-inline-visual-editor/react';
import React, { useState } from 'react';

import SplitTitle from '@/components/SplitTitle';
import { hasRichText, richTextToHtml } from '@/helpers/richText';

const ProductIntegrationSlider = ({ data }: { data: any }) => {
	const [activeItem, setActiveItem] = useState(0);
	const items: any[] = data.items || [];
	const active = items[activeItem];
	const path = `content.${data.blockIndex}`;

	return (
		<section id="prod-integration-slider" className="flex flex-col">
			{(data.title?.part1 || hasRichText(data.content)) && (
				<div className="flex w-full max-w-[1200px] py-6 md:py-16 md:px-16 xl:px-16 px-4 mx-auto flex-col text-center gap-8">
					<div>
						<SplitTitle title={data.title} path={path} className="text-h2" />
					</div>
					{hasRichText(data.content) && (
						<p
							className="text-b1 text-gray [&_strong]:font-semibold"
							{...payloadEditable(`${path}.content`)}
							dangerouslySetInnerHTML={{ __html: richTextToHtml(data.content) }}
						/>
					)}
				</div>
			)}
			{active && (
				<div className="bg-gradient-to-r from-[#D9D9D9] relative mb-12">
					{active.picture?.url && (
						<Image
							alt={active.picture.alt || ''}
							src={active.picture.url}
							width={active.picture.width || 800}
							height={active.picture.height || 600}
							className={clsx(
								'relative lg:right-0 w-auto max-h-[500px] lg:absolute pt-8 lg:pt-0 ml-auto lg:mx-auto',
								data.screenshots ? 'lg:top-1/2 lg:-translate-y-1/2 lg:max-w-[40%]' : 'lg:bottom-[-50px]'
							)}
						/>
					)}
					<div className="flex w-full max-w-[1200px] py-8 lg:py-16 xl:px-16 px-8 mx-auto">
						<div className="flex flex-1 gap-4 mr-0 lg:mr-16">
							<div className="flex flex-5 gap-8 flex-col z-[5]">
								<h1
									className="text-h1 text-sky font-black lg:min-h-[300px] break-words"
									dangerouslySetInnerHTML={{ __html: richTextToHtml(active.title) }}
								/>
								<div className="flex gap-4">
									{items.map((_, i) => (
										<button
											type="button"
											key={i}
											onClick={() => setActiveItem(i)}
											className={clsx(
												'border-t-[12px] lg:border-t-[5px] w-[50px] text-center pt-2 cursor-pointer hover:border-teal hover:text-teal transition-all flex-1 lg:flex-none',
												activeItem === i ? 'border-teal text-teal' : 'border-gray text-gray opacity-50'
											)}>
											{String(i + 1).padStart(2, '0')}
										</button>
									))}
								</div>
							</div>
							<div className="flex-3 hidden lg:flex" />
						</div>
					</div>
				</div>
			)}
		</section>
	);
};

export default ProductIntegrationSlider;
