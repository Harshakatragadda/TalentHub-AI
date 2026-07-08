import Badge from "./Badge";

const SectionTitle = ({
    badge,
    title,
    subtitle,
    align = "center",
}) => {
    return (
        <div
            className={`space-y-5 ${
                align === "center"
                    ? "text-center"
                    : "text-left"
            }`}
        >
            {badge && <Badge>{badge}</Badge>}

            <h2 className="text-4xl font-bold lg:text-5xl">
                {title}
            </h2>

            {subtitle && (
                <p className="mx-auto max-w-3xl text-lg text-slate-500">
                    {subtitle}
                </p>
            )}
        </div>
    );
};

export default SectionTitle;