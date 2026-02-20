import React from 'react'
import MySlider from '../myslider/MySlide'
import CatgoriesSlider from '../ipa/cateigrise'

export default async function Catgoriseslider() {
  const res = await CatgoriesSlider()
  const imgslider = res.map((cat) => {
    return cat.image
  })
  return (
    <div className='w-[80%] m-auto'>
      <MySlider imgslider={imgslider} slidesPerView={5} height="h-[200px]" />
    </div>
  )
}
