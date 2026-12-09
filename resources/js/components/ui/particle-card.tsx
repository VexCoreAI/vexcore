'use client';

import { motion, useMotionTemplate, useMotionValue, useReducedMotion } from 'motion/react';
import React, { useState } from 'react';
import { cn } from '@/lib/utils';

interface ParticleCardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    spotlightColor?: string;
}

export function ParticleCard({
    children,
    className,
    spotlightColor = 'rgba(34, 211, 238, 0.12)',
    ...props
}: ParticleCardProps) {
    const shouldReduceMotion = useReducedMotion();
    const [hovered, setHovered] = useState(false);
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
        if (shouldReduceMotion) return;
        const rect = event.currentTarget.getBoundingClientRect();
        mouseX.set(event.clientX - rect.left);
        mouseY.set(event.clientY - rect.top);
    }

    const spotlight = useMotionTemplate`radial-gradient(320px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 75%)`;

    return (
        <div
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className={cn(
                'relative overflow-hidden rounded-xl border border-[#1e2633] bg-[#0f131a] transition-colors duration-200 hover:border-cyan-500/40',
                className,
            )}
            {...props}
        >
            {!shouldReduceMotion && (
                <motion.div
                    className="pointer-events-none absolute inset-0 transition-opacity duration-200"
                    style={{ background: spotlight, opacity: hovered ? 1 : 0 }}
                />
            )}

            <div className="relative z-10">{children}</div>
        </div>
    );
}
