"use client"

import React, { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Menu,
  X,
  ArrowRight,
  ChevronRight,
  Mail,
  MapPin,
  Phone,
  Instagram,
  Facebook,
  Dumbbell,
  Target,
  Users,
  TrendingUp,
  Award,
  Clock,
  Star,
  CheckCircle2,
  Zap,
  MessageCircle,
} from "lucide-react"

const cn_util = (...inputs: any[]) => {
  return inputs.filter(Boolean).join(" ")
}

interface Feature {
  step: string
  title?: string
  content: string
  image: string
}

interface FeatureStepsProps {
  features: Feature[]
  className?: string
  title?: string
  autoPlayInterval?: number
}

function FeatureSteps({
  features,
  className,
  title = "How to get Started",
  autoPlayInterval = 3000,
}: FeatureStepsProps) {
  const [currentFeature, setCurrentFeature] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      if (progress < 100) {
        setProgress((prev) => prev + 100 / (autoPlayInterval / 100))
      } else {
        setCurrentFeature((prev) => (prev + 1) % features.length)
        setProgress(0)
      }
    }, 100)

    return () => clearInterval(timer)
  }, [progress, features.length, autoPlayInterval])

  return (
    <div className={cn_util("p-8 md:p-12", className)}>
      <div className="max-w-7xl mx-auto w-full">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-10 text-center">
          {title}
        </h2>

        <div className="flex flex-col md:grid md:grid-cols-2 gap-6 md:gap-10">
          <div className="order-2 md:order-1 space-y-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="flex items-center gap-6 md:gap-8"
                initial={{ opacity: 0.3 }}
                animate={{ opacity: index === currentFeature ? 1 : 0.3 }}
                transition={{ duration: 0.5 }}
              >
                <motion.div
                  className={cn_util(
                    "w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center border-2",
                    index === currentFeature
                      ? "bg-primary border-primary text-primary-foreground scale-110"
                      : "bg-muted border-muted-foreground",
                  )}
                >
                  {index <= currentFeature ? (
                    <span className="text-lg font-bold">✓</span>
                  ) : (
                    <span className="text-lg font-semibold">{index + 1}</span>
                  )}
                </motion.div>

                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-semibold">
                    {feature.title || feature.step}
                  </h3>
                  <p className="text-sm md:text-lg text-muted-foreground">
                    {feature.content}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="order-1 md:order-2 relative h-[200px] md:h-[300px] lg:h-[400px] overflow-hidden rounded-lg">
            <AnimatePresence mode="wait">
              {features.map(
                (feature, index) =>
                  index === currentFeature && (
                    <motion.div
                      key={index}
                      className="absolute inset-0 rounded-lg overflow-hidden"
                      initial={{ y: 100, opacity: 0, rotateX: -20 }}
                      animate={{ y: 0, opacity: 1, rotateX: 0 }}
                      exit={{ y: -100, opacity: 0, rotateX: 20 }}
                      transition={{ duration: 0.5, ease: "easeInOut" }}
                    >
                      <img
                        src={feature.image}
                        alt={feature.step}
                        className="w-full h-full object-cover transition-transform transform"
                      />
                      <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-background via-background/50 to-transparent" />
                    </motion.div>
                  ),
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemFadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
}

function FitnessCoachWebsite() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const features = [
    {
      step: "Step 1",
      title: "Free Consultation Call",
      content: "WhatsApp or call Nilesh to discuss your goals, fitness level, and what you want to achieve.",
      image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&h=600&fit=crop",
    },
    {
      step: "Step 2",
      title: "Customized Program Design",
      content: "Get a structured workout and nutrition plan built specifically for your body type and goals.",
      image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&h=600&fit=crop",
    },
    {
      step: "Step 3",
      title: "Begin Your Transformation",
      content: "Start training with ongoing support, accountability, and expert guidance every step of the way.",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop",
    },
  ]

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-background via-background to-muted/20">
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={cn_util(
          "sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60",
          scrollY > 50 ? "shadow-md" : ""
        )}
      >
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <a href="/" className="flex items-center space-x-3">
              <motion.div
                whileHover={{ rotate: 5, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                className="h-10 w-10 rounded-full bg-primary flex items-center justify-center"
              >
                <Dumbbell className="h-5 w-5 text-primary-foreground" />
              </motion.div>
              <span className="font-bold text-xl">Nilesh Fitness Coach</span>
            </a>
          </div>
          <nav className="hidden md:flex gap-6">
            <a href="#features" className="text-sm font-medium transition-colors hover:text-primary">
              Services
            </a>
            <a href="#how-it-works" className="text-sm font-medium transition-colors hover:text-primary">
              How It Works
            </a>
            <a href="#testimonials" className="text-sm font-medium transition-colors hover:text-primary">
              Testimonials
            </a>
            <a href="#contact" className="text-sm font-medium transition-colors hover:text-primary">
              Contact
            </a>
          </nav>
          <div className="hidden md:flex items-center gap-3">
            <Button size="sm" className="rounded-full">
              Book Free Session
            </Button>
          </div>
          <button className="flex md:hidden" onClick={toggleMenu}>
            <Menu className="h-6 w-6" />
            <span className="sr-only">Toggle menu</span>
          </button>
        </div>
      </motion.header>

      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-background md:hidden"
        >
          <div className="container flex h-16 items-center justify-between">
            <div className="flex items-center gap-3">
              <a href="/" className="flex items-center space-x-3">
                <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center">
                  <Dumbbell className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="font-bold text-xl">Nilesh Fitness Coach</span>
              </a>
            </div>
            <button onClick={toggleMenu}>
              <X className="h-6 w-6" />
              <span className="sr-only">Close menu</span>
            </button>
          </div>
          <motion.nav
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="container grid gap-3 pb-8 pt-6"
          >
            {["Services", "How It Works", "Testimonials", "Contact"].map((item, index) => (
              <motion.div key={index} variants={itemFadeIn}>
                <a
                  href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                  className="flex items-center justify-between rounded-full px-4 py-3 text-lg font-medium hover:bg-accent"
                  onClick={toggleMenu}
                >
                  {item}
                  <ChevronRight className="h-4 w-4" />
                </a>
              </motion.div>
            ))}
            <motion.div variants={itemFadeIn} className="pt-4">
              <Button className="w-full rounded-full">Book Free Session</Button>
            </motion.div>
          </motion.nav>
        </motion.div>
      )}

      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 overflow-hidden">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                className="flex flex-col justify-center space-y-4"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-3">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5 }}
                      className="inline-flex items-center rounded-full bg-yellow-500/10 px-4 py-1.5 text-sm font-semibold text-yellow-600 dark:text-yellow-400 border border-yellow-500/20"
                    >
                      <Star className="mr-1.5 h-4 w-4 fill-yellow-500 text-yellow-500" />
                      5.0 Rated Trainer
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.1 }}
                      className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary border border-primary/20"
                    >
                      <MapPin className="mr-1.5 h-4 w-4" />
                      Koregaon Park, Pune
                    </motion.div>
                  </div>
                  <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    className="text-4xl font-black tracking-tight sm:text-5xl xl:text-6xl/none"
                  >
                    Personal Trainer in Koregaon Park Pune{" "}
                    <span className="bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
                      – Train with Nilesh
                    </span>
                  </motion.h1>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.4 }}
                    className="max-w-[600px] text-muted-foreground md:text-xl font-medium"
                  >
                    Helping clients achieve real weight loss and muscle transformation with structured, science-based coaching.
                  </motion.p>
                </div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.6 }}
                  className="flex flex-col gap-3 sm:flex-row"
                >
                  <Button size="lg" className="rounded-full group bg-green-600 hover:bg-green-700 text-white font-bold shadow-lg hover:shadow-xl transition-all" asChild>
                    <a href="https://wa.me/917769879817" target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="mr-2 h-5 w-5" />
                      WhatsApp Nilesh Now
                      <motion.span
                        initial={{ x: 0 }}
                        whileHover={{ x: 5 }}
                        transition={{ type: "spring", stiffness: 400, damping: 10 }}
                      >
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </motion.span>
                    </a>
                  </Button>
                  <Button variant="outline" size="lg" className="rounded-full border-2 font-semibold" asChild>
                    <a href="#contact">
                      Book Free Consultation
                    </a>
                  </Button>
                </motion.div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="flex items-center justify-center"
              >
                <div className="relative h-[350px] w-full md:h-[450px] lg:h-[500px] xl:h-[550px] overflow-hidden rounded-3xl">
                  <img
                    src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&h=800&fit=crop"
                    alt="Fitness Training"
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section id="features" className="w-full py-12 md:py-24 lg:py-32">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="container px-4 md:px-6"
          >
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <div className="space-y-3">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-bold text-primary border border-primary/20"
                >
                  Training Programs
                </motion.div>
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="text-3xl font-black tracking-tight sm:text-4xl md:text-5xl"
                >
                  Fitness Coach in Pune – Proven Training Programs
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="mx-auto max-w-[900px] text-muted-foreground md:text-xl font-medium"
                >
                  Personalized programs built on discipline, accountability, and science-based coaching
                </motion.p>
              </div>
            </div>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mx-auto grid max-w-6xl items-stretch gap-8 lg:grid-cols-3"
            >
              {[
                {
                  icon: <TrendingUp className="h-12 w-12 text-primary" />,
                  title: "Weight Loss Transformation",
                  description: "Structured fat loss program with personalized nutrition and strength training. Lose weight sustainably while building lean muscle and improving overall fitness.",
                  features: ["Customized meal plans", "Weekly progress tracking", "1-on-1 accountability"],
                  price: "Contact for Pricing",
                  highlight: "Most Popular",
                },
                {
                  icon: <Dumbbell className="h-12 w-12 text-primary" />,
                  title: "Muscle Building Program",
                  description: "Build strength and size with progressive resistance training. Designed for those looking to gain lean muscle mass with proper form and technique.",
                  features: ["Strength-focused workouts", "Nutrition optimization", "Form correction & guidance"],
                  price: "Contact for Pricing",
                  highlight: "Best Results",
                },
                {
                  icon: <Target className="h-12 w-12 text-primary" />,
                  title: "Online Personal Coaching",
                  description: "Get expert coaching from anywhere. Perfect for busy professionals who need flexibility without compromising on results and accountability.",
                  features: ["Custom workout plans", "Video check-ins", "24/7 chat support"],
                  price: "Contact for Pricing",
                  highlight: "Most Flexible",
                },
              ].map((program, index) => (
                <motion.div
                  key={index}
                  variants={itemFadeIn}
                  whileHover={{ y: -10, scale: 1.02, transition: { duration: 0.3 } }}
                  className="group relative overflow-hidden rounded-3xl border-2 border-primary/20 p-8 shadow-lg transition-all hover:shadow-2xl hover:border-primary bg-background"
                >
                  <div className="absolute top-4 right-4">
                    <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary border border-primary/20">
                      {program.highlight}
                    </span>
                  </div>
                  <div className="space-y-6">
                    <div className="inline-flex items-center justify-center rounded-2xl bg-primary/10 p-4">{program.icon}</div>
                    <div>
                      <h3 className="text-2xl font-black mb-3">{program.title}</h3>
                      <p className="text-muted-foreground font-medium mb-4">{program.description}</p>
                      <div className="space-y-2 mb-4">
                        {program.features.map((feature, i) => (
                          <div key={i} className="flex items-center gap-2 text-sm">
                            <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                            <span className="font-medium">{feature}</span>
                          </div>
                        ))}
                      </div>
                      <p className="text-lg font-bold text-primary">{program.price}</p>
                    </div>
                    <Button className="w-full rounded-full font-bold group/btn bg-primary hover:bg-primary/90">
                      Get Started
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                    </Button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </section>

        <section id="how-it-works" className="w-full py-12 md:py-24 lg:py-32 bg-muted/30">
          <FeatureSteps
            features={features}
            title="How to Start Training with Nilesh"
            autoPlayInterval={4000}
          />
        </section>

        <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="container px-4 md:px-6"
          >
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <div className="space-y-3">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="inline-block rounded-full bg-muted px-4 py-1.5 text-sm"
                >
                  Success Stories
                </motion.div>
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl"
                >
                  Weight Loss Trainer Pune – Real Client Results
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="mx-auto max-w-[900px] text-muted-foreground md:text-xl"
                >
                  Verified testimonials from clients who trained with Nilesh in Koregaon Park, Pune
                </motion.p>
              </div>
            </div>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-2"
            >
              {[
                {
                  quote: "I lost 14 kgs in 3 months with Nilesh's guidance. His structured approach and constant accountability kept me on track. Highly recommend for anyone serious about weight loss in Pune.",
                  author: "Rohan Mehta",
                  role: "Software Engineer, Koregaon Park",
                  result: "Lost 14 kg",
                },
                {
                  quote: "Nilesh helped me build muscle and strength I never thought possible. His knowledge of training and nutrition is top-notch. Best personal trainer I've worked with in Pune.",
                  author: "Vikram Patil",
                  role: "Business Owner, Viman Nagar",
                  result: "Gained 7 kg muscle",
                },
                {
                  quote: "As a busy professional, I needed flexible timing and real results. Nilesh delivered both. Lost 11 kgs and feel the strongest I've ever been. Worth every rupee!",
                  author: "Anjali Desai",
                  role: "Marketing Manager, Koregaon Park",
                  result: "Lost 11 kg",
                },
              ].map((testimonial, index) => (
                <motion.div
                  key={index}
                  variants={itemFadeIn}
                  whileHover={{ y: -10 }}
                  className="flex flex-col justify-between rounded-3xl border bg-background p-6 shadow-sm"
                >
                  <div>
                    <div className="flex gap-0.5 text-yellow-500 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-current" />
                      ))}
                    </div>
                    <blockquote className="text-lg font-medium leading-relaxed mb-4">
                      "{testimonial.quote}"
                    </blockquote>
                    <div className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
                      <CheckCircle2 className="mr-1 h-4 w-4" />
                      {testimonial.result}
                    </div>
                  </div>
                  <div className="mt-6 flex items-center">
                    <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center">
                      <Users className="h-6 w-6 text-muted-foreground" />
                    </div>
                    <div className="ml-4">
                      <p className="font-medium">{testimonial.author}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </section>

        <section id="contact" className="w-full py-12 md:py-24 lg:py-32">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="container grid items-center gap-6 px-4 md:px-6 lg:grid-cols-2"
          >
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              <div className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-bold text-primary border border-primary/20">
                Get Started Today
              </div>
              <h2 className="text-3xl font-black tracking-tight md:text-4xl/tight">
                Book Your Free Consultation
              </h2>
              <p className="max-w-[600px] text-muted-foreground md:text-xl font-medium">
                Contact Nilesh directly to discuss your fitness goals and get started with a personalized plan.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button size="lg" className="rounded-full group bg-green-600 hover:bg-green-700 text-white font-bold shadow-lg hover:shadow-xl transition-all" asChild>
                  <a href="https://wa.me/917769879817" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-2 h-5 w-5" />
                    WhatsApp Now
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </Button>
                <Button size="lg" variant="outline" className="rounded-full border-2 font-semibold" asChild>
                  <a href="tel:+917769879817">
                    <Phone className="mr-2 h-5 w-5" />
                    Call: +91 77698 79817
                  </a>
                </Button>
              </div>
              <div className="mt-8 space-y-4">
                <motion.div whileHover={{ x: 5 }} className="flex items-start gap-3">
                  <div className="rounded-full bg-muted p-2">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium">Location</h3>
                    <p className="text-sm text-muted-foreground">Koregaon Park, Pune, Maharashtra</p>
                  </div>
                </motion.div>
                <motion.div whileHover={{ x: 5 }} className="flex items-start gap-3">
                  <div className="rounded-full bg-muted p-2">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium">Contact</h3>
                    <p className="text-sm text-muted-foreground">Available via WhatsApp & Call</p>
                  </div>
                </motion.div>
                <motion.div whileHover={{ x: 5 }} className="flex items-start gap-3">
                  <div className="rounded-full bg-muted p-2">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium">Phone</h3>
                    <p className="text-sm text-muted-foreground">+91 77698 79817</p>
                  </div>
                </motion.div>
              </div>
              <div className="mt-8 flex space-x-3">
                {[
                  { icon: <Instagram className="h-5 w-5" />, label: "Instagram" },
                  { icon: <Facebook className="h-5 w-5" />, label: "Facebook" },
                ].map((social, index) => (
                  <motion.div key={index} whileHover={{ y: -5, scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                    <a
                      href="#"
                      className="rounded-full border p-2 text-muted-foreground hover:text-foreground hover:border-primary transition-colors"
                    >
                      {social.icon}
                      <span className="sr-only">{social.label}</span>
                    </a>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="rounded-3xl border bg-background p-6 shadow-sm"
            >
              <h3 className="text-xl font-black">Send Nilesh a Message</h3>
              <p className="text-sm text-muted-foreground mb-6 font-medium">
                Fill out the form and Nilesh will get back to you within 24 hours
              </p>
              <form className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label htmlFor="first-name" className="text-sm font-medium">
                      First name
                    </label>
                    <Input id="first-name" placeholder="Enter your first name" className="rounded-full" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="last-name" className="text-sm font-medium">
                      Last name
                    </label>
                    <Input id="last-name" placeholder="Enter your last name" className="rounded-full" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    Email
                  </label>
                  <Input id="email" type="email" placeholder="Enter your email" className="rounded-full" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium">
                    Phone
                  </label>
                  <Input id="phone" type="tel" placeholder="Enter your phone number" className="rounded-full" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="goal" className="text-sm font-medium">
                    Fitness Goal
                  </label>
                  <Input id="goal" placeholder="e.g., Weight loss, Muscle gain" className="rounded-full" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium">
                    Message
                  </label>
                  <Textarea id="message" placeholder="Tell us about your fitness goals" className="min-h-[120px] rounded-3xl" />
                </div>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button type="submit" className="w-full rounded-full font-bold">
                    Send Message to Nilesh
                  </Button>
                </motion.div>
              </form>
            </motion.div>
          </motion.div>
        </section>
      </main>

      <footer className="w-full border-t">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="container grid gap-8 px-4 py-10 md:px-6 lg:grid-cols-4"
        >
          <div className="space-y-3">
            <a href="/" className="flex items-center space-x-3">
              <motion.div
                whileHover={{ rotate: 5, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                className="h-10 w-10 rounded-full bg-primary flex items-center justify-center"
              >
                <Dumbbell className="h-5 w-5 text-primary-foreground" />
              </motion.div>
              <span className="font-bold text-xl">Nilesh Fitness Coach</span>
            </a>
            <p className="text-sm text-muted-foreground font-medium">
              5.0 Rated Personal Trainer in Koregaon Park, Pune. Transforming lives through science-backed training and nutrition.
            </p>
            <div className="flex space-x-3">
              {[
                { icon: <Instagram className="h-5 w-5" />, label: "Instagram" },
                { icon: <Facebook className="h-5 w-5" />, label: "Facebook" },
              ].map((social, index) => (
                <motion.div key={index} whileHover={{ y: -5, scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                  <a href="#" className="text-muted-foreground hover:text-foreground">
                    {social.icon}
                    <span className="sr-only">{social.label}</span>
                  </a>
                </motion.div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-lg font-medium mb-4">Services</h3>
            <nav className="flex flex-col space-y-2 text-sm">
              <a href="#" className="text-muted-foreground hover:text-foreground">Weight Loss</a>
              <a href="#" className="text-muted-foreground hover:text-foreground">Muscle Gain</a>
              <a href="#" className="text-muted-foreground hover:text-foreground">Personal Training</a>
              <a href="#" className="text-muted-foreground hover:text-foreground">Nutrition Planning</a>
            </nav>
          </div>
          <div>
            <h3 className="text-lg font-medium mb-4">Quick Links</h3>
            <nav className="flex flex-col space-y-2 text-sm">
              <a href="#features" className="text-muted-foreground hover:text-foreground">Services</a>
              <a href="#how-it-works" className="text-muted-foreground hover:text-foreground">How It Works</a>
              <a href="#testimonials" className="text-muted-foreground hover:text-foreground">Testimonials</a>
              <a href="#contact" className="text-muted-foreground hover:text-foreground">Contact</a>
            </nav>
          </div>
          <div className="space-y-3">
            <h3 className="text-lg font-medium">Stay Updated</h3>
            <p className="text-sm text-muted-foreground">
              Get fitness tips and special offers delivered to your inbox
            </p>
            <form className="flex space-x-2">
              <Input type="email" placeholder="Your email" className="flex-1 rounded-full" />
              <Button type="submit" size="sm" className="rounded-full">
                Subscribe
              </Button>
            </form>
          </div>
        </motion.div>
        <div className="border-t">
          <div className="container flex flex-col items-center justify-between gap-4 py-6 md:h-16 md:flex-row md:py-0">
            <p className="text-xs text-muted-foreground font-medium">
              © {new Date().getFullYear()} Nilesh Fitness Coach. All rights reserved.
            </p>
            <p className="text-xs text-muted-foreground font-medium">
              Personal Training in Koregaon Park, Pune
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default FitnessCoachWebsite
