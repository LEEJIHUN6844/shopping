import { Metadata } from 'next'
import ProductForm from '@/components/shared/admin/product-form'

export const metadata: Metadata = {
  title: 'Create Product',
}

export default function CreateProductPage() {
  return (
    <div className="space-y-2">
      <h1 className="text-2xl font-bold">Create Product</h1>
      <ProductForm type="Create" />
    </div>
  )
}
