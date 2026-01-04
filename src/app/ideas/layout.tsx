"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { IdeasSidebar, IdeasMobileSidebar, MobileMenuButton } from "@/components/ideas/IdeasSidebar";
import { PostComposerModal } from "@/components/ideas/PostComposerModal";

export default function IdeasLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isComposerOpen, setIsComposerOpen] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Mobile Sidebar */}
      <IdeasMobileSidebar
        isOpen={isMobileSidebarOpen}
        onClose={() => setIsMobileSidebarOpen(false)}
        onPostClick={() => setIsComposerOpen(true)}
      />

      <main className="flex-1">
        <div className="container mx-auto px-4">
          <div className="flex gap-6">
            {/* Desktop Sidebar */}
            <div className="hidden lg:block w-64 shrink-0 py-6">
              <div className="sticky top-20">
                <IdeasSidebar onPostClick={() => setIsComposerOpen(true)} />
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 min-w-0 py-6">
              {/* Mobile menu button */}
              <div className="lg:hidden mb-4">
                <MobileMenuButton onClick={() => setIsMobileSidebarOpen(true)} />
              </div>
              {children}
            </div>
          </div>
        </div>
      </main>

      <Footer />

      {/* Post Composer Modal */}
      <PostComposerModal
        isOpen={isComposerOpen}
        onClose={() => setIsComposerOpen(false)}
        onSubmit={(data) => {
          console.log("New post:", data);
          setIsComposerOpen(false);
        }}
      />
    </div>
  );
}
