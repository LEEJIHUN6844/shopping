import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { getAllUsers, deleteUser } from '@/lib/actions/user.actions'
import { formatId } from '@/lib/utils'
import { Metadata } from 'next'
import Link from 'next/link'
import Pagination from '@/components/shared/pagination'
import DeleteDialog from '@/components/shared/delete-dialog'

export const metadata: Metadata = {
  title: 'Admin Users',
}

export default async function AdminUsersPage({
  searchParams,
}: {
  searchParams: Promise<{ page: string }>
}) {
  const { page = '1' } = await searchParams
  const users = await getAllUsers({
    page: Number(page),
  })

  return (
    <div className="space-y-2">
      <h1 className="text-2xl font-bold">Users</h1>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>NAME</TableHead>
              <TableHead>EMAIL</TableHead>
              <TableHead>ROLE</TableHead>
              <TableHead>ACTIONS</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.data.map((user) => (
              <TableRow key={user.id}>
                <TableCell>{formatId(user.id)}</TableCell>
                <TableCell>{user.name}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>{user.role}</TableCell>
                <TableCell className="flex gap-1">
                  <Button asChild variant="outline" size="sm">
                    <Link href={`/admin/users/${user.id}`}>Edit</Link>
                  </Button>
                  <DeleteDialog id={user.id} action={deleteUser}>
                    <Button variant="destructive" size="sm">
                      Delete
                    </Button>
                  </DeleteDialog>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {users.totalPages > 1 && (
          <Pagination page={Number(page)} totalPages={users.totalPages} />
        )}
      </div>
    </div>
  )
}
