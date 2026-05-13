import type { Variants } from 'motion/react';

const ease = [0.22, 1, 0.36, 1];

// Page-level entrance
export const pageVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { 
    opacity: 1, y: 0,
    transition: { duration: 0.5, ease }
  }
};

// Stagger container
export const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 }
  }
};

// Stagger item
export const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { 
    opacity: 1, y: 0,
    transition: { duration: 0.45, ease }
  }
};

// Slide from right
export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 30 },
  visible: { 
    opacity: 1, x: 0,
    transition: { duration: 0.5, ease }
  }
};

// Slide from left
export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: { 
    opacity: 1, x: 0,
    transition: { duration: 0.5, ease }
  }
};

// Scale in
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: { 
    opacity: 1, scale: 1,
    transition: { duration: 0.5, ease }
  }
};

// Table row stagger
export const tableRowVariants: Variants = {
  hidden: { opacity: 0, x: -10 },
  visible: { 
    opacity: 1, x: 0,
    transition: { duration: 0.35, ease }
  }
};

// Sidebar
export const sidebarVariants: Variants = {
  hidden: { x: -48, opacity: 0 },
  visible: { 
    x: 0, opacity: 1,
    transition: { duration: 0.6, ease }
  }
};

export const navContainerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.2 } }
};

export const navItemVariants: Variants = {
  hidden: { opacity: 0, x: -16 },
  visible: { 
    opacity: 1, x: 0,
    transition: { duration: 0.3, ease }
  }
};

// Header
export const headerVariants: Variants = {
  hidden: { y: -16, opacity: 0 },
  visible: { 
    y: 0, opacity: 1,
    transition: { duration: 0.5, ease, delay: 0.15 }
  }
};

// Section fade (for whileInView)
export const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { 
    opacity: 1, y: 0,
    transition: { duration: 0.6, ease }
  }
};

// Card hover helpers
export const cardHover = {
  y: -4,
  transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] }
};
