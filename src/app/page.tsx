import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ResourceHub } from "@/components/ResourceHub";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      
      <main>
        <Hero />
        <ResourceHub />
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-secondary text-sm">Kombai Resource Hub</p>
        </div>
      </footer>
    </div>
  );
}
