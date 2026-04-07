import {
  Heart,
  Shield,
  GraduationCap,
  Users,
  Clock,
  CheckCircle2,
  Award,
  Sparkles,
  Baby,
  BookOpen,
  Music,
  Palette,
  Sun,
  Utensils,
  Home,
  Blocks,
  UtensilsCrossed,
  Trees,
  MapPin,
  Phone,
} from "lucide-react";

// Programs data - used across home and programs pages
export const programsData = [
  {
    title: "Infant Care",
    age: "6 weeks - 12 months",
    description: "Nurturing, individualized care in a safe, stimulating environment designed for your baby's development.",
    icon: Heart,
    schedule: "Full-time care, Monday-Friday, 6:30 AM - 6:30 PM",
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
    description: "Active learning through play, promoting motor skills, language development, and social interaction.",
    icon: Users,
    schedule: "Full-time care, Monday-Friday, 6:30 AM - 6:30 PM",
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
    description: "Preparing your child for kindergarten with structured learning activities and creative exploration.",
    icon: GraduationCap,
    schedule: "Full-time care, Monday-Friday, 6:30 AM - 6:30 PM",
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

// Testimonials data - used across home and testimonials pages
export const testimonialsData = [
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

// Trust badges for hero section
export const trustBadgesData = [
  { icon: Shield, text: "Licensed & Insured" },
  { icon: CheckCircle2, text: "CPR Certified Staff" },
  { icon: Users, text: "Low Child-to-Staff Ratio" },
  { icon: Clock, text: "Flexible Hours" },
];

// Core values for about page
export const coreValuesData = [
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

// Curriculum areas for programs page
export const curriculumAreasData = [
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

// Daily schedule for programs page
export const dailyScheduleData = [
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

// Facility features for facilities page
export const facilityFeaturesData = [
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

// Staff data
export const leadershipData = [
  {
    name: "Director",
    role: "Center Director",
    credentials: ["Bachelor's in Early Childhood Education", "Texas Child Care Director Credential", "15+ years experience"],
    bio: "Our Director leads Riley Day Care with passion and expertise, ensuring the highest standards of care and education for every child.",
    icon: Award,
  },
];

export const teachersData = [
  {
    name: "Lead Infant Teacher",
    role: "Infant Room Lead",
    credentials: ["CDA Credential", "Infant/Child CPR Certified", "5+ years infant care experience"],
    bio: "Specialized in infant development and creating nurturing environments for our youngest learners.",
    icon: Heart,
  },
  {
    name: "Lead Toddler Teacher",
    role: "Toddler Room Lead",
    credentials: ["Associate's in Early Childhood Education", "CDA Credential", "First Aid Certified"],
    bio: "Expert in guiding toddlers through their exciting developmental milestones with patience and creativity.",
    icon: Users,
  },
  {
    name: "Lead Preschool Teacher",
    role: "Preschool Room Lead",
    credentials: ["Bachelor's in Elementary Education", "Texas Teaching Certificate", "Curriculum Development Certified"],
    bio: "Dedicated to preparing preschoolers for kindergarten success through engaging, age-appropriate learning activities.",
    icon: BookOpen,
  },
];

// Certifications for about page
export const certificationsData = [
  "Licensed by Texas Department of Family and Protective Services",
  "All staff CPR and First Aid certified",
  "Background checks completed for all employees",
  "Regular health and safety inspections",
  "USDA-approved meal program",
  "Continuing education requirements for staff",
];

// Safety measures for facilities page
export const safetyMeasuresData = [
  "All toys and equipment regularly sanitized",
  "Daily cleaning and weekly deep cleaning schedule",
  "Hand washing stations accessible to children",
  "Separate diapering and food preparation areas",
  "Regular safety inspections of all equipment",
  "Emergency preparedness plans and drills",
  "Secure medication storage and administration logs",
  "Allergen-aware environment with clear protocols",
];

// Qualifications for staff page
export const staffQualificationsData = [
  "All staff undergo comprehensive background checks",
  "CPR and First Aid certification required for all employees",
  "Ongoing professional development and training",
  "Early childhood education credentials preferred",
  "Regular performance evaluations",
  "Passion for working with children essential",
];

// Contact info
export const contactInfoData = {
  name: "Riley Day Care",
  address: {
    street: "1509 Haymarket Rd",
    city: "Dallas",
    state: "TX",
    zip: "75253",
    full: "1509 Haymarket Rd, Dallas, TX 75253",
  },
  phone: {
    raw: "+19722860357",
    formatted: "(972) 286-0357",
  },
  email: "info@rileydaycare.com",
  hours: {
    weekday: "Mon-Fri: 6:30 AM - 6:30 PM",
    weekend: "Sat-Sun: Closed",
  },
  coordinates: {
    lat: 32.6823,
    lng: -96.7969,
  },
};

// Navigation items
export const navItemsData = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about/" },
  { name: "Programs", href: "/programs/" },
  { name: "Staff", href: "/staff/" },
  { name: "Facilities", href: "/facilities/" },
  { name: "Contact", href: "/contact/" },
];

// Quick links for footer
export const quickLinksData = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about/" },
  { name: "Programs", href: "/programs/" },
  { name: "Staff", href: "/staff/" },
  { name: "Facilities", href: "/facilities/" },
  { name: "Contact", href: "/contact/" },
];

// Social links
export const socialLinksData = [
  { name: "Facebook", href: "https://facebook.com/rileydaycare", icon: "facebook" },
  { name: "Instagram", href: "https://instagram.com/rileydaycare", icon: "instagram" },
];
