'use client';

import { motion, useReducedMotion } from 'motion/react';
import React from 'react';
import { cn } from '@/lib/utils';

interface GlassShimmerButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
    variant?: 'primary' | 'glass';
    as?: 'button' | 'span';
}

export function GlassShimmerButton({
    children,
    className,
    variant = 'primary',
    as = 'button',
    ...props
}: GlassShimmerButtonProps) {
    const shouldReduceMotion = useReducedMotion();
    const MotionComponent = as === 'span' ? motion.span : motion.button;

    return (
        <MotionComponent
            whileHover={shouldReduceMotion ? undefined : { y: -1 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 450, damping: 28 }}
            className={cn(
                'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors',
                variant === 'primary'
                    ? 'bg-cyan-400 text-[#090b0f] shadow-[0_0_25px_rgba(34,211,238,0.28)] hover:bg-cyan-300'
                    : 'border border-white/15 bg-white/[0.04] text-[#eef1f4] backdrop-blur-md hover:border-cyan-400/40 hover:bg-white/[0.08]',
                className,
            )}
            {...(props as React.ComponentProps<typeof MotionComponent>)}
        >
            {!shouldReduceMotion && (
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                />
            )}
            <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
        </MotionComponent>
    );
}
