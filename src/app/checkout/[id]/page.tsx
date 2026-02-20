"use client"
import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { checkouthoome, checkoutType } from '@/schema/checkout'

import { zodResolver } from '@hookform/resolvers/zod'
import { Phone } from 'lucide-react'
import { useParams, useRouter } from 'next/navigation'
import React from 'react'
import { Controller, useForm } from 'react-hook-form'
import { toast } from 'sonner'


import { checkPayment } from '@/checkoutaction/checkaction'

export default function Checkout() {
  const { id } = useParams()

  const form = useForm<checkoutType>({
    defaultValues: {
      details: "",
      phone: "",
      city: "",
    },
    resolver: zodResolver(checkouthoome)
  })

  const { handleSubmit, formState: { isSubmitting } } = form

  async function handleCheckout(value: checkoutType) {
    try {
      const baseUrl = window.location.origin
      const response = await checkPayment(id as string, value, baseUrl)

      if (response.status === "success") {
        toast.success("Redirecting to payment server...")
        window.location.assign(response.session.url)
      } else {
        toast.error(response.message || "Something went wrong")
      }
    } catch (error) {
      console.error(error)
      toast.error("An error occurred during checkout")
    }
  }

  return (
    <div className='min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8'>
      <div className='max-w-md mx-auto bg-white rounded-2xl shadow-xl overflow-hidden p-8 border border-gray-100'>
        <div className='mb-8 text-center'>
          <h1 className='text-3xl font-extrabold text-gray-900 mb-2'>Checkout</h1>
          <p className='text-gray-500'>Complete your order details below</p>
        </div>

        <form onSubmit={handleSubmit(handleCheckout)} className='space-y-6'>
          <FieldGroup className="space-y-4">
            <Controller
              name="details"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel className="text-sm font-semibold text-gray-700">Shipping Details</FieldLabel>
                  <Input
                    placeholder="Enter your full address"
                    className="w-full px-4 py-3 rounded-xl border-gray-200 focus:ring-2 focus:ring-emerald-500 transition-all"
                    aria-invalid={fieldState.invalid}
                    autoComplete="off"
                    type="text"
                    {...field}
                  />
                  {fieldState.invalid && fieldState.isTouched && (
                    <FieldError className="text-red-500 text-xs mt-1" errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="phone"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel className="text-sm font-semibold text-gray-700">Phone Number</FieldLabel>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Phone className="h-5 w-5 text-gray-400" />
                    </div>
                    <Input
                      placeholder="01xxxxxxxxx"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border-gray-200 focus:ring-2 focus:ring-emerald-500 transition-all"
                      aria-invalid={fieldState.invalid}
                      autoComplete="off"
                      type="tel"
                      {...field}
                    />
                  </div>
                  {fieldState.invalid && fieldState.isTouched && (
                    <FieldError className="text-red-500 text-xs mt-1" errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="city"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel className="text-sm font-semibold text-gray-700">City</FieldLabel>
                  <Input
                    placeholder="Enter your city"
                    className="w-full px-4 py-3 rounded-xl border-gray-200 focus:ring-2 focus:ring-emerald-500 transition-all"
                    aria-invalid={fieldState.invalid}
                    autoComplete="off"
                    type="text"
                    {...field}
                  />
                  {fieldState.invalid && fieldState.isTouched && (
                    <FieldError className="text-red-500 text-xs mt-1" errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>

          <Button
            className='w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-xl shadow-lg transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed mt-4'
            type='submit'
            disabled={isSubmitting}
          >
            {isSubmitting ? "Processing..." : "Pay with Visa / Master Card"}
          </Button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-500">
          <p>Secure checkout powered by Stripe</p>
        </div>
      </div>
    </div>
  )
}
