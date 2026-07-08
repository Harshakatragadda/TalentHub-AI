function FeatureItem({ icon, title, description }) {
    return (
        <div className="feature-item">

            <div className="feature-icon">
                {icon}
            </div>

            <div>

                <h4>{title}</h4>

                <p>{description}</p>

            </div>

        </div>
    );
}

export default FeatureItem;