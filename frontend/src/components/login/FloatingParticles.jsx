import { motion } from "framer-motion";

const PARTICLE_COUNT = 35;

const FloatingParticles = () => {
  return (
    <div className="th-login-particles">
      {Array.from({ length: PARTICLE_COUNT }).map((_, index) => {
        const size = Math.random() * 6 + 2;

        const left = Math.random() * 100;

        const delay = Math.random() * 8;

        const duration = Math.random() * 15 + 12;

        const opacity = Math.random() * 0.45 + 0.15;

        return (
          <motion.span
            key={index}
            className="th-login-particle"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              left: `${left}%`,
              opacity,
            }}
            animate={{
              y: [-20, -1200],
              x: [0, 30, -20, 15],
              opacity: [0, opacity, opacity, 0],
              scale: [0.6, 1, 0.8],
            }}
            transition={{
              repeat: Infinity,
              repeatType: "loop",
              duration,
              delay,
              ease: "linear",
            }}
          />
        );
      })}
    </div>
  );
};

export default FloatingParticles;