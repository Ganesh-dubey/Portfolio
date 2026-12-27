export type ProjectCategory = "Sales & Distribution" | "Production Planning";

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  /** Short bold lead line shown above `description` in the Projectdex
   * detail panel. Optional — when absent the description renders alone. */
  lead?: string;
  description: string;
  categories: ProjectCategory[];
  tech: string[];
  achievements: string[];
  image?: string;
  demo?: string;
  github?: string;
  period: string;
  status: "Active" | "Shipped" | "Published";
  showInDex?: boolean;
}

export const projects: Project[] = [
  {
    slug: "sales-invoicing",
    name: "Sales reporting & GST invoices",
    tagline: "New Zeel Fashion Wear Pvt. Ltd. | SAP S/4HANA Public Cloud",
    description: "I worked on how sales data moves from SAP into reports and tax invoices. I built CDS views and OData APIs to expose the data and connected invoice fields to Adobe Forms.",
    categories: ["Sales & Distribution"],
    tech: ["CDS Views", "OData", "Adobe Forms", "Clean Core"],
    achievements: [
      "Created custom analytical reports using Clean Core extensibility.",
      "Bound sales data to GST invoice layouts so each invoice displays its own transaction details.",
    ],
    period: "2026",
    status: "Shipped",
  },
  {
    slug: "production-planning",
    name: "Production reports & print forms",
    tagline: "Deesan Group | SAP S/4HANA Private Cloud",
    description: "I built interactive reports and print programs for manufacturing workflows. I also added validation to the screens used to maintain master data.",
    categories: ["Production Planning"],
    tech: ["ABAP", "Smart Forms", "ALV", "TMG"],
    achievements: [
      "Developed Smart Forms and print drivers with tax and GST calculations.",
      "Built interactive ALV reports for production planning.",
      "Configured validation events in Table Maintenance Generators.",
    ],
    period: "2026",
    status: "Shipped",
  },
];
