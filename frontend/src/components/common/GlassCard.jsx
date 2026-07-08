import { motion } from "framer-motion";

const GlassCard = ({
    children,
    className = "",
    hover = true,
}) => {
    return (
        <motion.div
            whileHover={
                hover
                    ? {
                          y: -6,
                          scale: 1.01,
                      }
                    : {}
            }
            transition={{
                duration: 0.25,
            }}
            className={`
                rounded-3xl
                border
                border-white/20
                bg-white/10
                backdrop-blur-xl
                shadow-xl
                ${className}
            `}
        >
            {children}
        </motion.div>
    );
};

export default GlassCard;