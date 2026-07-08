import Navbar from "../Navbar/Navbar";
import HeroLeft from "./HeroLeft";
import HeroRight from "./HeroRight";

import "./Hero.css";

const Hero = () => {
    return (
        <>
            <Navbar />

            <section className="hero">

                <div className="hero__background"></div>

                <div className="hero__container">

                    <HeroLeft />

                    <HeroRight />

                </div>

            </section>
        </>
    );
};

export default Hero;