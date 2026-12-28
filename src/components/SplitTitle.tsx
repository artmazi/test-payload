import clsx from 'clsx';
import Image from 'next/image';
import React from 'react';
import { payloadEditable } from '@payload-inline-visual-editor/react';

import textLine from '@/assets/text-line.svg';

// Renders a splitTitleField value; `path` is the block's path, e.g. "content.3"
const SplitTitle = ({ title, path, className = 'text-h1' }: { title?: any; path: string; className?: string }) => {
	if (!title?.part1 && !title?.part2 && !title?.part3) return null;
	return (
		<h1 className={clsx('font-black relative inline-block', className)}>
			<span {...payloadEditable(`${path}.title.part1`)}>{title.part1}</span>
			{title.part2 && (
				<>
					{' '}
					<span className="relative">
						<span {...payloadEditable(`${path}.title.part2`)}>{title.part2}</span>
						<Image src={textLine} alt="" className="absolute mt-[-10px] z-[-1] left-[50%] translate-x-[-50%]" />
					</span>
				</>
			)}
			{title.part3 && (
				<>
					{' '}
					<span {...payloadEditable(`${path}.title.part3`)}>{title.part3}</span>
				</>
			)}
		</h1>
	);
};

export default SplitTitle;
