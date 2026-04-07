"use client";

import { motion, useMotionValue, useTransform, useAnimationControls } from "framer-motion";
import Image from "next/image";
import type { Taxidermy } from "@/features/taxidermy/types";

interface Props {
  taxidermy: Taxidermy;
  onSwipe: (action: "adopted" | "abandoned") => void;
  isTop: boolean;
  zIndex: number;
}

const SWIPE_THRESHOLD = 100;

export default function SwipeCard({ taxidermy, onSwipe, isTop, zIndex }: Props) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-250, 250], [-18, 18]);
  const adoptOpacity = useTransform(x, [0, SWIPE_THRESHOLD], [0, 1]);
  const abandonOpacity = useTransform(x, [-SWIPE_THRESHOLD, 0], [1, 0]);
  const controls = useAnimationControls();

  async function flyOut(direction: "adopted" | "abandoned") {
    await controls.start({
      x: direction === "adopted" ? 500 : -500,
      rotate: direction === "adopted" ? 20 : -20,
      opacity: 0,
      transition: { duration: 0.35, ease: "easeIn" },
    });
    onSwipe(direction);
  }

  function handleDragEnd(_: unknown, info: { offset: { x: number } }) {
    if (info.offset.x > SWIPE_THRESHOLD) flyOut("adopted");
    else if (info.offset.x < -SWIPE_THRESHOLD) flyOut("abandoned");
    else controls.start({ x: 0, rotate: 0, transition: { type: "spring", stiffness: 300, damping: 20 } });
  }

  const scorePercent = Math.round(taxidermy.score * 100);

  return (
    <motion.div
      className="swipe-card card-frame absolute inset-0 mx-auto select-none"
      style={{ x, rotate, zIndex }}
      drag={isTop ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      animate={controls}
      whileTap={{ cursor: "grabbing" }}
    >
      {/* Photo */}
      <div className="relative w-full h-[68%] overflow-hidden bg-[var(--cream-dark)]">
        <Image
          src={taxidermy.photoUrl}
          alt={taxidermy.title}
          fill
          className="object-cover"
          draggable={false}
          sizes="360px"
          priority={isTop}
        />

        {/* Adopt overlay */}
        <motion.div
          className="absolute inset-0 bg-[var(--moss)] bg-opacity-60 flex items-center justify-center"
          style={{ opacity: adoptOpacity }}
        >
          <span className="stamp text-white border-white text-2xl rotate-[-12deg]">ADOPTÉ ❤️</span>
        </motion.div>

        {/* Abandon overlay */}
        <motion.div
          className="absolute inset-0 bg-red-900 bg-opacity-60 flex items-center justify-center"
          style={{ opacity: abandonOpacity }}
        >
          <span className="stamp text-white border-white text-2xl rotate-[12deg]">ABANDONNÉ 💀</span>
        </motion.div>
      </div>

      {/* Info panel */}
      <div className="p-4 flex flex-col gap-1 h-[32%]">
        <h3 className="font-display text-lg font-semibold text-[var(--brown)] leading-tight line-clamp-1">
          {taxidermy.title}
        </h3>
        <p className="label-museum">{taxidermy.species}</p>
        <p className="font-mono-dm text-xs text-[var(--brown-light)] mt-1 line-clamp-2">
          {taxidermy.description}
        </p>
        <div className="mt-auto flex items-center justify-between">
          <span className="font-mono-dm text-xs text-[var(--gold)]">📍 {taxidermy.foundAt}</span>
          <span className="font-mono-dm text-xs text-[var(--brown-light)] opacity-70">
            {scorePercent}% adoptés
          </span>
        </div>
      </div>
    </motion.div>
  );
}
