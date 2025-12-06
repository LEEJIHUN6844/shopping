'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

export default function MainNav({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  const pathname = usePathname()
  const links = [
    {
      href: '/admin/overview',
      label: 'Overview',
      active: pathname === '/admin/overview',
    },
    {
      href: '/admin/products',
      label: 'Products',
      active: pathname.includes('/admin/products'),
    },
    {
      href: '/admin/orders',
      label: 'Orders',
      active: pathname.includes('/admin/orders'),
    },
    {
      href: '/admin/users',
      label: 'Users',
      active: pathname.includes('/admin/users'),
    },
  ]
  return (
    <nav
      className={cn('flex items-center space-x-4 lg:space-x-6', className)}
      {...props}
    >
      {links.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn(
            'text-sm font-medium transition-colors hover:text-primary',
            item.active ? 'text-primary' : 'text-muted-foreground'
          )}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  )
}
