import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getUserById } from '@/lib/actions/user.actions'
import UpdateUserForm from './update-user-form'

export const metadata: Metadata = {
  title: 'Edit User',
}

export default async function EditUserPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const user = await getUserById(id)
  if (!user) notFound()
  return (
    <div className="space-y-2">
      <h1 className="text-2xl font-bold">Edit User</h1>
      <UpdateUserForm user={user} />
    </div>
  )
}
