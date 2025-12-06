import { Metadata } from 'next'
import ProfileForm from './profile-form'
import { auth } from '@/auth'
import { SessionProvider } from 'next-auth/react'

export const metadata: Metadata = {
  title: 'User Profile',
}

export default async function ProfilePage() {
  const session = await auth()
  if (!session) {
    return <div>Not authenticated</div>
  }

  return (
    <SessionProvider session={session}>
      <div className="space-y-2">
        <h1 className="text-2xl font-bold">Profile</h1>
        <p className="text-sm text-muted-foreground">
          Update your profile information
        </p>
        <ProfileForm />
      </div>
    </SessionProvider>
  )
}
