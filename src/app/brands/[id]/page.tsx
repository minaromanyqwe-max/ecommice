import { getBrandDetails } from '@/app/ipa/brandpage';

export default async function BrandDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const brand = await getBrandDetails(id);
console.log(brand);

  if (!brand) return <div className="p-10 text-center">جاري التحميل أو المنتج غير موجود...</div>;

  return (
    <div className='mt-10 container mx-auto p-4'>
      <div className='flex flex-wrap border rounded-lg p-6 bg-white shadow'>
        <div className='w-full md:w-1/4'>
          <img src={brand.image} alt={brand.name} className="w-full" />
        </div>
        <div className='w-full md:w-3/4 md:ps-10'>
          <h1 className='text-3xl font-bold text-indigo-600'>{brand.name}</h1>
          <p className='mt-4 text-gray-700'>Slug: {brand.slug}</p>
          {/* ملحوظة: الـ API ده مش بيرجع سعر للماركات، بيرجع بس الاسم والصورة */}
        </div>
      </div>
    </div>
  );
}