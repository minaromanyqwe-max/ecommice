"use client"
import Image from 'next/image';
import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';

export default function MySlider({imgslider,slidesPerView=1}:{imgslider:string[],slidesPerView?:number}) {
  return (
    <div>
         <Swiper
      spaceBetween={0}
      slidesPerView={slidesPerView}
        pagination={{ clickable: true }}
      modules={[Autoplay,Pagination]}
        autoplay={{ delay:2500 }}
    >
    
{imgslider.map((src, index) =>{
    return <SwiperSlide key={index}><Image src ={src} width={300} height={100} className='h-75 w-full' alt="img" /></SwiperSlide>
} )}
    </Swiper>

    </div>
  )
}
