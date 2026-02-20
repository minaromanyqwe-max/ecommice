"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { getAllCategories } from '../ipa/caregriseid';


import { Category } from '../types/product.type';

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    getAllCategories().then((res) => setCategories(res.data));
  }, []);

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-6 text-center">Categories</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {categories.map((cat) => (
          <Link key={cat._id} href={`/categories/${cat._id}`}>
            <div className="border p-4 rounded-xl hover:shadow-2xl transition-all cursor-pointer">
              <img src={cat.image} alt={cat.name} className="h-40 w-full object-cover rounded-md" />
              <p className="mt-3 text-center font-medium">{cat.name}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}