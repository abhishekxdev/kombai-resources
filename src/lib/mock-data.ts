export type JobLocation = "Remote" | "On site" | "Hybrid";

export interface MCPItem {
  id: string;
  name: string;
  href?: string;
}

export interface JobItem {
  id: string;
  company: string;
  location: JobLocation;
  title: string;
  description: string;
  href?: string;
}

export interface ContentItem {
  id: string;
  title: string;
  description: string;
  href?: string;
}

export interface ResourceItem {
  id: string;
  name: string;
  url: string;
  tags: string[];
  href?: string;
}

export const mockMCPs: MCPItem[] = [
  { id: "1", name: "Midday", href: "#" },
  { id: "2", name: "Mailtrap Email Sending", href: "#" },
  { id: "3", name: "Postmark MCP", href: "#" },
  { id: "4", name: "GibsonAI", href: "#" },
  { id: "5", name: "Agent Evals by Galileo", href: "#" },
  { id: "6", name: "GitHub MCP", href: "#" },
  { id: "7", name: "Slack Integration", href: "#" },
  { id: "8", name: "Linear Tasks", href: "#" },
  { id: "9", name: "Notion API", href: "#" },
  { id: "10", name: "Stripe Payments", href: "#" },
  { id: "11", name: "Vercel Deploy", href: "#" },
  { id: "12", name: "OpenAI Assistant", href: "#" },
];

export const mockJobs: JobItem[] = [
  {
    id: "1",
    company: "Mixedbread",
    location: "Remote",
    title: "AI Software Baker",
    description: "🥖 Mixedbread (6-person seed team) bakes next-gen search; our OSS...",
    href: "#",
  },
  {
    id: "2",
    company: "Shortwave",
    location: "On site",
    title: "Staff AI Agent Engineer",
    description: "Our AI agent is the heartbeat of our product—a sophisticated system...",
    href: "#",
  },
  {
    id: "3",
    company: "Kombai",
    location: "Remote",
    title: "Community at Kombai",
    description: "Join our team to build community, provide support, and advocate for...",
    href: "#",
  },
  {
    id: "4",
    company: "Speakeasy",
    location: "Remote",
    title: "Product Engineer",
    description: "At Speakeasy we're building the next generation of API infrastructure. We...",
    href: "#",
  },
];

export const mockComputerScience: ResourceItem[] = [
  {
    id: "1",
    name: "Stanford Engineering Everywhere",
    url: "see.stanford.edu",
    tags: ["computer science", "ai"],
    href: "#",
  },
  {
    id: "2",
    name: "MIT OpenCourseWare",
    url: "ocw.mit.edu",
    tags: ["general purpose", "computer science"],
    href: "#",
  },
  {
    id: "3",
    name: "Best Websites for Programmers",
    url: "github.com/taduyede/best-websites-a-programmer-should-visit",
    tags: ["general purpose"],
    href: "#",
  },
  {
    id: "4",
    name: "VisuAlgo",
    url: "visualgo.net",
    tags: ["dsa"],
    href: "#",
  },
  {
    id: "5",
    name: "Project-Based Learning",
    url: "github.com/practical-tutorials/project-based-learning",
    tags: ["general purpose"],
    href: "#",
  },
  {
    id: "6",
    name: "Coddy",
    url: "coddy.tech",
    tags: ["general purpose"],
    href: "#",
  },
  {
    id: "7",
    name: "AlgoMap",
    url: "algomap.io",
    tags: ["general purpose"],
    href: "#",
  },
  {
    id: "8",
    name: "CodinGame",
    url: "codingame.com",
    tags: ["general purpose"],
    href: "#",
  },
  {
    id: "9",
    name: "Free for Developers",
    url: "free-for.dev",
    tags: ["general purpose"],
    href: "#",
  },
];

