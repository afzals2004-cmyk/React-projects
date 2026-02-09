import { motion } from 'framer-motion';
import './ThreeText.css'; // We'll create this css file next

const ThreeText = ({ text, className = "", fontSize = "2.5rem" }) => {
    // Split text into words to potentially animate them individually
    // But for now, we'll animate the whole block for the 3D pop effect

    return (
        <div className={`three-text-wrapper ${className}`} style={{ fontSize }}>
            <motion.h1
                className="three-text-content"
                initial={{ opacity: 0, y: 50, rotateX: -20 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{
                    type: "spring",
                    stiffness: 100,
                    damping: 15,
                    delay: 0.2
                }}
                data-text={text}
            >
                {text}
            </motion.h1>
        </div>
    );
};

export default ThreeText;
