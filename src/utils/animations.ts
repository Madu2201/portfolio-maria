export const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } }
};

export const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

export const fadeInLeft = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' as const } }
};

export const pop = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.45, ease: 'anticipate' as const } }
};

export const cardHover = {
    hover: { scale: 1.03, y: -6, transition: { duration: 0.25 } },
    tap: { scale: 0.98 }
};

export const badgeHover = {
    hover: { scale: 1.04, transition: { duration: 0.18 } },
    tap: { scale: 0.98 }
};

export const btnInteractive = {
    hover: { scale: 1.03, transition: { duration: 0.18 } },
    tap: { scale: 0.98 }
};

export const expHover = {
    hover: { y: -4, transition: { duration: 0.2 } }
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