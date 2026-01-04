"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card } from "@/components/ui/card";
import { CheckCircle, AlertCircle, Clock, Activity } from "lucide-react";

const services = [
  {
    name: "Trading Platform",
    status: "operational",
    uptime: "99.99%",
    lastIncident: "None in last 90 days",
  },
  {
    name: "API",
    status: "operational",
    uptime: "99.98%",
    lastIncident: "None in last 90 days",
  },
  {
    name: "User Authentication",
    status: "operational",
    uptime: "99.99%",
    lastIncident: "None in last 90 days",
  },
  {
    name: "Deposits",
    status: "operational",
    uptime: "99.95%",
    lastIncident: "Minor delay on Dec 5",
  },
  {
    name: "Withdrawals",
    status: "operational",
    uptime: "99.97%",
    lastIncident: "None in last 90 days",
  },
  {
    name: "Market Data",
    status: "operational",
    uptime: "99.99%",
    lastIncident: "None in last 90 days",
  },
];

const recentIncidents = [
  {
    date: "2025-12-05",
    title: "Deposit Processing Delay",
    status: "resolved",
    description: "Some bank deposits experienced delays of up to 2 hours due to a third-party processing issue. All deposits have been credited.",
    duration: "2 hours",
  },
  {
    date: "2025-11-28",
    title: "Market Data Feed Interruption",
    status: "resolved",
    description: "Brief interruption to real-time market data affecting price updates. Failover to backup feed completed successfully.",
    duration: "15 minutes",
  },
  {
    date: "2025-11-20",
    title: "Scheduled Maintenance",
    status: "resolved",
    description: "Planned maintenance window for infrastructure upgrades. All services were restored on schedule.",
    duration: "30 minutes",
  },
  {
    date: "2025-11-15",
    title: "Authentication Service Degradation",
    status: "resolved",
    description: "Some users experienced slower login times due to increased traffic. Additional capacity deployed.",
    duration: "1 hour",
  },
  {
    date: "2025-11-10",
    title: "API Latency",
    status: "resolved",
    description: "Increased API response times affecting some users. Root cause identified and fixed.",
    duration: "45 minutes",
  },
  {
    date: "2025-10-25",
    title: "Scheduled Database Migration",
    status: "resolved",
    description: "Planned database migration to improve performance. Trading was paused for the duration.",
    duration: "2 hours",
  },
  {
    date: "2025-10-12",
    title: "Mobile Web Performance",
    status: "resolved",
    description: "Mobile users experienced slower page loads due to CDN configuration issue. Fixed with CDN update.",
    duration: "3 hours",
  },
];

const uptimeData = [
  { day: "Mon", uptime: 100 },
  { day: "Tue", uptime: 100 },
  { day: "Wed", uptime: 100 },
  { day: "Thu", uptime: 99.9 },
  { day: "Fri", uptime: 100 },
  { day: "Sat", uptime: 100 },
  { day: "Sun", uptime: 100 },
];

export default function StatusPage() {
  const allOperational = services.every((s) => s.status === "operational");

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 bg-background">
        <div className="container mx-auto px-4 py-12">
          {/* Overall Status */}
          <Card
            className={`p-6 mb-8 border-border/30 ${
              allOperational ? "bg-emerald-500/10 border-emerald-500/30" : "bg-yellow-500/10 border-yellow-500/30"
            }`}
          >
            <div className="flex items-center gap-4">
              {allOperational ? (
                <CheckCircle className="h-8 w-8 text-emerald-400" />
              ) : (
                <AlertCircle className="h-8 w-8 text-yellow-400" />
              )}
              <div>
                <h1 className="text-2xl font-bold text-foreground">
                  {allOperational ? "All Systems Operational" : "Some Systems Experiencing Issues"}
                </h1>
                <p className="text-muted-foreground">
                  Last updated: {new Date().toLocaleString()}
                </p>
              </div>
            </div>
          </Card>

          {/* Uptime Chart */}
          <Card className="p-6 mb-8 border-border/30 bg-card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-foreground">7-Day Uptime</h2>
              <div className="flex items-center gap-2 text-emerald-400">
                <Activity className="h-4 w-4" />
                <span className="font-mono text-sm">99.99%</span>
              </div>
            </div>
            <div className="flex items-end gap-2 h-24">
              {uptimeData.map((day) => (
                <div key={day.day} className="flex-1 flex flex-col items-center gap-2">
                  <div
                    className={`w-full rounded-t transition-all ${
                      day.uptime === 100 ? "bg-emerald-500" : "bg-yellow-500"
                    }`}
                    style={{ height: `${day.uptime}%` }}
                  />
                  <span className="text-xs text-muted-foreground">{day.day}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Services */}
          <section className="mb-12">
            <h2 className="text-xl font-semibold text-foreground mb-4">Services</h2>
            <div className="space-y-3">
              {services.map((service) => (
                <Card
                  key={service.name}
                  className="p-4 border-border/30 bg-card flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    {service.status === "operational" ? (
                      <CheckCircle className="h-5 w-5 text-emerald-400" />
                    ) : (
                      <AlertCircle className="h-5 w-5 text-yellow-400" />
                    )}
                    <span className="font-medium text-foreground">{service.name}</span>
                  </div>
                  <div className="flex items-center gap-6">
                    <span className="text-sm text-muted-foreground hidden md:block">
                      {service.lastIncident}
                    </span>
                    <span className="font-mono text-sm text-emerald-400">{service.uptime}</span>
                    <span
                      className={`text-sm font-medium ${
                        service.status === "operational" ? "text-emerald-400" : "text-yellow-400"
                      }`}
                    >
                      {service.status === "operational" ? "Operational" : "Degraded"}
                    </span>
                  </div>
                </Card>
              ))}
            </div>
          </section>

          {/* Recent Incidents */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4">Recent Incidents</h2>
            <div className="space-y-4">
              {recentIncidents.map((incident, index) => (
                <Card key={index} className="p-4 border-border/30 bg-card">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-medium text-foreground">{incident.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {new Date(incident.date).toLocaleDateString("en-US", {
                          month: "long",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">{incident.duration}</span>
                      <span className="px-2 py-1 rounded text-xs font-medium bg-emerald-500/20 text-emerald-400">
                        {incident.status}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{incident.description}</p>
                </Card>
              ))}
            </div>
          </section>

          {/* Subscribe */}
          <Card className="mt-12 p-6 border-border/30 bg-card text-center">
            <h2 className="text-lg font-semibold text-foreground mb-2">Get Status Updates</h2>
            <p className="text-muted-foreground mb-4">
              Subscribe to receive notifications about incidents and maintenance.
            </p>
            <div className="flex max-w-md mx-auto gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 rounded-lg border border-border/30 bg-white/5 focus:outline-none focus:ring-1 focus:ring-white/30"
              />
              <button className="px-6 py-2 rounded-lg bg-white text-black font-medium hover:bg-white/90 transition-colors">
                Subscribe
              </button>
            </div>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
