"use client";

import { useState, useEffect, useRef, useCallback } from "react";

/* ───────────── SVG Icon Components ───────────── */

function DumbbellIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6.5 6.5h11M6.5 17.5h11" />
      <rect x="2" y="4" width="4.5" height="16" rx="1.5" />
      <rect x="17.5" y="4" width="4.5" height="16" rx="1.5" />
      <rect x="5" y="8" width="2" height="8" rx="0.5" />
      <rect x="17" y="8" width="2" height="8" rx="0.5" />
    </svg>
  );
}

function FireIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
    </svg>
  );
}

function HeartPulseIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      <path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" />
    </svg>
  );
}

function ZapIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  );
}

function UserIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function AppleIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z" />
      <path d="M10 2c1 .5 2 2 2 5" />
    </svg>
  );
}

function ChevronUpIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m18 15-6-6-6 6" />
    </svg>
  );
}

function PlusIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  );
}

function CheckIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function StarIcon({ className = "w-5 h-5", fill = false }: { className?: string; fill?: boolean }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill={fill ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

function MenuIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="4" x2="20" y1="12" y2="12" />
      <line x1="4" x2="20" y1="6" y2="6" />
      <line x1="4" x2="20" y1="18" y2="18" />
    </svg>
  );
}

function XIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

function PhoneIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function MailIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function MapPinIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function ClockIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function WhatsAppIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function InstagramIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function YouTubeIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function TwitterIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function TargetIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  );
}

function EyeIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function ShieldIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function TrophyIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
      <path d="M4 22h16" />
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
    </svg>
  );
}

function UsersIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function SendIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m22 2-7 20-4-9-9-4Z" />
      <path d="M22 2 11 13" />
    </svg>
  );
}

/* ───────────── Image URLs ───────────── */
const IMAGES = {
  hero: "https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600",
  gym1: "https://images.pexels.com/photos/6739958/pexels-photo-6739958.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  gym2: "https://images.pexels.com/photos/29149073/pexels-photo-29149073.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  gym3: "https://images.pexels.com/photos/20418606/pexels-photo-20418606.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  gym4: "https://images.pexels.com/photos/6389516/pexels-photo-6389516.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  gym5: "https://images.pexels.com/photos/7031705/pexels-photo-7031705.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  workout1: "https://images.pexels.com/photos/6390234/pexels-photo-6390234.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  workout2: "https://images.pexels.com/photos/6390227/pexels-photo-6390227.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  workout3: "https://images.pexels.com/photos/4761352/pexels-photo-4761352.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  workout4: "https://images.pexels.com/photos/6389884/pexels-photo-6389884.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  trainer1: "https://images.pexels.com/photos/3912944/pexels-photo-3912944.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  trainer2: "https://images.pexels.com/photos/32085424/pexels-photo-32085424.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  trainer3: "https://images.pexels.com/photos/18162098/pexels-photo-18162098.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  about: "https://images.pexels.com/photos/4720794/pexels-photo-4720794.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
};

/* ───────────── Data ───────────── */
const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Plans", href: "#plans" },
  { label: "Trainers", href: "#trainers" },
  { label: "Gallery", href: "#gallery" },
  { label: "BMI", href: "#bmi" },
  { label: "Contact", href: "#contact" },
];

const SERVICES = [
  { icon: DumbbellIcon, title: "Strength Training", desc: "Build lean muscle mass with our state-of-the-art equipment and expert-guided progressive overload programs tailored to your goals." },
  { icon: FireIcon, title: "Weight Loss", desc: "Burn fat effectively with our proven HIIT protocols, metabolic conditioning, and personalized nutrition strategies." },
  { icon: ZapIcon, title: "CrossFit", desc: "Push your limits with high-intensity functional movements designed to forge elite fitness and unbreakable mental toughness." },
  { icon: HeartPulseIcon, title: "Cardio Training", desc: "Boost cardiovascular health with premium treadmills, ellipticals, rowing machines, and structured endurance programs." },
  { icon: UserIcon, title: "Personal Training", desc: "Get 1-on-1 attention from certified trainers who craft custom workout plans and hold you accountable every step." },
  { icon: AppleIcon, title: "Nutrition Guidance", desc: "Fuel your transformation with expert meal planning, macro tracking, and supplement recommendations for optimal results." },
];

