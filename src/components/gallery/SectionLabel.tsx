import type { SectionType } from '../../types/example';

/**
 * Color-coded labels for each section type using industry-standard UI terminology.
 * Colors help users quickly identify and distinguish different section types.
 */
const SECTION_LABELS: Record<SectionType, { label: string; color: string }> = {
  'hero': { label: 'Hero', color: 'bg-blue-100 text-blue-800' },
  'navigation': { label: 'Navigation', color: 'bg-gray-100 text-gray-800' },
  'features': { label: 'Features', color: 'bg-green-100 text-green-800' },
  'benefits': { label: 'Benefits', color: 'bg-emerald-100 text-emerald-800' },
  'pricing': { label: 'Pricing', color: 'bg-purple-100 text-purple-800' },
  'testimonials': { label: 'Testimonials', color: 'bg-yellow-100 text-yellow-800' },
  'social-proof': { label: 'Social Proof', color: 'bg-orange-100 text-orange-800' },
  'cta': { label: 'CTA', color: 'bg-red-100 text-red-800' },
  'faq': { label: 'FAQ', color: 'bg-indigo-100 text-indigo-800' },
  'footer': { label: 'Footer', color: 'bg-slate-100 text-slate-800' },
};

interface SectionLabelProps {
  type: SectionType;
}

/**
 * Renders a colored badge/pill for a section type.
 * Used in both gallery cards and preview page headers for consistent terminology.
 */
export function SectionLabel({ type }: SectionLabelProps) {
  const { label, color } = SECTION_LABELS[type];
  return (
    <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${color}`}>
      {label}
    </span>
  );
}
