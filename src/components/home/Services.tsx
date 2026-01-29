'use client'

import { UtensilsCrossed, Truck, ChefHat, CalendarDays } from 'lucide-react'
import Card from '@/components/ui/Card'

export default function Services() {
  const services = [
    {
      icon: UtensilsCrossed,
      title: 'Dine-In',
      description: 'Enjoy our cozy ambiance and exceptional service in our beautifully designed dining space.',
    },
    {
      icon: Truck,
      title: 'Delivery & Takeaway',
      description: 'Fast and reliable delivery service to bring our delicious food right to your doorstep.',
    },
    {
      icon: ChefHat,
      title: 'Catering Services',
      description: 'Professional catering for events, parties, and corporate functions with customizable menus.',
    },
    {
      icon: CalendarDays,
      title: 'Event Planning',
      description: 'Complete event planning services to make your celebrations memorable and stress-free.',
    },
  ]
  
  return (
    <section id="services" className="section">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            <span className="text-white">Our </span>
            <span className="text-accent">Services</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Everything you need for a perfect dining experience
          </p>
        </div>
        
        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <Card
              key={service.title}
              hover
              className="p-6 text-center group"
            >
              {/* Icon */}
              <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <service.icon className="w-8 h-8 text-primary" />
              </div>
              
              {/* Title */}
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              
              {/* Description */}
              <p className="text-sm text-text-muted">
                {service.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
