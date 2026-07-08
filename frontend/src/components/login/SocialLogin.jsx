import { motion } from "framer-motion";
import { FcGoogle } from "react-icons/fc";

const SocialLogin = () => {
  return (
    <motion.div
      className="th-social-login"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{
        delay: 0.55,
        duration: 0.6,
      }}
    >
      {/* Divider */}

      <div className="th-divider">

        <span></span>

        <p>OR</p>

        <span></span>

      </div>

      {/* Google */}

      <motion.button
        className="th-google-button"
        whileHover={{
          scale: 1.02,
        }}
        whileTap={{
          scale: 0.98,
        }}
      >
        <FcGoogle size={22} />

        <span>

          Continue with Google

        </span>

      </motion.button>

      {/* Register */}

      <p className="th-register-text">

        Don't have an account?

        <a href="/register">

          Create Account

        </a>

      </p>

    </motion.div>
  );
};

export default SocialLogin;