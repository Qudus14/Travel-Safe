"use client"

import {  Carousel,
  CarouselContent,
  CarouselItem, } from "@/components/ui/carousel"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star, ShoppingCart, ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"
import { useRef, useState, useEffect, useCallback } from "react"
import Link from "next/link"

// Define the Product interface (should match the one in page.tsx)
interface Product {
  asin: string
  product_photo: string
  product_title: string
  product_byline?: string
  product_price: string
  product_original_price?: string
  product_star_rating?: string
  product_num_ratings?: string
  sales_volume?: string
  delivery?: string
  product_badge?: string
  product_url: string
  is_best_seller?: boolean
  is_amazon_choice?: boolean
  is_prime?: boolean
}

// Define the ProductRowProps interface
interface ProductRowProps {
  categoryName: string
  products: Product[]
}

export default function ProductRow({ categoryName, products }: ProductRowProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [showLeftArrow, setShowLeftArrow] = useState(false)
  const [showRightArrow, setShowRightArrow] = useState(false)

  const formatPrice = (price: string | null | undefined) => {
    if (!price) return "Price not available"
    return price
  }
  const formatRating = (rating: string | null | undefined) => {
    if (!rating) return null
    return Number.parseFloat(rating)
  }

  const checkScrollArrows = useCallback(() => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current
      setShowLeftArrow(scrollLeft > 0)
      // Allow a small buffer for floating point inaccuracies
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 5)
    }
  }, [])

  useEffect(() => {
    checkScrollArrows() // Initial check
    const currentRef = scrollContainerRef.current
    currentRef?.addEventListener("scroll", checkScrollArrows)
    window.addEventListener("resize", checkScrollArrows)

    return () => {
      currentRef?.removeEventListener("scroll", checkScrollArrows)
      window.removeEventListener("resize", checkScrollArrows)
    }
  }, [checkScrollArrows])

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      // Get the width of a single card including its right margin (space-x-4 = 16px)
      const firstCard = scrollContainerRef.current.querySelector(".flex-none") as HTMLElement
      const cardWidth = firstCard ? firstCard.offsetWidth + 16 : 0 // 16px for space-x-4

      if (cardWidth === 0) return // Prevent scrolling if card width isn't determined

      const currentScrollLeft = scrollContainerRef.current.scrollLeft
      let targetScrollLeft = currentScrollLeft

      if (direction === "left") {
        targetScrollLeft = Math.max(0, currentScrollLeft - cardWidth)
      } else {
        targetScrollLeft = Math.min(
          scrollContainerRef.current.scrollWidth - scrollContainerRef.current.clientWidth,
          currentScrollLeft + cardWidth,
        )
      }

      scrollContainerRef.current.scrollTo({
        left: targetScrollLeft,
        behavior: "smooth",
      })
    }
  }

  if (!products || products.length === 0) {
    return (
      <div className="text-center py-6">
        <ShoppingCart className="h-10 w-10 text-gray-400 mx-auto mb-3" />
        <p className="text-gray-600">No products available for {categoryName}</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">{categoryName}</h2>
       <Carousel className="w-full relative">
      <CarouselContent className="-ml-1">
          {products.slice(0, 20).map((product, index) => (
            <CarouselItem key={index} className="pl-4 basis-1/2 md:basis-1/2 lg:basis-1/4">
            <div className="">
            <Card 
              key={product.asin || index}
              className="flex-none lg:w-full h-[450px] md:h-[570px] lg:h-[550px] w-full overflow-hidden snap-center flex flex-col"
            >
              <div className="aspect-square relative bg-gray-100">
                {product.product_photo ? (
                  <Image
                    src={product.product_photo || "/placeholder.svg"}
                    alt={product.product_title}
                    width={200}
                    height={200}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.src = "/placeholder.svg?height=200&width=200"
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <ShoppingCart className="h-12 w-12 text-gray-400" />
                  </div>
                )}
                {/* Product badges */}
                {/* <div className="absolute top-2 left-2 flex flex-col gap-1">
                  {product.is_best_seller && (
                    <Badge variant="destructive" className="text-xs">
                      <Award className="h-3 w-3 mr-1" />
                      Best Seller
                    </Badge>
                  )}
                  {product.is_amazon_choice && (
                    <Badge variant="default" className="text-xs bg-orange-500">
                      <Crown className="h-3 w-3 mr-1" />
                      Choice
                    </Badge>
                  )}
                  {product.is_prime && (
                    <Badge variant="secondary" className="text-xs">
                      <Truck className="h-3 w-3 mr-1" />
                      Prime
                    </Badge>
                  )}
                </div> */}
              </div>
              <CardContent className="p-4 flex flex-col flex-grow">
                <h3 className="font-semibold text-sm line-clamp-2 mb-2 flex-grow">{product.product_title}</h3>
                {product.product_byline && <p className="text-xs text-gray-500 mb-1">{product.product_byline}</p>}
                <div className="flex items-center justify-between mb-1">
                  <div className="flex flex-col">
                    <span className="text-lg font-bold text-green-600">{formatPrice(product.product_price)}</span>
                    {product.product_original_price && (
                      <span className="text-sm text-gray-500 line-through">{product.product_original_price}</span>
                    )}
                  </div>
                  {formatRating(product.product_star_rating) && (
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm text-gray-600">{formatRating(product.product_star_rating)}</span>
                      <span className="text-xs text-gray-500">({product.product_num_ratings})</span>
                    </div>
                  )}
                </div>
                {product.sales_volume && <p className="text-xs text-gray-600 mb-2">{product.sales_volume}</p>}
                {product.delivery && <p className="text-xs text-green-600 mb-1">{product.delivery}</p>}
                {/* {product.product_badge && (
                  <Badge variant="outline" className="text-xs mb-2">
                    {product.product_badge}
                  </Badge>
                )} */}
                <Link href={`/car-rental/${product.product_title}`} passHref>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full bg-transparent mt-auto"
                >
                  View on Amazon
                </Button>
                </Link>
              </CardContent>
            </Card>
            </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        {showLeftArrow && (
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white z-10 rounded-full shadow-md flex"
            onClick={() => scroll("right")}
            aria-label="Scroll right"
          >
            <ChevronRight className="h-6 w-6" />
          </Button>
        )}
        {showRightArrow && (
          <Button
            variant="ghost"
            size="icon"
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white z-10 rounded-full shadow-md flex"
            onClick={() => scroll("left")}
            aria-label="Scroll left"
          >
            <ChevronLeft className="h-6 w-6" />
          </Button>
        )}
               
      </Carousel>
    </div>
  )
}

