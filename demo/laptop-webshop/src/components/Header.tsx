'use client'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Laptop2, Menu, Search, ShoppingCart, User } from 'lucide-react'
import { useState } from 'react'
import { CartPopup } from '@/components/Cart'
import { Laptop } from '@/lib/types'

interface HeaderProps {
  cartItems?: Laptop[];
}

export function Header({ cartItems = [] }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-primary p-2">
              <Laptop2 className="h-5 w-5 text-primary-foreground" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold leading-none">LaptopShop</span>
              <span className="text-xs text-muted-foreground">Premium Devices</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Button variant="ghost" className="font-medium">
              Home
            </Button>
            <Button variant="ghost" className="font-medium">
              Products
            </Button>
            <Button variant="ghost" className="font-medium">
              Deals
              <Badge variant="destructive" className="ml-2 px-1.5 py-0 text-xs">
                New
              </Badge>
            </Button>
            <Button variant="ghost" className="font-medium">
              Support
            </Button>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="hidden sm:flex">
              <Search className="h-5 w-5" />
            </Button>
            {/* Cart Button */}
            <div className="relative">
              <Button
                variant="ghost"
                size="icon"
                className="hidden sm:flex relative"
                onClick={() => setCartOpen((open) => !open)}
              >
                <ShoppingCart className="h-5 w-5" />
                {cartItems.length > 0 && (
                  <Badge
                    variant="destructive"
                    className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
                  >
                    {cartItems.length}
                  </Badge>
                )}
              </Button>

              {cartOpen && (
                <CartPopup
                  items={cartItems}
                  onClose={() => setCartOpen(false)}
                />
              )}
            </div>
            <Button variant="ghost" size="icon" className="hidden sm:flex">
              <User className="h-5 w-5" />
            </Button>
            
            
            <Separator orientation="vertical" className="h-6 hidden sm:block" />
            
            <Button 
              variant="ghost" 
              size="icon" 
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t py-4 space-y-2 animate-in slide-in-from-top-2">
            <Button variant="ghost" className="w-full justify-start font-medium">
              Home
            </Button>
            <Button variant="ghost" className="w-full justify-start font-medium">
              Products
            </Button>
            <Button variant="ghost" className="w-full justify-start font-medium">
              Deals
              <Badge variant="destructive" className="ml-2 px-1.5 py-0 text-xs">
                New
              </Badge>
            </Button>
            <Button variant="ghost" className="w-full justify-start font-medium">
              Support
            </Button>
            <Separator className="my-2" />
            <Button variant="ghost" className="w-full justify-start">
              <Search className="mr-2 h-4 w-4" />
              Search
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <ShoppingCart className="mr-2 h-4 w-4" />
              Cart {cartItems.length > 0 && `(${cartItems.length})`}
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <User className="mr-2 h-4 w-4" />
              Account
            </Button>
          </div>
        )}
      </div>
    </header>
  )
}