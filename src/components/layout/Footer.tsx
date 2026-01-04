"use client";

import Link from "next/link";
import { ManshurLogo } from "./Navbar";

const footerLinks = {
  Product: [
    { name: "Markets", href: "/markets" },
    { name: "Optic Engine", href: "/kalshi-engine" },
    { name: "Intelligence Rankings", href: "/leaderboard" },
    { name: "API", href: "/api-docs" },
    { name: "Mobile App", href: "#" },
  ],
  Intelligence: [
    { name: "Rankings", href: "/leaderboard" },
    { name: "Ideas Feed", href: "/ideas" },
    { name: "How Intelligence Works", href: "/help#intelligence" },
    { name: "API", href: "/api-docs" },
  ],
  Company: [
    { name: "About", href: "/about" },
    { name: "Blog", href: "/blog" },
    { name: "Careers", href: "/careers" },
    { name: "Press", href: "/press" },
  ],
  Legal: [
    { name: "Terms of Service", href: "/terms" },
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Risk Disclosure", href: "/risk" },
    { name: "AML Policy", href: "/aml" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-[#2B3139] bg-[#0B0E11] mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <ManshurLogo className="h-7 w-9" />
              <span className="text-lg font-bold text-[#EAECEF] tracking-wider">MANSHUR</span>
            </Link>
            <p className="text-sm text-[#848E9C] mb-4">
              The Prediction Market Powered by Collective Intelligence
            </p>
            <p className="text-xs text-[#5E6673]">
              A 6265labs product
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold text-[#EAECEF] mb-4">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#848E9C] hover:text-[#EAECEF] transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 mt-8 border-t border-[#2B3139]">
          <p className="text-xs text-[#5E6673]">
            © {new Date().getFullYear()} 6265labs. All rights reserved.
          </p>
          <p className="text-xs text-[#5E6673] mt-2 md:mt-0">
            Designed for UAE GCGRA compliance
          </p>
        </div>
      </div>
    </footer>
  );
}
