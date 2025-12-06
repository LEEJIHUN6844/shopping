import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { getAllOrders, deleteOrder } from '@/lib/actions/order.actions'
import { formatCurrency, formatDateTime, formatId } from '@/lib/utils'
import { Metadata } from 'next'
import Link from 'next/link'
import Pagination from '@/components/shared/pagination'
import { Badge } from '@/components/ui/badge'
import DeleteDialog from '@/components/shared/delete-dialog'

export const metadata: Metadata = {
  title: 'Admin Orders',
}

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ page: string }>
}) {
  const { page = '1' } = await searchParams
  const orders = await getAllOrders({
    page: Number(page),
  })

  return (
    <div className="space-y-2">
      <h1 className="text-2xl font-bold">Orders</h1>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>DATE</TableHead>
              <TableHead>BUYER</TableHead>
              <TableHead>TOTAL</TableHead>
              <TableHead>PAID</TableHead>
              <TableHead>DELIVERED</TableHead>
              <TableHead>ACTIONS</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.data.map((order) => (
              <TableRow key={order.id}>
                <TableCell>{formatId(order.id)}</TableCell>
                <TableCell>
                  {formatDateTime(order.createdAt).dateOnly}
                </TableCell>
                <TableCell>
                  {order.user ? order.user.name : 'Deleted user'}
                </TableCell>
                <TableCell>{formatCurrency(order.totalPrice)}</TableCell>
                <TableCell>
                  {order.isPaid && order.paidAt ? (
                    <Badge>{formatDateTime(order.paidAt).dateOnly}</Badge>
                  ) : (
                    <Badge variant="destructive">not paid</Badge>
                  )}
                </TableCell>
                <TableCell>
                  {order.isDelivered && order.deliveredAt ? (
                    <Badge>{formatDateTime(order.deliveredAt).dateOnly}</Badge>
                  ) : (
                    <Badge variant="destructive">not delivered</Badge>
                  )}
                </TableCell>
                <TableCell className="flex gap-1">
                  <Button asChild variant="outline" size="sm">
                    <Link href={`/order/${order.id}`}>Details</Link>
                  </Button>
                  <DeleteDialog id={order.id} action={deleteOrder}>
                    <Button variant="destructive" size="sm">
                      Delete
                    </Button>
                  </DeleteDialog>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {orders.totalPages > 1 && (
          <Pagination page={Number(page)} totalPages={orders.totalPages} />
        )}
      </div>
    </div>
  )
}
