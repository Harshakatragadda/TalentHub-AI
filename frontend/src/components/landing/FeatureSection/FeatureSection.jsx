import "./FeatureSection.css";

import FeatureItem from "./FeatureItem";
import FeaturePreview from "./FeaturePreview";

function FeatureSection({

    badge,

    title,

    highlight,

    description,

    features,

    button,

    preview,

    reverse = false

}) {

    return (

        <section className="feature-section">

            <div className={`feature-container ${reverse ? "reverse" : ""}`}>

                <div className="feature-left">

                    <span className="feature-badge">
                        {badge}
                    </span>

                    <h2 className="feature-title">

                        {title}

                        <span>{highlight}</span>

                    </h2>

                    <p className="feature-description">
                        {description}
                    </p>

                    <div className="feature-list">

                        {features.map((item, index) => (

                            <FeatureItem
                                key={index}
                                icon={item.icon}
                                title={item.title}
                                description={item.description}
                            />

                        ))}

                    </div>

                    <button className="feature-button">

                        {button}

                    </button>

                </div>

                <FeaturePreview>

                    {preview}

                </FeaturePreview>

            </div>

        </section>

    );

}

export default FeatureSection;