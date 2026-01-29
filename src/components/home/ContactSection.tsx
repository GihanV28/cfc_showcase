'use client'

import { useState } from 'react'
import { MapPin, Phone, Mail, Send } from 'lucide-react'
import { toast } from 'sonner'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Input'
import Card from '@/components/ui/Card'

export default function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  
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
      value: '123 Culinary Street, Food District\nGourmet City, FC 12345',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+1 (234) 567-8900',
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'hello@xeono.com',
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
            
            {/* Telegram Button */}
            <Button
              variant="primary"
              className="w-full sm:w-auto"
              onClick={() => window.open('https://t.me/ceylon_food_corner', '_blank')}
            >
              <Send className="w-5 h-5" />
              Connect with us on Telegram
            </Button>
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
