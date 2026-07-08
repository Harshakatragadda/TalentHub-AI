import "./Navbar.css";

const MenuCard = ({ icon: Icon, title, description }) => {
    return (
        <div className="menu-card">

            <div className="menu-card__icon">

                <Icon size={22} />

            </div>

            <div className="menu-card__content">

                <h4>{title}</h4>

                <p>{description}</p>

            </div>

        </div>
    );
};

export default MenuCard;