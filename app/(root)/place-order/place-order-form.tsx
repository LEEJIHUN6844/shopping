'use client'

import { useFormState, useFormStatus } from 'react-dom'
import { createOrder } from '@/lib/actions/order.actions'
import { Button } from '@/components/ui/button'
import { Loader } from 'lucide-react'

export default function PlaceOrderForm() {
  const [data, action] = useFormState(createOrder, {
    success: false,
    message: '',
  })

  const PlaceOrderButton = () => {
    const { pending } = useFormStatus()
    return (
      <Button disabled={pending} className="w-full">
        {pending ? <Loader className="animate-spin w-4 h-4" /> : 'Place Order'}
      </Button>
    )
  }

  return (
    <form action={action} className="w-full">
      <PlaceOrderButton />
      {!data.success && <p className="text-destructive py-4">{data.message}</p>}
    </form>
  )
}
