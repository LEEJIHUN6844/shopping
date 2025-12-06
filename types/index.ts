import { InferSelectModel } from 'drizzle-orm'
import { z } from 'zod'
import { products, orders, orderItems, carts } from '@/db/schema'
import {
  cartItemSchema,
  shippingAddressSchema,
  paymentResultSchema,
} from '@/lib/validator'

// PRODUCTS
export type Product = InferSelectModel<typeof products>

// CART
export type Cart = InferSelectModel<typeof carts>
export type CartItem = z.infer<typeof cartItemSchema>

// ORDERS
export type Order = InferSelectModel<typeof orders> & {
  orderItems: OrderItem[]
  user: { name: string | null; email: string }
}
export type OrderItem = InferSelectModel<typeof orderItems>
export type ShippingAddress = z.infer<typeof shippingAddressSchema>
export type PaymentResult = z.infer<typeof paymentResultSchema>