const PLANS = [
  {
    name: "Basic",
    price: "1,499",
    period: "/month",
    features: ["Gym Access (6AM – 10PM)", "Basic Equipment Access", "Locker Room Access", "Free Wi-Fi", "Fitness Assessment"],
    highlighted: false,
  },
  {
    name: "Pro",
    price: "2,999",
    period: "/month",
    features: ["24/7 Gym Access", "All Equipment & Zones", "Group Classes Included", "Personal Trainer (2x/week)", "Nutrition Plan", "Body Composition Analysis", "Steam & Sauna Access"],
    highlighted: true,
    badge: "Most Popular",
  },
  {
    name: "Elite",
    price: "4,999",
    period: "/month",
    features: ["24/7 VIP Gym Access", "Unlimited Personal Training", "Custom Nutrition & Diet Plan", "Priority Equipment Access", "Recovery Zone & Cryotherapy", "Monthly Body Scan", "Guest Passes (2/month)", "Exclusive Member Events"],
    highlighted: false,
  },
];

const TRAINERS = [
  { name: "Arjun Mehta", role: "Head Strength Coach", exp: "8+ Years Experience", spec: "Powerlifting & Bodybuilding", img: IMAGES.trainer1 },
  { name: "Rohan Kapoor", role: "CrossFit Specialist", exp: "6+ Years Experience", spec: "Functional Fitness & HIIT", img: IMAGES.trainer2 },
  { name: "Priya Sharma", role: "Fitness & Yoga Coach", exp: "7+ Years Experience", spec: "Weight Loss & Flexibility", img: IMAGES.trainer3 },
];

const TESTIMONIALS = [
  { name: "Vikram Singh", text: "Titan Fitness completely changed my life. I lost 22 kg in 6 months with their personal training program. The trainers are incredibly knowledgeable and motivating. Best investment I ever made!", rating: 5 },
  { name: "Ananya Reddy", text: "The atmosphere is electric, the equipment is world-class, and the community is so supportive. I've been a member for 2 years and my strength gains have been phenomenal. Highly recommend!", rating: 5 },
  { name: "Rajesh Kumar", text: "As a competitive athlete, I need a gym that matches my intensity. Titan Fitness delivers on every level — top-notch equipment, expert coaches, and a winning mindset culture.", rating: 5 },
  { name: "Sneha Patel", text: "The CrossFit classes are absolutely amazing. The coaches push you just right and the community feeling is unbeatable. I've never been fitter or happier with a gym!", rating: 5 },
];

const FAQS = [
  { q: "What are your operating hours?", a: "We're open Monday to Saturday from 5:00 AM to 11:00 PM. Sunday hours are 6:00 AM to 8:00 PM. Pro and Elite members enjoy 24/7 access." },
  { q: "Do you offer a free trial?", a: "Absolutely! We offer a complimentary 3-day trial pass so you can experience our facilities, classes, and community firsthand before committing." },
  { q: "Can beginners join Titan Fitness?", a: "100% yes! We welcome all fitness levels. Every new member gets a free fitness assessment and orientation session to ensure a safe and effective start." },
  { q: "Is personal training included in memberships?", a: "Personal training sessions are included in our Pro plan (2x/week) and Elite plan (unlimited). Basic members can purchase PT sessions separately." },
  { q: "Do you provide nutrition and diet plans?", a: "Yes! Our Pro and Elite members receive customized nutrition plans. We also have a certified nutritionist available for one-on-one consultations." },
  { q: "What safety measures do you have?", a: "We maintain the highest hygiene standards with regular sanitization, well-maintained equipment, CCTV surveillance, trained staff, and a fully stocked first-aid station." },
];

const GALLERY_IMAGES = [
  { src: IMAGES.gym1, alt: "Modern gym interior" },
  { src: IMAGES.workout1, alt: "Intense workout session" },
  { src: IMAGES.gym2, alt: "Premium equipment zone" },
  { src: IMAGES.workout2, alt: "Push-up training" },
  { src: IMAGES.gym3, alt: "Cardio area with neon lights" },
  { src: IMAGES.workout3, alt: "Jump rope workout" },
  { src: IMAGES.gym4, alt: "Barbell on gym floor" },
  { src: IMAGES.workout4, alt: "Close-up gym grip" },
  { src: IMAGES.gym5, alt: "Full gym view" },
];

/* ───────────── Counter Hook ───────────── */
function useCountUp(end: number, duration: number = 2000, startCounting: boolean = false) {
  const [count, setCount] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (!startCounting || started.current) return;
    started.current = true;
    let startTime: number;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [end, duration, startCounting]);

  return count;
}

