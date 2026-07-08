import { motion } from "framer-motion";
import "./Button.css";

const Button = ({
    children,
    variant = "primary",
    size = "md",
    type = "button",
    disabled = false,
    loading = false,
    fullWidth = false,
    leftIcon,
    rightIcon,
    className = "",
    onClick,
}) => {
    return (
        <motion.button
            whileHover={!disabled ? { scale: 1.02 } : {}}
            whileTap={!disabled ? { scale: 0.97 } : {}}
            transition={{ duration: 0.18 }}
            type={type}
            disabled={disabled || loading}
            onClick={onClick}
            className={`
                th-btn
                th-btn-${variant}
                th-btn-${size}
                ${fullWidth ? "th-btn-full" : ""}
                ${disabled ? "th-btn-disabled" : ""}
                ${className}
            `}
        >
            {loading ? (
                <>
                    <span className="th-spinner"></span>
                    <span>Loading...</span>
                </>
            ) : (
                <>
                    {leftIcon && (
                        <span className="th-btn-icon">
                            {leftIcon}
                        </span>
                    )}

                    <span>{children}</span>

                    {rightIcon && (
                        <span className="th-btn-icon">
                            {rightIcon}
                        </span>
                    )}
                </>
            )}
        </motion.button>
    );
};

export default Button;