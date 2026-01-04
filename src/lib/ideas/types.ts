// Ideas Feature Types

export interface IdeaAuthor {
  id: string;
  username: string;
  avatar?: string;
  isVerified?: boolean;
  calibrationScore?: number;
}

export interface IdeaPosition {
  side: "yes" | "no";
  contracts: number;
  avgPrice: number;
}

export interface IdeaMedia {
  type: "image" | "gif";
  url: string;
}

export interface IdeaEngagement {
  comments: number;
  likes: number;
  bookmarks: number;
  shares: number;
}

export interface IdeaUserInteraction {
  liked: boolean;
  bookmarked: boolean;
  commented: boolean;
}

export type IdeaStatus = "pending_review" | "live" | "rejected" | "resolved";

export interface IdeaPost {
  id: string;
  author: IdeaAuthor;
  createdAt: Date;
  marketTitle: string;
  content: string;
  status: IdeaStatus;
  relatedMarketSlug?: string;
  media?: IdeaMedia;
  engagement: IdeaEngagement;
  userInteraction: IdeaUserInteraction;
  tags?: string[];
  position?: IdeaPosition;
}

export interface LiveTrade {
  id: string;
  user: {
    id: string;
    username: string;
    avatar?: string;
  };
  market: {
    slug: string;
    title: string;
  };
  side: "yes" | "no";
  contracts: number;
  price: number;
  timestamp: Date;
  reasoning?: string;
}

export interface IdeaComment {
  id: string;
  author: IdeaAuthor;
  content: string;
  createdAt: Date;
  likes: number;
  liked: boolean;
  replies?: IdeaComment[];
}

export type IdeaCategory =
  | "trending"
  | "new"
  | "all"
  | "politics"
  | "sports"
  | "culture"
  | "crypto"
  | "climate"
  | "economics"
  | "companies"
  | "financials"
  | "tech"
  | "health"
  | "world";

export const IDEA_CATEGORIES: { id: IdeaCategory; label: string }[] = [
  { id: "trending", label: "Trending" },
  { id: "new", label: "New" },
  { id: "all", label: "All" },
  { id: "politics", label: "Politics" },
  { id: "sports", label: "Sports" },
  { id: "culture", label: "Culture" },
  { id: "crypto", label: "Crypto" },
  { id: "climate", label: "Climate" },
  { id: "economics", label: "Economics" },
  { id: "companies", label: "Companies" },
  { id: "financials", label: "Financials" },
  { id: "tech", label: "Tech & Science" },
  { id: "health", label: "Health" },
  { id: "world", label: "World" },
];
