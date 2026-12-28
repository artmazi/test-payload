"use client";

import clsx from 'clsx';
import Image from 'next/image';
import { payloadEditable } from '@payload-inline-visual-editor/react';
import React from 'react';

import checkOrange from '@/assets/check-orange.svg';
import { bgImage } from '@/helpers/bgImage';
import { md2html } from '@/helpers/markdown';

const HomeInfo = ({ data }: { data: any }) => {
	const bgUrl = data.bgImage?.url || (typeof data.bgImage === 'string' ? data.bgImage : null);

	return (
		<section
			id="info"
			style={{
				backgroundColor: '#002F47',
				// Navy wash over the photo so its bright spots don't compete with the text
				...(bgUrl ? { backgroundImage: `linear-gradient(rgba(0,47,71,0.75), rgba(0,47,71,0.75)), ${bgImage(bgUrl)}` } : {})
			}}
			// Fixed backgrounds stutter or break on phones, so only desktop gets the parallax
			className="lg:bg-fixed bg-right bg-no-repeat bg-cover">
			{/* One-column mode is the product-page variant: same 1200px column as the blocks around it */}
			<div className={clsx('container flex flex-col w-full gap-8 mx-auto py-16 md:px-16 xl:px-32 px-4 text-white', data.oneColumn ? 'max-w-[1200px]' : 'max-w-[1600px]')}>
				{data.title && <h2 className="text-h3 leading-normal font-semibold" {...payloadEditable(`content.${data.blockIndex}.title`)}>{data.title}</h2>}
				<ul className={clsx('grid grid-cols-1 gap-x-8 gap-y-4', !data.oneColumn && 'md:grid-cols-2')} {...payloadEditable(`content.${data.blockIndex}.checklist`)}>
					{(data.checklist || []).map((text: string, _i: number) => (
						<li className="flex items-start gap-2" key={_i}>
							{!data.hideCheck && <Image src={checkOrange} alt="" className="h-6 w-6 shrink-0" width={24} height={24} />}
							<span className="whitespace-pre-line" dangerouslySetInnerHTML={{ __html: md2html(text.replace(/&/g, '&amp;').replace(/</g, '&lt;')) }} />
						</li>
					))}
				</ul>
			</div>
		</section>
	);
};

export default HomeInfo;
