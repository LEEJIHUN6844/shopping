'use client'

import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/hooks/use-toast'
import { createProduct, updateProduct } from '@/lib/actions/product.actions'
import { insertProductSchema, updateProductSchema } from '@/lib/validator'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useFormState, useFormStatus } from 'react-dom'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import slugify from 'slugify'
import { UploadButton } from '@/lib/uploadthing'
import Image from 'next/image'
import { products } from '@/db/schema'

export default function ProductForm({
  type,
  product,
}: {
  type: 'Create' | 'Update'
  product?: z.infer<typeof updateProductSchema>
}) {
  const router = useRouter()
  const { toast } = useToast()

  const [images, setImages] = useState<string[]>(product?.images || [])

  type FormData =
    | z.infer<typeof updateProductSchema>
    | z.infer<typeof insertProductSchema>

  const form = useForm<FormData>({
    resolver: (type === 'Update'
      ? zodResolver(updateProductSchema)
      : zodResolver(insertProductSchema)) as any,
    defaultValues:
      product && type === 'Update'
        ? product
        : {
            name: '',
            slug: '',
            category: '',
            brand: '',
            description: '',
            stock: 0,
            price: '0',
            images: [],
            isFeatured: false,
            banner: null,
          },
  })

  const [state, formAction] = useFormState(
    type === 'Create' ? createProduct : updateProduct,
    {
      success: false,
      message: '',
    }
  )

  useEffect(() => {
    if (state.success) {
      toast({
        title: 'Success',
        description: state.message,
      })
      form.reset()
      router.push('/admin/products')
    }
  }, [state, toast, form, router])

  const handleUpload = (res: any[]) => {
    const newImages = res.map((file) => file.url || file.fileUrl)
    setImages((prev) => [...prev, ...newImages])
    form.setValue('images', [...images, ...newImages])
  }

  return (
    <Form {...form}>
      <form action={formAction} className="space-y-8">
        <div className="space-y-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Enter product name"
                    {...field}
                    onChange={(e) => {
                      field.onChange(e)
                      form.setValue(
                        'slug',
                        slugify(e.target.value, { lower: true })
                      )
                    }}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="slug"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Slug</FormLabel>
                <FormControl>
                  <Input placeholder="Enter product slug" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Category</FormLabel>
                <FormControl>
                  <Input placeholder="Enter category" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="brand"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Brand</FormLabel>
                <FormControl>
                  <Input placeholder="Enter brand" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Enter description"
                    className="resize-none"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="price"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Price</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="Enter price" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="stock"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Stock</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    placeholder="Enter stock quantity"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="space-y-2">
            <Label>Images</Label>
            <div className="flex flex-wrap gap-4">
              {images.map((image, index) => (
                <div key={index} className="relative w-32 h-32">
                  <Image
                    src={image}
                    alt={`Product image ${index + 1}`}
                    fill
                    className="object-cover rounded-md"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const newImages = images.filter((_, i) => i !== index)
                      setImages(newImages)
                      form.setValue('images', newImages)
                    }}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
            <UploadButton
              endpoint="imageUploader"
              onClientUploadComplete={handleUpload}
              onUploadError={(error: Error) => {
                toast({
                  variant: 'destructive',
                  title: 'Error',
                  description: `Upload failed: ${error.message}`,
                })
              }}
            />
            {form.formState.errors.images && (
              <p className="text-sm font-medium text-destructive">
                {form.formState.errors.images.message}
              </p>
            )}
          </div>

          <FormField
            control={form.control}
            name="isFeatured"
            render={({ field }) => (
              <FormItem className="flex items-center space-x-2 space-y-0">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <FormLabel className="cursor-pointer">
                  Featured Product
                </FormLabel>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="banner"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Banner (Optional)</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Enter banner text"
                    {...field}
                    value={field.value ?? ''}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <SubmitButton />
      </form>
    </Form>
  )
}

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? 'Submitting...' : 'Submit'}
    </Button>
  )
}
