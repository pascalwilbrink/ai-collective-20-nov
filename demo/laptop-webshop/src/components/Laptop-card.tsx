import { Battery, Cpu, HardDrive, MemoryStick, Monitor, Star, Zap, TrendingUp, ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

import { Laptop } from '@/lib/types'
import { cn } from '@/lib/utils'

interface LaptopCardProps {
  laptop: Laptop
}

export function LaptopCard({ laptop }: LaptopCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  
  const discountPercent = laptop.originalPrice
    ? Math.round(((laptop.originalPrice - laptop.price) / laptop.originalPrice) * 100)
    : 0

  const getAvailabilityBadge = (availability?: string) => {
    switch (availability) {
      case 'out-of-stock':
        return <Badge variant="destructive">Out of Stock</Badge>
      case 'low-stock':
        return <Badge variant="default" className="bg-orange-500 hover:bg-orange-600 animate-pulse">Only Few Left!</Badge>
      default:
        return <Badge variant="default" className="bg-green-500 hover:bg-green-600">In Stock</Badge>
    }
  }

  return (
    <Card className="group relative overflow-hidden transition-all duration-300 hover:shadow-xl">
      {/* Image Section */}
      <div className="relative aspect-[4/3] overflow-hidden bg-muted m-4 rounded-lg">
        <img
          src={laptop.image || '/placeholder.svg'}
          alt={`${laptop.brand} ${laptop.model}`}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* Badges Overlay */}
        <div className="absolute inset-0 p-3">
          <div className="flex items-start justify-between">
            <div className="flex flex-col gap-2">
              {discountPercent > 0 && (
                <Badge variant="destructive" className="bg-red-500 hover:bg-red-600 shadow-lg">
                  <TrendingUp className="mr-1 h-3 w-3" />
                  {discountPercent}% OFF
                </Badge>
              )}
              {getAvailabilityBadge(laptop.availability)}
            </div>
            
            {/* Rating Badge */}
            <Badge variant="secondary" className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm shadow-lg">
              <Star className="mr-1 h-3 w-3 fill-yellow-400 text-yellow-400" />
              {laptop.ratings.overall.toFixed(1)}
            </Badge>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <CardHeader className="space-y-2 pb-4">
        <Badge variant="outline" className="w-fit text-xs font-semibold">
          {laptop.brand}
        </Badge>
        <h3 className="text-lg font-bold leading-tight line-clamp-2 group-hover:text-primary transition-colors">
          {laptop.model}
        </h3>
        <p className="text-sm text-muted-foreground">
          {laptop.ratings.reviewCount} verified reviews
        </p>
      </CardHeader>

      <CardContent className="space-y-4 pb-4">
        {/* Expandable Specs Section */}
        <div className="space-y-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full justify-between"
          >
            <span className="text-xs font-semibold">
              {isExpanded ? 'Hide' : 'View'} Specifications
            </span>
            <ChevronDown 
              className={cn(
                "h-4 w-4 transition-transform duration-300",
                isExpanded && "rotate-180"
              )}
            />
          </Button>

          {/* Expandable Content */}
          {isExpanded && (
            <div className="space-y-3 animate-in slide-in-from-top-2 duration-300">
              {/* Specs Grid */}
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center gap-2 rounded-lg border bg-card p-2">
                  <div className="rounded-md bg-primary/10 p-1.5">
                    <Cpu className="h-3.5 w-3.5 text-primary" />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[10px] font-medium text-muted-foreground uppercase">CPU</span>
                    <span className="text-xs font-semibold truncate">
                      {laptop.processor.split(' ').slice(0, 3).join(' ')}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 rounded-lg border bg-card p-2">
                  <div className="rounded-md bg-purple-500/10 p-1.5">
                    <MemoryStick className="h-3.5 w-3.5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-medium text-muted-foreground uppercase">RAM</span>
                    <span className="text-xs font-semibold">{laptop.ram}GB</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 rounded-lg border bg-card p-2">
                  <div className="rounded-md bg-emerald-500/10 p-1.5">
                    <HardDrive className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-medium text-muted-foreground uppercase">Storage</span>
                    <span className="text-xs font-semibold">{laptop.storage}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 rounded-lg border bg-card p-2">
                  <div className="rounded-md bg-amber-500/10 p-1.5">
                    <Battery className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-medium text-muted-foreground uppercase">Battery</span>
                    <span className="text-xs font-semibold">{laptop.battery}hrs</span>
                  </div>
                </div>
              </div>

              {/* GPU Badge */}
              {laptop.gpu && (
                <div className="flex items-center gap-2 rounded-lg border border-violet-200 dark:border-violet-800 bg-violet-50 dark:bg-violet-950/30 px-3 py-2">
                  <Zap className="h-4 w-4 text-violet-600 dark:text-violet-400" />
                  <span className="text-xs font-semibold text-violet-900 dark:text-violet-100 truncate">
                    {laptop.gpu}
                  </span>
                </div>
              )}

              {/* Display Info */}
              {laptop.display && (
                <div className="flex items-center gap-2 text-xs text-muted-foreground bg-muted rounded-lg px-3 py-2">
                  <Monitor className="h-3.5 w-3.5" />
                  <span className="truncate font-medium">{laptop.display}</span>
                </div>
              )}
            </div>
          )}
        </div>

        <Separator />

        {/* Price Section */}
        <div className="space-y-1">
          <p className="text-sm text-muted-foreground line-through h-5">
            {laptop.originalPrice ? `€${laptop.originalPrice.toLocaleString()}` : '\u00A0'}
          </p>
          <p className="text-3xl font-bold">
            €{laptop.price.toLocaleString()}
          </p>
        </div>
      </CardContent>

      <CardFooter>
        <Button 
          className="w-full"
          size="lg"
          disabled={laptop.availability === 'out-of-stock'}
          variant={laptop.availability === 'out-of-stock' ? 'secondary' : 'default'}
        >
          {laptop.availability === 'out-of-stock' ? 'Out of Stock' : 'View Details'}
        </Button>
      </CardFooter>
    </Card>
  )
}