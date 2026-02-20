"use client"
import Image from 'next/image';
import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';

export default function MySlider({ imgslider, slidesPerView = 1, height = "h-[300px]" }: { imgslider: string[], slidesPerView?: number, height?: string }) {
  return (
    <div>
      <Swiper
        spaceBetween={0}
        slidesPerView={slidesPerView}
        pagination={{ clickable: true }}
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 2500 }}
      >

        {imgslider.map((src, index) => {
          return <SwiperSlide key={index}><Image src={src} width={800} height={500} className={`${height} w-full object-cover rounded-lg`} alt="img" /></SwiperSlide>
        })}
      </Swiper>

    </div>
  )
}
