import React from 'react'
import { Link } from 'react-router-dom'

const CategoryShowcase = () => {
  const categories = [
    {
      id: 1,
      title: 'Executive Apparel',
      subtitle: 'Tailored uniforms, premium fabrics.',
      link: '/collection',
      image:
        'https://images.unsplash.com/photo-1503342394128-c104d54dba01?w=1200&h=1500&fit=crop',
    },
    {
      id: 2,
      title: 'Tech & Accessories',
      subtitle: 'Modern tools for modern teams.',
      link: '/category/tech-gadgets',
      image:
        'https://images.unsplash.com/photo-1523475472560-d2df97ec485c?w=1200&h=1500&fit=crop',
    },
    {
      id: 3,
      title: 'Lifestyle Sets',
      subtitle: 'Curated experiences, unforgettable gifting.',
      link: '/category/lifestyle',
      image:
        'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&h=1500&fit=crop',
    },
  ]

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-caption text-text-tertiary">Categories</p>
            <h2 className="text-h2 font-semibold mt-3">Explore the Edit</h2>
          </div>
          <Link
            to="/collection"
            className="text-button text-text-secondary hover:text-text-primary transition"
          >
            View All
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={category.link}
              className="group relative overflow-hidden border border-border-light bg-brand-cream"
            >
              <div className="absolute inset-0 image-zoom">
                <img
                  src={category.image}
                  alt={category.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-black/30 transition group-hover:bg-black/40" />
              </div>
              <div className="relative min-h-[360px] flex flex-col justify-end p-6">
                <p className="text-caption text-white/70">Collection</p>
                <h3 className="text-2xl font-semibold text-white mt-2">{category.title}</h3>
                <p className="text-sm text-white/80 mt-2">{category.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CategoryShowcase
