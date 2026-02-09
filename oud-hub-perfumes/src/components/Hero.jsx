import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.3,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] }
        }
    };

    return (
        <section className="hero" id="home">
            <div className="hero-bg-zoom"></div>
            <div className="hero-overlay"></div>
            <div className="container hero-content">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="hero-text"
                >
                    <motion.span variants={itemVariants} className="hero-subtitle">
                        The Essence of Elegance
                    </motion.span>
                    <motion.h1 variants={itemVariants} className="hero-title">
                        Discover the <br /> <span className="text-gold">Royal Oud</span> Collection
                    </motion.h1>
                    <motion.p variants={itemVariants} className="hero-description">
                        Experience the timeless allure of authentic oud perfumes.
                        Crafted for those who appreciate the finer things in life.
                    </motion.p>
                    <motion.div variants={itemVariants} className="hero-actions">
                        <a href="#shop" className="btn btn-primary">Shop Now</a>
                        <a href="#about" className="btn btn-outline">Our Story</a>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
