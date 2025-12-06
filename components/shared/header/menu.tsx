import { ShoppingCart } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import UserButton from './user-button'

const Menu = async () => {
  return (
    <>
      <div className="flex justify-end">
        <nav className="flex gap-3 w-full">
          <Button asChild variant="ghost">
            <Link href="/cart">
              <ShoppingCart />
              Cart
            </Link>
          </Button>
          <UserButton />
        </nav>
      </div>
    </>
  )
}

export default Menu
