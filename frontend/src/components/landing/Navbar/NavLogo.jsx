import { BriefcaseBusiness } from "lucide-react";

import "./Navbar.css";

const NavLogo = () => {

    return (

        <a href="/" className="nav-logo">

            <div className="nav-logo__icon">

                <BriefcaseBusiness size={22} />

            </div>

            <div>

                <h2>TalentHub</h2>

                <span>Career Operating System</span>

            </div>

        </a>

    );

};

export default NavLogo;