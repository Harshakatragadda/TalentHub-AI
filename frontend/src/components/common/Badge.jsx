const colors = {
    blue:
        "bg-blue-100 text-blue-700",

    green:
        "bg-green-100 text-green-700",

    red:
        "bg-red-100 text-red-700",

    purple:
        "bg-purple-100 text-purple-700",

    orange:
        "bg-orange-100 text-orange-700",
};

const Badge = ({
    children,
    color = "blue",
}) => {
    return (
        <span
            className={`
                inline-flex
                items-center
                rounded-full
                px-4
                py-2
                text-sm
                font-semibold
                ${colors[color]}
            `}
        >
            {children}
        </span>
    );
};

export default Badge;