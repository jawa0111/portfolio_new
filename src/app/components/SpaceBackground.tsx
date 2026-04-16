"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

// Generate random stars
const generateStars = (count: number) => {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 0.5,
    duration: Math.random() * 3 + 2,
    delay: Math.random() * 5,
    opacity: Math.random() * 0.7 + 0.3,
  }));
};

// Planet component with orbit animation
const Planet = ({
  color,
  size,
  x,
  y,
  duration,
  delay,
  ring = false,
  scrollY,
  parallaxFactor,
}: {
  color: string;
  size: number;
  x: number;
  y: number;
  duration: number;
  delay: number;
  ring?: boolean;
  scrollY: any;
  parallaxFactor: number;
}) => {
  const yPos = useTransform(scrollY, [0, 5000], [0, parallaxFactor * 200]);

  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        width: size,
        height: size,
        left: `${x}%`,
        top: `${y}%`,
        background: color,
        boxShadow: `0 0 ${size / 3}px ${color}40, inset -${size / 4}px -${size / 4}px ${size / 2}px rgba(0,0,0,0.4)`,
        y: yPos,
      }}
      animate={{
        y: [0, -15, 0],
        scale: [1, 1.02, 1],
      }}
      transition={{
        duration,
        repeat: Infinity,
        delay,
        ease: "easeInOut",
      }}
    >
      {/* Planet ring */}
      {ring && (
        <div
          className="absolute rounded-full border-2 opacity-40"
          style={{
            width: size * 1.6,
            height: size * 0.4,
            borderColor: color,
            transform: "translate(-18%, 60%) rotate(-20deg)",
            left: "50%",
            top: "50%",
          }}
        />
      )}
    </motion.div>
  );
};

// Astronaut floating component
const Astronaut = ({
  x,
  y,
  scrollY,
  parallaxFactor,
  flip = false,
}: {
  x: number;
  y: number;
  scrollY: any;
  parallaxFactor: number;
  flip?: boolean;
}) => {
  const yPos = useTransform(scrollY, [0, 5000], [0, parallaxFactor * 300]);

  return (
    <motion.div
      className="absolute"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        y: yPos,
      }}
      animate={{
        y: [0, -30, 0, -15, 0],
        rotate: [0, 5, -5, 3, 0],
        x: [0, 10, -5, 5, 0],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <svg
        width="60"
        height="80"
        viewBox="0 0 60 80"
        fill="none"
        style={{ transform: flip ? "scaleX(-1)" : "none" }}
      >
        {/* Helmet */}
        <circle cx="30" cy="20" r="15" fill="#e2e8f0" />
        <circle cx="30" cy="20" r="12" fill="#1e293b" />
        <circle cx="26" cy="17" r="3" fill="#60a5fa" opacity="0.6" />
        <circle cx="34" cy="17" r="3" fill="#60a5fa" opacity="0.6" />
        {/* Body */}
        <ellipse cx="30" cy="45" rx="18" ry="22" fill="#e2e8f0" />
        <ellipse cx="30" cy="45" rx="12" ry="16" fill="#94a3b8" />
        {/* Backpack */}
        <rect x="8" y="35" width="8" height="20" rx="2" fill="#cbd5e1" />
        {/* Arms */}
        <ellipse cx="8" cy="40" rx="5" ry="12" fill="#e2e8f0" transform="rotate(-20 8 40)" />
        <ellipse cx="52" cy="35" rx="5" ry="12" fill="#e2e8f0" transform="rotate(30 52 35)" />
        {/* Legs */}
        <ellipse cx="22" cy="65" rx="6" ry="12" fill="#e2e8f0" />
        <ellipse cx="38" cy="68" rx="6" ry="12" fill="#e2e8f0" />
      </svg>
    </motion.div>
  );
};

