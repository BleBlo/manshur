"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Mail,
  MessageSquare,
  MapPin,
  Clock,
  Send,
  Twitter,
  Github,
} from "lucide-react";

const contactMethods = [
  {
    icon: Mail,
    title: "Founder Direct",
    description: "Reach the founder directly",
    contact: "saif@6265labs.com",
    href: "mailto:saif@6265labs.com",
  },
  {
    icon: MessageSquare,
    title: "General Inquiries",
    description: "Support and questions",
    contact: "hello@manshur.com",
    href: "mailto:hello@manshur.com",
  },
  {
    icon: Twitter,
    title: "Twitter",
    description: "Follow us for updates",
    contact: "@manshur_markets",
    href: "https://twitter.com/manshur_markets",
  },
];

const offices = [
  {
    city: "Abu Dhabi",
    address: "Hub71, Al Khatem Tower, ADGM Square",
    country: "United Arab Emirates",
    type: "Headquarters (Planned)",
  },
  {
    city: "Madison, WI",
    address: "University of Wisconsin",
    country: "United States",
    type: "Development",
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log(formData);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 bg-background">
        <div className="container mx-auto px-4 py-12">
          <div className="mb-8 sm:mb-12">
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">Contact Us</h1>
            <p className="text-muted-foreground">
              Have a question or need help? We&apos;re here for you.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="p-4 sm:p-6 border-border/30 bg-card">
                <h2 className="text-lg sm:text-xl font-semibold text-foreground mb-6">Send us a message</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Name</label>
                      <Input
                        type="text"
                        placeholder="Your name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        className="bg-white/5 border-border/30 h-11"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Email</label>
                      <Input
                        type="email"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        className="bg-white/5 border-border/30 h-11"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Subject</label>
                    <Input
                      type="text"
                      placeholder="How can we help?"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      required
                      className="bg-white/5 border-border/30"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Message</label>
                    <textarea
                      placeholder="Tell us more about your inquiry..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                      rows={6}
                      className="w-full p-3 rounded-lg border border-border/30 bg-white/5 resize-none focus:outline-none focus:ring-1 focus:ring-white/30 placeholder:text-muted-foreground"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full h-12 bg-white text-black hover:bg-white/90 font-medium"
                  >
                    <Send className="h-4 w-4 mr-2" />
                    Send Message
                  </Button>
                </form>
              </Card>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              {/* Contact Methods */}
              {contactMethods.map((method) => (
                <Card
                  key={method.title}
                  className="p-4 border-border/30 bg-card hover:border-border/50 transition-colors"
                >
                  <a href={method.href} className="flex items-start gap-4">
                    <div className="p-2 rounded-lg bg-white/10">
                      <method.icon className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground">{method.title}</h3>
                      <p className="text-sm text-muted-foreground">{method.description}</p>
                      <p className="text-sm text-white mt-1">{method.contact}</p>
                    </div>
                  </a>
                </Card>
              ))}

              {/* Response Time */}
              <Card className="p-4 border-border/30 bg-card">
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-white/10">
                    <Clock className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">Response Time</h3>
                    <p className="text-sm text-muted-foreground">
                      We typically respond within 2 hours during business hours.
                    </p>
                  </div>
                </div>
              </Card>

              {/* Offices */}
              <Card className="p-4 border-border/30 bg-card">
                <h3 className="font-medium text-foreground mb-4 flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  Our Offices
                </h3>
                <div className="space-y-4">
                  {offices.map((office) => (
                    <div key={office.city} className="border-l-2 border-border/30 pl-4">
                      <p className="text-sm font-medium text-white">{office.city}</p>
                      <p className="text-xs text-muted-foreground">{office.type}</p>
                      <p className="text-sm text-muted-foreground mt-1">{office.address}</p>
                      <p className="text-sm text-muted-foreground">{office.country}</p>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Social Links */}
              <Card className="p-4 border-border/30 bg-card">
                <h3 className="font-medium text-foreground mb-4">Follow Us</h3>
                <div className="flex gap-3">
                  <a
                    href="https://twitter.com/manshur_markets"
                    className="p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                  >
                    <Twitter className="h-5 w-5 text-white" />
                  </a>
                  <a
                    href="https://github.com/6265labs"
                    className="p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                  >
                    <Github className="h-5 w-5 text-white" />
                  </a>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
