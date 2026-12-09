'use client';

import { motion, useReducedMotion } from 'motion/react';

interface WordRevealProps {
    text: string;
    className?: string;
}

export function WordReveal({ text, className }: WordRevealProps) {
    const shouldReduceMotion = useReducedMotion();
    const words = text.split(' ');

    if (shouldReduceMotion) {
        return <span className={className}>{text}</span>;
    }

    return (
        <span className={className}>
            {words.map((word, idx) => (
                <motion.span
                    key={`${word}-${idx}`}
                    initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{
                        duration: 0.45,
                        delay: idx * 0.045,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block"
                >
                    {word}
                    {idx < words.length - 1 ? '\u00A0' : ''}
                </motion.span>
            ))}
        </span>
    );
}
