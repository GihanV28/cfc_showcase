'use client'

import { useState } from 'react'
import { MapPin, Phone, Mail } from 'lucide-react'
import { toast } from 'sonner'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Input'
import Card from '@/components/ui/Card'
import { useLocationStore } from '@/lib/stores/locationStore'

// Location-specific addresses
const locationAddresses: Record<string, string> = {
  'ceylon-restaurant': 'Ceylon Restaurant, Sea side, Village 06,\nDistrict 04. Sihanoukville, Sihanouk province',
  'ceylon-outlet': 'Ceylon Outlet, B05, Lek muoy, Sangkat 1,\nPreah Sihanouk, Cambodia',
}

export default function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const { selectedLocation } = useLocationStore()

  // Get the address based on selected location
  const getLocationAddress = () => {
    if (selectedLocation?.slug && locationAddresses[selectedLocation.slug]) {
      return locationAddresses[selectedLocation.slug]
    }
    // Default address if no location selected
    return 'Ceylon Food Corner\nSihanoukville, Cambodia'
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error('Failed to send message')
      }

      toast.success('Message sent successfully!')
      setFormData({ name: '', email: '', message: '' })
    } catch (error) {
      toast.error('Failed to send message. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const contactInfo = [
    {
      icon: MapPin,
      label: 'Location',
      value: getLocationAddress(),
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+855 95 386 475',
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'info.cfc@ceylongrp.com',
    },
  ]
  
  return (
    <section id="contact" className="section">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            <span className="text-white">Contact </span>
            <span className="text-accent">Us</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            We&apos;d love to hear from you
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <div className="space-y-6 mb-8">
              {contactInfo.map((info) => (
                <div key={info.label} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <info.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium text-white mb-1">{info.label}</h3>
                    <p className="text-text-muted whitespace-pre-line">{info.value}</p>
                  </div>
                </div>
              ))}
            </div>
            
          </div>
          
          {/* Contact Form */}
          <Card className="p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <Input
                label="Your Name"
                id="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
              
              <Input
                label="Your Email"
                id="email"
                type="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
              
              <Textarea
                label="Your Message"
                id="message"
                placeholder="Your Message"
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
              />
              
              <Button
                type="submit"
                variant="accent"
                className="w-full"
                isLoading={isSubmitting}
              >
                Send Message
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  )
}
