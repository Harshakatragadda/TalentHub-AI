import { ChevronDown } from "lucide-react";
import { useState } from "react";

import MegaMenu from "./MegaMenu";
import { navigation } from "./data";

import "./Navbar.css";

const NavLinks = () => {

    const [activeMenu, setActiveMenu] = useState(null);

    return (

        <nav
            className="nav-links"
            onMouseLeave={() => setActiveMenu(null)}
        >

            {navigation.map((menu, index) => (

                <div
                    key={index}
                    className="nav-item"
                    onMouseEnter={() => setActiveMenu(index)}
                >

                    <button>
                        {menu.title}
                        <ChevronDown size={16} />
                    </button>

                    <MegaMenu
                        open={activeMenu === index}
                        items={menu.items}
                        feature={menu.feature}
                    />

                </div>

            ))}

        </nav>

    );

};

export default NavLinks;