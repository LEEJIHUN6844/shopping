'use server'

import { desc, eq, count, ilike, or, asc } from 'drizzle-orm'

import db from '@/db/drizzle'
import { products } from '@/db/schema'
import { PAGE_SIZE } from '../constants'
import { insertProductSchema, updateProductSchema } from '../validator'
import { revalidatePath } from 'next/cache'
import { formatError } from '../utils'
import slugify from 'slugify'

export async function getLatestProducts() {
  const data = await db.query.products.findMany({
    orderBy: [desc(products.createdAt)],
    limit: 4,
  })
  return data
}

export async function getProductBySlug(slug: string) {
  return await db.query.products.findFirst({
    where: eq(products.slug, slug),
  })
}

export async function getAllCategories() {
  const data = await db
    .selectDistinctOn([products.category], { name: products.category })
    .from(products)
    .orderBy(products.category)
  return data
}

export async function getAllProducts({
  limit = PAGE_SIZE,
  page,
  query,
  category,
}: {
  limit?: number
  page: number
  query?: string
  category?: string
}) {
  const queryFilter =
    query && query !== 'all'
      ? or(
          ilike(products.name, `%${query}%`),
          ilike(products.category, `%${query}%`),
          ilike(products.brand, `%${query}%`),
          ilike(products.description, `%${query}%`)
        )
      : undefined

  const categoryFilter =
    category && category !== 'all' ? eq(products.category, category) : undefined

  const condition = queryFilter
    ? categoryFilter
      ? or(queryFilter, categoryFilter)
      : queryFilter
    : categoryFilter

  const data = await db.query.products.findMany({
    where: condition,
    orderBy: [asc(products.name)],
    limit,
    offset: (page - 1) * limit,
  })

  const dataCount = await db
    .select({ count: count() })
    .from(products)
    .where(condition)

  return {
    data,
    totalPages: Math.ceil(dataCount[0].count / limit),
  }
}

export async function deleteProduct(id: string) {
  try {
    await db.delete(products).where(eq(products.id, id))
    revalidatePath('/admin/products')
    return {
      success: true,
      message: 'Product deleted successfully',
    }
  } catch (error) {
    return { success: false, message: formatError(error) }
  }
}

export async function createProduct(data: unknown) {
  try {
    const product = insertProductSchema.parse(data)
    await db.insert(products).values({
      ...product,
      slug: slugify(product.name, { lower: true }),
    })
    revalidatePath('/admin/products')
    return {
      success: true,
      message: 'Product created successfully',
    }
  } catch (error) {
    return { success: false, message: formatError(error) }
  }
}

export async function updateProduct(data: unknown) {
  try {
    const product = updateProductSchema.parse(data)
    const productExists = await db.query.products.findFirst({
      where: eq(products.id, product.id),
    })
    if (!productExists) throw new Error('Product not found')

    await db
      .update(products)
      .set({
        ...product,
        slug: slugify(product.name, { lower: true }),
      })
      .where(eq(products.id, product.id))

    revalidatePath('/admin/products')
    return {
      success: true,
      message: 'Product updated successfully',
    }
  } catch (error) {
    return { success: false, message: formatError(error) }
  }
}

export async function getProductById(productId: string) {
  return await db.query.products.findFirst({
    where: eq(products.id, productId),
  })
}
