import { Metadata } from 'next'
import ProductForm from '@/components/shared/admin/product-form'
import { getProductById } from '@/lib/actions/product.actions'
import { notFound } from 'next/navigation'

export const metadata: Metadata = {
  title: 'Edit Product',
}

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const product = await getProductById(id)
  if (!product) notFound()
  return (
    <div className="space-y-2">
      <h1 className="text-2xl font-bold">Edit Product</h1>
      <ProductForm type="Update" product={product} />
    </div>
  )
}
