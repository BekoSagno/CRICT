import { motion } from 'framer-motion';
import { PropsWithChildren } from 'react';

interface MotionCardProps extends PropsWithChildren {
    className?: string;
    delay?: number;
}

export default function MotionCard({ children, className = '', delay = 0 }: MotionCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 64, scale: 0.92 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{
                y: -10,
                scale: 1.03,
                transition: { type: 'spring', stiffness: 380, damping: 18 },
            }}
            whileTap={{ scale: 0.98 }}
            className={`will-change-transform hover-glow ${className}`}
        >
            {children}
        </motion.div>
    );
}
