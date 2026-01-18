/**
 * Industry-standard UI terminology for landing page sections.
 * These terms are used consistently across design systems and UI/UX documentation.
 */
export type SectionType =
  | 'hero'           // Above-the-fold section with headline, subheading, and primary CTA
  | 'navigation'     // Header area with logo and menu links
  | 'features'       // Product capabilities, often in grid layout with icons
  | 'benefits'       // How the product helps users - outcomes and value
  | 'pricing'        // Pricing tiers, plans, and feature comparisons
  | 'testimonials'   // Customer quotes and reviews providing social proof
  | 'social-proof'   // Trust signals: client logos, stats, ratings, press mentions
  | 'cta'            // Call-to-action - buttons/links prompting user action
  | 'faq'            // Frequently asked questions addressing common objections
  | 'footer';        // Bottom section with legal links, contact info, secondary nav

/**
 * Definition of a single section within an example landing page.
 */
export interface SectionDefinition {
  /** Unique identifier within the example */
  id: string;
  /** UI terminology for this section type */
  type: SectionType;
  /** Component file name for rendering (e.g., "Hero") */
  component: string;
  /** Human-readable description explaining what this section does (educational) */
  description: string;
}

/**
 * Complete definition of a landing page example in the gallery.
 */
export interface ExampleDefinition {
  /** Unique identifier for the example (used in URLs) */
  id: string;
  /** Display name for the example */
  name: string;
  /** Brief description of the example's purpose/style */
  description: string;
  /** Industry/category tags for filtering */
  tags: string[];
  /** Path to screenshot (auto-generated, e.g., "/screenshots/minimal-saas.png") */
  screenshot: string;
  /** Component folder path relative to examples/ (e.g., "minimal-saas") */
  component: string;
  /** Ordered list of sections in this example */
  sections: SectionDefinition[];
}
