import { auth } from '@/auth'
import { getMyCart } from '@/lib/actions/cart.actions'
import { getUserById } from '@/lib/actions/user.actions'
import { APP_NAME } from '@/lib/constants'
import { Metadata } from 'next'
import { redirect } from 'next/navigation'
import PaymentMethodForm from './payment-method-form'

export const metadata: Metadata = {
  title: `Payment Method - ${APP_NAME}`,
}

export default async function PaymentMethodPage() {
  const cart = await getMyCart()
  if (!cart || cart.items.length === 0) redirect('/cart')

  const session = await auth()
  const user = await getUserById(session?.user.id!)

  if (!user.address) redirect('/shipping-address')

  return <PaymentMethodForm preferredPaymentMethod={user.paymentMethod} />
}
