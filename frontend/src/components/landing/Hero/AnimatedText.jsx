import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const texts = [
    "Discover Opportunities.",
    "Build Stronger Resumes.",
    "Prepare for Interviews.",
    "Launch Your Career."
];

const AnimatedText = () => {

    const [index, setIndex] = useState(0);

    useEffect(() => {

        const interval = setInterval(() => {

            setIndex((prev) => (prev + 1) % texts.length);

        }, 2800);

        return () => clearInterval(interval);

    }, []);

    return (

        <div className="animated-text">

            <AnimatePresence mode="wait">

                <motion.h2

                    key={index}

                    initial={{
                        opacity:0,
                        y:25,
                        filter:"blur(6px)"
                    }}

                    animate={{
                        opacity:1,
                        y:0,
                        filter:"blur(0px)"
                    }}

                    exit={{
                        opacity:0,
                        y:-25,
                        filter:"blur(6px)"
                    }}

                    transition={{
                        duration:.55,
                        ease:"easeInOut"
                    }}

                >

                    {texts[index]}

                </motion.h2>

            </AnimatePresence>

        </div>

    );

};

export default AnimatedText;