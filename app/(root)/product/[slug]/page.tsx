import { notFound } from 'next/navigation'
import { getProductBySlug } from '@/lib/actions/product.actions'
import ProductImages from '@/components/shared/product/product-images'
import ProductPrice from '@/components/shared/product/product-price'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const product = await getProductBySlug(slug)
  if (!product) notFound()

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div>
        <ProductImages images={product.images!} />
      </div>
      <div>
        <div className="flex flex-col gap-6">
          <div>
            <Badge>{product.brand}</Badge>
          </div>
          <h1 className="h1-bold">{product.name}</h1>
          <p>
            {product.rating} of {product.numReviews} reviews
          </p>
          <div className="flex gap-4">
            <ProductPrice value={Number(product.price)} />
          </div>
          <Card>
            <CardContent className="p-4">
              <div className="mb-2 flex justify-between">
                <div>Price</div>
                <div>
                  <ProductPrice value={Number(product.price)} />
                </div>
              </div>
              <div className="mb-2 flex justify-between">
                <div>Status</div>
                {product.stock > 0 ? (
                  <Badge variant="outline">In stock</Badge>
                ) : (
                  <Badge variant="destructive">Out of stock</Badge>
                )}
              </div>
            </CardContent>
          </Card>
          <div>
            <h2 className="h3-bold mb-2">Description</h2>
            <p>{product.description}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
