"use client";

import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search } from "lucide-react";

const allTags = [
  "All",
  "ai",
  "c#",
  "c++",
  "cheat sheets",
  "competitions",
  "computer science",
  "css",
  "data science",
  "dsa",
  "esp32",
  "free api",
  "free certificates",
  "free data",
  "general purpose",
  "git",
  "interview prep",
  "javascript",
  "machine learning",
  "project ideas",
  "python",
  "r",
  "sql",
  "web dev",
];

interface SearchWithTagsProps {
  selectedTag: string;
  onTagSelect: (tag: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  totalResources: number;
  allResourcesCount: number;
}

export function SearchWithTags({
  selectedTag,
  onTagSelect,
  searchQuery,
  onSearchChange,
  totalResources,
  allResourcesCount,
}: SearchWithTagsProps) {
  return (
    <section className="py-8 md:py-12 px-4 border-b border-border">
      <div className="container mx-auto max-w-4xl">
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted" />
          <Input
            type="search"
            placeholder="Search resources..."
            className="pl-10 h-12 bg-card border-border"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-4">
          {allTags.map((tag) => (
            <Badge
              key={tag}
              variant={selectedTag === tag ? "default" : "outline"}
              className={`cursor-pointer px-3 py-1 text-xs md:text-sm ${
                selectedTag === tag
                  ? "bg-primary text-primary-foreground"
                  : "bg-transparent text-foreground border-border hover:bg-secondary/50"
              } rounded-full`}
              onClick={() => onTagSelect(tag)}
            >
              {tag}
            </Badge>
          ))}
        </div>

        <p className="text-sm text-secondary text-center">
          Showing {totalResources} of {allResourcesCount} resources
        </p>
      </div>
    </section>
  );
}
