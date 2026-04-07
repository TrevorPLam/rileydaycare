import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  MapPin, 
  Phone, 
  Clock,
  Mail,
  Send,
  ArrowRight
} from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Riley Day Care in Dallas, TX. Schedule a tour, inquire about enrollment, or call us at (972) 286-0357. We're here to help!",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4">Get In Touch</Badge>
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">Contact Us</h1>
            <p className="text-lg text-muted-foreground">
              We&apos;d love to hear from you! Whether you&apos;re ready to schedule a tour, 
              have questions about our programs, or want to learn more about enrollment, 
              we&apos;re here to help.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 -mt-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-6">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold mb-1">Phone</h3>
                <a href="tel:+19722860357" className="text-sm text-muted-foreground hover:text-primary">
                  (972) 286-0357
                </a>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold mb-1">Email</h3>
                <a href="mailto:info@rileydaycare.com" className="text-sm text-muted-foreground hover:text-primary">
                  info@rileydaycare.com
                </a>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold mb-1">Address</h3>
                <p className="text-sm text-muted-foreground">
                  1509 Haymarket Rd<br />
                  Dallas, TX 75253
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold mb-1">Hours</h3>
                <p className="text-sm text-muted-foreground">
                  Mon-Fri: 6:30 AM - 6:30 PM<br />
                  Sat-Sun: Closed
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Form & Map Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-bold mb-2">Send Us a Message</h2>
              <p className="text-muted-foreground mb-6">
                Fill out the form below and we&apos;ll get back to you within 24 hours.
              </p>
              <form className="space-y-6" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input 
                      id="firstName" 
                      name="firstName" 
                      placeholder="Your first name" 
                      required 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input 
                      id="lastName" 
                      name="lastName" 
                      placeholder="Your last name" 
                      required 
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input 
                    id="email" 
                    name="email" 
                    type="email" 
                    placeholder="your@email.com" 
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input 
                    id="phone" 
                    name="phone" 
                    type="tel" 
                    placeholder="(123) 456-7890" 
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="childName">Child&apos;s Name</Label>
                    <Input 
                      id="childName" 
                      name="childName" 
                      placeholder="Your child's name" 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="childAge">Child&apos;s Age</Label>
                    <Input 
                      id="childAge" 
                      name="childAge" 
                      placeholder="e.g., 2 years" 
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="programInterest">Program of Interest</Label>
                  <select 
                    id="programInterest" 
                    name="programInterest"
                    aria-label="Program of Interest"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <option value="">Select a program</option>
                    <option value="infant">Infant Care (6 weeks - 12 months)</option>
                    <option value="toddler">Toddler Program (1 - 3 years)</option>
                    <option value="preschool">Preschool Program (3 - 5 years)</option>
                    <option value="unsure">Not sure / Need guidance</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="startDate">Desired Start Date</Label>
                  <Input 
                    id="startDate" 
                    name="startDate" 
                    type="date" 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea 
                    id="message" 
                    name="message" 
                    placeholder="Tell us about your needs, questions, or request a tour..." 
                    rows={4} 
                  />
                </div>
                <Button type="submit" className="w-full">
                  <Send className="mr-2 h-4 w-4" />
                  Send Message
                </Button>
                <p className="text-xs text-muted-foreground text-center">
                  By submitting this form, you agree to be contacted about our services.
                </p>
              </form>
            </div>

            {/* Map */}
            <div>
              <h2 className="text-2xl font-bold mb-2">Visit Us</h2>
              <p className="text-muted-foreground mb-6">
                We&apos;re conveniently located in Dallas. Schedule a tour to see our facility!
              </p>
              <div className="aspect-video bg-muted rounded-lg overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3355.1234567890123!2d-96.7969!3d32.6823!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzLCsDQwJzU2LjMiTkOTCsDQ3JzQ4LjkiVw!5e0!3m2!1sen!2sus!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Riley Day Care Location"
                  className="grayscale-20"
                />
              </div>
              <div className="mt-6 space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">1509 Haymarket Rd</p>
                    <p className="text-sm text-muted-foreground">Dallas, TX 75253</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-primary shrink-0" />
                  <a href="tel:+19722860357" className="hover:text-primary">
                    (972) 286-0357
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">Monday - Friday</p>
                    <p className="text-sm text-muted-foreground">6:30 AM - 6:30 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-4">Ready to Schedule a Tour?</h2>
            <p className="text-primary-foreground/80 mb-6">
              The best way to get to know us is to see our facility in person. 
              We&apos;d love to show you around and answer all your questions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary">
                <a href="tel:+19722860357" className="flex items-center">
                  <Phone className="mr-2 h-5 w-5" />
                  Call to Schedule
                </a>
              </Button>
              <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10">
                <Link href="/programs/" className="flex items-center">
                  Explore Programs
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
