'use client'

import { Laptop } from '@/lib/types'
import { Check, X, Info } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Separator } from '@/components/ui/separator'

interface RecommendationTableProps {
  laptops: Laptop[]
  reason?: string
}

export function RecommendationTable({ laptops, reason }: RecommendationTableProps) {
  if (laptops.length === 0) return null

  const features = [
    { key: 'price', label: 'Price', format: (laptop: Laptop) => `€${laptop.price.toLocaleString()}` },
    { key: 'processor', label: 'Processor', format: (laptop: Laptop) => laptop.processor },
    { key: 'ram', label: 'RAM', format: (laptop: Laptop) => `${laptop.ram}GB` },
    { key: 'storage', label: 'Storage', format: (laptop: Laptop) => laptop.storage },
    { key: 'battery', label: 'Battery', format: (laptop: Laptop) => `${laptop.battery}hrs` },
    { key: 'weight', label: 'Weight', format: (laptop: Laptop) => `${laptop.weight}kg` },
    { key: 'gpu', label: 'GPU', format: (laptop: Laptop) => laptop.gpu || 'Integrated' },
    { key: 'display', label: 'Display', format: (laptop: Laptop) => laptop.display || 'N/A' },
    { key: 'rating', label: 'Rating', format: (laptop: Laptop) => `${laptop.ratings.overall}/5 ⭐` },
  ]

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-start gap-3">
            <div className="rounded-full bg-primary/10 p-2">
              <Info className="h-5 w-5 text-primary" />
            </div>
            <div className="flex-1">
              <CardTitle className="text-2xl">Recommended Laptops</CardTitle>
              {reason && (
                <CardDescription className="mt-2 text-base">
                  {reason}
                </CardDescription>
              )}
            </div>
          </div>
        </CardHeader>

        <CardContent>
          {/* Mobile View - Cards */}
          <div className="lg:hidden space-y-4">
            {laptops.map((laptop) => (
              <Card key={laptop.id} className="overflow-hidden">
                <div className="relative h-48">
                  <img
                    src={laptop.image}
                    alt={`${laptop.brand} ${laptop.model}`}
                    className="w-full h-full object-cover"
                  />
                  {laptop.availability === 'in-stock' && (
                    <Badge className="absolute top-2 right-2 bg-green-500 hover:bg-green-600">
                      In Stock
                    </Badge>
                  )}
                </div>
                <CardContent className="p-4">
                  <div className="space-y-2 mb-4">
                    <Badge variant="outline" className="text-xs">
                      {laptop.brand}
                    </Badge>
                    <h3 className="font-bold text-lg">
                      {laptop.model}
                    </h3>
                  </div>
                  
                  <Separator className="my-4" />
                  
                  <div className="space-y-2 text-sm">
                    {features.map((feature) => (
                      <div key={feature.key} className="flex justify-between py-1">
                        <span className="text-muted-foreground font-medium">{feature.label}</span>
                        <span className="font-semibold">{feature.format(laptop)}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Button className="w-full mt-4" size="lg">
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Desktop View - Table */}
          <div className="hidden lg:block">
            <div className="rounded-lg border">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="font-semibold w-[150px]">Feature</TableHead>
                    {laptops.map((laptop) => (
                      <TableHead key={laptop.id} className="text-center min-w-[220px]">
                        <div className="space-y-3 py-2">
                          <div className="relative h-32 rounded-lg overflow-hidden bg-muted">
                            <img
                              src={laptop.image}
                              alt={`${laptop.brand} ${laptop.model}`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="space-y-1">
                            <Badge variant="outline" className="text-xs">
                              {laptop.brand}
                            </Badge>
                            <p className="font-semibold text-sm leading-tight">
                              {laptop.model}
                            </p>
                            {laptop.availability === 'in-stock' && (
                              <Badge className="bg-green-500 hover:bg-green-600 text-xs">
                                In Stock
                              </Badge>
                            )}
                          </div>
                        </div>
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {features.map((feature, idx) => (
                    <TableRow key={feature.key} className={idx % 2 === 0 ? 'bg-muted/30' : ''}>
                      <TableCell className="font-medium text-muted-foreground">
                        {feature.label}
                      </TableCell>
                      {laptops.map((laptop) => (
                        <TableCell key={laptop.id} className="text-center font-medium">
                          {feature.format(laptop)}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                  
                  <TableRow className="bg-muted/30">
                    <TableCell className="font-medium text-muted-foreground align-top">
                      Pros
                    </TableCell>
                    {laptops.map((laptop) => (
                      <TableCell key={laptop.id} className="align-top">
                        <ul className="text-sm space-y-2">
                          {laptop.pros?.slice(0, 3).map((pro, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <Check className="w-4 h-4 text-green-600 dark:text-green-400 shrink-0 mt-0.5" />
                              <span className="text-left">{pro}</span>
                            </li>
                          ))}
                        </ul>
                      </TableCell>
                    ))}
                  </TableRow>
                  
                  <TableRow>
                    <TableCell className="font-medium text-muted-foreground align-top">
                      Cons
                    </TableCell>
                    {laptops.map((laptop) => (
                      <TableCell key={laptop.id} className="align-top">
                        <ul className="text-sm space-y-2">
                          {laptop.cons?.slice(0, 3).map((con, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <X className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                              <span className="text-left">{con}</span>
                            </li>
                          ))}
                        </ul>
                      </TableCell>
                    ))}
                  </TableRow>
                  
                  <TableRow className="bg-muted/30">
                    <TableCell></TableCell>
                    {laptops.map((laptop) => (
                      <TableCell key={laptop.id}>
                        <Button className="w-full" size="lg">
                          View Details
                        </Button>
                      </TableCell>
                    ))}
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}