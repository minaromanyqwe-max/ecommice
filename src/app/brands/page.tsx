import { getAllBrands } from "@/app/ipa/brandpage";
import Link from 'next/link';
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Brand } from "../types/product.type";

export default async function BrandsPage() {
  // جلب البيانات وتخزينها في متغير brands
  const brands = await getAllBrands();

  return (
    <div className="container mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-8 text-center text-indigo-700">All Brands</h1>

      <div className='flex flex-wrap justify-center'>
        {/* نستخدم brands.map وليس data.map */}
        {brands && brands.length > 0 ? (
          brands.map((brand: Brand) => (
            <div key={brand._id} className='w-full sm:w-1/2 md:w-1/3 lg:w-1/4 p-2'>
              <Link href={`/brands/${brand._id}`}>
                <Card className="hover:shadow-lg transition-all cursor-pointer">
                  <CardHeader className="flex flex-col items-center">
                    <img src={brand.image} alt={brand.name} className="h-32 object-contain" />
                    <CardTitle className="mt-4 text-center text-sm">{brand.name}</CardTitle>
                  </CardHeader>
                </Card>
              </Link>
            </div>
          ))
        ) : (
          <p>No brands found.</p>
        )}
      </div>
    </div>
  );
}