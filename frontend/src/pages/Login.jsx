import { motion } from "framer-motion";

import loginBg from "../assets/images/login-bg.jpg";

import "../styles/TalentHubLogin.css";

import LoginCard from "../components/login/LoginCard";
import FloatingParticles from "../components/login/FloatingParticles";

const Login = () => {
  return (
    <main
      className="th-login-page"
      style={{
        backgroundImage: `url(${loginBg})`,
      }}
    >
      {/* Dark Overlay */}
      <div className="th-login-overlay"></div>

      {/* Ambient Glow */}
      <div className="th-login-glow glow-1"></div>
      <div className="th-login-glow glow-2"></div>

      {/* Floating Particles */}
      <FloatingParticles />

      {/* Layout */}
      <div className="th-login-container">

        {/* Left side kept empty to showcase background artwork */}
        <div className="th-login-left"></div>

        {/* Login Card */}
        <motion.div
          className="th-login-right"
          initial={{
            opacity: 0,
            x: 80,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.8,
            ease: "easeOut",
          }}
        >
          <LoginCard />
        </motion.div>

      </div>
    </main>
  );
};

export default Login;