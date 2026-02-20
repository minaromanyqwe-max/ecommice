"use client"
import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { RegisterType, zodvalue } from '@/schema/register.zod'
import { zodResolver } from '@hookform/resolvers/zod'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import React from 'react'
import { Controller, useForm } from 'react-hook-form'
import { toast } from 'sonner'


export default function Register() {
  const form = useForm<RegisterType>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
    }
    , resolver: zodResolver(zodvalue)
  })
  const { handleSubmit } = form;
  const router = useRouter();
  function registervalue(value: RegisterType) {

    axios.post("https://ecommerce.routemisr.com/api/v1/auth/signup", value).then((res) => {
      console.log(res.data);
      if (res.data.message === "success") {
        toast.success("Register successfull", {
          duration: 3000,
          position: "top-center"
        })
        router.push("/login")
      }
    }
    ).catch((err) => {
      console.log(err.response.data.message);
      toast.error(err.response.data.message, {
        duration: 3000,
        position: "top-center"
      })
    }
    )
  }
  return (
    <div className='w-[50%] m-auto my-5'>
      <form onSubmit={handleSubmit(registervalue)}>
        <FieldGroup >
          <Controller
            name="name"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel >Name </FieldLabel>
                <Input
                  aria-invalid={fieldState.invalid}
                  autoComplete="off"
                  type="text"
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

        <FieldGroup >
          <Controller
            name="rePassword"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel >rePassword: </FieldLabel>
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

        <FieldGroup >
          <Controller
            name="phone"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel >phone: </FieldLabel>
                <Input
                  aria-invalid={fieldState.invalid}
                  autoComplete="off"
                  type="tel"
                  {...field}
                />
                {fieldState.invalid && fieldState.isTouched && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup >
        <Button className='bg-emerald-600 w-full my-4' type='submit'>Register</Button>
      </form>


    </div>
  )
}
