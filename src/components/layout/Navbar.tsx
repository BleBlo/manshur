"use client";

import Link from "next/link";
import { useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AuthModal } from "@/components/auth/AuthModal";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Search,
  Menu,
  X,
} from "lucide-react";

const navLinks = [
  { name: "Markets", href: "/markets" },
  { name: "Ideas", href: "/ideas" },
  { name: "Live", href: "/live" },
  { name: "Optic", href: "/kalshi-engine" },
  { name: "Intelligence Rankings", href: "/leaderboard" },
  { name: "API", href: "/api-docs" },
];

// Manshur Logo Component - Prism with rainbow light dispersion
function ManshurLogo({ className = "h-8 w-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* White triangle prism */}
      <path
        d="M4 28L16 4L28 28H4Z"
        fill="white"
        stroke="white"
        strokeWidth="1"
      />
      {/* Inner triangle for depth */}
      <path
        d="M8 24L16 10L24 24H8Z"
        fill="none"
        stroke="rgba(255,255,255,0.3)"
        strokeWidth="0.5"
      />
      {/* Rainbow bars emerging from prism - chunky Atari style */}
      <rect x="26" y="8" width="12" height="3" fill="#EF4444" rx="0.5" />
      <rect x="27" y="12" width="11" height="3" fill="#F97316" rx="0.5" />
      <rect x="28" y="16" width="10" height="3" fill="#EAB308" rx="0.5" />
      <rect x="27" y="20" width="11" height="3" fill="#22C55E" rx="0.5" />
      <rect x="26" y="24" width="12" height="3" fill="#3B82F6" rx="0.5" />
    </svg>
  );
}

interface NavbarProps {
  hideUserDetails?: boolean;
}

export function Navbar({ hideUserDetails = false }: NavbarProps) {
  const { data: session } = useSession();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [authModal, setAuthModal] = useState<{
    isOpen: boolean;
    mode: "login" | "signup";
  }>({ isOpen: false, mode: "signup" });

  const openAuthModal = (mode: "login" | "signup") => {
    setAuthModal({ isOpen: true, mode });
    setIsMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-[#2B3139] bg-[#0B0E11]/95 backdrop-blur supports-[backdrop-filter]:bg-[#0B0E11]/80">
        <div className="container mx-auto flex h-14 items-center justify-between px-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <ManshurLogo className="h-7 w-9 transition-transform group-hover:scale-105" />
            <span className="text-lg font-bold text-[#EAECEF] tracking-wider">
              MANSHUR
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-[#848E9C] transition-colors hover:text-[#EAECEF]"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Search & Auth */}
          <div className="flex items-center gap-3">
            {/* Search - Desktop */}
            <div className="hidden md:flex relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5E6673]" />
              <Input
                type="search"
                placeholder="Search markets..."
                className="w-56 pl-9 h-9 bg-[#1E2329] border-[#2B3139] text-[#EAECEF] placeholder:text-[#5E6673] focus-visible:ring-1 focus-visible:ring-[#3861FB]"
              />
            </div>

            {/* Search - Mobile */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-[#848E9C] hover:text-[#EAECEF] hover:bg-[#1E2329]"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
            >
              <Search className="h-5 w-5" />
            </Button>

            {/* Auth Buttons */}
            <div className="hidden sm:flex items-center gap-2">
              {session ? (
                <div className="flex items-center gap-3">
                  {!hideUserDetails && (
                    <>
                      <span className="text-sm text-[#848E9C] hidden sm:inline">
                        {session.user?.email}
                      </span>
                      <button
                        onClick={() => signOut({ callbackUrl: "/" })}
                        className="text-sm text-[#848E9C] hover:text-[#EAECEF] transition-colors"
                      >
                        Sign out
                      </button>
                    </>
                  )}
                  <Avatar className="h-8 w-8 border border-[#2B3139]">
                    <AvatarImage src={session.user?.image || ""} alt={session.user?.name || ""} />
                    <AvatarFallback className="bg-[#1E2329] text-[#EAECEF]">{session.user?.name?.[0] || "U"}</AvatarFallback>
                  </Avatar>
                </div>
              ) : (
                <>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-[#848E9C] hover:text-[#EAECEF] hover:bg-[#1E2329]"
                    onClick={() => openAuthModal("login")}
                  >
                    Log in
                  </Button>
                  <Button
                    size="sm"
                    className="bg-[#F0B90B] text-[#0B0E11] hover:bg-[#F0B90B]/90 font-semibold"
                    onClick={() => openAuthModal("signup")}
                  >
                    Sign up
                  </Button>
                </>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-[#848E9C] hover:text-[#EAECEF] hover:bg-[#1E2329]"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {isSearchOpen && (
          <div className="md:hidden border-t border-[#2B3139] p-4 bg-[#0B0E11]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5E6673]" />
              <Input
                type="search"
                placeholder="Search markets..."
                className="w-full pl-9 bg-[#1E2329] border-[#2B3139] text-[#EAECEF] placeholder:text-[#5E6673]"
                autoFocus
              />
            </div>
          </div>
        )}

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-[#2B3139] bg-[#0B0E11]">
            <nav className="container mx-auto flex flex-col px-4 py-4 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-[#848E9C] transition-colors hover:text-[#EAECEF] py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="flex flex-col gap-2 pt-4 border-t border-[#2B3139]">
                {session ? (
                  <>
                    <div className="flex items-center gap-3 py-2">
                      <Avatar className="h-8 w-8 border border-[#2B3139]">
                        <AvatarImage src={session.user?.image || ""} alt={session.user?.name || ""} />
                        <AvatarFallback className="bg-[#1E2329] text-[#EAECEF]">{session.user?.name?.[0] || "U"}</AvatarFallback>
                      </Avatar>
                      {!hideUserDetails && (
                        <span className="text-sm text-[#848E9C]">
                          {session.user?.email}
                        </span>
                      )}
                    </div>
                    {!hideUserDetails && (
                      <Button
                        variant="outline"
                        className="w-full border-[#2B3139] text-[#EAECEF] hover:bg-[#1E2329]"
                        onClick={() => signOut({ callbackUrl: "/" })}
                      >
                        Sign out
                      </Button>
                    )}
                  </>
                ) : (
                  <>
                    <Button
                      variant="outline"
                      className="w-full border-[#2B3139] text-[#EAECEF] hover:bg-[#1E2329]"
                      onClick={() => openAuthModal("login")}
                    >
                      Log in
                    </Button>
                    <Button
                      className="w-full bg-[#F0B90B] text-[#0B0E11] hover:bg-[#F0B90B]/90 font-semibold"
                      onClick={() => openAuthModal("signup")}
                    >
                      Sign up
                    </Button>
                  </>
                )}
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Auth Modal */}
      <AuthModal
        isOpen={authModal.isOpen}
        onClose={() => setAuthModal({ ...authModal, isOpen: false })}
        defaultMode={authModal.mode}
      />
    </>
  );
}

// Export logo for use in other components
export { ManshurLogo };
