'use client'

import { Laptop } from '@/lib/types'
import { LaptopCard } from './Laptop-card'
import useSWR from 'swr'
import { useState } from 'react'
import { useCopilotAction, useCopilotReadable } from '@copilotkit/react-core'
import { RecommendationTable } from './RecommendationTable'
import { Button } from '@/components/ui/button'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { AlertCircle, Grid3x3, Loader2 } from 'lucide-react'

interface LaptopsResponse {
    data: Laptop[]
    total: number
    page?: number
    limit?: number
}

const fetcher = (url: string) => fetch(url).then((res) => res.json())

interface LaptopGridProps {
  cart: Laptop[]
  setCart: React.Dispatch<React.SetStateAction<Laptop[]>>
}

export function LaptopGrid({ cart, setCart }: LaptopGridProps) {
    const [recommendedLaptopIds, setRecommendedLaptopIds] = useState<string[]>([])
    const [recommendationReason, setRecommendationReason] = useState<string>('')
  
    const { data: response, error, isLoading } = useSWR<LaptopsResponse>(
      'http://localhost:3009/laptops',
      fetcher
    )
  
    const laptops = response?.data || []
  
    // Make laptop data available to CopilotKit
    useCopilotReadable({
      description: 'Available laptops in the store',
      value: laptops,
    })

    // Make cart data available to CopilotKit
    useCopilotReadable({
      description: 'Current shopping cart with laptop IDs',
      value: cart,
    })
  
    // Register action to receive recommendations from the agent
    useCopilotAction({
      name: 'showRecommendations',
      description: 'Display recommended laptops to the user in a comparison table. Use this after finding suitable laptops with searchLaptops. Only provide the laptop IDs and a brief reason.',
      parameters: [
        {
            name: 'laptopIds',
            type: 'string[]',
            description: 'Array of 2-4 laptop IDs to recommend (get these from searchLaptops results)',
            required: true,
          },
          {
            name: 'reason',
            type: 'string',
            description: 'Brief explanation (1-2 sentences) of why these laptops are recommended based on the customer requirements',
            required: true,
          },
      ],
      handler: async ({ laptopIds, reason }) => {
        console.log('ids: ', laptopIds);
        console.log('reason: ', reason);
        
        setRecommendedLaptopIds(laptopIds)
        setRecommendationReason(reason || '')
      },
    })

    useCopilotAction({
        name: 'addToCart',
        description: 'Add a laptop to the shopping cart. Use this when the user wants to purchase or add a laptop to their cart.',
        parameters: [
          {
            name: 'laptop',
            type: 'object',
            description: 'The complete laptop object to add to cart',
            required: true,
          },
        ],
        renderAndWaitForResponse: ({ args, status, respond }) => {
          const laptop = args.laptop as Laptop
          
          if (!laptop) {
            return <div className="text-destructive">Laptop not found</div>
          }
  
          if (laptop.availability === 'out-of-stock') {
            return (
              <div className="text-destructive">
                Sorry, {laptop.brand} {laptop.model} is currently out of stock.
              </div>
            )
          }
  
          const isExecuting = status === 'executing'
  
          return (
            <Card className="p-4">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <img
                    src={laptop.image || '/placeholder.svg'}
                    alt={`${laptop.brand} ${laptop.model}`}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h4 className="font-semibold">{laptop.brand} {laptop.model}</h4>
                    <p className="text-sm text-muted-foreground">€{laptop.price.toLocaleString()}</p>
                    <p className="text-sm font-medium mt-2">Add this laptop to your cart?</p>
                  </div>
                </div>
                
                {isExecuting && (
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={() => {
                        setCart(prev => [...prev, laptop])
                        respond?.({ 
                          approved: true,
                          message: `Added ${laptop.brand} ${laptop.model} to your cart!`
                        })
                      }}
                    >
                      Yes, Add to Cart
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => respond?.({ approved: false })}
                    >
                      No, Cancel
                    </Button>
                  </div>
                )}
                
                {status === 'complete' && (
                  <div className="text-green-600 dark:text-green-400 text-sm font-medium">
                    ✓ Added to cart successfully!
                  </div>
                )}
              </div>
            </Card>
          )
        },
      })
  

  
    if (isLoading) {
      return (
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="text-muted-foreground">Loading laptops...</p>
          </div>
        </div>
      )
    }
  
    if (error) {
      return (
        <div className="container mx-auto px-4 py-8">
          <Card className="border-destructive/50 bg-destructive/10">
            <CardHeader className="text-center">
              <div className="mx-auto rounded-full bg-destructive/20 p-3 w-fit mb-4">
                <AlertCircle className="h-6 w-6 text-destructive" />
              </div>
              <CardTitle className="text-destructive">Failed to Load Laptops</CardTitle>
              <CardDescription>
                Please try again later or contact support if the problem persists.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      )
    }
  
    if (!laptops || laptops.length === 0) {
      return (
        <div className="container mx-auto px-4 py-8">
          <Card>
            <CardHeader className="text-center">
              <CardTitle>No Laptops Available</CardTitle>
              <CardDescription>
                Check back later for new products.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      )
    }
  
    // Show recommendation table if there are recommendations
    if (recommendedLaptopIds.length > 0) {
      const recommendedLaptops = laptops.filter(laptop => 
        recommendedLaptopIds.includes(laptop.id)
      )
  
      return (
        <div className="container mx-auto px-4 py-8">
          <div className="space-y-6">
            <RecommendationTable 
              laptops={recommendedLaptops} 
              reason={recommendationReason}
            />
            
            <div className="flex justify-center">
              <Button
                variant="outline"
                onClick={() => setRecommendedLaptopIds([])}
                size="lg"
              >
                <Grid3x3 className="mr-2 h-4 w-4" />
                View All Laptops
              </Button>
            </div>
          </div>
        </div>
      )
    }
  
    // Show regular grid when no recommendations
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          {/* Header Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold tracking-tight">Our Laptops</h1>
                <p className="text-muted-foreground mt-1">
                  Discover the perfect laptop for your needs
                </p>
              </div>
              <div className="flex items-center gap-3">
                {cart.length > 0 && (
                  <Badge variant="default" className="text-sm px-3 py-1">
                    {cart.length} in Cart
                  </Badge>
                )}
                <Badge variant="secondary" className="text-sm px-3 py-1">
                  {laptops.length} Products
                </Badge>
              </div>
            </div>
            <Separator />
          </div>

          {/* Laptop Grid */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {laptops.map((laptop) => (
              <LaptopCard key={laptop.id} laptop={laptop} />
            ))}
          </div>
        </div>
      </div>
    )
}