import React from 'react'
import img from '../../../public/img/work-3.jpg'
import img2 from '../../../public/img/work-2.jpg'
import img3 from '../../../public/img/work-1.jpg'
import img4 from '../../../public/img/post-3.jpg'
import img5 from '../../../public/img/post-2.jpg'
import img6 from '../../../public/img/post-1.jpg'
import Image from 'next/image';
import MySlider from '../myslider/MySlide';
export default function Mainslider() {
  return (
    <div className='container w-[80%] mx-auto'>
      <div className='flex gap-2 my-8'>
        <div className='w-3/4'>
          <MySlider imgslider={[img.src, img2.src, img3.src, img4.src]} />
        </div>
        <div className='w-1/4 flex flex-col gap-2'>
          <Image src={img5} className='h-[146px] w-full object-cover rounded-lg' alt="Image 5" />
          <Image src={img6} className='h-[146px] w-full object-cover rounded-lg' alt="Image 6" />
        </div>

      </div>
    </div>
  )
}
