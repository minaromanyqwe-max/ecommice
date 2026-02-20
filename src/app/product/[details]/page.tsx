import Addbutom from '@/app/-comonent/addbottum/Addbutom';
import Prod from '@/app/ipa/details';
import { product as ProductType } from '@/app/types/product.type';
import { CardFooter } from '@/components/ui/card';
import { getRelatedProducts } from '@/product-action/relatedproducts';
import React from 'react'
import ProductItem from '@/app/-comonent/ProductItem';

export default async function Details({ params }: { params: Promise<{ details: string }> }) {
  const { details } = await params;
  const data = await Prod(details);

  if (!data) return <div className="text-center py-20">Loading...</div>;

  const res = await getRelatedProducts(data.category._id);

  return (
    <div className='mt-10 mb-20'>
      <div className="container w-[90%] md:w-[80%] mx-auto">
        <div className='flex flex-wrap items-center bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden'>
          <div className='w-full md:w-1/3 p-8 bg-gray-50/50 flex justify-center'>
            <img
              src={data.imageCover}
              className="w-full max-w-[300px] object-contain hover:scale-105 transition-transform duration-500"
              alt={data.title}
            />
          </div>

          <div className='w-full md:w-2/3 p-10 space-y-6'>
            <div>
              <h5 className='text-emerald-600 font-bold uppercase tracking-wider text-sm mb-2'>{data.brand.name}</h5>
              <h1 className='text-3xl font-extrabold text-gray-900 leading-tight'>{data.title}</h1>
            </div>

            <p className='text-gray-600 leading-relaxed text-lg'>{data.description}</p>

            <div className='flex items-center gap-4'>
              <span className='px-4 py-1.5 bg-emerald-50 text-emerald-700 rounded-full text-sm font-semibold border border-emerald-100'>
                {data.category.name}
              </span>
            </div>

            <div className='pt-6 border-t border-gray-100'>
              <div className='flex justify-between items-center mb-6'>
                <h3 className="text-3xl font-black text-gray-900">{data.price} EGP</h3>
                <div className='flex items-center bg-amber-50 px-3 py-1 rounded-lg border border-amber-100'>
                  <i className="fa fa-star text-amber-500 mr-2"></i>
                  <span className='font-bold text-amber-900'>{data.ratingsQuantity}</span>
                </div>
              </div>
              <Addbutom id={data._id} />
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        {res.data && res.data.length > 0 && (
          <div className='mt-20'>
            <h2 className='text-2xl font-bold mb-8 text-gray-900 flex items-center gap-3'>
              <span className='h-8 w-1.5 bg-emerald-500 rounded-full'></span>
              Related Products
            </h2>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
              {res.data.map((prod: ProductType) => (
                <ProductItem key={prod._id} product={prod} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
