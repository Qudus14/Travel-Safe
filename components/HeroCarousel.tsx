"use client";

import * as React from "react";
import Autoplay from "embla-carousel-autoplay"; // Optional: for auto-sliding
import { motion } from "framer-motion";
import { NavPublic } from "./nav-ui/nav-public";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

const carouselSlides = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1581229553379-4136ac065921?auto=format&fit=crop&q=80&w=1400",
    title: "Discover Paradise",
    subtitle: "Book your dream tropical getaway",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1713959989861-2425c95e9777?auto=format&fit=crop&q=80&w=1400",
    title: "Mountain Adventures",
    subtitle: "Experience breathtaking landscapes",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1513563326940-e76e4641069e?auto=format&fit=crop&q=80&w=1400",
    title: "City Escapes",
    subtitle: "Explore vibrant urban destinations",
  },
];

export function HeroCarousel() {
  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  );

  return (
    <section className="relative w-full overflow-hidden">
      <Carousel
        plugins={[plugin.current]}
        opts={{
          loop: true,
          align: "start",
        }}
        className="w-full"
      >
        <CarouselContent className="ml-0">
          {carouselSlides.map((slide) => (
            <CarouselItem
              key={slide.id}
              className="pl-0 relative h-[600px] md:h-[750px]"
            >
              {/* Background Image with Overlay */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000"
                style={{ backgroundImage: `url(${slide.image})` }}
              >
                <div className="absolute inset-0 bg-black/40" />
              </div>

              {/* Slide Content (Text/Description) */}
              <div className="relative h-full flex flex-col items-center justify-center text-center px-4 z-10">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                >
                  <h1 className="text-4xl md:text-7xl font-bold text-white mb-4 drop-shadow-md">
                    {slide.title}
                  </h1>
                  <p className="text-lg md:text-2xl text-white/90 max-w-2xl mx-auto drop-shadow-sm">
                    {slide.subtitle}
                  </p>
                </motion.div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      {/* Search Card - Positioned Overlapping the Carousel */}
      <div className="absolute bottom-10 left-0 right-0 z-20 px-4">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="max-w-6xl mx-auto bg-white rounded-3xl shadow-2xl p-6 md:p-8"
        >
          <NavPublic />
        </motion.div>
      </div>
    </section>
  );
}
