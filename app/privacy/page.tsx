import type { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Lock, Eye, FileText, Database, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Riley Day Care's privacy policy - how we protect your personal information and maintain confidentiality.",
};

const privacySections = [
  {
    icon: Shield,
    title: "Information We Collect",
    content: [
      "Child and family information (names, birth dates, emergency contacts)",
      "Health and medical information (allergies, medications, immunization records)",
      "Payment and billing information",
      "Photographs and videos of children (with parental consent)",
      "Contact information (phone numbers, email addresses, home addresses)",
    ],
  },
  {
    icon: Lock,
    title: "How We Protect Your Information",
    content: [
      "Secure digital storage with encryption",
      "Limited access to authorized staff only",
      "Password-protected systems and devices",
      "Regular security updates and monitoring",
      "Staff training on confidentiality protocols",
    ],
  },
  {
    icon: Eye,
    title: "How We Use Your Information",
    content: [
      "Providing safe, individualized care for your child",
      "Emergency contact and communication",
      "Compliance with Texas state childcare regulations",
      "Billing and payment processing",
      "Sharing photos/updates with parents (with consent)",
    ],
  },
  {
    icon: FileText,
    title: "Information Sharing",
    content: [
      "We never sell or share your information with third parties for marketing",
      "Information may be shared with emergency services if necessary",
      "Required disclosures to Texas Child Care Licensing",
      "Authorized pick-up persons designated by parents",
    ],
  },
  {
    icon: Database,
    title: "Data Retention",
    content: [
      "Records retained according to Texas state requirements",
      "After withdrawal, records kept for required period then securely destroyed",
      "Parents may request copies of their child's records",
      "Digital backups maintained for business continuity",
    ],
  },
  {
    icon: Clock,
    title: "Your Rights",
    content: [
      "Access and review your child's records",
      "Request corrections to inaccurate information",
      "Withdraw consent for photo/video usage",
      "Request deletion of data (subject to legal requirements)",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">Privacy Policy</h1>
            <p className="text-lg text-muted-foreground">
              At Riley Day Care, we take your privacy and the protection of your 
              family's personal information seriously. This policy explains how 
              we collect, use, and safeguard your data.
            </p>
          </div>
        </div>
      </section>

      {/* Last Updated */}
      <section className="py-8 border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-sm text-muted-foreground">
              <strong>Last Updated:</strong> {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </p>
          </div>
        </div>
      </section>

      {/* Privacy Sections */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {privacySections.map((section) => (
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

      {/* Contact Section */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-4">Questions or Concerns?</h2>
            <p className="text-muted-foreground mb-6">
              If you have any questions about our privacy practices or would like 
              to exercise your rights regarding your personal information, please 
              contact us.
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
              <p>
                <strong>Address:</strong> 1509 Haymarket Rd, Dallas, TX 75253
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