// Spaceship component
const Spaceship = ({
  startX,
  y,
  delay,
  direction = "right",
  scrollY,
  parallaxFactor,
}: {
  startX: number;
  y: number;
  delay: number;
  direction?: "left" | "right";
  scrollY: any;
  parallaxFactor: number;
}) => {
  const yPos = useTransform(scrollY, [0, 5000], [0, parallaxFactor * 250]);

  return (
    <motion.div
      className="absolute"
      style={{
        top: `${y}%`,
        y: yPos,
      }}
      initial={{ x: direction === "right" ? -100 : "100vw" }}
      animate={{
        x: direction === "right" ? "110vw" : -100,
      }}
      transition={{
        duration: 15,
        repeat: Infinity,
        delay,
        ease: "linear",
      }}
    >
      <svg
        width="50"
        height="30"
        viewBox="0 0 50 30"
        fill="none"
        style={{ transform: direction === "left" ? "scaleX(-1)" : "none" }}
      >
        {/* Main body */}
        <ellipse cx="25" cy="15" rx="20" ry="10" fill="#6366f1" />
        <ellipse cx="25" cy="15" rx="15" ry="7" fill="#818cf8" />
        {/* Cockpit */}
        <ellipse cx="32" cy="15" rx="6" ry="5" fill="#c7d2fe" />
        {/* Engine flame */}
        <motion.ellipse
          cx="5"
          cy="15"
          rx="8"
          ry="4"
          fill="#f59e0b"
          animate={{
            rx: [8, 12, 8],
            ry: [4, 6, 4],
            opacity: [0.8, 1, 0.8],
          }}
          transition={{
            duration: 0.3,
            repeat: Infinity,
          }}
        />
        {/* Window glow */}
        <circle cx="30" cy="13" r="2" fill="#60a5fa" />
      </svg>
    </motion.div>
  );
};

// Shooting star component
const ShootingStar = ({ delay }: { delay: number }) => {
  return (
    <motion.div
      className="absolute w-1 h-1 bg-white rounded-full"
      style={{
        top: "20%",
        left: "10%",
        boxShadow: "0 0 10px 2px white",
      }}
      initial={{ x: 0, y: 0, opacity: 0 }}
      animate={{
        x: [0, 400],
        y: [0, 200],
        opacity: [0, 1, 1, 0],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        delay,
        ease: "easeOut",
      }}
    >
      <div
        className="absolute h-px bg-linear-to-r from-white to-transparent"
        style={{
          width: "100px",
          transform: "rotate(-25deg)",
          transformOrigin: "right center",
          right: 0,
          top: "50%",
        }}
      />
    </motion.div>
  );
};

// UFO component
const UFO = ({
  x,
  y,
  scrollY,
  parallaxFactor,
}: {
  x: number;
  y: number;
  scrollY: any;
  parallaxFactor: number;
}) => {
  const yPos = useTransform(scrollY, [0, 5000], [0, parallaxFactor * 200]);

  return (
    <motion.div
      className="absolute"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        y: yPos,
      }}
      animate={{
        y: [0, -20, 0],
        rotate: [0, 5, -5, 0],
      }}
      transition={{
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <svg width="50" height="25" viewBox="0 0 50 25" fill="none">
        {/* Dome */}
        <ellipse cx="25" cy="10" rx="10" ry="8" fill="#a5b4fc" opacity="0.6" />
        <ellipse cx="25" cy="10" rx="6" ry="5" fill="#c7d2fe" />
        {/* Saucer body */}
        <ellipse cx="25" cy="15" rx="22" ry="8" fill="#4b5563" />
        <ellipse cx="25" cy="15" rx="18" ry="6" fill="#6b7280" />
        {/* Lights */}
        <circle cx="15" cy="15" r="2" fill="#22d3ee" className="animate-pulse" />
        <circle cx="25" cy="18" r="2" fill="#22d3ee" className="animate-pulse" style={{ animationDelay: "0.2s" }} />
        <circle cx="35" cy="15" r="2" fill="#22d3ee" className="animate-pulse" style={{ animationDelay: "0.4s" }} />
      </svg>
    </motion.div>
  );
};

