import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="border-b border-border">
      <div className="container mx-auto px-4 py-3 md:py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="text-base md:text-lg font-semibold">
            kombai.directory
          </Link>

          {/* Get Started Button */}
          <Button variant="outline" size="sm" className="text-xs md:text-sm">
            Get started
          </Button>
        </div>
      </div>
    </header>
  );
}
