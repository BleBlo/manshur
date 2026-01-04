"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Code,
  Key,
  Zap,
  Shield,
  ChevronRight,
  Copy,
  Check,
} from "lucide-react";

const endpoints = [
  {
    method: "GET",
    path: "/v1/markets",
    description: "List all markets",
    params: [
      { name: "category", type: "string", required: false, description: "Filter by category" },
      { name: "status", type: "string", required: false, description: "Filter by status (open, closed, resolved)" },
      { name: "limit", type: "number", required: false, description: "Number of results (default: 50)" },
    ],
  },
  {
    method: "GET",
    path: "/v1/markets/{id}",
    description: "Get market details",
    params: [
      { name: "id", type: "string", required: true, description: "Market ID" },
    ],
  },
  {
    method: "GET",
    path: "/v1/markets/{id}/orderbook",
    description: "Get market order book",
    params: [
      { name: "id", type: "string", required: true, description: "Market ID" },
      { name: "depth", type: "number", required: false, description: "Order book depth (default: 10)" },
    ],
  },
  {
    method: "POST",
    path: "/v1/orders",
    description: "Place an order",
    params: [
      { name: "market_id", type: "string", required: true, description: "Market ID" },
      { name: "outcome_id", type: "string", required: true, description: "Outcome ID" },
      { name: "side", type: "string", required: true, description: "yes or no" },
      { name: "amount", type: "number", required: true, description: "Order amount in cents" },
      { name: "price", type: "number", required: false, description: "Limit price (omit for market order)" },
    ],
  },
  {
    method: "GET",
    path: "/v1/positions",
    description: "Get your positions",
    params: [],
  },
  {
    method: "GET",
    path: "/v1/account",
    description: "Get account info",
    params: [],
  },
];

const codeExamples = {
  curl: `curl -X GET "https://api.manshur.com/v1/markets" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json"`,
  python: `import requests

api_key = "YOUR_API_KEY"
headers = {"Authorization": f"Bearer {api_key}"}

response = requests.get(
    "https://api.manshur.com/v1/markets",
    headers=headers
)

markets = response.json()`,
  javascript: `const response = await fetch("https://api.manshur.com/v1/markets", {
  headers: {
    "Authorization": "Bearer YOUR_API_KEY",
    "Content-Type": "application/json"
  }
});

const markets = await response.json();`,
};

