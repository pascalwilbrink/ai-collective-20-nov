'use client'

import { Laptop } from '@/lib/types'
import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'

interface CartPopupProps {
  items: Laptop[]
  onClose: () => void
}

export function CartPopup({ items, onClose }: CartPopupProps) {
  const ref = useRef<HTMLDivElement>(null)

  // Close when clicking outside
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose()
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [onClose])

  return (
    <div
      ref={ref}
      className="absolute right-0 mt-3 w-80 rounded-xl border bg-background shadow-xl p-4 animate-in fade-in slide-in-from-top-2 z-50"
    >
      <h3 className="text-lg font-semibold mb-3">Your Cart</h3>


      {items.length === 0 ? (
        <p className="text-sm text-muted-foreground">Your cart is empty.</p>
      ) : (
        <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
          {items.map((item) => (
            <div key={item.id} className="flex gap-3">
              <img
                src={item.image}
                alt={item.model}
                width={60}
                height={60}
                className="rounded-md object-cover"
              />
              <div className="flex flex-col justify-between">
                <p className="font-medium leading-tight">
                  {item.brand} {item.model}
                </p>
                <p className="text-sm text-muted-foreground">${item.price}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      <Button className="w-full mt-4">Go to Cart</Button>
    </div>
  )
}