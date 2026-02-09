import { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue } from 'framer-motion';

const TiltCard = ({ children, className = '', disabled = false, ...props }) => {
    const ref = useRef(null);
    const [isMobile, setIsMobile] = useState(false);

    // Mouse position
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    // Check for mobile
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.matchMedia("(max-width: 768px)").matches || 'ontouchstart' in window);
        };
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    // Simplified physics (Direct transform, no springs for performance)
    const handleMouseMove = (e) => {
        if (isMobile || disabled) return;

        const rect = ref.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;

        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        const xPct = (mouseX / width - 0.5) * 2; // -1 to 1
        const yPct = (mouseY / height - 0.5) * 2;

        x.set(xPct * 7); // Max rotation deg
        y.set(yPct * -7);
    };

    const handleMouseLeave = () => {
        if (isMobile || disabled) return;
        x.set(0);
        y.set(0);
    };

    // Mobile/Disabled behavior
    if (isMobile || disabled) {
        return <div className={className}>{children}</div>;
    }

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateY: x, // Direct mapping, no spring overhead
                rotateX: y,
                transformStyle: "preserve-3d",
            }}
            whileHover={{ scale: 1.02 }}
            className={className}
            {...props}
        >
            <div style={{ transform: "translateZ(20px)", pointerEvents: "none" }}>
                {children}
            </div>
        </motion.div>
    );
};

export default TiltCard;
