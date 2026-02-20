"use client"
import { Cartmyaction } from '@/app/cartacion/cartacion.action'
import { Button } from '@/components/ui/button'
import { CartContext } from '@/context/cardcontext'
import React, { useContext } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'

export default function Addbutom({ id }: { id: string }) {
  const { number, setnumber } = useContext(CartContext)!;
  const router = useRouter();

  async function addproducttocard() {
    const res = await Cartmyaction(id)

    if (res.status === "success") {
      toast.success(res.message, { position: "top-center", description: 2000 })
      setnumber(number + 1)
    } else if (res.status === "unauthorized") {
      toast.error("Please login to add to cart", { position: "top-center", description: 2000 })
      router.push("/login")
    } else {
      toast.error("Could not add product to cart", { position: "top-center", description: 2000 })
    }
  }

  return (
    <Button onClick={addproducttocard} className="bg-black w-full">
      <i className="fa-solid fa-plus mr-2"></i> Add to Cart
    </Button>
  )
}