export default function APIDocsPage() {
  const [activeTab, setActiveTab] = useState<"curl" | "python" | "javascript">("curl");
  const [copied, setCopied] = useState(false);

  const copyCode = () => {
    navigator.clipboard.writeText(codeExamples[activeTab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 bg-background">
        <div className="container mx-auto px-4 py-12">
          <div className="mb-12">
            <h1 className="text-3xl font-bold text-foreground mb-4">API Documentation</h1>
            <p className="text-muted-foreground">
              Build powerful applications with the MANSHUR API.
            </p>
          </div>

          {/* Quick Start */}
          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-foreground mb-6">Quick Start</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="p-6 border-border/30 bg-card">
                <Key className="h-8 w-8 text-white mb-4" />
                <h3 className="font-semibold text-foreground mb-2">1. Get API Key</h3>
                <p className="text-sm text-muted-foreground">
                  Generate an API key from your account settings dashboard.
                </p>
              </Card>
              <Card className="p-6 border-border/30 bg-card">
                <Code className="h-8 w-8 text-white mb-4" />
                <h3 className="font-semibold text-foreground mb-2">2. Make Requests</h3>
                <p className="text-sm text-muted-foreground">
                  Use your API key to authenticate requests to our REST API.
                </p>
              </Card>
              <Card className="p-6 border-border/30 bg-card">
                <Zap className="h-8 w-8 text-white mb-4" />
                <h3 className="font-semibold text-foreground mb-2">3. Start Trading</h3>
                <p className="text-sm text-muted-foreground">
                  Place orders, manage positions, and build automated strategies.
                </p>
              </Card>
            </div>
          </section>

          {/* Authentication */}
          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-foreground mb-6">Authentication</h2>
            <Card className="p-6 border-border/30 bg-card">
              <div className="flex items-start gap-4 mb-4">
                <Shield className="h-6 w-6 text-white mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Bearer Token Authentication</h3>
                  <p className="text-muted-foreground">
                    All API requests must include your API key in the Authorization header.
                  </p>
                </div>
              </div>
              <div className="bg-black rounded-lg p-4 font-mono text-sm">
                <span className="text-muted-foreground">Authorization:</span>{" "}
                <span className="text-emerald-400">Bearer</span>{" "}
                <span className="text-yellow-400">YOUR_API_KEY</span>
              </div>
            </Card>
          </section>

          {/* Code Examples */}
          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-foreground mb-6">Code Examples</h2>
            <Card className="border-border/30 bg-card overflow-hidden">
              <div className="flex border-b border-border/30">
                {(["curl", "python", "javascript"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-3 text-sm font-medium transition-colors ${
                      activeTab === tab
                        ? "text-white border-b-2 border-white"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
                <button
                  onClick={copyCode}
                  className="ml-auto px-4 py-3 text-muted-foreground hover:text-white transition-colors"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>
              <pre className="p-4 overflow-x-auto">
                <code className="text-sm text-emerald-400">{codeExamples[activeTab]}</code>
              </pre>
            </Card>
          </section>

          {/* Endpoints */}
          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-foreground mb-6">Endpoints</h2>
            <div className="space-y-4">
              {endpoints.map((endpoint, index) => (
                <Card key={index} className="border-border/30 bg-card overflow-hidden">
                  <div className="p-4 flex items-center gap-4 border-b border-border/30">
                    <Badge
                      className={`font-mono text-xs ${
                        endpoint.method === "GET"
                          ? "bg-emerald-500/20 text-emerald-400"
                          : "bg-blue-500/20 text-blue-400"
                      } border-0`}
                    >
                      {endpoint.method}
                    </Badge>
                    <code className="font-mono text-white">{endpoint.path}</code>
                    <span className="text-muted-foreground ml-auto">{endpoint.description}</span>
                  </div>
                  {endpoint.params.length > 0 && (
                    <div className="p-4">
                      <p className="text-sm font-medium text-muted-foreground mb-3">Parameters</p>
                      <div className="space-y-2">
                        {endpoint.params.map((param) => (
                          <div
                            key={param.name}
                            className="flex items-center gap-4 text-sm"
                          >
                            <code className="font-mono text-white">{param.name}</code>
                            <span className="text-muted-foreground">{param.type}</span>
                            {param.required && (
                              <Badge className="bg-rose-500/20 text-rose-400 border-0 text-xs">
                                required
                              </Badge>
                            )}
                            <span className="text-muted-foreground">{param.description}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </Card>
              ))}
            </div>
          </section>

          {/* Rate Limits */}
          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-foreground mb-6">Rate Limits</h2>
            <Card className="p-6 border-border/30 bg-card">
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <p className="text-3xl font-bold font-mono text-foreground">1000</p>
                  <p className="text-muted-foreground">requests per minute</p>
                </div>
                <div>
                  <p className="text-3xl font-bold font-mono text-foreground">100</p>
                  <p className="text-muted-foreground">orders per minute</p>
                </div>
                <div>
                  <p className="text-3xl font-bold font-mono text-foreground">10ms</p>
                  <p className="text-muted-foreground">average latency</p>
                </div>
              </div>
            </Card>
          </section>

          {/* SDKs */}
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-6">SDKs & Libraries</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { name: "Python", status: "Available" },
                { name: "JavaScript/Node.js", status: "Available" },
                { name: "Go", status: "Q2 2026" },
                { name: "Rust", status: "Q3 2026" },
              ].map((sdk) => (
                <Card
                  key={sdk.name}
                  className="p-4 border-border/30 bg-card flex items-center justify-between"
                >
                  <span className="font-medium text-foreground">{sdk.name}</span>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-xs ${
                        sdk.status === "Available" ? "text-emerald-400" : "text-muted-foreground"
                      }`}
                    >
                      {sdk.status}
                    </span>
                    {sdk.status === "Available" && <ChevronRight className="h-4 w-4 text-muted-foreground" />}
                  </div>
                </Card>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
