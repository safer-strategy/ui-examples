import { motion, AnimatePresence, LayoutGroup } from 'motion/react';
import type { RandomizerSection } from '../../stores/randomizerStore';
import { useRandomizerStore } from '../../stores/randomizerStore';
import { SectionPreview } from './SectionPreview';

interface SectionPreviewListProps {
  sections: RandomizerSection[];
  initialRender: boolean;
}

/**
 * Animated list of section preview cards.
 * Uses Motion layout animations for smooth shuffle transitions.
 * Wraps sections in LayoutGroup for coordinated animations.
 */
export function SectionPreviewList({
  sections,
  initialRender,
}: SectionPreviewListProps) {
  const { lockedIds, toggleLock } = useRandomizerStore();

  if (sections.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        Generating combination...
      </div>
    );
  }

  return (
    <LayoutGroup>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {sections.map((section) => {
            const isLocked = lockedIds.includes(section.id);

            return (
              <motion.div
                key={`${section.exampleId}-${section.sectionId}`}
                layout
                initial={initialRender ? { opacity: 0, scale: 0.8 } : false}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{
                  layout: {
                    type: 'spring',
                    stiffness: 400,
                    damping: 25,
                  },
                  opacity: { duration: 0.2 },
                  scale: { duration: 0.2 },
                }}
              >
                <SectionPreview
                  section={section}
                  isLocked={isLocked}
                  onToggleLock={() => toggleLock(section.id)}
                />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </LayoutGroup>
  );
}
