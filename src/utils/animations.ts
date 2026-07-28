export const fadeInUp = {
    hidden: { opacity: 0, y: 18, filter: 'blur(14px)' },
    visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.55, ease: 'easeOut' as const } }
};

export const revealBlur = {
    hidden: { opacity: 0, y: 24, filter: 'blur(16px)' },
    visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.6, ease: 'easeOut' as const } }
};

export const techReveal = {
    hidden: { opacity: 0, y: 12, filter: 'blur(10px)', scale: 0.96 },
    visible: { opacity: 1, y: 0, filter: 'blur(0px)', scale: 1, transition: { duration: 0.4, ease: 'easeOut' as const } }
};

export const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.05 } }
};

export const fadeInLeft = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.45, ease: 'easeOut' as const } }
};

export const pop = {
    hidden: { opacity: 0, scale: 0.97 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.35, ease: 'easeOut' as const } }
};

export const cardHover = {
    hover: { scale: 1.01, y: -3, transition: { duration: 0.2, ease: 'easeOut' as const } },
    tap: { scale: 0.985 }
};

export const badgeHover = {
    hover: { scale: 1.02, transition: { duration: 0.16, ease: 'easeOut' as const } },
    tap: { scale: 0.98 }
};

export const btnInteractive = {
    hover: { scale: 1.015, transition: { duration: 0.16, ease: 'easeOut' as const } },
    tap: { scale: 0.98 }
};

export const expHover = {
    hover: { y: -2, transition: { duration: 0.18, ease: 'easeOut' as const } }
};

export const cardVariants = {
    ...fadeInUp,
    ...cardHover,
};

export const badgeVariants = {
    ...fadeInUp,
    ...badgeHover,
};

export const btnVariants = {
    ...pop,
    ...btnInteractive,
};

export const expVariants = {
    ...fadeInUp,
    ...expHover,
};

export default {
    fadeInUp,
    fadeInLeft,
    staggerContainer,
    pop,
    cardHover,
};