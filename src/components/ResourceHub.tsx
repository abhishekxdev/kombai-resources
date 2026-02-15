"use client";

import { useState, useMemo } from "react";
import { SearchWithTags } from "@/components/SearchWithTags";
import { ResourceCard } from "@/components/ResourceCard";
import { 
  mockProgrammingLanguages, 
  mockComputerScience, 
  mockAIMachineLearning, 
  mockDataScience, 
  mockWebDevelopment, 
  mockToolsReferences, 
  mockCareerProjects, 
  mockHardwareIoT,
  type ResourceItem
} from "@/lib/mock-data";
import { Code, Binary, Sparkles, Database, Globe, Wrench, Briefcase, Zap } from "lucide-react";

const sections = [
  {
    id: "programming",
    title: "Programming Languages",
    icon: Code,
    resources: mockProgrammingLanguages,
  },
  {
    id: "cs",
    title: "Computer Science & Algorithms",
    icon: Binary,
    resources: mockComputerScience,
  },
  {
    id: "ai",
    title: "AI & Machine Learning",
    icon: Sparkles,
    resources: mockAIMachineLearning,
  },
  {
    id: "data",
    title: "Data Science & Datasets",
    icon: Database,
    resources: mockDataScience,
  },
  {
    id: "web",
    title: "Web Development & APIs",
    icon: Globe,
    resources: mockWebDevelopment,
  },
  {
    id: "tools",
    title: "Tools & References",
    icon: Wrench,
    resources: mockToolsReferences,
  },
  {
    id: "career",
    title: "Career & Projects",
    icon: Briefcase,
    resources: mockCareerProjects,
  },
  {
    id: "hardware",
    title: "Hardware & IoT",
    icon: Zap,
    resources: mockHardwareIoT,
  },
];

export function ResourceHub() {
  const [selectedTag, setSelectedTag] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredSections = useMemo(() => {
    return sections.map((section) => {
      const filtered = section.resources.filter((resource) => {
        // Filter by tag
        const matchesTag =
          selectedTag === "All" || resource.tags.includes(selectedTag);

        // Filter by search query
        const matchesSearch =
          searchQuery === "" ||
          resource.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          resource.url.toLowerCase().includes(searchQuery.toLowerCase()) ||
          resource.tags.some((tag) =>
            tag.toLowerCase().includes(searchQuery.toLowerCase())
          );

        return matchesTag && matchesSearch;
      });

      return {
        ...section,
        filteredResources: filtered,
      };
    }).filter((section) => section.filteredResources.length > 0);
  }, [selectedTag, searchQuery]);

  const totalResources = useMemo(() => {
    return filteredSections.reduce(
      (sum, section) => sum + section.filteredResources.length,
      0
    );
  }, [filteredSections]);

  const allResourcesCount = sections.reduce(
    (sum, section) => sum + section.resources.length,
    0
  );

  return (
    <>
      <SearchWithTags
        selectedTag={selectedTag}
        onTagSelect={setSelectedTag}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        totalResources={totalResources}
        allResourcesCount={allResourcesCount}
      />

      {filteredSections.map((section) => {
        const Icon = section.icon;
        return (
          <section key={section.id} className="py-8 md:py-12 px-4">
            <div className="container mx-auto">
              <div className="flex items-center gap-2 mb-4 md:mb-6">
                <Icon className="h-5 w-5 md:h-6 md:w-6" />
                <h2 className="text-xl md:text-2xl font-semibold">{section.title}</h2>
                <span className="text-secondary text-sm md:text-base">({section.filteredResources.length})</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {section.filteredResources.map((resource) => (
                  <ResourceCard
                    key={resource.id}
                    name={resource.name}
                    url={resource.url}
                    tags={resource.tags}
                    href={resource.href}
                  />
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {filteredSections.length === 0 && (
        <section className="py-12 md:py-20 px-4">
          <div className="container mx-auto text-center">
            <p className="text-secondary text-base md:text-lg">No resources found matching your criteria.</p>
          </div>
        </section>
      )}
    </>
  );
}
