'use server'

import { cookies } from 'next/headers'
import db from '@/db/drizzle'
import { carts, products } from '@/db/schema'
import { CartItem } from '@/types'
import { eq } from 'drizzle-orm'
import { auth } from '@/auth'
import { cartItemSchema } from '../validator'
import { formatError, round2 } from '../utils'
import { revalidatePath } from 'next/cache'

// Calculate cart prices
const calcPrice = (items: CartItem[]) => {
  const itemsPrice = round2(
    items.reduce((acc, item) => acc + item.price * item.qty, 0)
  )
  const shippingPrice = round2(itemsPrice > 100 ? 0 : 10)
  const taxPrice = round2(0.15 * itemsPrice)
  const totalPrice = round2(itemsPrice + shippingPrice + taxPrice)
  return {
    itemsPrice: itemsPrice.toFixed(2),
    shippingPrice: shippingPrice.toFixed(2),
    taxPrice: taxPrice.toFixed(2),
    totalPrice: totalPrice.toFixed(2),
  }
}

export const addItemToCart = async (data: CartItem) => {
  try {
    const cookieStore = await cookies()
    let sessionCartId = cookieStore.get('sessionCartId')?.value

    if (!sessionCartId) {
      sessionCartId = crypto.randomUUID()
      cookieStore.set('sessionCartId', sessionCartId, {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        maxAge: 60 * 60 * 24 * 30, // 30 days
      })
    }

    const session = await auth()
    const userId = session?.user?.id as string | undefined

    const cart = await getMyCart()

    const item = cartItemSchema.parse(data)
    const product = await db.query.products.findFirst({
      where: eq(products.id, item.productId),
    })
    if (!product) throw new Error('Product not found')

    if (!cart) {
      const newCartItems = [item]
      const newCart = calcPrice(newCartItems)
      await db.insert(carts).values({
        userId: userId,
        items: newCartItems,
        sessionCartId: sessionCartId,
        ...newCart,
      })

      revalidatePath(`/product/${product.slug}`)

      return {
        success: true,
        message: `${product.name} added to cart`,
      }
    } else {
      const existItem = cart.items.find((x) => x.productId === item.productId)
      if (existItem) {
        if (product.stock < existItem.qty + 1) {
          throw new Error('Not enough stock')
        }
        cart.items.find((x) => x.productId === item.productId)!.qty =
          existItem.qty + 1
      } else {
        if (product.stock < 1) throw new Error('Not enough stock')
        cart.items.push(item)
      }
      const updatedCart = calcPrice(cart.items)
      await db
        .update(carts)
        .set({
          items: cart.items,
          ...updatedCart,
        })
        .where(eq(carts.id, cart.id))
    }
    revalidatePath(`/product/${product.slug}`)

    return {
      success: true,
      message: `${product.name} ${
        cart.items.find((x) => x.productId === item.productId)!.qty === 1
          ? 'added to'
          : 'updated in'
      } cart`,
    }
  } catch (error) {
    return { success: false, message: formatError(error) }
  }
}

export const removeItemFromCart = async (productId: string) => {
  try {
    const product = await db.query.products.findFirst({
      where: eq(products.id, productId),
    })
    if (!product) throw new Error('Product not found')

    const cart = await getMyCart()
    if (!cart) throw new Error('Cart not found')

    const exist = cart.items.find((x) => x.productId === productId)
    if (!exist) throw new Error('Item not found')

    if (exist.qty === 1) {
      cart.items = cart.items.filter((x) => x.productId !== exist.productId)
    } else {
      cart.items.find((x) => x.productId === productId)!.qty = exist.qty - 1
    }
    const updatedCart = calcPrice(cart.items)
    await db
      .update(carts)
      .set({
        items: cart.items,
        ...updatedCart,
      })
      .where(eq(carts.id, cart.id))

    revalidatePath(`/cart`)
    return {
      success: true,
      message: `${product.name} removed from cart`,
    }
  } catch (error) {
    return { success: false, message: formatError(error) }
  }
}

export async function getMyCart() {
  const cookieStore = await cookies()
  const sessionCartId = cookieStore.get('sessionCartId')?.value

  if (!sessionCartId) {
    return undefined
  }

  const session = await auth()
  const userId = session?.user?.id

  const cart = await db.query.carts.findFirst({
    where: userId
      ? eq(carts.userId, userId)
      : eq(carts.sessionCartId, sessionCartId),
  })

  return cart
}
