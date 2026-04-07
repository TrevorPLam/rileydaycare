import type { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileCheck, Calendar, DollarSign, AlertCircle, HandHeart, Gavel } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Riley Day Care's terms of service and enrollment policies.",
};

const termsSections = [
  {
    icon: FileCheck,
    title: "Enrollment & Registration",
    content: [
      "Completed enrollment application required before child's first day",
      "Current immunization records must be on file",
      "Emergency contact information must be kept up to date",
      "Registration fee due at time of enrollment (non-refundable)",
      "Waiting list maintained when enrollment is full",
    ],
  },
  {
    icon: Calendar,
    title: "Attendance & Scheduling",
    content: [
      "Hours of operation: Monday-Friday, 6:30 AM - 6:30 PM",
      "Late pickup fees apply after 6:30 PM",
      "Notification required for planned absences",
      "No credit or refund for sick days or vacation days",
      "Consistent attendance helps children adjust and thrive",
    ],
  },
  {
    icon: DollarSign,
    title: "Tuition & Fees",
    content: [
      "Weekly tuition due in advance every Monday",
      "Late payment fee applies after Wednesday",
      "Returned check fee: $35",
      "Annual supply fee due each September",
      "Two-week notice required for withdrawal",
    ],
  },
  {
    icon: AlertCircle,
    title: "Health & Safety Policies",
    content: [
      "Children must be fever-free for 24 hours before returning",
      "Medication administered only with signed authorization",
      "Allergy and dietary restrictions must be clearly documented",
      "Staff will contact parents if child becomes ill at daycare",
      "Emergency procedures followed per Texas state regulations",
    ],
  },
  {
    icon: HandHeart,
    title: "Parent Responsibilities",
    content: [
      "Provide clean, weather-appropriate clothing and supplies",
      "Label all personal items with child's name",
      "Inform staff of any changes in child's routine or health",
      "Designate authorized pick-up persons in writing",
      "Treat staff with respect and professionalism",
    ],
  },
  {
    icon: Gavel,
    title: "Termination Policy",
    content: [
      "Two-week written notice required for voluntary withdrawal",
      "Center reserves right to terminate enrollment for:",
      "   • Non-payment of tuition",
      "   • Repeated policy violations",
      "   • Behavior that endangers others",
      "   • Inability to meet child's special needs",
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">Terms of Service</h1>
            <p className="text-lg text-muted-foreground">
              These terms outline the policies, procedures, and expectations 
              for families enrolled at Riley Day Care. Please review them carefully.
            </p>
          </div>
        </div>
      </section>

      {/* Agreement Notice */}
      <section className="py-8 border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="bg-primary/5 rounded-lg p-6">
              <p className="text-sm text-muted-foreground">
                By enrolling your child at Riley Day Care, you agree to these terms and conditions. 
                A signed copy of this agreement is kept on file for all enrolled families. 
                <strong> Last Updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Terms Sections */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {termsSections.map((section) => (
              <Card key={section.title} className="h-full">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <section.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{section.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {section.content.map((item, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="text-primary mt-1.5">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Provisions */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto space-y-8">
            <div>
              <h2 className="text-2xl font-bold mb-4">Photo & Video Release</h2>
              <p className="text-muted-foreground">
                With parental consent, Riley Day Care may photograph or video record children 
                for classroom displays, newsletters, and our website/social media. Parents 
                may opt out of photo releases by submitting a written request.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4">Liability Disclaimer</h2>
              <p className="text-muted-foreground">
                While Riley Day Care maintains comprehensive safety protocols and insurance, 
                parents acknowledge that minor injuries may occur during normal play activities. 
                Parents agree to hold harmless Riley Day Care for incidental injuries unless 
                caused by negligence.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4">Changes to Terms</h2>
              <p className="text-muted-foreground">
                Riley Day Care reserves the right to update these terms as needed. Parents will 
                be notified of significant policy changes in writing. Continued enrollment 
                constitutes acceptance of revised terms.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-4">Questions About Our Policies?</h2>
            <p className="text-muted-foreground mb-6">
              We're happy to clarify any of our terms or policies. Please don't hesitate to reach out.
            </p>
            <div className="space-y-2 text-sm">
              <p>
                <strong>Email:</strong>{" "}
                <a href="mailto:info@rileydaycare.com" className="text-primary hover:underline">
                  info@rileydaycare.com
                </a>
              </p>
              <p>
                <strong>Phone:</strong>{" "}
                <a href="tel:+19722860357" className="text-primary hover:underline">
                  (972) 286-0357
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
