"use client"
import React, { useContext, useEffect, useState } from 'react'
import { GetUsercart } from '../cartacion/getUsercart.action';
import { removeitemcart } from '../cartacion/removecartacion';
import { toast } from 'sonner';
import { Updetecart } from '../cartacion/update';
import { Button } from '@/components/ui/button';
import { Removemcartclear } from '../cartacion/removecart';
import { CartContext } from '@/context/cardcontext';
import { CartItem } from '../types/cart.types';
import Link from 'next/link';

export default function Cart() {
  const [isloading, setloading] = useState(true)
  const [products, setproducts] = useState<CartItem[]>([])
  const [disableflag, setdisableflag] = useState(false)
  const [updateingcart, setupdateingcart] = useState(false)
  const [current, setcurrent] = useState(``)
  const [disaplaybuttom, setdisaplaybuttom] = useState(false)
  const { number, setnumber } = useContext(CartContext)!;
  const [price, setprice] = useState(0)
  const [cartid, setcartid] = useState<string>('')


  async function getusercardproducts() {
    try {
      const res = await GetUsercart()
      if (res.status === "success") {
        setcartid(res.data._id);
        setproducts(res.data.products)
        setprice(res.data.totalCartPrice)

      }
    } catch (error) {
      console.error("Failed to fetch cart", error)
    } finally {
      setloading(false)
    }
  }

  useEffect(() => {
    getusercardproducts()
  }, [])

  async function removecart(id: string) {
    setupdateingcart(true)
    setdisaplaybuttom(true)
    const res = await removeitemcart(id)
    if (res.status == "success") {
      toast.success("product is removed successfuly", {
        duration: 2000,
        position: "top-center"
      })
      setproducts(res.data.products)
      let sum = 0;
      res.data.products.forEach((product: CartItem) => {
        sum += product.count
      })
      setnumber(sum)
      setupdateingcart(false)
      setdisaplaybuttom(false)
      getusercardproducts()


    } else {
      toast.error("product cant be removed now", {
        duration: 2000,
        position: "top-center"
      })
    }
    setupdateingcart(false)
    setdisaplaybuttom(false)

  }

  async function updatecart(id: string, count: number, sign: string) {
    setdisableflag(true)
    setdisaplaybuttom(true)
    setcurrent(id)
    setupdateingcart(true)
    const res = await Updetecart(id, count.toString())
    if (res.status == "success") {
      toast.success("product is updateing", {
        duration: 2000,
        position: "top-center"
      })
      setproducts(res.data.products)
      setdisableflag(false)
      setupdateingcart(false)
      setdisaplaybuttom(false)
      getusercardproducts()
      if (sign === "+") {
        setnumber(number + 1)
      } else if (sign === "-") {
        setnumber(number - 1)

      }

    } else {
      toast.error("product cant be updateing now", {
        duration: 2000,
        position: "top-center"
      })
    }
    setdisableflag(false)
    setupdateingcart(false)
    setdisaplaybuttom(false)
  }
  async function removeclearcard() {
    const res = await Removemcartclear()
    if (res.status == "success") {
      setproducts([])
    }
  }


  if (isloading) return <h1 className='text-2xl text-emerald-500 font-bold text-center mt-10'>Loading...</h1>

  return (
    <>
      {products.length > 0 ? (
        <div className="w-3/4 mx-auto py-10">
          <Button onClick={() => removeclearcard()} className="bg-emerald-500 text-white my-6 block ms-auto rounded-lg">
            clear cart
          </Button>
          <h1 className="text-2xl font-bold text-emerald-500 text-center m-2">Total Price: {price} EGP</h1>
          <div className="relative overflow-x-auto shadow-md rounded-lg">
            <table className="w-full text-sm text-left text-gray-500">
              <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                <tr>
                  <th className="px-6 py-3">Image</th>
                  <th className="px-6 py-3">Product</th>
                  <th className="px-6 py-3 text-center">Qty</th>
                  <th className="px-6 py-3">Price</th>
                  <th className="px-6 py-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {products.map((prod) => (
                  <tr key={prod.product.id} className="bg-white border-b hover:bg-gray-50">
                    <td className="p-4">
                      <img src={prod.product.imageCover} className="w-16 md:w-24" alt={prod.product.title} />
                    </td>
                    <td className="px-6 py-4 font-semibold text-gray-900">{prod.product.title}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-3">
                        <button disabled={disaplaybuttom} onClick={() => updatecart(prod.product.id, prod.count - 1, "-")} className="disabled:bg-slate-600 disabled:text-white h-6 w-6 rounded-full border border-gray-300">-</button>
                        {current == prod.product.id ? updateingcart ? <i className="fas fa-spinner fa-spin"></i> : <span className="font-bold mx-2">{prod.count}</span>
                          : <span className="font-bold mx-2">{prod.count}</span>}

                        <button disabled={disaplaybuttom} onClick={() => updatecart(prod.product.id, prod.count + 1, "+")} className="disabled:bg-slate-600 disabled:text-white h-6 w-6 rounded-full border border-gray-300">+</button>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-semibold">{prod.price * prod.count} EGP</td>
                    <td className="px-6 py-4">
                      <button
                        disabled={disableflag}
                        onClick={() => removecart(prod.product.id)}
                        className="disabled:bg-slate-800 disabled:text-gray-400 p-2 rounded-lg font-medium text-red-600 hover:underline"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Button asChild disabled={!cartid} className="bg-emerald-500 hover:bg-emerald-600 text-white my-6 block ms-auto cursor-pointer w-30">
            <Link href={`/checkout/${cartid}`}>Checkout</Link>
          </Button>
        </div>
      ) : (
        <h1 className="text-2xl text-emerald-500 font-bold text-center mt-10">Your cart is empty</h1>
      )}
    </>
  )
}