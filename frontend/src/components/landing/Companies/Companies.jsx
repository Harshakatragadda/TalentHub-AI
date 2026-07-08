import "./Companies.css";

const companies = [
    "Google",
    "Microsoft",
    "Amazon",
    "Meta",
    "Adobe",
    "Netflix",
    "TCS",
    "Infosys",
    "Accenture",
    "IBM"
];

const Companies = () => {
    return (
        <section className="companies">

            <div className="companies__container">

                <p className="companies__title">

                    Designed for students preparing for careers at

                </p>

                <div className="companies__logos">

                    {companies.map((company) => (

                        <div
                            key={company}
                            className="company-logo"
                        >

                            {company}

                        </div>

                    ))}

                </div>

            </div>

        </section>
    );
};

export default Companies;