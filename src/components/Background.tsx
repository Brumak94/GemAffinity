import React from 'react';
import { motion } from 'framer-motion';

const Background: React.FC = () => {
    const pathVariants = {
        hidden: { pathLength: 0, opacity: 0 },
        visible: {
            pathLength: 1,
            opacity: 1,
            transition: {
                pathLength: { duration: 2, ease: "easeInOut" as const },
                opacity: { duration: 0.5 }
            }
        }
    };

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            zIndex: -1,
            pointerEvents: 'none',
            overflow: 'hidden'
        }}>
            <svg width="500" height="500" viewBox="0 0 500 500" style={{ position: 'absolute', top: 0, left: 0, width: '35%', height: 'auto' }}>
                <motion.path d="M0 0C150 0 250 100 250 250C250 400 350 500 500 500" stroke="var(--gold)" strokeOpacity="0.25" strokeWidth="0.8" fill="none" variants={pathVariants} initial="hidden" animate="visible" />
                <motion.path d="M100 0C100 100 200 200 300 200" stroke="var(--gold)" strokeOpacity="0.15" strokeWidth="0.5" fill="none" variants={pathVariants} initial="hidden" animate="visible" />
                <motion.circle cx="0" cy="0" r="200" stroke="var(--gold)" strokeOpacity="0.1" strokeWidth="1" fill="none" variants={pathVariants} initial="hidden" animate="visible" />
                <motion.path d="M0 150L150 0" stroke="var(--gold)" strokeOpacity="0.3" strokeWidth="1" fill="none" variants={pathVariants} initial="hidden" animate="visible" />
                <motion.path d="M0 80C40 80 80 40 80 0" stroke="var(--gold)" strokeOpacity="0.4" strokeWidth="1.5" fill="none" variants={pathVariants} initial="hidden" animate="visible" />
            </svg>

            <svg width="500" height="500" viewBox="0 0 500 500" style={{ position: 'absolute', top: 0, right: 0, width: '35%', height: 'auto' }}>
                <motion.path d="M500 0C350 0 250 100 250 250C250 400 150 500 0 500" stroke="var(--gold)" strokeOpacity="0.25" strokeWidth="0.8" fill="none" variants={pathVariants} initial="hidden" animate="visible" />
                <motion.circle cx="500" cy="0" r="200" stroke="var(--gold)" strokeOpacity="0.1" strokeWidth="1" fill="none" variants={pathVariants} initial="hidden" animate="visible" />
                <motion.path d="M500 150L350 0" stroke="var(--gold)" strokeOpacity="0.3" strokeWidth="1" fill="none" variants={pathVariants} initial="hidden" animate="visible" />
            </svg>

            <svg width="500" height="500" viewBox="0 0 500 500" style={{ position: 'absolute', bottom: 0, left: 0, width: '35%', height: 'auto' }}>
                <motion.path d="M0 500C150 500 250 400 250 250C250 100 350 0 500 0" stroke="var(--gold)" strokeOpacity="0.25" strokeWidth="0.8" fill="none" variants={pathVariants} initial="hidden" animate="visible" />
                <motion.circle cx="0" cy="500" r="200" stroke="var(--gold)" strokeOpacity="0.1" strokeWidth="1" fill="none" variants={pathVariants} initial="hidden" animate="visible" />
                <motion.path d="M0 350C40 350 80 390 80 430" stroke="var(--gold)" strokeOpacity="0.4" strokeWidth="1.5" fill="none" variants={pathVariants} initial="hidden" animate="visible" />
            </svg>

            <svg width="500" height="500" viewBox="0 0 500 500" style={{ position: 'absolute', bottom: 0, right: 0, width: '35%', height: 'auto' }}>
                <motion.path d="M500 500C350 500 250 400 250 250C250 100 150 0 0 0" stroke="var(--gold)" strokeOpacity="0.25" strokeWidth="0.8" fill="none" variants={pathVariants} initial="hidden" animate="visible" />
                <motion.circle cx="500" cy="500" r="200" stroke="var(--gold)" strokeOpacity="0.1" strokeWidth="1" fill="none" variants={pathVariants} initial="hidden" animate="visible" />
            </svg>
        </div>
    );
};

export default Background;
