import { motion } from "framer-motion";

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

                    <label>Email</label>

                    <div className="th-input">

                        <span className="th-input-icon">
                            ✉
                        </span>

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

                        <span className="th-input-icon">
                            🔒
                        </span>

                        <input
                            type="password"
                            placeholder="Enter your password"
                        />

                        <span className="th-eye">
                            👁
                        </span>

                    </div>

                </div>

                {/* Remember / Forgot */}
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
                <button
                    type="submit"
                    className="th-login-button"
                >
                    Sign In
                </button>

            </form>

            {/* Social Login */}
            <div className="th-social-login">

                {/* Divider */}
                <div className="th-divider">

                    <span></span>

                    <p>OR</p>

                    <span></span>

                </div>

                {/* Google Button */}
                <button
                    type="button"
                    className="th-google-button"
                >

                    <div className="th-google-left">

                        <img
                            src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                            alt="Google"
                            className="th-google-icon"
                        />

                        <span>
                            Continue with Google
                        </span>

                    </div>

                </button>

            </div>

            {/* Register */}
            <div className="th-auth-switch">

                <p>
                    Don't have an account?
                </p>

                <button
                    type="button"
                    className="th-signup-link"
                >
                    Create Account →
                </button>

            </div>

        </motion.div>
    );
};

export default LoginCard;