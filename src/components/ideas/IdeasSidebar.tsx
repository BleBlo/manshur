"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Home,
  MessageCircle,
  Bookmark,
  User,
  FileText,
  HelpCircle,
  CircleHelp,
  PenSquare,
  X,
  Menu,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SidebarItem {
  icon: React.ElementType;
  label: string;
  href: string;
}

const sidebarItems: SidebarItem[] = [
  { icon: Home, label: "Home", href: "/ideas" },
  { icon: MessageCircle, label: "Replies", href: "/ideas/replies" },
  { icon: Bookmark, label: "Bookmarks", href: "/ideas/bookmarks" },
  { icon: User, label: "Profile", href: "/ideas/profile" },
];

const bottomItems: SidebarItem[] = [
  { icon: FileText, label: "Community Guidelines", href: "/terms" },
  { icon: HelpCircle, label: "Support", href: "/help" },
  { icon: CircleHelp, label: "FAQs", href: "/help" },
];

interface IdeasSidebarProps {
  onPostClick?: () => void;
}

export function IdeasSidebar({ onPostClick }: IdeasSidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex flex-col w-64 h-[calc(100vh-4rem)] sticky top-16 border-r border-border/30 bg-background">
      <nav className="flex-1 p-4 space-y-1">
        {sidebarItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-white/10 text-foreground"
                  : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </Link>
          );
        })}

        <div className="pt-4 mt-4 border-t border-border/30">
          {bottomItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-muted-foreground hover:bg-white/5 hover:text-foreground transition-colors"
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </Link>
          ))}
        </div>
      </nav>

      <div className="p-4 border-t border-border/30">
        <Button
          onClick={onPostClick}
          className="w-full h-12 bg-white text-black hover:bg-white/90 font-semibold gap-2"
        >
          <PenSquare className="h-5 w-5" />
          Post
        </Button>
      </div>
    </aside>
  );
}

// Mobile sidebar as a slide-out drawer
export function IdeasMobileSidebar({
  isOpen,
  onClose,
  onPostClick,
}: {
  isOpen: boolean;
  onClose: () => void;
  onPostClick?: () => void;
}) {
  const pathname = usePathname();

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black/60 lg:hidden"
        onClick={onClose}
      />

      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-50 w-72 bg-background border-r border-border/30 lg:hidden animate-in slide-in-from-left duration-200">
        <div className="flex items-center justify-between p-4 border-b border-border/30">
          <span className="text-lg font-semibold text-foreground">Menu</span>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-white/5 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {sidebarItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                  isActive
                    ? "bg-white/10 text-foreground"
                    : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.label}
              </Link>
            );
          })}

          <div className="pt-4 mt-4 border-t border-border/30">
            {bottomItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={onClose}
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-muted-foreground hover:bg-white/5 hover:text-foreground transition-colors"
              >
                <item.icon className="h-5 w-5" />
                {item.label}
              </Link>
            ))}
          </div>
        </nav>

        <div className="p-4 border-t border-border/30">
          <Button
            onClick={() => {
              onClose();
              onPostClick?.();
            }}
            className="w-full h-12 bg-white text-black hover:bg-white/90 font-semibold gap-2"
          >
            <PenSquare className="h-5 w-5" />
            Post
          </Button>
        </div>
      </aside>
    </>
  );
}

// Mobile menu trigger button
export function MobileMenuButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="lg:hidden p-2 rounded-lg hover:bg-white/5 transition-colors"
    >
      <Menu className="h-6 w-6" />
    </button>
  );
}
