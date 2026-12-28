"use client";

import { payloadEditable } from '@payload-inline-visual-editor/react';
import React, { useState } from 'react';
import DataMapMini from '@/components/DataMapInfra3d/DataMapMini';
import DataMapPage from '@/components/DataMapInfra3d/DataMapPage';
import { DataLegend } from '@/components/DataMapInfra3d/DataOrderStepper';
import LinkButtons from '@/components/LinkButtons';
import { hasRichText, richTextToBlocksHtml } from '@/helpers/richText';

const ProductTextWithMap = ({ data }: { data: any }) => {
	const [showHover, setShowHover] = useState(true);

	const text = hasRichText(data.content) && (
		<div className="flex flex-col gap-4">
			<div
				className="flex flex-col gap-4 [&_h1]:text-h1 [&_h1]:font-black [&_h1]:leading-tight [&_h1]:text-teal [&_p]:text-b2 [&_p]:text-gray"
				{...payloadEditable(`content.${data.blockIndex}.content`)}
				dangerouslySetInnerHTML={{ __html: richTextToBlocksHtml(data.content) }}
			/>
			<LinkButtons buttons={data.buttons} path={`content.${data.blockIndex}.buttons`} secondaryClassName="!text-sky" />
		</div>
	);

	return (
		<section id="prod-text-with-map" className="relative flex flex-col">
			{data.bigMap ? (
				// Without text, DataMapPage shows the order form
				<DataMapPage content={text ? <div className="flex flex-col gap-8"><DataLegend />{text}</div> : null} />
			) : (
				<div className="flex w-full max-w-[1600px] py-16 md:px-16 xl:px-32 px-4 text-white mx-auto gap-8 lg:flex-row flex-col">
					<div className="flex flex-1 justify-center items-center lg:p-8">{text}</div>
					<div className="relative flex flex-1">
						{showHover && (
							<button
								type="button"
								className="cursor-pointer absolute w-full h-full bg-teal opacity-70 z-50 flex items-center justify-center"
								onClick={() => setShowHover(false)}>
								Zu den Ökosystem-Daten (heranzoomen)
							</button>
						)}
						<DataMapMini />
					</div>
				</div>
			)}
		</section>
	);
};

export default ProductTextWithMap;
