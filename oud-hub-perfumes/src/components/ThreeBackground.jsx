import { useState, useEffect, useMemo } from 'react';
import './CSSBackground.css';

const ThreeBackground = () => {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    // Generate static particles array to prevent re-renders
    const particles = useMemo(() => {
        const count = isMobile ? 15 : 40; // Very low count for safety
        return Array.from({ length: count }).map((_, i) => ({
            id: i,
            left: `${Math.random() * 100}%`,
            size: `${Math.random() * 4 + 2}px`,
            delay: `${Math.random() * 20}s`,
            duration: `${Math.random() * 10 + 15}s`
        }));
    }, [isMobile]);

    return (
        <div className="perfume-bg">
            {particles.map((p) => (
                <div
                    key={p.id}
                    className="particle"
                    style={{
                        left: p.left,
                        width: p.size,
                        height: p.size,
                        animationDelay: p.delay,
                        animationDuration: p.duration
                    }}
                />
            ))}
        </div>
    );
};

export default ThreeBackground;