/* ───────────── Main Page Component ───────────── */
export default function HomePage() {
  const [loading, setLoading] = useState(true);
  const [navScrolled, setNavScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [statsVisible, setStatsVisible] = useState(false);

  // BMI state
  const [bmiHeight, setBmiHeight] = useState("");
  const [bmiWeight, setBmiWeight] = useState("");
  const [bmiResult, setBmiResult] = useState<{ value: number; status: string; color: string } | null>(null);

  // Contact form state
  const [formData, setFormData] = useState({ name: "", phone: "", email: "", message: "" });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [toast, setToast] = useState<{ type: string; message: string } | null>(null);

  const statsRef = useRef<HTMLDivElement>(null);

  const memberCount = useCountUp(500, 2000, statsVisible);
  const reviewCount = useCountUp(30, 2000, statsVisible);
  const equipmentCount = useCountUp(50, 2000, statsVisible);
  const trainerCount = useCountUp(10, 2000, statsVisible);

  // Loading screen
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  // Scroll handlers
  useEffect(() => {
    const handleScroll = () => {
      setNavScrolled(window.scrollY > 80);
      setShowScrollTop(window.scrollY > 600);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );
    document.querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-scale").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [loading]);

  // Stats observer
  useEffect(() => {
    if (!statsRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) setStatsVisible(true);
      },
      { threshold: 0.3 }
    );
    observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, [loading]);

  // Testimonial auto-slide
  useEffect(() => {
    const interval = setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // BMI Calculator
  const calculateBMI = useCallback(() => {
    const h = parseFloat(bmiHeight);
    const w = parseFloat(bmiWeight);
    if (!h || !w || h <= 0 || w <= 0) return;
    const heightM = h / 100;
    const bmi = w / (heightM * heightM);
    let status: string, color: string;
    if (bmi < 18.5) { status = "Underweight"; color = "#3b82f6"; }
    else if (bmi < 25) { status = "Normal Weight"; color = "#39FF14"; }
    else if (bmi < 30) { status = "Overweight"; color = "#f59e0b"; }
    else { status = "Obese"; color = "#ef4444"; }
    setBmiResult({ value: Math.round(bmi * 10) / 10, status, color });
  }, [bmiHeight, bmiWeight]);

  // Contact form
  const validateForm = useCallback(() => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = "Name is required";
    if (!formData.phone.trim()) errors.phone = "Phone number is required";
    else if (!/^\d{10}$/.test(formData.phone.replace(/[\s-]/g, ""))) errors.phone = "Enter a valid 10-digit number";
    if (!formData.email.trim()) errors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) errors.email = "Enter a valid email";
    if (!formData.message.trim()) errors.message = "Message is required";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  }, [formData]);

  const showToast = useCallback((type: string, message: string) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 4000);
  }, []);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setFormSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        showToast("success", "Message sent successfully! We'll get back to you soon.");
        setFormData({ name: "", phone: "", email: "", message: "" });
        setFormErrors({});
      } else {
        showToast("error", "Failed to send message. Please try again.");
      }
    } catch {
      showToast("error", "Network error. Please try again.");
    }
    setFormSubmitting(false);
  }, [formData, validateForm, showToast]);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <>
      {/* Loading Screen */}
      <div className={`loading-screen ${!loading ? "hidden" : ""}`}>
        <div className="loading-logo">TITAN FITNESS</div>
        <div className="loading-bar">
          <div className="loading-bar-inner" />
        </div>
        <p className="mt-4 text-xs text-gray-500 tracking-[0.2em] uppercase">Forging Champions</p>
      </div>

      {/* Toast */}
      {toast && (
        <div className={`toast ${toast.type === "success" ? "toast-success" : "toast-error"} show`}>
          {toast.message}
        </div>
      )}

      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-[9999] transition-all duration-300 ${navScrolled ? "nav-scrolled py-3" : "bg-transparent py-5"}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2">
            <span className="font-bebas text-2xl md:text-3xl tracking-[0.1em] text-neon neon-text">TITAN</span>
            <span className="font-bebas text-2xl md:text-3xl tracking-[0.1em] text-white">FITNESS</span>
          </a>
          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="text-sm text-gray-300 hover:text-neon transition-colors duration-300 tracking-wide uppercase font-medium">
                {link.label}
              </a>
            ))}
            <a href="#plans" className="btn-primary text-sm !py-2.5 !px-6">Join Now</a>
          </div>
          <button onClick={() => setMobileMenuOpen(true)} className="lg:hidden text-white" aria-label="Open menu">
            <MenuIcon className="w-7 h-7" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu fixed inset-0 z-[10000] bg-dark-900/98 backdrop-blur-xl flex flex-col items-center justify-center gap-6 ${mobileMenuOpen ? "open" : ""}`}>
        <button onClick={() => setMobileMenuOpen(false)} className="absolute top-6 right-6 text-white" aria-label="Close menu">
          <XIcon className="w-8 h-8" />
        </button>
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setMobileMenuOpen(false)} className="text-2xl font-bebas tracking-[0.1em] text-white hover:text-neon transition-colors">
            {link.label}
          </a>
        ))}
        <a href="#plans" onClick={() => setMobileMenuOpen(false)} className="btn-primary mt-4">Join Now</a>
      </div>

      {/* ══════════ HERO ══════════ */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={IMAGES.hero} alt="Titan Fitness Gym" className="w-full h-full object-cover" loading="eager" />
          <div className="hero-gradient absolute inset-0" />
        </div>
        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-neon/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-neon/3 rounded-full blur-[120px]" />

        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
          <p className="section-subtitle mb-4 animate-slide-up" style={{ animationDelay: "0.3s" }}>Welcome to Titan Fitness</p>
          <h1 className="font-bebas text-[clamp(3rem,10vw,7rem)] leading-[0.95] tracking-[0.02em] mb-6 animate-slide-up" style={{ animationDelay: "0.5s" }}>
            Transform Your Body.<br />
            <span className="gradient-text">Transform Your Life.</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: "0.7s" }}>
            Where champions are forged. Premium equipment, world-class trainers, and a community that pushes you beyond your limits.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: "0.9s" }}>
            <a href="#plans" className="btn-primary text-lg !py-4 !px-10">
              <ZapIcon className="w-5 h-5" /> Join Now
            </a>
            <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer" className="btn-secondary text-lg !py-4 !px-10">
              <WhatsAppIcon className="w-5 h-5" /> WhatsApp Us
            </a>
          </div>

          {/* Stats */}
          <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 animate-slide-up" style={{ animationDelay: "1.1s" }}>
            {[
              { value: memberCount, suffix: "+", label: "Active Members" },
              { value: reviewCount, suffix: "+", label: "5-Star Reviews" },
              { value: equipmentCount, suffix: "+", label: "Modern Equipment" },
              { value: trainerCount, suffix: "+", label: "Expert Trainers" },
            ].map((stat) => (
              <div key={stat.label} className="glass rounded-2xl p-6">
                <div className="counter-value">{stat.value}{stat.suffix}</div>
                <p className="text-gray-400 text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-xs text-gray-500 tracking-[0.2em] uppercase">Scroll</span>
          <div className="w-5 h-8 border-2 border-gray-600 rounded-full flex justify-center pt-1.5">
            <div className="w-1 h-2 bg-neon rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* ══════════ ABOUT ══════════ */}
      <section id="about" className="py-24 md:py-32 bg-dark-800 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neon/20 to-transparent" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="reveal-left">
              <p className="section-subtitle mb-3">About Us</p>
              <h2 className="section-title text-white mb-6">More Than A Gym —<br /><span className="gradient-text">A Fitness Revolution</span></h2>
              <p className="text-gray-400 leading-relaxed mb-6">
                Founded with a vision to redefine fitness in India, Titan Fitness isn&apos;t just a gym — it&apos;s a transformative experience. Our 10,000 sq ft state-of-the-art facility combines cutting-edge equipment with expert coaching to deliver results that speak for themselves.
              </p>
              <p className="text-gray-400 leading-relaxed mb-8">
                We believe every individual has untapped potential. Our certified trainers, nutritionists, and supportive community work together to help you unlock yours — whether you&apos;re a beginner taking the first step or an athlete chasing peak performance.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {[
                  { icon: TargetIcon, title: "Our Mission", desc: "To empower every individual to achieve their healthiest, strongest self through expert guidance and world-class facilities." },
                  { icon: EyeIcon, title: "Our Vision", desc: "To become India's most trusted fitness brand, inspiring millions to embrace a lifestyle of health and excellence." },
                ].map((item) => (
                  <div key={item.title} className="glass rounded-xl p-5">
                    <item.icon className="w-8 h-8 text-neon mb-3" />
                    <h4 className="font-semibold text-white mb-1">{item.title}</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-6">
                {[
                  { icon: ShieldIcon, text: "Certified Trainers" },
                  { icon: TrophyIcon, text: "Award Winning" },
                  { icon: UsersIcon, text: "500+ Members" },
                ].map((item) => (
                  <div key={item.text} className="flex items-center gap-2">
                    <item.icon className="w-5 h-5 text-neon" />
                    <span className="text-sm text-gray-300">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="reveal-right relative">
              <div className="relative rounded-2xl overflow-hidden">
                <img src={IMAGES.about} alt="Training at Titan Fitness" className="w-full h-[500px] object-cover rounded-2xl" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-transparent to-transparent" />
              </div>
              <div className="absolute -bottom-6 -left-6 glass-strong rounded-2xl p-6 neon-border">
                <div className="font-bebas text-4xl text-neon">5+</div>
                <div className="text-sm text-gray-300">Years of Excellence</div>
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 border-2 border-neon/20 rounded-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ SERVICES ══════════ */}
      <section id="services" className="py-24 md:py-32 bg-dark-900 relative">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neon/20 to-transparent" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 reveal">
            <p className="section-subtitle mb-3">What We Offer</p>
            <h2 className="section-title text-white mb-4">Our Premium <span className="gradient-text">Services</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Comprehensive fitness solutions designed to transform your body, boost your confidence, and elevate your lifestyle.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, i) => (
              <div key={service.title} className="glass rounded-2xl p-8 card-hover group reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="w-14 h-14 rounded-xl bg-neon/10 flex items-center justify-center mb-5 group-hover:bg-neon/20 transition-colors">
                  <service.icon className="w-7 h-7 text-neon" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-neon transition-colors">{service.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ MEMBERSHIP PLANS ══════════ */}
      <section id="plans" className="py-24 md:py-32 bg-dark-800 relative">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neon/20 to-transparent" />
        <div className="absolute top-40 right-0 w-96 h-96 bg-neon/5 rounded-full blur-[150px]" />
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="text-center mb-16 reveal">
            <p className="section-subtitle mb-3">Membership Plans</p>
            <h2 className="section-title text-white mb-4">Choose Your <span className="gradient-text">Plan</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Flexible plans designed for every fitness journey. No hidden fees, no long-term contracts. Start transforming today.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-start">
            {PLANS.map((plan, i) => (
              <div key={plan.name} className={`rounded-2xl p-8 reveal relative ${plan.highlighted ? "plan-highlight" : "glass"}`} style={{ transitionDelay: `${i * 0.15}s` }}>
                {plan.badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-neon text-dark-900 text-xs font-bold px-4 py-1.5 rounded-full tracking-wider uppercase">
                    {plan.badge}
                  </div>
                )}
                <h3 className="font-bebas text-2xl tracking-wider text-white mb-1">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-sm text-gray-400">₹</span>
                  <span className="font-bebas text-5xl text-neon">{plan.price}</span>
                  <span className="text-gray-400 text-sm">{plan.period}</span>
                </div>
                <div className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-3">
                      <CheckIcon className="w-4 h-4 text-neon shrink-0" />
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
                <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer" className={`w-full text-center ${plan.highlighted ? "btn-primary" : "btn-secondary"} !block`}>
                  Get Started
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ TRAINERS ══════════ */}
      <section id="trainers" className="py-24 md:py-32 bg-dark-900 relative">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neon/20 to-transparent" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 reveal">
            <p className="section-subtitle mb-3">Our Team</p>
            <h2 className="section-title text-white mb-4">Expert <span className="gradient-text">Trainers</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Our certified professionals bring years of experience, specialized knowledge, and an unwavering passion for helping you succeed.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {TRAINERS.map((trainer, i) => (
              <div key={trainer.name} className="trainer-card glass rounded-2xl overflow-hidden card-hover reveal" style={{ transitionDelay: `${i * 0.15}s` }}>
                <div className="relative h-80 overflow-hidden">
                  <img src={trainer.img} alt={trainer.name} className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/20 to-transparent" />
                  <div className="trainer-social absolute bottom-4 left-0 right-0 flex justify-center gap-3">
                    {[InstagramIcon, FacebookIcon, TwitterIcon].map((Icon, j) => (
                      <a key={j} href="#" className="w-9 h-9 rounded-full glass flex items-center justify-center text-white hover:text-neon hover:border-neon/30 transition-all">
                        <Icon className="w-4 h-4" />
                      </a>
                    ))}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-lg text-white">{trainer.name}</h3>
                  <p className="text-neon text-sm font-medium mb-2">{trainer.role}</p>
                  <p className="text-gray-400 text-xs">{trainer.exp} • {trainer.spec}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ GALLERY ══════════ */}
      <section id="gallery" className="py-24 md:py-32 bg-dark-800 relative">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neon/20 to-transparent" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 reveal">
            <p className="section-subtitle mb-3">Our Space</p>
            <h2 className="section-title text-white mb-4">The Titan <span className="gradient-text">Gallery</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Step inside our world-class facility. Every corner is designed to inspire, motivate, and push you towards greatness.</p>
          </div>

          <div className="gallery-grid reveal">
            {GALLERY_IMAGES.map((img, i) => (
              <div key={i} className="gallery-item" onClick={() => setLightboxImg(img.src)}>
                <img src={img.src} alt={img.alt} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <div className={`lightbox-overlay ${lightboxImg ? "active" : ""}`} onClick={() => setLightboxImg(null)}>
        <button className="lightbox-close" onClick={() => setLightboxImg(null)} aria-label="Close lightbox">
          <XIcon className="w-6 h-6" />
        </button>
        {lightboxImg && <img src={lightboxImg} alt="Gallery fullscreen" />}
      </div>

      {/* ══════════ BMI CALCULATOR ══════════ */}
      <section id="bmi" className="py-24 md:py-32 bg-dark-900 relative">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neon/20 to-transparent" />
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16 reveal">
            <p className="section-subtitle mb-3">Health Check</p>
            <h2 className="section-title text-white mb-4">BMI <span className="gradient-text">Calculator</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Know where you stand. Calculate your Body Mass Index and take the first step towards a healthier you.</p>
          </div>

          <div className="glass-strong rounded-3xl p-8 md:p-12 neon-border reveal">
            <div className="grid md:grid-cols-2 gap-10">
              <div>
                <div className="space-y-5">
                  <div>
                    <label className="text-sm text-gray-400 mb-2 block">Height (cm)</label>
                    <input type="number" placeholder="e.g., 175" value={bmiHeight} onChange={(e) => setBmiHeight(e.target.value)} className="form-input" />
                  </div>
                  <div>
                    <label className="text-sm text-gray-400 mb-2 block">Weight (kg)</label>
                    <input type="number" placeholder="e.g., 70" value={bmiWeight} onChange={(e) => setBmiWeight(e.target.value)} className="form-input" />
                  </div>
                  <button onClick={calculateBMI} className="btn-primary w-full justify-center !py-4 text-base">
                    Calculate BMI
                  </button>
                </div>
              </div>

              <div className="flex flex-col items-center justify-center">
                {bmiResult ? (
                  <div className="text-center">
                    <div className="relative w-48 h-48 mx-auto mb-4">
                      <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
                        <circle cx="100" cy="100" r="85" fill="none" stroke="#222" strokeWidth="12" />
                        <circle cx="100" cy="100" r="85" fill="none" stroke={bmiResult.color} strokeWidth="12" strokeLinecap="round"
                          strokeDasharray={`${Math.min(bmiResult.value / 40, 1) * 534} 534`}
                          className="transition-all duration-1000" />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="font-bebas text-5xl" style={{ color: bmiResult.color }}>{bmiResult.value}</span>
                        <span className="text-xs text-gray-400">BMI</span>
                      </div>
                    </div>
                    <p className="text-xl font-bold" style={{ color: bmiResult.color }}>{bmiResult.status}</p>
                    <p className="text-gray-400 text-sm mt-2">
                      {bmiResult.value < 18.5 && "You may need to gain some weight. Consult our nutritionist for a personalized plan."}
                      {bmiResult.value >= 18.5 && bmiResult.value < 25 && "Great job! You're in a healthy range. Keep up the good work!"}
                      {bmiResult.value >= 25 && bmiResult.value < 30 && "You're slightly above the healthy range. Our trainers can help you get on track."}
                      {bmiResult.value >= 30 && "It's time to take action. Our expert team can create a safe, effective plan for you."}
                    </p>
                  </div>
                ) : (
                  <div className="text-center text-gray-500">
                    <div className="w-48 h-48 mx-auto mb-4 rounded-full border-2 border-dashed border-gray-700 flex items-center justify-center">
                      <span className="font-bebas text-3xl text-gray-600">?</span>
                    </div>
                    <p className="text-sm">Enter your height and weight to calculate</p>
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-4 gap-3 mt-8 pt-8 border-t border-white/5">
              {[
                { range: "< 18.5", label: "Underweight", color: "#3b82f6" },
                { range: "18.5 – 24.9", label: "Normal", color: "#39FF14" },
                { range: "25 – 29.9", label: "Overweight", color: "#f59e0b" },
                { range: "≥ 30", label: "Obese", color: "#ef4444" },
              ].map((item) => (
                <div key={item.label} className="text-center">
                  <div className="w-3 h-3 rounded-full mx-auto mb-1" style={{ backgroundColor: item.color }} />
                  <p className="text-xs text-gray-400">{item.range}</p>
                  <p className="text-xs font-medium text-gray-300">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ TESTIMONIALS ══════════ */}
      <section className="py-24 md:py-32 bg-dark-800 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neon/20 to-transparent" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-neon/5 rounded-full blur-[150px]" />
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16 reveal">
            <p className="section-subtitle mb-3">Testimonials</p>
            <h2 className="section-title text-white mb-4">What Our Members <span className="gradient-text">Say</span></h2>
          </div>

          <div className="reveal relative">
            <div className="overflow-hidden rounded-3xl">
              <div className="testimonial-track" style={{ transform: `translateX(-${testimonialIndex * 100}%)` }}>
                {TESTIMONIALS.map((testimonial, i) => (
                  <div key={i} className="min-w-full px-4">
                    <div className="glass-strong rounded-3xl p-8 md:p-12 text-center max-w-3xl mx-auto">
                      <div className="flex justify-center gap-1 mb-6">
                        {Array.from({ length: testimonial.rating }).map((_, j) => (
                          <StarIcon key={j} className="w-5 h-5 text-yellow-400" fill />
                        ))}
                      </div>
                      <p className="text-lg md:text-xl text-gray-200 leading-relaxed mb-8 italic">&ldquo;{testimonial.text}&rdquo;</p>
                      <div>
                        <p className="font-bold text-white text-lg">{testimonial.name}</p>
                        <p className="text-neon text-sm">Verified Member</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-center gap-3 mt-8">
              {TESTIMONIALS.map((_, i) => (
                <button key={i} onClick={() => setTestimonialIndex(i)} className={`w-3 h-3 rounded-full transition-all duration-300 ${i === testimonialIndex ? "bg-neon w-8" : "bg-gray-600 hover:bg-gray-500"}`} aria-label={`Go to testimonial ${i + 1}`} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ FAQ ══════════ */}
      <section className="py-24 md:py-32 bg-dark-900 relative">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neon/20 to-transparent" />
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-16 reveal">
            <p className="section-subtitle mb-3">FAQ</p>
            <h2 className="section-title text-white mb-4">Got <span className="gradient-text">Questions?</span></h2>
          </div>

          <div className="space-y-4 reveal">
            {FAQS.map((faq, i) => (
              <div key={i} className={`faq-item glass rounded-xl overflow-hidden transition-all duration-300 ${openFaq === i ? "open neon-border" : ""}`}>
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between p-5 text-left">
                  <span className="font-semibold text-white pr-4">{faq.q}</span>
                  <span className="faq-icon text-neon shrink-0">
                    <PlusIcon className="w-5 h-5" />
                  </span>
                </button>
                <div className={`faq-answer ${openFaq === i ? "open" : ""}`}>
                  <p className="px-5 pb-5 text-gray-400 text-sm leading-relaxed">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ CONTACT ══════════ */}
      <section id="contact" className="py-24 md:py-32 bg-dark-800 relative">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neon/20 to-transparent" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 reveal">
            <p className="section-subtitle mb-3">Get In Touch</p>
            <h2 className="section-title text-white mb-4">Contact <span className="gradient-text">Us</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Ready to start your fitness journey? Reach out and we&apos;ll get you started.</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="reveal-left">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <input type="text" placeholder="Your Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className={`form-input ${formErrors.name ? "error" : ""}`} />
                    {formErrors.name && <p className="text-red-400 text-xs mt-1">{formErrors.name}</p>}
                  </div>
                  <div>
                    <input type="tel" placeholder="Phone Number" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className={`form-input ${formErrors.phone ? "error" : ""}`} />
                    {formErrors.phone && <p className="text-red-400 text-xs mt-1">{formErrors.phone}</p>}
                  </div>
                </div>
                <div>
                  <input type="email" placeholder="Email Address" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className={`form-input ${formErrors.email ? "error" : ""}`} />
                  {formErrors.email && <p className="text-red-400 text-xs mt-1">{formErrors.email}</p>}
                </div>
                <div>
                  <textarea placeholder="Your Message" rows={5} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className={`form-input resize-none ${formErrors.message ? "error" : ""}`} />
                  {formErrors.message && <p className="text-red-400 text-xs mt-1">{formErrors.message}</p>}
                </div>
                <button type="submit" disabled={formSubmitting} className="btn-primary w-full justify-center !py-4 text-base disabled:opacity-50">
                  {formSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-dark-900 border-t-transparent rounded-full animate-spin" />
                      Sending...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2"><SendIcon /> Send Message</span>
                  )}
                </button>
              </form>

              <div className="flex flex-col sm:flex-row gap-4 mt-6">
                <a href="tel:+919999999999" className="btn-secondary flex-1 justify-center">
                  <PhoneIcon /> Call Now
                </a>
                <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer" className="btn-secondary flex-1 justify-center !border-green-500/30 !text-green-400 hover:!border-green-400 hover:!text-green-300">
                  <WhatsAppIcon className="w-5 h-5" /> WhatsApp
                </a>
              </div>
            </div>

            <div className="reveal-right space-y-6">
              <div className="glass rounded-2xl overflow-hidden h-64 lg:h-72">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.265!2d73.9116!3d18.5196!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDMxJzEwLjYiTiA3M8KwNTQnNDEuOCJF!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%" height="100%" style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Titan Fitness Location"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { icon: MapPinIcon, title: "Location", info: "123 Fitness Avenue, MG Road, Pune 411001" },
                  { icon: PhoneIcon, title: "Phone", info: "+91 99999 99999" },
                  { icon: MailIcon, title: "Email", info: "info@titanfitness.in" },
                  { icon: ClockIcon, title: "Hours", info: "Mon–Sat: 5AM–11PM, Sun: 6AM–8PM" },
                ].map((item) => (
                  <div key={item.title} className="glass rounded-xl p-4 flex gap-3 items-start">
                    <div className="w-10 h-10 rounded-lg bg-neon/10 flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-neon" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{item.title}</p>
                      <p className="text-xs text-gray-400">{item.info}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ FOOTER ══════════ */}
      <footer className="bg-dark-900 pt-16 pb-8 relative">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neon/20 to-transparent" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="font-bebas text-2xl tracking-[0.1em] text-neon neon-text">TITAN</span>
                <span className="font-bebas text-2xl tracking-[0.1em] text-white">FITNESS</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-5">
                Where champions are forged. Premium fitness center dedicated to transforming lives through expert training and world-class facilities.
              </p>
              <div className="flex gap-3">
                {[InstagramIcon, FacebookIcon, YouTubeIcon, TwitterIcon].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 rounded-lg glass flex items-center justify-center text-gray-400 hover:text-neon hover:border-neon/30 transition-all">
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bebas text-xl tracking-wider text-white mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="text-gray-400 text-sm hover:text-neon transition-colors hover:pl-1 duration-300">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Opening Hours */}
            <div>
              <h4 className="font-bebas text-xl tracking-wider text-white mb-4">Opening Hours</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="flex justify-between"><span>Monday – Friday</span><span className="text-gray-300">5:00 AM – 11:00 PM</span></li>
                <li className="flex justify-between"><span>Saturday</span><span className="text-gray-300">5:00 AM – 11:00 PM</span></li>
                <li className="flex justify-between"><span>Sunday</span><span className="text-gray-300">6:00 AM – 8:00 PM</span></li>
              </ul>
              <div className="mt-4 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-neon animate-pulse" />
                <span className="text-neon text-xs font-medium">Pro & Elite: 24/7 Access</span>
              </div>
            </div>

            {/* Address */}
            <div>
              <h4 className="font-bebas text-xl tracking-wider text-white mb-4">Contact Info</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li className="flex gap-2"><MapPinIcon className="w-4 h-4 text-neon shrink-0 mt-0.5" /> 123 Fitness Avenue, MG Road, Pune 411001</li>
                <li className="flex gap-2"><PhoneIcon className="w-4 h-4 text-neon shrink-0" /> +91 99999 99999</li>
                <li className="flex gap-2"><MailIcon className="w-4 h-4 text-neon shrink-0" /> info@titanfitness.in</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/5 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">© {new Date().getFullYear()} Titan Fitness. All rights reserved.</p>
            <p className="text-gray-600 text-xs">Designed with 💚 for fitness enthusiasts</p>
          </div>
        </div>
      </footer>

      {/* ══════════ FLOATING ELEMENTS ══════════ */}
      {/* WhatsApp Button */}
      <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer" className="whatsapp-float" aria-label="Chat on WhatsApp">
        <WhatsAppIcon className="w-7 h-7 text-white" />
      </a>

      {/* Scroll to Top */}
      <button onClick={scrollToTop} className={`scroll-top ${showScrollTop ? "visible" : ""}`} aria-label="Scroll to top">
        <ChevronUpIcon className="w-5 h-5 text-neon" />
      </button>
    </>
  );
}
