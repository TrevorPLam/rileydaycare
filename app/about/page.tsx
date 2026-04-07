import type { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Heart, 
  Shield, 
  Award, 
  Users,
  CheckCircle2,
  Clock,
  Sparkles
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Riley Day Care's mission, values, and commitment to providing quality childcare in Dallas, Texas for over 10 years.",
};

const values = [
  {
    title: "Safety First",
    description: "Your child's safety is our top priority. Our facility is secured with controlled access and all staff are background-checked.",
    icon: Shield,
  },
  {
    title: "Loving Care",
    description: "We treat every child as our own, providing warm, nurturing care that helps children feel secure and loved.",
    icon: Heart,
  },
  {
    title: "Learning Through Play",
    description: "Our curriculum balances structured learning with creative play to foster development in all areas.",
    icon: Sparkles,
  },
  {
    title: "Qualified Staff",
    description: "Our teachers are experienced, certified, and passionate about early childhood education.",
    icon: Award,
  },
];

const certifications = [
  "Licensed by Texas Department of Family and Protective Services",
  "All staff CPR and First Aid certified",
  "Background checks completed for all employees",
  "Regular health and safety inspections",
  "USDA-approved meal program",
  "Continuing education requirements for staff",
];

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4">Our Story</Badge>
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">About Riley Day Care</h1>
            <p className="text-lg text-muted-foreground">
              For over a decade, Riley Day Care has been a trusted home away from home 
              for families in Dallas, Texas. We believe every child deserves a safe, 
              nurturing environment where they can learn, grow, and discover the world 
              around them.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto bg-primary/5 rounded-2xl p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
            <p className="text-lg text-muted-foreground italic">
              &ldquo;To provide a safe, nurturing, and stimulating environment where children 
              can develop socially, emotionally, physically, and intellectually, while 
              giving parents peace of mind knowing their children are in caring, capable hands.&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Core Values</h2>
            <p className="text-muted-foreground">
              These principles guide everything we do at Riley Day Care
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <Card key={value.title} className="h-full">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <value.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* History & Experience */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Over 10 Years of Excellence</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Founded in 2014, Riley Day Care began with a simple vision: to create 
                  a place where children feel loved, safe, and excited to learn. What 
                  started as a small home-based daycare has grown into a trusted 
                  childcare center serving over 50 families in the Dallas area.
                </p>
                <p>
                  Our founder, driven by a passion for early childhood education and 
                  a desire to support working families, built Riley Day Care on the 
                  foundation of quality care, open communication, and continuous improvement.
                </p>
                <p>
                  Today, we continue to uphold these values, constantly evolving our 
                  programs and facilities to meet the changing needs of children and 
                  families in our community.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-primary/5 rounded-xl p-6 text-center">
                <div className="text-4xl font-bold text-primary mb-2">2014</div>
                <div className="text-sm text-muted-foreground">Year Established</div>
              </div>
              <div className="bg-primary/5 rounded-xl p-6 text-center">
                <div className="text-4xl font-bold text-primary mb-2">50+</div>
                <div className="text-sm text-muted-foreground">Families Served</div>
              </div>
              <div className="bg-primary/5 rounded-xl p-6 text-center">
                <div className="text-4xl font-bold text-primary mb-2">1,000+</div>
                <div className="text-sm text-muted-foreground">Children Cared For</div>
              </div>
              <div className="bg-primary/5 rounded-xl p-6 text-center">
                <div className="text-4xl font-bold text-primary mb-2">10+</div>
                <div className="text-sm text-muted-foreground">Dedicated Staff</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications & Safety */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold mb-6">Licensed & Certified</h2>
              <p className="text-muted-foreground mb-6">
                We maintain the highest standards of safety and professionalism. 
                Our certifications and regular inspections ensure your child is in 
                the best possible care.
              </p>
              <div className="space-y-3">
                {certifications.map((cert, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>{cert}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-6">Safety First</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  <strong className="text-foreground">Secure Facility:</strong> Our 
                  building features controlled access entry, ensuring only authorized 
                  persons can enter the premises.
                </p>
                <p>
                  <strong className="text-foreground">Health Protocols:</strong> We 
                  follow strict sanitation and health protocols, including regular 
                  disinfection and illness policies to keep all children healthy.
                </p>
                <p>
                  <strong className="text-foreground">Emergency Preparedness:</strong> 
                  Staff are trained in emergency procedures, and we conduct regular 
                  fire drills and safety inspections.
                </p>
                <p>
                  <strong className="text-foreground">Nutrition:</strong> We serve 
                  nutritious, balanced meals and snacks that meet USDA guidelines, 
                  accommodating dietary restrictions and allergies.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Philosophy */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Our Philosophy</h2>
            <p className="text-lg text-muted-foreground mb-8">
              We believe that children learn best when they feel safe, loved, and 
              engaged. Our approach combines structured learning activities with 
              plenty of time for creative play, exploration, and social interaction.
            </p>
            <div className="grid sm:grid-cols-3 gap-6 text-center">
              <div>
                <Clock className="h-10 w-10 text-primary mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Consistent Routine</h3>
                <p className="text-sm text-muted-foreground">
                  Children thrive with predictable schedules that provide security
                </p>
              </div>
              <div>
                <Users className="h-10 w-10 text-primary mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Social Development</h3>
                <p className="text-sm text-muted-foreground">
                  Learning to share, cooperate, and make friends
                </p>
              </div>
              <div>
                <Sparkles className="h-10 w-10 text-primary mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Individual Attention</h3>
                <p className="text-sm text-muted-foreground">
                  Every child is unique and deserves personalized care
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
