import type { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award } from "lucide-react";
import { leadershipData, teachersData, staffQualificationsData } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Staff",
  description: "Meet the caring, qualified team at Riley Day Care. Our experienced staff is dedicated to providing nurturing care and early education in Dallas, TX.",
};

export default function StaffPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4">Experienced & Caring</Badge>
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">Meet Our Team</h1>
            <p className="text-lg text-muted-foreground">
              Our dedicated staff is the heart of Riley Day Care. Each team member 
              is carefully selected for their experience, qualifications, and genuine 
              love for working with children.
            </p>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Leadership</h2>
          <div className="max-w-2xl mx-auto">
            {leadershipData.map((person) => (
              <Card key={person.name}>
                <CardContent className="p-8">
                  <div className="flex flex-col md:flex-row gap-6 items-start">
                    <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <person.icon className="h-10 w-10 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-1">{person.name}</h3>
                      <p className="text-primary font-medium mb-3">{person.role}</p>
                      <p className="text-muted-foreground mb-4">{person.bio}</p>
                      <div className="flex flex-wrap gap-2">
                        {person.credentials.map((credential, i) => (
                          <Badge key={i} variant="secondary" className="text-xs">
                            {credential}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Teachers */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Our Teachers</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {teachersData.map((teacher) => (
              <Card key={teacher.name} className="h-full">
                <CardHeader>
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <teacher.icon className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{teacher.name}</CardTitle>
                  <p className="text-primary font-medium text-sm">{teacher.role}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm mb-4">{teacher.bio}</p>
                  <div className="flex flex-wrap gap-2">
                    {teacher.credentials.map((credential, i) => (
                      <Badge key={i} variant="outline" className="text-xs">
                        {credential}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Qualifications */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Staff Standards</h2>
              <p className="text-muted-foreground mb-6">
                We maintain the highest standards when it comes to our team. Every 
                staff member at Riley Day Care meets rigorous requirements to ensure 
                your child receives the best care possible.
              </p>
              <ul className="space-y-3">
                {staffQualificationsData.map((qual, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Award className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>{qual}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-primary/5 rounded-xl p-6 text-center">
                <div className="text-4xl font-bold text-primary mb-2">10+</div>
                <div className="text-sm text-muted-foreground">Team Members</div>
              </div>
              <div className="bg-primary/5 rounded-xl p-6 text-center">
                <div className="text-4xl font-bold text-primary mb-2">100%</div>
                <div className="text-sm text-muted-foreground">CPR Certified</div>
              </div>
              <div className="bg-primary/5 rounded-xl p-6 text-center">
                <div className="text-4xl font-bold text-primary mb-2">5+</div>
                <div className="text-sm text-muted-foreground">Avg. Years Experience</div>
              </div>
              <div className="bg-primary/5 rounded-xl p-6 text-center">
                <div className="text-4xl font-bold text-primary mb-2">1:4</div>
                <div className="text-sm text-muted-foreground">Avg. Child-Staff Ratio</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Training Section */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Ongoing Professional Development</h2>
            <p className="text-muted-foreground mb-8">
              Education doesn&apos;t stop when our team is hired. We invest in continuous 
              training to ensure our staff stays current with the latest in early 
              childhood development and safety practices.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 text-left">
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-2">Annual Training</h3>
                  <p className="text-sm text-muted-foreground">
                    All staff complete annual training in child development, 
                    classroom management, and emergency procedures.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-2">Specialized Workshops</h3>
                  <p className="text-sm text-muted-foreground">
                    Regular workshops on topics like special needs inclusion, 
                    positive discipline, and curriculum development.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
