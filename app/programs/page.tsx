import type { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Baby, 
  Users, 
  GraduationCap,
  Clock,
  Utensils,
  Sun,
  BookOpen,
  Music,
  Palette,
  CheckCircle2
} from "lucide-react";

export const metadata: Metadata = {
  title: "Programs",
  description: "Explore our age-appropriate childcare programs: Infant Care, Toddler Program, and Preschool at Riley Day Care in Dallas, TX.",
};

const programs = [
  {
    title: "Infant Care",
    age: "6 weeks - 12 months",
    icon: Baby,
    schedule: "Full-time care, Monday-Friday, 6:30 AM - 6:30 PM",
    description: "Our infant program provides a warm, nurturing environment where your baby will receive individualized attention and care. We follow your child's unique schedule while introducing age-appropriate stimulation and activities.",
    features: [
      "Individualized care plans",
      "Safe, sanitized play areas",
      "Daily parent communication sheets",
      "Tummy time and motor skill development",
      "Sensory exploration activities",
      "Nap time in secure cribs",
    ],
    ratio: "1:4 (1 caregiver per 4 infants)",
  },
  {
    title: "Toddler Program",
    age: "1 - 3 years",
    icon: Users,
    schedule: "Full-time care, Monday-Friday, 6:30 AM - 6:30 PM",
    description: "Toddlers are busy exploring the world! Our program balances structured learning with plenty of play, helping children develop language, motor skills, and social abilities in a safe, engaging environment.",
    features: [
      "Potty training support",
      "Circle time and story time",
      "Arts and crafts activities",
      "Outdoor play and exploration",
      "Language development focus",
      "Social skills building",
    ],
    ratio: "1:5 (1 caregiver per 5 toddlers)",
  },
  {
    title: "Preschool Program",
    age: "3 - 5 years",
    icon: GraduationCap,
    schedule: "Full-time care, Monday-Friday, 6:30 AM - 6:30 PM",
    description: "Our preschool program prepares children for kindergarten success through a curriculum that builds academic foundations while fostering creativity, independence, and social skills.",
    features: [
      "Pre-reading and writing skills",
      "Basic math concepts",
      "Science exploration",
      "Creative arts and music",
      "Computer literacy introduction",
      "Social and emotional development",
    ],
    ratio: "1:8 (1 teacher per 8 preschoolers)",
  },
];

const curriculumAreas = [
  {
    title: "Language & Literacy",
    icon: BookOpen,
    description: "Reading, storytelling, vocabulary building, and pre-writing skills",
  },
  {
    title: "Creative Arts",
    icon: Palette,
    description: "Drawing, painting, crafts, and creative expression",
  },
  {
    title: "Music & Movement",
    icon: Music,
    description: "Songs, instruments, dancing, and rhythm activities",
  },
  {
    title: "Physical Development",
    icon: Sun,
    description: "Outdoor play, gross motor skills, and coordination",
  },
  {
    title: "Social Skills",
    icon: Users,
    description: "Sharing, cooperation, conflict resolution, and friendship",
  },
  {
    title: "Healthy Habits",
    icon: Utensils,
    description: "Nutritious meals, hygiene, and self-care skills",
  },
];

const dailySchedule = [
  { time: "6:30 - 8:00 AM", activity: "Arrival / Free Play / Breakfast" },
  { time: "8:00 - 9:00 AM", activity: "Circle Time / Calendar / Songs" },
  { time: "9:00 - 10:30 AM", activity: "Learning Centers / Activities" },
  { time: "10:30 - 11:00 AM", activity: "Snack Time" },
  { time: "11:00 - 12:00 PM", activity: "Outdoor Play / Gross Motor" },
  { time: "12:00 - 1:00 PM", activity: "Lunch" },
  { time: "1:00 - 3:00 PM", activity: "Rest Time / Quiet Activities" },
  { time: "3:00 - 3:30 PM", activity: "Snack Time" },
  { time: "3:30 - 4:30 PM", activity: "Afternoon Activities / Arts" },
  { time: "4:30 - 6:30 PM", activity: "Free Play / Parent Pickup" },
];

export default function ProgramsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4">Age-Appropriate Learning</Badge>
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">Our Programs</h1>
            <p className="text-lg text-muted-foreground">
              From infancy through preschool, our programs are designed to support 
              your child&apos;s development at every stage with nurturing care and 
              engaging educational activities.
            </p>
          </div>
        </div>
      </section>

      {/* Programs Detail */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {programs.map((program, index) => (
              <Card key={program.title} className="overflow-hidden">
                <div className="grid lg:grid-cols-3">
                  <div className={`bg-primary/5 p-8 flex flex-col justify-center ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      <program.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h2 className="text-2xl font-bold mb-2">{program.title}</h2>
                    <p className="text-primary font-medium mb-4">{program.age}</p>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        {program.schedule}
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Users className="h-4 w-4" />
                        Ratio: {program.ratio}
                      </div>
                    </div>
                  </div>
                  <div className={`lg:col-span-2 p-8 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <p className="text-muted-foreground mb-6">{program.description}</p>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {program.features.map((feature, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum Areas */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold mb-4">Curriculum Areas</h2>
            <p className="text-muted-foreground">
              Our comprehensive curriculum nurtures development across all key areas
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {curriculumAreas.map((area) => (
              <Card key={area.title} className="h-full">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <area.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{area.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{area.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Sample Schedule */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">A Day at Riley Day Care</h2>
              <p className="text-muted-foreground">
                Our daily schedule provides structure while allowing flexibility for children&apos;s needs
              </p>
            </div>
            <Card>
              <CardContent className="p-0">
                <div className="divide-y">
                  {dailySchedule.map((item, index) => (
                    <div key={index} className="flex py-4 px-6">
                      <div className="w-32 sm:w-40 shrink-0 font-medium text-sm">
                        {item.time}
                      </div>
                      <div className="text-muted-foreground text-sm">
                        {item.activity}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <p className="text-center text-sm text-muted-foreground mt-4">
              * Schedule varies by age group and is flexible to meet children&apos;s needs
            </p>
          </div>
        </div>
      </section>

      {/* Nutrition Section */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <Utensils className="h-8 w-8 text-primary" />
            </div>
            <h2 className="text-3xl font-bold mb-4">Healthy Meals & Snacks</h2>
            <p className="text-muted-foreground mb-6">
              We provide nutritious, balanced meals and snacks that meet USDA guidelines. 
              Our menu includes a variety of fruits, vegetables, whole grains, and lean 
              proteins to fuel growing bodies and minds.
            </p>
            <div className="grid sm:grid-cols-3 gap-4 text-sm">
              <div className="bg-background rounded-lg p-4">
                <strong className="block mb-2">Breakfast</strong>
                <span className="text-muted-foreground">Served until 8:00 AM</span>
              </div>
              <div className="bg-background rounded-lg p-4">
                <strong className="block mb-2">Lunch</strong>
                <span className="text-muted-foreground">Hot, balanced meal at noon</span>
              </div>
              <div className="bg-background rounded-lg p-4">
                <strong className="block mb-2">Snacks</strong>
                <span className="text-muted-foreground">Morning & afternoon</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
