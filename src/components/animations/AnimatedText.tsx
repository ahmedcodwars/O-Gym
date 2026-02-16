'use client';

import { motion, useReducedMotion, type Easing } from 'framer-motion';
import { useMemo } from 'react';

interface AnimatedTextProps {
    text: string;
    className?: string;
    as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
    animation?: 'words' | 'letters';
    delay?: number;
    staggerDelay?: number;
}

const easeOut: Easing = 'easeOut';

export function AnimatedText({
    text,
    className = '',
    animation = 'words',
    delay = 0,
    staggerDelay = 0.05,
}: AnimatedTextProps) {
    const shouldReduceMotion = useReducedMotion();

    const textArray = useMemo(() => {
        if (animation === 'letters') {
            return text.split('');
        }
        return text.split(' ');
    }, [text, animation]);

    if (shouldReduceMotion) {
        return <span className={className}>{text}</span>;
    }

    return (
        <motion.span
            className={`inline-flex flex-wrap ${className}`}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            transition={{
                staggerChildren: staggerDelay,
                delayChildren: delay,
            }}
        >
            {textArray.map((item, index) => (
                <motion.span
                    key={`${item}-${index}`}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, ease: easeOut }}
                    className="inline-block"
                    style={{
                        marginRight: animation === 'words' ? '0.25em' : undefined,
                        whiteSpace: animation === 'letters' ? 'pre' : undefined,
                    }}
                >
                    {item}
                </motion.span>
            ))}
        </motion.span>
    );
}
