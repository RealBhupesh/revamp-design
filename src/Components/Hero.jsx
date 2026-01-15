import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'

const Hero = () => {
  const slides = [
    {
      image: assets.hero_img,
      eyebrow: 'Premium Corporate Gifting',
      title: 'Gift With Intent',
      description: 'Curated merchandise and luxury gifting experiences that elevate brand presence.',
      cta: 'Explore Collection',
    },
    {
      image: assets.hero_img2,
      eyebrow: 'Corporate Essentials',
      title: 'Modern Work Kits',
      description: 'Refined gift sets designed for teams, events, and executive moments.',
      cta: 'Shop Essentials',
    },
    {
      image: assets.hero_img3,
      eyebrow: 'Limited Drop',
      title: 'Signature Editions',
      description: 'Premium materials, minimalist detailing, and memorable unboxing.',
      cta: 'Discover Now',
    },
  ]

  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length)
    }, 6000)

    return () => clearInterval(interval)
  }, [])

  const activeSlide = slides[currentIndex]

  return (
    <section className="full-bleed relative overflow-hidden bg-brand-black text-brand-white">
      <div className="absolute inset-0">
        <img
          src={activeSlide.image}
          alt={activeSlide.title}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/45" />
      </div>

      <div className="relative min-h-[75vh] lg:min-h-[calc(100vh-108px)] flex items-end">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 w-full pb-12 sm:pb-16">
          <p className="text-caption text-white/70">{activeSlide.eyebrow}</p>
          <h1 className="text-hero-display mt-4 max-w-3xl">{activeSlide.title}</h1>
          <p className="mt-6 max-w-xl text-base sm:text-lg text-white/80">
            {activeSlide.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/collection"
              className="bg-accent text-brand-black px-6 py-3 text-button hover:bg-accent-hover transition"
            >
              {activeSlide.cta}
            </Link>
            <Link
              to="/contact"
              className="border border-white/60 px-6 py-3 text-button text-white hover:border-white transition"
            >
              Start a Project
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 right-6 flex items-center gap-2">
        {slides.map((_, index) => (
          <button
            key={`hero-dot-${index}`}
            type="button"
            onClick={() => setCurrentIndex(index)}
            className={`h-1.5 w-10 transition-all ${
              index === currentIndex ? 'bg-white' : 'bg-white/30'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}

export default Hero
