import { motion } from "framer-motion";
import AnimatedText from "./AnimatedText";

const HeroLeft = () => {
    return (
        <motion.div
            className="hero-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
        >
            <div className="hero-badge">

                ✨ Your Career Operating System

            </div>

            <h1 className="hero-title">

                Build Your Career

                <br />

                <span>With Confidence.</span>

            </h1>

            <AnimatedText />

            <p className="hero-description">

                Everything you need to prepare, apply,
                and grow—from your first resume
                to your dream job.

            </p>

            <div className="hero-buttons">

                <button className="hero-primary">

                    Get Started Free

                </button>

                <button className="hero-secondary">

                    Explore Features

                </button>

            </div>

            <div className="hero-trust">

                <div className="hero-users">

                    <div className="user"></div>
                    <div className="user"></div>
                    <div className="user"></div>
                    <div className="user"></div>
                    <div className="user"></div>

                </div>

                <div>

                    <h4>Trusted by 250K+ students & professionals</h4>

                    <p>Helping careers grow every day.</p>

                </div>

            </div>

        </motion.div>
    );
};

export default HeroLeft;