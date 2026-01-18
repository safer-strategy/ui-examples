import type { ExampleDefinition } from '../types/example';

/**
 * Gallery manifest containing all landing page examples.
 * Each example includes metadata, section definitions with UI terminology,
 * and educational descriptions.
 */
export const examples: ExampleDefinition[] = [
  {
    id: 'minimal-saas',
    name: 'Minimal SaaS',
    description: 'Clean, conversion-focused landing page for software products',
    tags: ['saas', 'minimal', 'tech'],
    screenshot: '/screenshots/minimal-saas.png',
    component: 'minimal-saas',
    sections: [
      {
        id: 'hero',
        type: 'hero',
        component: 'Hero',
        description: 'Above-the-fold section with large headline, subheading, and primary CTA button. Uses whitespace and a gradient accent to draw attention.'
      },
      {
        id: 'features',
        type: 'features',
        component: 'Features',
        description: 'Three-column feature grid with icons, titles, and descriptions. Highlights key product capabilities.'
      },
      {
        id: 'pricing',
        type: 'pricing',
        component: 'Pricing',
        description: 'Three-tier pricing cards (Free, Pro, Enterprise) with feature lists and CTA buttons. Center tier highlighted as recommended.'
      },
      {
        id: 'footer-cta',
        type: 'cta',
        component: 'FooterCTA',
        description: 'Final call-to-action with contrasting background color. Last chance to convert visitors before they leave.'
      }
    ]
  },
  {
    id: 'bold-agency',
    name: 'Bold Agency',
    description: 'High-contrast creative agency portfolio page with dramatic typography',
    tags: ['agency', 'bold', 'creative'],
    screenshot: '/screenshots/bold-agency.png',
    component: 'bold-agency',
    sections: [
      {
        id: 'hero',
        type: 'hero',
        component: 'Hero',
        description: 'Full-height hero with oversized headline and dark background. Makes a strong first impression with bold typography.'
      },
      {
        id: 'features',
        type: 'features',
        component: 'Features',
        description: 'Service showcase cards highlighting agency capabilities. Uses hover effects and visual hierarchy to guide attention.'
      },
      {
        id: 'testimonials',
        type: 'testimonials',
        component: 'Testimonials',
        description: 'Client testimonials with photos and company names. Provides social proof and builds trust.'
      },
      {
        id: 'cta',
        type: 'cta',
        component: 'CTA',
        description: 'Full-width bold call-to-action section. Dark background with high-contrast text and prominent button.'
      }
    ]
  },
  {
    id: 'developer-portfolio',
    name: 'Developer Portfolio',
    description: 'Personal developer portfolio site with approachable, modern design',
    tags: ['portfolio', 'developer', 'personal'],
    screenshot: '/screenshots/developer-portfolio.png',
    component: 'developer-portfolio',
    sections: [
      {
        id: 'hero',
        type: 'hero',
        component: 'Hero',
        description: 'Personal introduction with name, title, brief bio, and social links. Sets a friendly, professional tone.'
      },
      {
        id: 'projects',
        type: 'features',
        component: 'Projects',
        description: 'Portfolio grid showing project cards with thumbnails, descriptions, and tech stack tags. Demonstrates skills through work samples.'
      },
      {
        id: 'contact',
        type: 'cta',
        component: 'Contact',
        description: 'Contact section with email link and social media icons. Makes it easy for visitors to reach out.'
      }
    ]
  }
];
