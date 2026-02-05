'use client'

import Image from 'next/image'

export default function AboutUs() {
  const stats = [
    { value: '10+', label: 'Years Experience' },
    { value: '50+', label: 'Menu Items' },
    { value: '5000+', label: 'Happy Clients' },
  ]
  
  return (
    <section id="about" className="section bg-background-secondary">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000&auto=format&fit=crop"
                alt="About Ceylon Food Corner"
                fill
                className="object-cover"
                unoptimized
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 w-48 h-48 bg-primary/20 rounded-2xl -z-10" />
          </div>
          
          {/* Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              <span className="text-white">About </span>
              <span className="text-accent">Us</span>
            </h2>
            
            <div className="space-y-4 text-text-secondary leading-relaxed">
              <p>
                At Ceylon Food Corner, we believe that food is more than sustenance—it&apos;s
                an experience, a celebration, and a connection to cherished
                moments. Founded with a passion for authentic Sri Lankan cuisine, we bring
                you a diverse menu crafted from the finest ingredients.
              </p>
              <p>
                Our team of expert chefs combines traditional Sri Lankan recipes with
                modern presentation to create dishes that delight your senses.
                Whether it&apos;s a hearty breakfast, a flavorful lunch, or a grand
                celebration, we&apos;re here to make every meal memorable.
              </p>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-10">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl md:text-4xl font-display font-bold text-primary">
                    {stat.value}
                  </div>
                  <div className="text-sm text-text-muted mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
