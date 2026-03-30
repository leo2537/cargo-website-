export type ProjectCategory =
  | "Commercial"
  | "Industrial"
  | "Institutional"
  | "Multi-residential"
  | "Residential";

export interface Project {
  id: string;
  name: string;
  year: string;
  location: string;
  category: ProjectCategory;
  imageUrl: string;
  slug: string;
  description?: string;
  client?: string;
  designTeam?: string;
}

export interface TeamMember {
  number: string;
  name: string;
  title: string;
  bio: string;
  imageUrl: string;
}

export interface Award {
  year: number;
  project: string;
  award: string;
  type: "winner" | "nominee" | "publication";
}

export interface Service {
  title: string;
  items: string[];
}

export interface CultureTrip {
  year: number;
  location: string;
  cities: string;
  notes: string;
}

export interface CultureAdvantage {
  title: string;
  description: string;
}

export interface ContactOffice {
  name: string;
  address: string;
  phone: string;
}

export interface ProjectPhase {
  number: string;
  title: string;
  description: string;
}
