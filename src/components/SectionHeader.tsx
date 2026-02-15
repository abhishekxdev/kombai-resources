import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface SectionHeaderProps {
  title: string;
  viewAllHref?: string;
}

export function SectionHeader({ title, viewAllHref = "#" }: SectionHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-6">
      <h2 className="text-2xl font-semibold">{title}</h2>
      <Link 
        href={viewAllHref}
        className="flex items-center gap-1 text-sm text-secondary hover:text-foreground transition-colors"
      >
        View all
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
