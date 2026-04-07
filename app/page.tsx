import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Heart, 
  Shield, 
  GraduationCap, 
  Users, 
  Clock, 
  MapPin, 
  Phone, 
  Star,
  ArrowRight,
  CheckCircle2
} from "lucide-react";

const programs = [
  {
    title: "Infant Care",
    age: "6 weeks - 12 months",
    description: "Nurturing, individualized care in a safe, stimulating environment designed for your baby's development.",
    icon: Heart,
  },
  {
    title: "Toddler Program",
    age: "1 - 3 years",
    description: "Active learning through play, promoting motor skills, language development, and social interaction.",
    icon: Users,
  },
  {
    title: "Preschool Program",
    age: "3 - 5 years",
    description: "Preparing your child for kindergarten with structured learning activities and creative exploration.",
    icon: GraduationCap,
  },
];

const testimonials = [
  {
    name: "Sarah M.",
    role: "Parent of 2 children",
    content: "Riley Day Care has been a blessing for our family. The staff is loving, professional, and truly cares about each child. My kids look forward to going every day!",
    rating: 5,
  },
  {
    name: "Michael T.",
    role: "Father of toddler",
    content: "As a first-time parent, I was nervous about daycare. The team at Riley made the transition so smooth. Their communication and care exceeded all my expectations.",
    rating: 5,
  },
  {
    name: "Jennifer L.",
    role: "Parent of preschooler",
    content: "The preschool program prepared my daughter beautifully for kindergarten. She's thriving in school thanks to the foundation she built at Riley Day Care.",
    rating: 5,
  },
];

const trustBadges = [
  { icon: Shield, text: "Licensed & Insured" },
  { icon: CheckCircle2, text: "CPR Certified Staff" },
  { icon: Users, text: "Low Child-to-Staff Ratio" },
  { icon: Clock, text: "Flexible Hours" },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-primary/5 to-background py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge variant="secondary" className="text-sm">
                Licensed Childcare in Dallas, TX
              </Badge>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
                Where Your Child&apos;s{" "}
                <span className="text-primary">Journey Begins</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg">
                Riley Day Care provides a nurturing, safe, and educational environment 
                where your little ones can grow, learn, and thrive.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg">
                  <Link href="/contact/" className="flex items-center">
                    Schedule a Tour
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg">
                  <Link href="/programs/">Explore Programs</Link>
                </Button>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span>Trusted by 50+ families in Dallas</span>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                <div className="text-center p-8">
                  <Heart className="h-24 w-24 text-primary mx-auto mb-4" />
                  <p className="text-lg font-medium text-muted-foreground">
                    A Place Where Every Child Feels at Home
                  </p>
                </div>
              </div>
              {/* Trust badges floating */}
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex flex-wrap justify-center gap-2">
                {trustBadges.map((badge, index) => (
                  <div
                    key={index}
                    className="bg-background border rounded-full px-4 py-2 flex items-center gap-2 shadow-sm"
                  >
                    <badge.icon className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium">{badge.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Info Bar */}
      <section className="border-y bg-muted/50 py-6">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-12 text-center">
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium">1509 Haymarket Rd, Dallas, TX</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-5 w-5 text-primary" />
              <a href="tel:+19722860357" className="text-sm font-medium hover:text-primary">
                (972) 286-0357
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium">Mon-Fri: 6:30 AM - 6:30 PM</span>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Programs</h2>
            <p className="text-muted-foreground">
              Age-appropriate programs designed to support your child&apos;s development 
              at every stage, from infancy through preschool.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {programs.map((program) => (
              <Card key={program.title} className="group hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <program.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>{program.title}</CardTitle>
                  <p className="text-sm text-primary font-medium">{program.age}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{program.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-10">
            <Button variant="outline">
              <Link href="/programs/">View All Programs</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Why Families Choose Riley Day Care</h2>
              <div className="space-y-4">
                {[
                  "Licensed by Texas DFPS with regular inspections",
                  "Experienced, caring staff with ongoing training",
                  "Safe, clean, and stimulating environment",
                  "Age-appropriate curriculum and activities",
                  "Nutritious meals and snacks provided",
                  "Regular parent communication and updates",
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Button>
                  <Link href="/about/">Learn More About Us</Link>
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-background rounded-xl p-6 text-center shadow-sm">
                <div className="text-3xl font-bold text-primary mb-1">10+</div>
                <div className="text-sm text-muted-foreground">Years of Experience</div>
              </div>
              <div className="bg-background rounded-xl p-6 text-center shadow-sm">
                <div className="text-3xl font-bold text-primary mb-1">50+</div>
                <div className="text-sm text-muted-foreground">Happy Families</div>
              </div>
              <div className="bg-background rounded-xl p-6 text-center shadow-sm">
                <div className="text-3xl font-bold text-primary mb-1">1:4</div>
                <div className="text-sm text-muted-foreground">Child-Staff Ratio</div>
              </div>
              <div className="bg-background rounded-xl p-6 text-center shadow-sm">
                <div className="text-3xl font-bold text-primary mb-1">5★</div>
                <div className="text-sm text-muted-foreground">Parent Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold mb-4">What Parents Say</h2>
            <p className="text-muted-foreground">
              Don&apos;t just take our word for it. Here&apos;s what families in Dallas 
              have to say about their experience with Riley Day Care.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="h-full">
                <CardContent className="pt-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4">&ldquo;{testimonial.content}&rdquo;</p>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Join Our Family?</h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            Schedule a tour today and see why Dallas families trust Riley Day Care 
            with their most precious treasures. We can&apos;t wait to meet you!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary">
              <Link href="/contact/" className="flex items-center">
                Schedule a Tour
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10">
              <a href="tel:+19722860357" className="flex items-center">
                <Phone className="mr-2 h-5 w-5" />
                Call Us Now
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
