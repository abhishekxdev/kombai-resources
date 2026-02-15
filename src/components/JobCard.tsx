import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Croissant, Waves, MousePointer2, Mic } from "lucide-react";
import type { JobLocation } from "@/lib/mock-data";

interface JobCardProps {
  company: string;
  location: JobLocation;
  title: string;
  description: string;
  href?: string;
}

const companyIcons = {
  Mixedbread: Croissant,
  Shortwave: Waves,
  Kombai: MousePointer2,
  Speakeasy: Mic,
};

export function JobCard({ company, location, title, description, href = "#" }: JobCardProps) {
  const Icon = companyIcons[company as keyof typeof companyIcons] || Croissant;
  
  return (
    <Card className="bg-card border-0 hover:bg-card/80 transition-colors">
      <CardHeader className="space-y-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-lg bg-secondary/50 flex items-center justify-center">
              <Icon className="h-6 w-6 text-foreground" />
            </div>
            <div>
              <h3 className="font-semibold">{company}</h3>
              <div className="flex items-center gap-1 text-sm text-secondary">
                <MapPin className="h-3 w-3" />
                {location}
              </div>
            </div>
          </div>
        </div>
        <h4 className="text-lg font-medium">{title}</h4>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-secondary line-clamp-2">{description}</p>
      </CardContent>
      <CardFooter>
        <Button variant="ghost" size="sm" asChild className="w-full">
          <Link href={href}>View</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
