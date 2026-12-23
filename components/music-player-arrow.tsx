"use client"

import { motion } from "framer-motion"

const MUSIC_PLAYER_URL = "https://music-player-68b5.vercel.app"

export function MusicPlayerArrow() {
  return (
    <section
      aria-label="Music player"
      className="relative flex items-center justify-center bg-black/60 px-4 py-8 sm:py-10"
    >
      <motion.a
        href={MUSIC_PLAYER_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open music player"
        className="relative flex h-11 w-11 items-center justify-center sm:h-12 sm:w-12"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.94 }}
      >
        <motion.svg
          viewBox="0 0 72 96"
          className="h-8 w-6 text-[#dbe4f5] drop-shadow-[0_0_10px_rgba(147,197,253,0.55)] sm:h-9 sm:w-7"
          fill="none"
          aria-hidden="true"
          animate={{ x: [0, 5, 0] }}
          transition={{ duration: 1.35, repeat: Infinity, ease: "easeInOut" }}
        >
          <path
            d="M18 14 L52 48 L18 82"
            stroke="currentColor"
            strokeWidth="14"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.svg>
      </motion.a>
    </section>
  )
}
