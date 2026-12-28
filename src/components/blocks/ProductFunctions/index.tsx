"use client";

import Image from 'next/image';
import React from 'react';

import SplitTitle from '@/components/SplitTitle';

const ProductFunctions = ({ data }: { data: any }) => {
	const items = (data.items || []).map((c: any, i: number) => ({
		id: i,
		title: c.title,
		content: c.content,
		picture: c.picture,
	}));

	return (
		<section id="prod-functions" className="flex">
			<div className="flex w-full max-w-[1200px] py-16 md:px-16 xl:px-16 px-4 mx-auto gap-24 flex-col">
				<div className="text-center">
					<SplitTitle title={data.title} path={`content.${data.blockIndex}`} />
				</div>
				<div className="flex flex-1 gap-16 lg:gap-4 justify-between flex-col lg:flex-row">
					{items.map((item: any, i: number) => (
						<div key={i} className="flex flex-1 flex-col items-center gap-4">
							{item.picture?.url && <Image src={item.picture.url} alt="" className="max-w-[170px] h-auto" width={item.picture.width || 170} height={item.picture.height || 170} />}
							<h3 className="text-h3 text-center">{item.title}</h3>
							<p className="text-center">{item.content}</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

export default ProductFunctions;