export const mockAIMachineLearning: ResourceItem[] = [
  {
    id: "1",
    name: "fast.ai",
    url: "course.fast.ai",
    tags: ["machine learning", "ai"],
    href: "#",
  },
  {
    id: "2",
    name: "Hugging Face",
    url: "huggingface.co",
    tags: ["ai", "machine learning"],
    href: "#",
  },
  {
    id: "3",
    name: "AI for Beginners (Microsoft)",
    url: "microsoft.github.io/AI-For-Beginners",
    tags: ["ai", "machine learning"],
    href: "#",
  },
  {
    id: "4",
    name: "500+ AI/ML Projects",
    url: "github.com/ashishpatel26/500-ai-machine-learning-deep-learning-computer-vision-nlp-projects-with-code",
    tags: ["ai", "machine learning"],
    href: "#",
  },
];

export const mockDataScience: ResourceItem[] = [
  {
    id: "1",
    name: "NOAA Fisheries Data",
    url: "fisheries.noaa.gov/inport/item/66614",
    tags: ["free data"],
    href: "#",
  },
  {
    id: "2",
    name: "Data Science for Beginners (Microsoft)",
    url: "github.com/microsoft/data-science-for-beginners",
    tags: ["data science"],
    href: "#",
  },
  {
    id: "3",
    name: "NCEI Storm Events",
    url: "ncei.noaa.gov/stormevents",
    tags: ["free data"],
    href: "#",
  },
  {
    id: "4",
    name: "Data.gov",
    url: "data.gov",
    tags: ["free data"],
    href: "#",
  },
  {
    id: "5",
    name: "OpenML",
    url: "openml.org",
    tags: ["free data"],
    href: "#",
  },
  {
    id: "6",
    name: "NASA Open APIs",
    url: "api.nasa.gov",
    tags: ["free api", "free data"],
    href: "#",
  },
  {
    id: "7",
    name: "Awesome Real-Time Datasets",
    url: "github.com/bytewax/awesome-public-real-time-datasets",
    tags: ["free data"],
    href: "#",
  },
  {
    id: "8",
    name: "Awesome Data Viz",
    url: "github.com/hal9ai/awesome-dataviz",
    tags: ["data science"],
    href: "#",
  },
  {
    id: "9",
    name: "GFRO Database",
    url: "gfro.net/gdb",
    tags: ["free data"],
    href: "#",
  },
  {
    id: "10",
    name: "Big Mac Index Data",
    url: "github.com/theeconomist/big-mac-data",
    tags: ["free data"],
    href: "#",
  },
  {
    id: "11",
    name: "Awesome Data Analysis",
    url: "github.com/pavelgrigoryev/awesome-data-analysis",
    tags: ["data science"],
    href: "#",
  },
  {
    id: "12",
    name: "Awesome Public Datasets",
    url: "github.com/awesomedata/awesome-public-datasets",
    tags: ["free data"],
    href: "#",
  },
];

export const mockWebDevelopment: ResourceItem[] = [
  {
    id: "1",
    name: "Lies as a Service API",
    url: "github.com/mohammadsameer19/lies-as-a-service",
    tags: ["free api"],
    href: "#",
  },
  {
    id: "2",
    name: "Public APIs",
    url: "github.com/public-apis/public-apis",
    tags: ["free api"],
    href: "#",
  },
  {
    id: "3",
    name: "Yes as a Service API",
    url: "freepublicapis.com/yes-as-a-service",
    tags: ["free api"],
    href: "#",
  },
  {
    id: "4",
    name: "No as a Service API",
    url: "github.com/notheadhacker/no-as-a-service",
    tags: ["free api"],
    href: "#",
  },
  {
    id: "5",
    name: "React Bits",
    url: "reactbits.dev",
    tags: ["web dev"],
    href: "#",
  },
  {
    id: "6",
    name: "Blizzard Battle.net API",
    url: "develop.battle.net",
    tags: ["free api"],
    href: "#",
  },
];

export const mockToolsReferences: ResourceItem[] = [
  {
    id: "1",
    name: "QuickRef.ME",
    url: "quickref.me",
    tags: ["cheat sheets"],
    href: "#",
  },
  {
    id: "2",
    name: "Data Science Cheatsheets",
    url: "github.com/faviovazquez/ds-cheatsheets",
    tags: ["cheat sheets"],
    href: "#",
  },
  {
    id: "3",
    name: "Learn Git Branching",
    url: "learngitbranching.js.org",
    tags: ["git"],
    href: "#",
  },
];

