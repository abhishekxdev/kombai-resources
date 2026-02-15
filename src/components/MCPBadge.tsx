import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Component } from "lucide-react";

interface MCPBadgeProps {
  name: string;
  href?: string;
}

export function MCPBadge({ name, href = "#" }: MCPBadgeProps) {
  return (
    <Link href={href}>
      <Badge 
        variant="outline" 
        className="px-4 py-2 text-sm font-normal bg-black border border-border hover:border-foreground/20 transition-colors whitespace-nowrap flex items-center gap-2 rounded-full"
      >
        <Component className="h-4 w-4" />
        {name}
      </Badge>
    </Link>
  );
}
