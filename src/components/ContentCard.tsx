import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";

interface ContentCardProps {
  title: string;
  description: string;
  href?: string;
}

export function ContentCard({ title, description, href = "#" }: ContentCardProps) {
  return (
    <Link href={href}>
      <Card className="bg-card border-0 hover:bg-card/80 transition-colors h-full">
        <CardContent className="p-6">
          {title && <h4 className="font-medium mb-2">{title}</h4>}
          <p className="text-sm text-secondary line-clamp-3">{description}</p>
        </CardContent>
      </Card>
    </Link>
  );
}