// Satellite component
const Satellite = ({
  x,
  y,
  scrollY,
  parallaxFactor,
}: {
  x: number;
  y: number;
  scrollY: any;
  parallaxFactor: number;
}) => {
  const yPos = useTransform(scrollY, [0, 5000], [0, parallaxFactor * 150]);

  return (
    <motion.div
      className="absolute"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        y: yPos,
      }}
      animate={{
        rotate: [0, 360],
      }}
      transition={{
        duration: 20,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        {/* Solar panels */}
        <rect x="5" y="18" width="12" height="4" fill="#1e40af" />
        <rect x="23" y="18" width="12" height="4" fill="#1e40af" />
        <rect x="5" y="18" width="12" height="4" fill="url(#solarPattern)" opacity="0.3" />
        <rect x="23" y="18" width="12" height="4" fill="url(#solarPattern)" opacity="0.3" />
        {/* Body */}
        <rect x="17" y="16" width="6" height="8" rx="1" fill="#9ca3af" />
        {/* Antenna */}
        <line x1="20" y1="16" x2="20" y2="10" stroke="#9ca3af" strokeWidth="1" />
        <circle cx="20" cy="9" r="2" fill="#ef4444" className="animate-pulse" />
        <defs>
          <pattern id="solarPattern" patternUnits="userSpaceOnUse" width="2" height="2">
            <rect width="1" height="1" fill="#60a5fa" />
          </pattern>
        </defs>
      </svg>
    </motion.div>
  );
};

// Main Space Background Component
export default function SpaceBackground() {
  const [stars, setStars] = useState<ReturnType<typeof generateStars>>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollY } = useScroll();
  const smoothScrollY = useSpring(scrollY, { stiffness: 400, damping: 25 });

  useEffect(() => {
    setStars(generateStars(150));
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 overflow-hidden pointer-events-none z-0"
      style={{ background: "#050508" }}
    >
      {/* Subtle space dust effect */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          background: `
            radial-gradient(ellipse at 20% 30%, rgba(120, 119, 198, 0.15) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 70%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)
          `,
        }}
      />

      {/* Stars */}
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
          }}
          animate={{
            opacity: [star.opacity, star.opacity * 0.3, star.opacity],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            delay: star.delay,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Far layer - Planets */}
      <Planet
        color="#8b5cf6"
        size={80}
        x={85}
        y={10}
        duration={12}
        delay={0}
        ring
        scrollY={smoothScrollY}
        parallaxFactor={0.2}
      />
      <Planet
        color="#ec4899"
        size={40}
        x={10}
        y={35}
        duration={8}
        delay={2}
        scrollY={smoothScrollY}
        parallaxFactor={0.3}
      />
      <Planet
        color="#06b6d4"
        size={60}
        x={75}
        y={60}
        duration={10}
        delay={1}
        scrollY={smoothScrollY}
        parallaxFactor={0.15}
      />
      <Planet
        color="#f59e0b"
        size={50}
        x={5}
        y={75}
        duration={9}
        delay={3}
        scrollY={smoothScrollY}
        parallaxFactor={0.25}
      />

      {/* Middle layer - Astronauts */}
      <Astronaut x={15} y={20} scrollY={smoothScrollY} parallaxFactor={0.5} />
      <Astronaut x={80} y={45} scrollY={smoothScrollY} parallaxFactor={0.6} flip />
      <Astronaut x={5} y={65} scrollY={smoothScrollY} parallaxFactor={0.4} />

      {/* Middle layer - UFOs */}
      <UFO x={60} y={25} scrollY={smoothScrollY} parallaxFactor={0.5} />
      <UFO x={25} y={70} scrollY={smoothScrollY} parallaxFactor={0.4} />

      {/* Satellites */}
      <Satellite x={45} y={15} scrollY={smoothScrollY} parallaxFactor={0.35} />
      <Satellite x={90} y={55} scrollY={smoothScrollY} parallaxFactor={0.3} />

      {/* Near layer - Spaceships */}
      <Spaceship startX={-100} y={15} delay={0} scrollY={smoothScrollY} parallaxFactor={0.8} />
      <Spaceship startX={-100} y={40} delay={5} direction="left" scrollY={smoothScrollY} parallaxFactor={0.7} />
      <Spaceship startX={-100} y={65} delay={10} scrollY={smoothScrollY} parallaxFactor={0.9} />

      {/* Shooting stars */}
      <ShootingStar delay={0} />
      <ShootingStar delay={7} />
      <ShootingStar delay={14} />

      {/* Floating particles/debris */}
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          className="absolute w-1 h-1 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            background: Math.random() > 0.5 ? "#4ade80" : "#60a5fa",
            opacity: 0.6,
          }}
          animate={{
            y: [0, -100, 0],
            x: [0, Math.random() * 50 - 25, 0],
            opacity: [0.6, 0, 0.6],
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            delay: Math.random() * 10,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Grid overlay for tech feel */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(74, 222, 128, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(74, 222, 128, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: "100px 100px",
        }}
      />
    </div>
  );
}
