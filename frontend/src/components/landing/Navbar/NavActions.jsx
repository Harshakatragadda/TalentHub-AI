import { useNavigate } from "react-router-dom";
import "./Navbar.css";

const NavActions = () => {
    const navigate = useNavigate();

    return (
        <div className="nav-actions">

            <button
                className="nav-login"
                onClick={() => navigate("/login")}
            >
                Login
            </button>

            <button
                className="nav-start"
                onClick={() => navigate("/login")}
            >
                Get Started
            </button>

        </div>
    );
};

export default NavActions;