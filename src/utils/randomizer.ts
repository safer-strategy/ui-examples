import type { RandomizerSection } from '../stores/randomizerStore';
import type { SectionType } from '../types/example';
import { examples } from '../data/examples';

/**
 * Fisher-Yates shuffle that only shuffles items NOT in lockedIds.
 * Locked items stay in their original positions.
 */
export function shuffleWithLocks<T extends { id: string }>(
  items: T[],
  lockedIds: Set<string>
): T[] {
  const result = [...items];
  const unlocked: number[] = [];

  // Collect indices of unlocked items
  result.forEach((item, i) => {
    if (!lockedIds.has(item.id)) unlocked.push(i);
  });

  // Fisher-Yates shuffle only unlocked indices
  for (let i = unlocked.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const indexA = unlocked[i];
    const indexB = unlocked[j];
    [result[indexA], result[indexB]] = [result[indexB], result[indexA]];
  }

  return result;
}

/**
 * Section types that can be included in a randomized combination.
 * Ordered by typical page flow for generation.
 */
const SECTION_TYPES: SectionType[] = [
  'hero',
  'features',
  'benefits',
  'testimonials',
  'social-proof',
  'pricing',
  'cta',
  'faq',
  'footer',
];

/**
 * Get a random item from an array
 */
function getRandomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

/**
 * Get all available sections of a given type from all examples
 */
function getSectionsOfType(type: SectionType): Array<{
  exampleId: string;
  section: typeof examples[0]['sections'][0];
}> {
  const result: Array<{
    exampleId: string;
    section: typeof examples[0]['sections'][0];
  }> = [];

  for (const example of examples) {
    for (const section of example.sections) {
      if (section.type === type) {
        result.push({ exampleId: example.id, section });
      }
    }
  }

  return result;
}

/**
 * Generate a random combination of sections from available examples.
 *
 * - Picks random sections of various types from different examples
 * - Favors variety: tries to pick from different examples
 * - Soft constraints: hero first (if present), footer last (if present)
 * - Minimum 3 sections, maximum 6 sections
 */
export function generateRandomCombination(): RandomizerSection[] {
  const result: RandomizerSection[] = [];
  const usedExamples = new Set<string>();

  // Determine how many sections to include (3-6)
  const targetCount = Math.floor(Math.random() * 4) + 3;

  // Shuffle section types to get variety in what we pick
  const shuffledTypes = [...SECTION_TYPES].sort(() => Math.random() - 0.5);

  // Try to pick sections
  for (const type of shuffledTypes) {
    if (result.length >= targetCount) break;

    const available = getSectionsOfType(type);
    if (available.length === 0) continue;

    // Favor variety: prefer sections from examples we haven't used yet
    const unusedExamples = available.filter((s) => !usedExamples.has(s.exampleId));
    const pickFrom = unusedExamples.length > 0 ? unusedExamples : available;

    const picked = getRandomItem(pickFrom);
    usedExamples.add(picked.exampleId);

    result.push({
      id: `${picked.exampleId}-${picked.section.id}`,
      exampleId: picked.exampleId,
      sectionId: picked.section.id,
      type: picked.section.type,
      component: picked.section.component,
      description: picked.section.description,
    });
  }

  // Sort to apply soft constraints: hero first, footer last
  // Note: String comparisons used because not all section types may exist in current examples
  result.sort((a, b) => {
    const aType: string = a.type;
    const bType: string = b.type;

    // Hero should be first
    if (aType === 'hero') return -1;
    if (bType === 'hero') return 1;

    // Footer should be last
    if (aType === 'footer') return 1;
    if (bType === 'footer') return -1;

    // CTA should be toward the end (but before footer)
    if (aType === 'cta' && bType !== 'footer') return 1;
    if (bType === 'cta' && aType !== 'footer') return -1;

    return 0;
  });

  return result;
}

/**
 * Soft validation for section combinations.
 * Logs warnings but always returns true - doesn't block.
 *
 * Rules:
 * - If hero present, should be first
 * - If footer present, should be last
 * - CTA should not be first
 */
export function isValidCombination(sections: RandomizerSection[]): boolean {
  if (sections.length === 0) return true;

  // String comparisons used because not all section types may exist in current examples
  const heroIndex = sections.findIndex((s) => (s.type as string) === 'hero');
  const footerIndex = sections.findIndex((s) => (s.type as string) === 'footer');
  const ctaIndex = sections.findIndex((s) => (s.type as string) === 'cta');

  // Check hero is first
  if (heroIndex > 0) {
    console.warn(
      '[Randomizer] Soft validation: Hero section is not first (index %d)',
      heroIndex
    );
  }

  // Check footer is last
  if (footerIndex !== -1 && footerIndex !== sections.length - 1) {
    console.warn(
      '[Randomizer] Soft validation: Footer section is not last (index %d of %d)',
      footerIndex,
      sections.length - 1
    );
  }

  // Check CTA is not first
  if (ctaIndex === 0) {
    console.warn('[Randomizer] Soft validation: CTA section is first');
  }

  // Always return true - soft validation
  return true;
}
