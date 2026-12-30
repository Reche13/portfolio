import { TechKey } from "@/configs/tech-regsitry";

export type Project = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  websiteUrl: string;
  githubUrl: string;
  stack: TechKey[];
  kind: string;
};

export type Experience = {
  id: string;
  name: string;
  position: string;
  logo: string;
  location: string;
  from: string;
  till: string;
  stack: TechKey[];
  achievements: string[];
};

export type ProjectCaseStudy = {
  slug: string;
  frontmatter: Project;
  content: string;
};