export const mockCareerProjects: ResourceItem[] = [
  {
    id: "1",
    name: "App Ideas Collection",
    url: "github.com/florinpop17/app-ideas",
    tags: ["project ideas"],
    href: "#",
  },
  {
    id: "2",
    name: "Class Central (Free Certificates)",
    url: "classcentral.com",
    tags: ["free certificates"],
    href: "#",
  },
  {
    id: "3",
    name: "Kaggle Competitions",
    url: "kaggle.com/competitions",
    tags: ["competitions"],
    href: "#",
  },
  {
    id: "4",
    name: "Devpost",
    url: "devpost.com",
    tags: ["competitions"],
    href: "#",
  },
  {
    id: "5",
    name: "DataLemur",
    url: "datalemur.com",
    tags: ["interview prep"],
    href: "#",
  },
  {
    id: "6",
    name: "r/SideProject",
    url: "reddit.com/r/SideProject",
    tags: ["project ideas"],
    href: "#",
  },
];

export const mockHardwareIoT: ResourceItem[] = [
  {
    id: "1",
    name: "ESP32 Projects (Circuit Digest)",
    url: "circuitdigest.com/esp32-projects",
    tags: ["esp32"],
    href: "#",
  },
  {
    id: "2",
    name: "Awesome ESP",
    url: "github.com/agucova/awesome-esp",
    tags: ["esp32"],
    href: "#",
  },
];

export const mockProgrammingLanguages: ResourceItem[] = [
  {
    id: "1",
    name: "freeCodeCamp",
    url: "freecodecamp.org",
    tags: ["python", "javascript", "c#", "general purpose"],
    href: "#",
  },
  {
    id: "2",
    name: "SQLBolt",
    url: "sqlbolt.com",
    tags: ["sql"],
    href: "#",
  },
  {
    id: "3",
    name: "Elevator Saga",
    url: "play.elevatorsaga.com",
    tags: ["javascript"],
    href: "#",
  },
  {
    id: "4",
    name: "CS50 (edX)",
    url: "edx.org/cs50",
    tags: ["python", "r", "sql", "javascript"],
    href: "#",
  },
  {
    id: "5",
    name: "LearnCpp",
    url: "learncpp.com",
    tags: ["c++"],
    href: "#",
  },
  {
    id: "6",
    name: "CSS Cheatsheet",
    url: "htmlcheatsheet.com/css",
    tags: ["css", "cheat sheets"],
    href: "#",
  },
  {
    id: "7",
    name: "Python Project Scripts",
    url: "github.com/larymak/python-project-scripts",
    tags: ["python"],
    href: "#",
  },
  {
    id: "8",
    name: "Wikipedia Pageview API",
    url: "pypi.org/project/pageviewapi",
    tags: ["free data", "python"],
    href: "#",
  },
  {
    id: "9",
    name: "SQLZoo",
    url: "sqlzoo.net",
    tags: ["sql"],
    href: "#",
  },
  {
    id: "10",
    name: "Codemy",
    url: "get.codemy.com",
    tags: ["python"],
    href: "#",
  },
  {
    id: "11",
    name: "Kaggle Learn",
    url: "kaggle.com/learn",
    tags: ["data science", "python", "r", "machine learning"],
    href: "#",
  },
  {
    id: "12",
    name: "SQL Practice & Detective",
    url: "sqlpd.com",
    tags: ["sql"],
    href: "#",
  },
  {
    id: "13",
    name: "CheckIO",
    url: "checkio.org",
    tags: ["python"],
    href: "#",
  },
  {
    id: "14",
    name: "SQL Mystery",
    url: "myster.knightlab.com",
    tags: ["sql"],
    href: "#",
  },
  {
    id: "15",
    name: "Beautiful Soup Web Scraper",
    url: "realpython.com/beautiful-soup-web-scraper-python",
    tags: ["web dev", "python"],
    href: "#",
  },
  {
    id: "16",
    name: "R for Data Analysis",
    url: "github.com/trevorfrench/r-for-data-analysis",
    tags: ["r"],
    href: "#",
  },
  {
    id: "17",
    name: "Python Beginner Projects",
    url: "github.com/python-beginner-projects",
    tags: ["python"],
    href: "#",
  },
];
