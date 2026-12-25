'use client';

import { animate, motion, useInView, useMotionValue, useReducedMotion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { getModule, type ModuleSlug } from '@/lib/modules';
import { cn } from '@/lib/utils';
import { EASE } from './kit';
import { SCENE_SECONDS, STORIES } from './stories';

export type ModuleVisualProps = {
  slug: ModuleSlug;
  className?: string;
  /** Set by a parent that has its own pause button. */
  paused?: boolean;
  /** Called when the story ends. Without it the story loops. */
  onEnd?: () => void;
};

/**
 * Plays a module's product film while it is on screen. One clock drives both
 * the step bar and the scene change, so pausing and resuming never jumps.
 * Any step can be clicked, and the story carries on from there. With reduced
 * motion nothing plays by itself and the bars step through it.
 */
export function ModuleVisual({ slug, className, paused, onEnd }: ModuleVisualProps): JSX.Element {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.2 });
  const inView = useInView(ref, { amount: 0.2 });
  const reduced = useReducedMotion();
  const [playing, setPlaying] = useState(true);
  /** `run` changes on every loop so the drawing starts fresh. */
  const [{ scene, run }, setPos] = useState({ scene: 0, run: 0 });
  const progress = useMotionValue(0);

  const endRef = useRef(onEnd);
  endRef.current = onEnd;

  const { name, Icon } = getModule(slug);
  const { captions, Art } = STORIES[slug];
  const last = captions.length - 1;
  /** The map in Smart Queue has its own camera. */
  const still = reduced || slug === 'smart-queue';
  const running = inView && !reduced && playing && !paused;

  useEffect(() => {
    if (!running) return;
    /* The last scene stays a little longer before the story moves on. */
    const seconds = scene === last ? SCENE_SECONDS + 0.6 : SCENE_SECONDS;
    const controls = animate(progress, 1, {
      duration: seconds * (1 - progress.get()),
      ease: 'linear',
      onComplete: () => {
        if (scene < last) {
          progress.set(0);
          setPos({ scene: scene + 1, run });
        } else if (endRef.current) {
          endRef.current();
        } else {
          progress.set(0);
          setPos({ scene: 0, run: run + 1 });
        }
      },
    });
    return () => controls.stop();
  }, [running, scene, run, last, progress]);

  function goTo(i: number): void {
    progress.set(0);
    /* Going back or repeating a step restarts the drawing at that step. */
    setPos({ scene: i, run: i > scene ? run : run + 1 });
    setPlaying(true);
  }

  return (
    <div
      ref={ref}
      className={cn(
        'overflow-hidden rounded-2xl border border-neutral-200 bg-surface shadow-medium',
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="relative h-[312px] overflow-hidden border-b border-neutral-200 bg-neutral-50"
      >
        {seen ? (
          <motion.div
            key={run}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            {/* Slow camera: in on one step, back out on the next. */}
            <motion.div
              className="absolute inset-0 will-change-transform"
              initial={{ scale: 1 }}
              animate={{ scale: still ? 1 : scene % 2 === 0 ? 1.05 : 1 }}
              transition={{ duration: SCENE_SECONDS + 0.4, ease: [0.4, 0, 0.6, 1] }}
            >
              <Art s={scene} />
            </motion.div>
          </motion.div>
        ) : null}
      </div>

      <div className="px-5 pb-3 pt-4">
        <div className="flex min-h-[52px] items-start gap-3">
          <Icon
            size={18}
            strokeWidth={2}
            aria-hidden="true"
            className="mt-1 shrink-0 text-primary-600"
          />
          <motion.p
            key={`${run}-${scene}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="font-display text-[17px] font-semibold leading-[26px] tracking-tight text-obsidian"
          >
            {captions[scene]}
          </motion.p>
        </div>
        <div className="mt-1 flex min-h-10 items-center gap-1.5">
          <div className="flex flex-1 gap-1.5" role="group" aria-label={`${name} steps`}>
            {captions.map((caption, i) => (
              <button
                key={caption}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Step ${i + 1}: ${caption}`}
                aria-current={i === scene ? 'step' : undefined}
                className="group flex h-8 flex-1 items-center"
              >
                <span className="block h-[3px] w-full overflow-hidden rounded-full bg-neutral-200 transition-colors group-hover:bg-neutral-300">
                  {i < scene || (reduced && i === scene) ? (
                    <span className="block h-full bg-obsidian" />
                  ) : i === scene ? (
                    <motion.span
                      className="block h-full bg-obsidian"
                      style={{ scaleX: progress, originX: 0 }}
                    />
                  ) : null}
                </span>
              </button>
            ))}
          </div>
          <span className="pl-2 text-[12px] text-subtle">Example</span>
          {!onEnd && !reduced ? (
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? `Pause ${name}` : `Play ${name}`}
              className="flex h-10 w-10 items-center justify-center rounded-full text-subtle transition-colors hover:bg-neutral-100 hover:text-obsidian"
            >
              {playing ? (
                <Pause size={15} aria-hidden="true" />
              ) : (
                <Play size={15} aria-hidden="true" />
              )}
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
