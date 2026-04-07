import type { Metadata } from "next";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Home, 
  Sun, 
  Shield,
  Blocks,
  UtensilsCrossed,
  BookOpen,
  Trees,
  CheckCircle2
} from "lucide-react";

export const metadata: Metadata = {
  title: "Our Facilities",
  description: "Tour our safe, nurturing facilities at Riley Day Care. Clean classrooms, outdoor play areas, and age-appropriate learning spaces in Dallas, TX.",
};

const facilityFeatures = [
  {
    title: "Classrooms",
    description: "Bright, spacious classrooms designed for each age group with age-appropriate furniture, learning centers, and plenty of natural light.",
    icon: Home,
    features: [
      "Age-appropriate furniture and equipment",
      "Learning centers for different activities",
      "Natural lighting and ventilation",
      "Child-safe materials and toys",
    ],
  },
  {
    title: "Outdoor Play Areas",
    description: "Secure outdoor spaces where children can run, play, and explore nature while developing gross motor skills.",
    icon: Trees,
    features: [
      "Fenced and secure play areas",
      "Age-appropriate playground equipment",
      "Shaded areas for hot days",
      "Nature exploration garden",
    ],
  },
  {
    title: "Safety Features",
    description: "Your child's safety is built into every aspect of our facility, from secure entry systems to child-proofed spaces.",
    icon: Shield,
    features: [
      "Controlled access entry system",
      "Security cameras in common areas",
      "Child-proofed electrical outlets",
      "Emergency exits and procedures",
    ],
  },
  {
    title: "Activity Areas",
    description: "Dedicated spaces for different types of activities, from arts and crafts to quiet reading time.",
    icon: Blocks,
    features: [
      "Art and craft station",
      "Reading corner with library",
      "Dramatic play area",
      "Music and movement space",
    ],
  },
  {
    title: "Dining Area",
    description: "Clean, cheerful spaces where children enjoy nutritious meals and learn healthy eating habits.",
    icon: UtensilsCrossed,
    features: [
      "Child-sized tables and chairs",
      "High chairs for infants",
      "Easy-to-clean surfaces",
      "Allergy-aware food preparation",
    ],
  },
  {
    title: "Rest Areas",
    description: "Quiet, comfortable spaces for nap time where children can rest and recharge.",
    icon: Sun,
    features: [
      "Individual cots and bedding",
      "Dimmed lighting for rest time",
      "Quiet, calm atmosphere",
      "Separate infant sleep room",
    ],
  },
];

const safetyMeasures = [
  "All toys and equipment regularly sanitized",
  "Daily cleaning and weekly deep cleaning schedule",
  "Hand washing stations accessible to children",
  "Separate diapering and food preparation areas",
  "Regular safety inspections of all equipment",
  "Emergency preparedness plans and drills",
  "Secure medication storage and administration logs",
  "Allergen-aware environment with clear protocols",
];

export default function FacilitiesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4">Safe & Nurturing</Badge>
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">Our Facilities</h1>
            <p className="text-lg text-muted-foreground">
              We&apos;ve created a warm, welcoming environment where children feel at home. 
              Every space is designed with safety, learning, and fun in mind.
            </p>
          </div>
        </div>
      </section>

      {/* Facility Features Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {facilityFeatures.map((facility) => (
              <Card key={facility.title} className="h-full">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <facility.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold mb-2">{facility.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {facility.description}
                  </p>
                  <ul className="space-y-2">
                    {facility.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Safety & Cleanliness */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Safety & Cleanliness First</h2>
              <p className="text-muted-foreground mb-6">
                We maintain rigorous standards for cleanliness and safety. Our facility 
                is designed and maintained to provide a healthy, secure environment where 
                children can thrive.
              </p>
              <div className="space-y-3">
                {safetyMeasures.map((measure, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>{measure}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-background rounded-xl p-6 text-center shadow-sm">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <div className="text-2xl font-bold text-primary mb-1">100%</div>
                <div className="text-sm text-muted-foreground">Safety Compliant</div>
              </div>
              <div className="bg-background rounded-xl p-6 text-center shadow-sm">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <BookOpen className="h-6 w-6 text-primary" />
                </div>
                <div className="text-2xl font-bold text-primary mb-1">Daily</div>
                <div className="text-sm text-muted-foreground">Sanitization</div>
              </div>
              <div className="bg-background rounded-xl p-6 text-center shadow-sm">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <CheckCircle2 className="h-6 w-6 text-primary" />
                </div>
                <div className="text-2xl font-bold text-primary mb-1">Monthly</div>
                <div className="text-sm text-muted-foreground">Inspections</div>
              </div>
              <div className="bg-background rounded-xl p-6 text-center shadow-sm">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <Sun className="h-6 w-6 text-primary" />
                </div>
                <div className="text-2xl font-bold text-primary mb-1">Indoor</div>
                <div className="text-sm text-muted-foreground">Air Quality</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Schedule a Tour CTA */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">See It For Yourself</h2>
            <p className="text-primary-foreground/80 mb-8">
              The best way to experience our facility is to visit in person. 
              Schedule a tour today and see where your child will learn, play, and grow.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact/"
                className="inline-flex items-center justify-center rounded-md bg-secondary px-8 py-3 text-sm font-medium text-secondary-foreground hover:bg-secondary/90"
              >
                Schedule a Tour
              </a>
              <a
                href="tel:+19722860357"
                className="inline-flex items-center justify-center rounded-md border border-primary-foreground px-8 py-3 text-sm font-medium text-primary-foreground hover:bg-primary-foreground/10"
              >
                Call (972) 286-0357
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
