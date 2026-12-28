"use client";

import 'swiper/css';
import { Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import Image from 'next/image';
import { payloadEditable } from '@payload-inline-visual-editor/react';
import React from 'react';

import quote from '@/assets/quote.webp';

const HomeTestimonials = ({ data }: { data: any }) => {
	const testimonialsSwiperOptions = {
		modules: [Autoplay],
		autoplay: {
			delay: 2500,
			disableOnInteraction: true,
		},
		breakpoints: {
			100: {
				slidesPerView: 1,
				spaceBetween: 1,
			},
			768: {
				slidesPerView: 1,
				spaceBetween: 20,
			},
			1024: {
				slidesPerView: data.slidePerView ?? 3,
				spaceBetween: 25,
			},
		},
	};

	return (
		// The slides need py-8 so the hover glow is not clipped; -mt-8 takes that space back from the gap between blocks
		<section id="testimonials" className="flex w-full max-w-[1600px] mx-auto md:px-12 xl:px-28 -mt-8 pb-8">
			<Swiper {...testimonialsSwiperOptions} className="mySwiper">
				{(data.testimonials || []).map((t: any, i: number) => (
					<SwiperSlide key={i} className="py-8 px-4 !h-auto">
						<Testimonial data={t} path={`content.${data.blockIndex}.testimonials.${i}`} />
					</SwiperSlide>
				))}
			</Swiper>
		</section>
	);
};

const Testimonial = ({ data, path }: { data: any; path: string }) => {
	return (
		<div className="flex h-full flex-1 rounded-xl flex-col justify-between border border-[#00000005] ease-in duration-150 hover:shadow-[0px_0px_30px_0px_rgba(13,146,210,0.25)] p-4 md:p-8 gap-4">
			<div className="relative mb-[30px]">
				<Image src={quote} alt="" className="absolute top-[-15px] left-0" />
				<Image src={quote} alt="" className="absolute bottom-[-15px] right-0 rotate-180" />
				<p className="text-gray text-b3" {...payloadEditable(`${path}.text`)}>{data.text}</p>
			</div>
			<div className="flex gap-4 items-center">
				<div className="flex max-w-[64px] w-full">
					{ (data.img?.url || (typeof data.img === 'string' && (data.img.startsWith('/') || data.img.startsWith('http')) ? data.img : null)) ? <Image src={(data.img?.url || (typeof data.img === 'string' && (data.img.startsWith('/') || data.img.startsWith('http')) ? data.img : null))} alt="person" className="rounded-full shadow-md"  width={800} height={600} /> : null }
				</div>
				<div className="flex flex-col">
					<h6 className="text-b2 uppercase font-semibold" {...payloadEditable(`${path}.name`)}>{data.name}</h6>
					<p className="text-b3 italic" {...payloadEditable(`${path}.description`)}>{data.description}</p>
				</div>
			</div>
		</div>
	);
};

export default HomeTestimonials;
