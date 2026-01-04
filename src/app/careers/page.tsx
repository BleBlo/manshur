"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Clock, DollarSign, ArrowRight, Building, Users, Zap, Heart } from "lucide-react";

const benefits = [
  {
    icon: DollarSign,
    title: "Competitive Compensation",
    description: "Top-tier salary, equity, and performance bonuses",
  },
  {
    icon: Building,
    title: "Flexible Work",
    description: "Remote-first with optional Abu Dhabi office",
  },
  {
    icon: Heart,
    title: "Health & Wellness",
    description: "Comprehensive health, dental, and vision coverage",
  },
  {
    icon: Zap,
    title: "Learning Budget",
    description: "$5,000 annual budget for courses and conferences",
  },
];

const openings = [
  {
    id: "1",
    title: "Senior Backend Engineer",
    department: "Engineering",
    location: "Remote / Abu Dhabi",
    type: "Full-time",
    salary: "$180K - $250K",
    description: "Build and scale our high-performance trading infrastructure using Go, PostgreSQL, and Redis.",
  },
  {
    id: "2",
    title: "Senior Frontend Engineer",
    department: "Engineering",
    location: "Remote / Abu Dhabi",
    type: "Full-time",
    salary: "$160K - $220K",
    description: "Create beautiful, responsive trading interfaces with React, TypeScript, and Next.js.",
  },
  {
    id: "3",
    title: "Quantitative Researcher",
    department: "Research",
    location: "Abu Dhabi",
    type: "Full-time",
    salary: "$200K - $350K",
    description: "Develop market making algorithms and pricing models using statistical methods and ML.",
  },
  {
    id: "4",
    title: "Product Designer",
    department: "Design",
    location: "Remote",
    type: "Full-time",
    salary: "$140K - $180K",
    description: "Design intuitive trading experiences for web and mobile with data visualization focus.",
  },
  {
    id: "5",
    title: "Compliance Analyst",
    department: "Legal & Compliance",
    location: "Abu Dhabi",
    type: "Full-time",
    salary: "$100K - $140K",
    description: "Ensure regulatory compliance with GCGRA requirements and manage AML/KYC processes.",
  },
  {
    id: "6",
    title: "Growth Marketing Manager",
    department: "Marketing",
    location: "Remote",
    type: "Full-time",
    salary: "$120K - $160K",
    description: "Drive user acquisition and engagement through data-driven campaigns across channels.",
  },
  {
    id: "7",
    title: "Staff Engineer - Platform",
    department: "Engineering",
    location: "Remote / Abu Dhabi",
    type: "Full-time",
    salary: "$220K - $300K",
    description: "Lead platform architecture decisions and mentor engineering team on best practices.",
  },
  {
    id: "8",
    title: "Data Scientist",
    department: "Research",
    location: "Remote / Abu Dhabi",
    type: "Full-time",
    salary: "$150K - $220K",
    description: "Build predictive models for market dynamics and user behavior analysis using Python.",
  },
  {
    id: "9",
    title: "Mobile Engineer (iOS)",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    salary: "$150K - $200K",
    description: "Build our native iOS trading app using Swift and SwiftUI with real-time data integration.",
  },
  {
    id: "10",
    title: "DevOps Engineer",
    department: "Engineering",
    location: "Remote / Abu Dhabi",
    type: "Full-time",
    salary: "$140K - $190K",
    description: "Manage cloud infrastructure on AWS, implement CI/CD pipelines, ensure system reliability.",
  },
  {
    id: "11",
    title: "Content Marketing Lead",
    department: "Marketing",
    location: "Remote",
    type: "Full-time",
    salary: "$100K - $140K",
    description: "Create compelling content about prediction markets, trading strategies, and finance.",
  },
  {
    id: "12",
    title: "Customer Success Manager",
    department: "Operations",
    location: "Remote / Abu Dhabi",
    type: "Full-time",
    salary: "$80K - $120K",
    description: "Onboard and support high-value traders, ensuring excellent customer experience.",
  },
];

const departments = ["All", "Engineering", "Research", "Design", "Legal & Compliance", "Marketing", "Operations"];

export default function CareersPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 bg-background">
        {/* Hero */}
        <section className="container mx-auto px-4 py-16 text-center">
          <Badge className="mb-4 bg-primary/10 text-primary border-0">
            Founding Team
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Build the future of forecasting
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Join as a founding member of MANSHUR. We&apos;re looking for exceptional
            engineers, researchers, and operators to help build the most accurate
            prediction market in the world.
          </p>
          <a
            href="#openings"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white text-black font-medium hover:bg-white/90 transition-colors"
          >
            View Open Positions <ArrowRight className="h-4 w-4" />
          </a>
        </section>

        {/* Why Join */}
        <section className="bg-card/30 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold text-foreground mb-8 text-center">Why Join MANSHUR</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit) => (
                <div
                  key={benefit.title}
                  className="p-6 rounded-xl border border-border/30 bg-card"
                >
                  <benefit.icon className="h-8 w-8 text-white mb-4" />
                  <h3 className="font-semibold text-foreground mb-2">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Culture */}
        <section className="container mx-auto px-4 py-16">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-foreground mb-6">Why Join Early</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                MANSHUR is at the ground floor. Join now and you&apos;re not just an employee -
                you&apos;re a founding team member with significant equity and the chance to
                shape the company&apos;s direction from day one.
              </p>
              <p>
                We value intellectual honesty, first-principles thinking, and healthy debate.
                We celebrate being wrong because it means we learned something new.
              </p>
              <p>
                We&apos;re remote-first and building a global team. Work from anywhere while
                building the future of financial forecasting. Abu Dhabi HQ for those who prefer it.
              </p>
            </div>
          </div>
        </section>

        {/* Open Positions */}
        <section id="openings" className="bg-card/30 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold text-foreground mb-8">Open Positions</h2>

            {/* Department Filter */}
            <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
              {departments.map((dept) => (
                <button
                  key={dept}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                    dept === "All"
                      ? "bg-white text-black"
                      : "text-muted-foreground hover:text-foreground hover:bg-white/10"
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>

            {/* Job Listings */}
            <div className="space-y-4">
              {openings.map((job) => (
                <Card
                  key={job.id}
                  className="p-6 border-border/30 bg-card hover:border-border/50 transition-colors"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-foreground">{job.title}</h3>
                        <Badge className="bg-white/10 text-white border-0 text-xs">
                          {job.department}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{job.description}</p>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {job.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {job.type}
                        </span>
                        <span className="flex items-center gap-1">
                          <DollarSign className="h-4 w-4" />
                          {job.salary}
                        </span>
                      </div>
                    </div>
                    <button className="px-6 py-2 rounded-lg bg-white text-black font-medium hover:bg-white/90 transition-colors whitespace-nowrap">
                      Apply Now
                    </button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="container mx-auto px-4 py-16 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Don&apos;t see the right role?
          </h2>
          <p className="text-muted-foreground mb-6">
            We&apos;re always looking for exceptional people. Reach out directly to the founder.
          </p>
          <a
            href="mailto:saif@6265labs.com"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border/30 text-foreground font-medium hover:bg-white/10 transition-colors"
          >
            <Users className="h-4 w-4" />
            saif@6265labs.com
          </a>
        </section>
      </main>

      <Footer />
    </div>
  );
}
