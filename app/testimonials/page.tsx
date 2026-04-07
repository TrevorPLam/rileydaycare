import type { Metadata } from "next";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Quote, ArrowRight } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Parent Testimonials",
  description: "Read what Dallas parents say about Riley Day Care. Real reviews from families who trust us with their children's care and education.",
};

const testimonials = [
  {
    name: "Sarah Mitchell",
    location: "Dallas, TX",
    role: "Parent of 2 children",
    content: "Riley Day Care has been an absolute blessing for our family. The staff treats my children like their own, and I never worry when I drop them off. My kids have learned so much and made wonderful friends. The communication from the teachers is excellent - I always know what my children did during the day.",
    rating: 5,
    program: "Toddler & Preschool",
  },
  {
    name: "Michael Torres",
    location: "Dallas, TX",
    role: "Father of toddler",
    content: "As a first-time dad, I was nervous about daycare. Riley Day Care made the transition so smooth. They were patient with all my questions and helped my son adjust gradually. Now he runs to the door excited to see his teachers every morning! The facility is always clean and well-organized.",
    rating: 5,
    program: "Toddler Program",
  },
  {
    name: "Jennifer Lewis",
    location: "Dallas, TX",
    role: "Parent of preschooler",
    content: "The preschool program at Riley Day Care prepared my daughter beautifully for kindergarten. She entered school knowing her letters, numbers, and most importantly, how to socialize and follow classroom routines. The teachers genuinely care about each child's development.",
    rating: 5,
    program: "Preschool Program",
  },
  {
    name: "Amanda Rodriguez",
    location: "Dallas, TX",
    role: "Mother of infant",
    content: "I was so anxious about leaving my 3-month-old, but the infant room teachers put me at ease immediately. They send me photos throughout the day and give detailed updates at pickup. My baby is always happy and well-cared for. I couldn't ask for better infant care!",
    rating: 5,
    program: "Infant Care",
  },
  {
    name: "David Chen",
    location: "Dallas, TX",
    role: "Father of 2 children",
    content: "We've been with Riley Day Care for 4 years now, and both our children have thrived here. The staff is consistent - low turnover means my kids have formed real bonds with their teachers. The facility is secure, clean, and full of educational materials. Highly recommend!",
    rating: 5,
    program: "All Programs",
  },
  {
    name: "Lisa Thompson",
    location: "Dallas, TX",
    role: "Parent of preschooler",
    content: "Riley Day Care feels like an extension of our family. The director knows every child by name, and the teachers are so nurturing. My son has flourished socially and academically. I especially appreciate how they handle conflicts between children - teaching empathy and kindness.",
    rating: 5,
    program: "Preschool Program",
  },
];

const stats = [
  { value: "5.0", label: "Average Rating" },
  { value: "50+", label: "Happy Families" },
  { value: "95%", label: "Referral Rate" },
  { value: "10+", label: "Years of Trust" },
];

export default function TestimonialsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4">Parent Reviews</Badge>
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">What Parents Say</h1>
            <p className="text-lg text-muted-foreground">
              Don&apos;t just take our word for it. Hear from Dallas families who have 
              entrusted their children to Riley Day Care over the years.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
              <Card key={index}>
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-primary mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="h-full flex flex-col">
                <CardContent className="p-6 flex-1 flex flex-col">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <div className="mb-4">
                    <Quote className="h-8 w-8 text-primary/20" />
                  </div>
                  <p className="text-muted-foreground flex-1 mb-6">
                    &ldquo;{testimonial.content}&rdquo;
                  </p>
                  <div className="border-t pt-4">
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    <p className="text-xs text-primary mt-1">{testimonial.program}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Why Parents Trust Us</h2>
            <div className="grid sm:grid-cols-3 gap-6 text-left">
              <div>
                <h3 className="font-semibold mb-2">Consistent Care</h3>
                <p className="text-sm text-muted-foreground">
                  Low staff turnover means your child forms lasting bonds with their caregivers.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Open Communication</h3>
                <p className="text-sm text-muted-foreground">
                  Daily updates, photos, and an open-door policy keep you connected.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Proven Results</h3>
                <p className="text-sm text-muted-foreground">
                  Children leave our program ready for kindergarten and beyond.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Join Our Family</h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            Experience the Riley Day Care difference for yourself. Schedule a tour 
            to meet our staff and see why Dallas families choose us.
          </p>
          <Link
            href="/contact/"
            className="inline-flex items-center justify-center rounded-md bg-secondary px-8 py-3 text-sm font-medium text-secondary-foreground hover:bg-secondary/90"
          >
            Schedule a Tour
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
