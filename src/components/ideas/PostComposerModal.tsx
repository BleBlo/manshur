"use client";

import { useState, useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Image,
  Link2,
  X,
  Hash,
  TrendingUp,
  TrendingDown,
  Search,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface PostComposerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit?: (data: PostData) => void;
}

export interface PostData {
  content: string;
  linkedMarketSlug?: string;
  linkedMarketTitle?: string;
  tags: string[];
  position?: {
    side: "yes" | "no";
    amount: number;
  };
  imageUrl?: string;
}

// Mock markets for linking
const mockMarketsToLink = [
  { slug: "trump-2024", title: "Will Trump win the 2024 election?" },
  { slug: "btc-100k", title: "Will Bitcoin reach $100K by end of 2024?" },
  { slug: "fed-rate-cut", title: "Will the Fed cut rates in Q1 2025?" },
  { slug: "spacex-mars", title: "Will SpaceX launch humans to Mars by 2030?" },
  { slug: "ai-regulation", title: "Will major AI regulation pass in 2024?" },
];

export function PostComposerModal({
  isOpen,
  onClose,
  onSubmit,
}: PostComposerModalProps) {
  const [content, setContent] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [showTagInput, setShowTagInput] = useState(false);
  const [showMarketSearch, setShowMarketSearch] = useState(false);
  const [marketSearch, setMarketSearch] = useState("");
  const [linkedMarket, setLinkedMarket] = useState<{
    slug: string;
    title: string;
  } | null>(null);
  const [showPositionPicker, setShowPositionPicker] = useState(false);
  const [position, setPosition] = useState<{
    side: "yes" | "no";
    amount: number;
  } | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const maxChars = 1000;
  const charCount = content.length;

  const filteredMarkets = mockMarketsToLink.filter((m) =>
    m.title.toLowerCase().includes(marketSearch.toLowerCase())
  );

  const handleAddTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()]);
      setTagInput("");
    }
  };

  const handleRemoveTag = (tag: string) => {
    setTags(tags.filter((t) => t !== tag));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddTag();
    }
  };

  const handleLinkMarket = (market: { slug: string; title: string }) => {
    setLinkedMarket(market);
    setShowMarketSearch(false);
    setMarketSearch("");
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    if (!content.trim()) return;

    onSubmit?.({
      content,
      linkedMarketSlug: linkedMarket?.slug,
      linkedMarketTitle: linkedMarket?.title,
      tags,
      position: position || undefined,
      imageUrl: imagePreview || undefined,
    });

    // Reset form
    setContent("");
    setTags([]);
    setLinkedMarket(null);
    setPosition(null);
    setImagePreview(null);
    onClose();
  };

  const handleClose = () => {
    // Reset form on close
    setContent("");
    setTags([]);
    setTagInput("");
    setShowTagInput(false);
    setShowMarketSearch(false);
    setMarketSearch("");
    setLinkedMarket(null);
    setShowPositionPicker(false);
    setPosition(null);
    setImagePreview(null);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-xl bg-card border-border/30 max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold text-foreground">
            Create Post
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-2">
          {/* Main input area */}
          <div className="flex gap-3">
            <Avatar className="h-10 w-10 shrink-0">
              <AvatarFallback className="bg-primary/10 text-primary text-sm">
                YO
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 min-w-0">
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="What's your prediction?"
                rows={4}
                maxLength={maxChars}
                className="w-full p-0 bg-transparent border-0 resize-none focus:outline-none focus:ring-0 placeholder:text-muted-foreground text-foreground text-base"
              />
            </div>
          </div>

          {/* Image preview */}
          {imagePreview && (
            <div className="relative ml-13 rounded-xl overflow-hidden border border-border/30">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imagePreview}
                alt="Preview"
                className="w-full max-h-64 object-cover"
              />
              <button
                onClick={() => setImagePreview(null)}
                className="absolute top-2 right-2 p-1.5 rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* Linked market */}
          {linkedMarket && (
            <div className="ml-13 p-3 rounded-lg bg-white/5 border border-border/30">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Link2 className="h-4 w-4 text-primary shrink-0" />
                  <span className="text-sm text-foreground font-medium">
                    {linkedMarket.title}
                  </span>
                </div>
                <button
                  onClick={() => setLinkedMarket(null)}
                  className="p-1 rounded-full hover:bg-white/10 text-muted-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Position picker */}
              {!position && (
                <div className="mt-3 flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">
                    Share your position?
                  </span>
                  <button
                    onClick={() => setShowPositionPicker(true)}
                    className="text-xs text-primary hover:underline"
                  >
                    Add position
                  </button>
                </div>
              )}

              {showPositionPicker && !position && (
                <div className="mt-3 space-y-2">
                  <div className="flex gap-2">
                    <button
                      onClick={() =>
                        setPosition({ side: "yes", amount: 100 })
                      }
                      className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 transition-colors"
                    >
                      <TrendingUp className="h-4 w-4" />
                      YES
                    </button>
                    <button
                      onClick={() =>
                        setPosition({ side: "no", amount: 100 })
                      }
                      className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 transition-colors"
                    >
                      <TrendingDown className="h-4 w-4" />
                      NO
                    </button>
                  </div>
                </div>
              )}

              {position && (
                <div className="mt-3 flex items-center gap-2">
                  <div
                    className={cn(
                      "flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium",
                      position.side === "yes"
                        ? "bg-emerald-500/10 text-emerald-400"
                        : "bg-rose-500/10 text-rose-400"
                    )}
                  >
                    {position.side === "yes" ? (
                      <TrendingUp className="h-3 w-3" />
                    ) : (
                      <TrendingDown className="h-3 w-3" />
                    )}
                    {position.side.toUpperCase()}
                  </div>
                  <Input
                    type="number"
                    value={position.amount}
                    onChange={(e) =>
                      setPosition({
                        ...position,
                        amount: parseInt(e.target.value) || 0,
                      })
                    }
                    className="w-24 h-8 bg-white/5 border-border/30 text-sm"
                    placeholder="Amount"
                  />
                  <span className="text-xs text-muted-foreground">shares</span>
                  <button
                    onClick={() => {
                      setPosition(null);
                      setShowPositionPicker(false);
                    }}
                    className="ml-auto p-1 rounded-full hover:bg-white/10 text-muted-foreground"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Market search */}
          {showMarketSearch && (
            <div className="ml-13 space-y-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  value={marketSearch}
                  onChange={(e) => setMarketSearch(e.target.value)}
                  placeholder="Search markets..."
                  className="pl-9 h-10 bg-white/5 border-border/30"
                  autoFocus
                />
              </div>
              <div className="max-h-48 overflow-y-auto space-y-1">
                {filteredMarkets.map((market) => (
                  <button
                    key={market.slug}
                    onClick={() => handleLinkMarket(market)}
                    className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/5 text-sm text-foreground transition-colors"
                  >
                    {market.title}
                  </button>
                ))}
                {filteredMarkets.length === 0 && (
                  <p className="px-3 py-2 text-sm text-muted-foreground">
                    No markets found
                  </p>
                )}
              </div>
              <button
                onClick={() => {
                  setShowMarketSearch(false);
                  setMarketSearch("");
                }}
                className="text-xs text-muted-foreground hover:text-foreground"
              >
                Cancel
              </button>
            </div>
          )}

          {/* Tags */}
          {(tags.length > 0 || showTagInput) && (
            <div className="ml-13 flex flex-wrap items-center gap-2">
              {tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="secondary"
                  className="bg-white/5 text-muted-foreground gap-1 pr-1"
                >
                  #{tag}
                  <button
                    onClick={() => handleRemoveTag(tag)}
                    className="p-0.5 rounded-full hover:bg-white/10"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
              {showTagInput && (
                <Input
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  onBlur={() => {
                    handleAddTag();
                    if (!tagInput.trim()) setShowTagInput(false);
                  }}
                  placeholder="Add tag..."
                  className="w-24 h-7 text-sm bg-white/5 border-border/30"
                  autoFocus
                />
              )}
            </div>
          )}

          {/* Toolbar */}
          <div className="flex items-center justify-between pt-2 border-t border-border/30">
            <div className="flex items-center gap-1">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageSelect}
                className="hidden"
              />
              <Button
                variant="ghost"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
                className="text-muted-foreground hover:text-foreground gap-2"
              >
                <Image className="h-4 w-4" />
                <span className="hidden sm:inline">Image</span>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowMarketSearch(!showMarketSearch)}
                className={cn(
                  "gap-2",
                  linkedMarket
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Link2 className="h-4 w-4" />
                <span className="hidden sm:inline">Link Market</span>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowTagInput(true)}
                className={cn(
                  "gap-2",
                  tags.length > 0
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Hash className="h-4 w-4" />
                <span className="hidden sm:inline">Tags</span>
              </Button>
            </div>

            <div className="flex items-center gap-3">
              <span
                className={cn(
                  "text-xs",
                  charCount > maxChars * 0.9
                    ? "text-rose-400"
                    : "text-muted-foreground"
                )}
              >
                {charCount}/{maxChars}
              </span>
              <Button
                onClick={handleSubmit}
                disabled={!content.trim()}
                className="bg-white text-black hover:bg-white/90 h-9"
              >
                Post
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
