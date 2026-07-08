import { motion } from "framer-motion";
import { Mail, Lock, Eye, ArrowRight } from "lucide-react";
import { FcGoogle } from "react-icons/fc";

const LoginCard = () => {
    return (
        <motion.div
            className="th-login-card"
            initial={{
                opacity: 0,
                y: 40,
                scale: 0.97,
            }}
            animate={{
                opacity: 1,
                y: 0,
                scale: 1,
            }}
            transition={{
                duration: 0.8,
                ease: "easeOut",
            }}
        >
            {/* Glass Reflection */}
            <div className="th-login-card-reflection"></div>

            {/* Glass Glow */}
            <div className="th-login-card-glow"></div>

            {/* Logo */}
            <div className="th-login-logo">
                TalentHub <span>AI</span>
            </div>

            {/* Login Form */}
            <form className="th-login-form">

                {/* Email */}
                <div className="th-input-group">

                    <label>Email Address</label>

                    <div className="th-input">

                        <Mail
                            size={18}
                            className="th-input-icon"
                        />

                        <input
                            type="email"
                            placeholder="Enter your email"
                        />

                    </div>

                </div>

                {/* Password */}
                <div className="th-input-group">

                    <label>Password</label>

                    <div className="th-input">

                        <Lock
                            size={18}
                            className="th-input-icon"
                        />

                        <input
                            type="password"
                            placeholder="Enter your password"
                        />

                        <button
                            type="button"
                            className="th-eye"
                        >
                            <Eye size={18} />
                        </button>

                    </div>

                </div>

                {/* Remember & Forgot */}
                <div className="th-login-options">

                    <label className="remember">

                        <input type="checkbox" />

                        <span>Remember Me</span>

                    </label>

                    <a
                        href="#"
                        className="th-forgot-link"
                    >
                        Forgot Password?
                    </a>

                </div>

                {/* Sign In */}
                <motion.button
                    type="submit"
                    className="th-login-button"
                    whileHover={{
                        scale: 1.02,
                        y: -2,
                    }}
                    whileTap={{
                        scale: 0.98,
                    }}
                >
                    <span>

                        Sign In

                    </span>

                    <ArrowRight size={18} />

                </motion.button>

            </form>

            {/* Social Login */}
            <div className="th-social-login">

                {/* Divider */}
                <div className="th-divider">

                    <span></span>

                    <p>CONTINUE WITH</p>

                    <span></span>

                </div>

                {/* Google Button */}
                <motion.button
                    className="th-google-button"
                    whileHover={{
                        scale: 1.02,
                        y: -2,
                    }}
                    whileTap={{
                        scale: 0.98,
                    }}
                >
                    <div className="th-google-left">

                        <FcGoogle size={22} />

                        <span>

                            Sign in with Google

                        </span>

                    </div>

                    <ArrowRight size={18} />

                </motion.button>

            </div>

            {/* Switch Authentication */}
            <div className="th-auth-switch">

                <p>

                    Don't have an account?

                </p>

                <button
                    type="button"
                    className="th-signup-link"
                >
                    Sign Up

                    <ArrowRight size={16} />

                </button>

            </div>

        </motion.div>
    );
};

export default LoginCard;