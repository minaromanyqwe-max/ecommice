"use client"
import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { loginType } from '@/schema/login.zod'
import { zodlogin } from '@/schema/login.zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import React from 'react'
import { Controller, useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { signIn } from "next-auth/react"


export default function Login() {
  const form = useForm<loginType>({
    defaultValues: {
      email: "",
      password: "",
    }
    , resolver: zodResolver(zodlogin)
  })
  const { handleSubmit } = form;
  const router = useRouter();
  async function registerlogin(value: loginType) {
    const res = await signIn("credentials", {
      email: value.email,
      password: value.password,
      redirect: false,
      callbackUrl: "/"
    })
    if (res?.ok) {
      toast.success("login successfull", {
        duration: 3000,
        position: "top-center"
      })
      router.push("/")
    } else {
      toast.error(res?.error, {
        duration: 3000,
        position: "top-center"
      })
    }
    /*axios.post("https://ecommerce.routemisr.com/api/v1/auth/signin",value).then((res)=>{
        console.log(res.data);
        if(res.data.message==="success"){
    toast.success("login successfull",{
        duration:3000,
        position:"top-center"
    })
    router.push("/")
        }
    } 
    ).catch((err)=>{
        console.log(err.response.data.message);
    toast.error(err.response.data.message,{
        duration:3000,
        position:"top-center"
    })
    }
    )/** */

  }
  return (
    <div className='w-[50%] m-auto my-5'>
      <h1 className='font-bold text-center'>Login now</h1>
      <form onSubmit={handleSubmit(registerlogin)}>

        <FieldGroup >
          <Controller
            name="email"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel >email: </FieldLabel>
                <Input
                  aria-invalid={fieldState.invalid}
                  autoComplete="off"
                  type="email"
                  {...field}
                />
                {fieldState.invalid && fieldState.isTouched && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup >

        <FieldGroup >
          <Controller
            name="password"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel >password: </FieldLabel>
                <Input
                  aria-invalid={fieldState.invalid}
                  autoComplete="off"
                  type="password"
                  {...field}
                />
                {fieldState.invalid && fieldState.isTouched && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup >

        <Button className='bg-emerald-600 w-full my-4' type='submit'>Login</Button>
      </form>


    </div>
  )
}
