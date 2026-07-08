import { AnimatePresence, motion } from "framer-motion";
import MenuCard from "./MenuCard";
import "./Navbar.css";

const MegaMenu = ({ open, items, feature }) => {
    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    className="mega-menu"
                    initial={{
                        opacity: 0,
                        y: 18,
                        scale: 0.98,
                    }}
                    animate={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                    }}
                    exit={{
                        opacity: 0,
                        y: 10,
                        scale: 0.98,
                    }}
                    transition={{
                        duration: 0.25,
                        ease: "easeOut",
                    }}
                >
                    <div className="mega-menu__grid">
                        <div className="menu-list">
                            {items.map((item, index) => (
                                <MenuCard
                                    key={index}
                                    {...item}
                                />
                            ))}
                        </div>

                        <div className="menu-feature">
                            <h3>{feature?.title}</h3>

                            <p>{feature?.description}</p>

                            <a href="#">
                                Explore →
                            </a>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default MegaMenu;