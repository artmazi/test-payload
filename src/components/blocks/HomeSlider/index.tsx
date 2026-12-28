"use client";

import 'swiper/css';
import { Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import Image from 'next/image';
import React from 'react';

const HomeSlider = ({ data }: { data: any }) => {
	const logosSwiperOptions = {
		modules: [Autoplay],
		loop: true,
		autoplay: {
			delay: 2500,
			disableOnInteraction: false,
		},
		breakpoints: {
			100: {
				slidesPerView: 2,
				spaceBetween: 1,
			},
			768: {
				slidesPerView: 2,
				spaceBetween: 20,
			},
			1024: {
				slidesPerView: 6,
				spaceBetween: 25,
			},
		},
	};

	return (
		<section id="slider" className="flex pt-8">
			<Swiper {...logosSwiperOptions} className="mySwiper">
				{(data.logos || []).map((logo: any, _i: number) => (
					<SwiperSlide key={_i} className="!flex text-center items-center justify-center">
						{logo?.url ? <Image
							src={logo.url}
							alt={logo.alt || 'logo'}
							className="max-h-[120px] object-contain border border-[#00000005]"
						 width={800} height={600} /> : null }
					</SwiperSlide>
				))}
			</Swiper>
		</section>
	);
};

export default HomeSlider;
