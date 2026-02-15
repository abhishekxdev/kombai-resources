import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ResourceCardProps {
  name: string;
  url: string;
  tags: string[];
  href?: string;
}

export function ResourceCard({ name, url, tags, href = "#" }: ResourceCardProps) {
  return (
    <Link href={href}>
      <Card className="bg-black border border-white/20 hover:border-white/40 transition-colors h-full rounded-none">
        <CardContent className="p-4 md:p-6">
          <h3 className="text-blue-400 font-medium mb-2 text-sm md:text-base break-words">{name}</h3>
          <p className="text-xs md:text-sm text-secondary mb-3 md:mb-4 break-all">{url}</p>
          <div className="flex flex-wrap gap-1.5 md:gap-2">
            {tags.map((tag) => (
              <Badge
                key={tag}
                variant="outline"
                className="text-xs px-2 py-0.5 text-white border-border bg-transparent"
              >
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
