import { useRef, useEffect } from 'react';

const VideoCard = ({ src, title }) => {
    const videoRef = useRef(null);

    const handleMouseEnter = () => {
        videoRef.current?.play().catch(e => console.log('Play error:', e));
    };

    const handleMouseLeave = () => {
        if (videoRef.current) {
            videoRef.current.pause();
            videoRef.current.currentTime = 0; // Optional: Reset to start
        }
    };

    return (
        <div
            className="video-card"
            style={{ borderRadius: '12px', overflow: 'hidden', position: 'relative', cursor: 'pointer' }}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            <video
                ref={videoRef}
                width="100%"
                height="100%"
                muted
                loop
                playsInline
                preload="metadata" // Changed to metadata for better loading
                style={{ display: 'block', objectFit: 'cover', aspectRatio: '16/9', transition: 'transform 0.5s ease' }}
            >
                <source src={src} type="video/mp4" />
                Your browser does not support the video tag.
            </video>
            <div className="video-overlay" style={{
                padding: '1rem',
                background: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)',
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: '100%',
                pointerEvents: 'none'
            }}>
                <h3 style={{ color: 'var(--color-gold)', fontSize: '1.1rem', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>{title}</h3>
            </div>
        </div>
    );
};

export default VideoCard;
