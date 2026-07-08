import Hero from "../components/landing/Hero";
import Companies from "../components/landing/Companies";
import Resume from "../components/landing/Resume";
import Interview from "../components/landing/Interview";
import Roadmap from "../components/landing/Roadmap";

const Landing = () => {
  return (
    <>
      <Hero />
      <Companies />
      <Resume />
      <Interview />
      <Roadmap />
    </>
  );
};

export default Landing;