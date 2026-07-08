import {
    BriefcaseBusiness,
    Building2,
    GraduationCap,
    FileText,
    Globe,
    Laptop,
    MapPin,
    Building,
    Trophy,
    BookOpen,
    ClipboardCheck,
    UserRoundSearch,
    Route,
    FolderKanban,
    LayoutTemplate,
    Newspaper,
    PenTool,
    Code2,
    CircleHelp,
    Star,
    Mail,
    Users,
    LifeBuoy,
    MessagesSquare,
} from "lucide-react";

/* ===========================================================
   NAVIGATION
=========================================================== */

export const navigation = [

    /* =======================================================
       OPPORTUNITIES
    ======================================================= */

    {
        title: "Opportunities",

        feature: {
            title: "10,000+ Career Opportunities",
            description:
                "Discover internships, full-time jobs, remote roles, campus placements, hackathons, and competitions from leading companies.",
        },

        items: [

            {
                title: "Internships",
                description: "Kickstart your career with top internship programs.",
                icon: GraduationCap,
                href: "#",
                badge: "Popular",
            },

            {
                title: "Full-Time Jobs",
                description: "Find professional opportunities from leading companies.",
                icon: BriefcaseBusiness,
                href: "#",
            },

            {
                title: "Part-Time Jobs",
                description: "Flexible work opportunities while studying.",
                icon: Laptop,
                href: "#",
            },

            {
                title: "Remote Jobs",
                description: "Work from anywhere around the world.",
                icon: Globe,
                href: "#",
            },

            {
                title: "Campus Placements",
                description: "Latest placement drives from universities.",
                icon: Building,
                href: "#",
            },

            {
                title: "Hackathons",
                description: "Build, compete and get noticed.",
                icon: Trophy,
                href: "#",
                badge: "New",
            },

        ],

    },

    /* =======================================================
       COMPANIES
    ======================================================= */

    {
        title: "Companies",

        feature: {
            title: "650+ Hiring Companies",
            description:
                "Explore top companies, understand hiring trends and apply to companies that match your career goals.",
        },

        items: [

            {
                title: "Google",
                description: "Software & Cloud",
                icon: Building2,
                href: "#",
            },

            {
                title: "Microsoft",
                description: "Cloud & Artificial Intelligence",
                icon: Building2,
                href: "#",
            },

            {
                title: "Amazon",
                description: "E-Commerce & AWS",
                icon: Building2,
                href: "#",
            },

            {
                title: "TCS",
                description: "IT Services & Consulting",
                icon: Building2,
                href: "#",
            },

            {
                title: "Infosys",
                description: "Digital Transformation",
                icon: Building2,
                href: "#",
            },

            {
                title: "View All Companies",
                description: "Browse every hiring company.",
                icon: MapPin,
                href: "#",
            },

        ],

    },

    /* =======================================================
       CAREER TOOLS
    ======================================================= */

    {
        title: "Career Tools",

        feature: {
            title: "Your Career Workspace",
            description:
                "Everything you need to prepare, grow and succeed — all in one platform.",
        },

        items: [

            {
                title: "Resume Builder",
                description: "Create a professional ATS-friendly resume.",
                icon: FileText,
                href: "#",
                badge: "Popular",
            },

            {
                title: "ATS Resume Checker",
                description: "Analyze and improve your resume.",
                icon: ClipboardCheck,
                href: "#",
            },

            {
                title: "Interview Practice",
                description: "Practice real interview questions.",
                icon: UserRoundSearch,
                href: "#",
            },

            {
                title: "Career Roadmap",
                description: "Know what to learn next.",
                icon: Route,
                href: "#",
            },

            {
                title: "Portfolio Builder",
                description: "Showcase your projects beautifully.",
                icon: FolderKanban,
                href: "#",
                badge: "Coming Soon",
            },

            {
                title: "Resume Templates",
                description: "Modern resume templates.",
                icon: LayoutTemplate,
                href: "#",
            },

        ],

    },

    /* =======================================================
       RESOURCES
    ======================================================= */

    {
        title: "Resources",

        feature: {
            title: "Career Learning Hub",
            description:
                "Stay ahead with blogs, interview guides, coding resources and career preparation materials.",
        },

        items: [

            {
                title: "Career Blogs",
                description: "Latest career insights and guidance.",
                icon: Newspaper,
                href: "#",
            },

            {
                title: "Resume Tips",
                description: "Improve your resume effectively.",
                icon: PenTool,
                href: "#",
            },

            {
                title: "Interview Guides",
                description: "Prepare confidently for interviews.",
                icon: BookOpen,
                href: "#",
            },

            {
                title: "Coding Resources",
                description: "Programming and DSA preparation.",
                icon: Code2,
                href: "#",
            },

            {
                title: "Success Stories",
                description: "Read inspiring placement journeys.",
                icon: Star,
                href: "#",
            },

            {
                title: "FAQ",
                description: "Frequently asked questions.",
                icon: CircleHelp,
                href: "#",
            },

        ],

    },

];

/* ===========================================================
   CONTACT MENU
=========================================================== */

export const contactMenu = [

    {
        title: "Business Partnerships",
        description: "Partner with TalentHub.",
        icon: Users,
    },

    {
        title: "Recruiter Support",
        description: "Hiring assistance for recruiters.",
        icon: BriefcaseBusiness,
    },

    {
        title: "General Support",
        description: "We're here to help.",
        icon: LifeBuoy,
    },

    {
        title: "Email Us",
        description: "support@talenthub.ai",
        icon: Mail,
    },

    {
        title: "Feedback",
        description: "Help us improve TalentHub.",
        icon: MessagesSquare,
    },

];