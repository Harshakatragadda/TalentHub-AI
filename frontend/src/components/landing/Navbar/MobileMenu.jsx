import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { navigation } from "./data";
import "./Navbar.css";

const MobileMenu = ({ open, onClose }) => {
    return (
        <AnimatePresence>

            {open && (

                <motion.div
                    className="mobile-menu"
                    initial={{ x: "100%" }}
                    animate={{ x: 0 }}
                    exit={{ x: "100%" }}
                    transition={{ duration: 0.35 }}
                >

                    <button
                        className="mobile-close"
                        onClick={onClose}
                    >
                        <X size={28} />
                    </button>

                    {navigation.map((menu, index) => (

                        <div
                            className="mobile-section"
                            key={index}
                        >

                            <h3>{menu.title}</h3>

                            {menu.items.map((item, i) => (

                                <a
                                    key={i}
                                    href="#"
                                >
                                    {item.title}
                                </a>

                            ))}

                        </div>

                    ))}

                </motion.div>

            )}

        </AnimatePresence>
    );
};

export default MobileMenu;