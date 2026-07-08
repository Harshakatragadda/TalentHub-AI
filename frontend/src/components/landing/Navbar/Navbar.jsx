import { useEffect, useState } from "react";
import { Menu } from "lucide-react";

import NavLogo from "./NavLogo";
import NavLinks from "./NavLinks";
import NavActions from "./NavActions";
import MobileMenu from "./MobileMenu";

import "./Navbar.css";

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 30);
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <header className={`navbar ${scrolled ? "navbar--glass" : ""}`}>
            <div className="navbar__container">
                <NavLogo />

                <NavLinks />

                <NavActions />

                <button
                    className="navbar__menu"
                    onClick={() => setMobileOpen(true)}
                    aria-label="Open Menu"
                >
                    <Menu size={26} />
                </button>
            </div>

            <MobileMenu
                open={mobileOpen}
                onClose={() => setMobileOpen(false)}
            />
        </header>
    );
};

export default Navbar;