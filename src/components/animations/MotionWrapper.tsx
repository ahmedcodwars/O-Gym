'use client';

import { motion, useReducedMotion, type Easing } from 'framer-motion';
import { ReactNode } from 'react';

interface MotionWrapperProps {
    children: ReactNode;
    className?: string;
    delay?: number;
    direction?: 'up' | 'down' | 'left' | 'right';
    duration?: number;
}

const easeOut: Easing = 'easeOut';

export function MotionWrapper({
    children,
    className = '',
    delay = 0,
    direction = 'up',
    duration = 0.5,
}: MotionWrapperProps) {
    const shouldReduceMotion = useReducedMotion();

    const getInitialPosition = () => {
        const distance = 30;
        switch (direction) {
            case 'up':
                return { y: distance };
            case 'down':
                return { y: -distance };
            case 'left':
                return { x: distance };
            case 'right':
                return { x: -distance };
            default:
                return { y: distance };
        }
    };

    if (shouldReduceMotion) {
        return <div className={className}>{children}</div>;
    }

    const initialPos = getInitialPosition();

    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, ...initialPos }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration, delay, ease: easeOut }}
        >
            {children}
        </motion.div>
    );
}
