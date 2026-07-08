import { motion } from "framer-motion";
import {
    FileText,
    Briefcase,
    Route,
    UserCircle,
    Brain,
    ArrowRight,
} from "lucide-react";

const features = [
    {
        icon: FileText,
        title: "Resume Builder",
        description: "Create ATS-friendly resumes",
    },
    {
        icon: Brain,
        title: "AI Interview",
        description: "Practice with AI interviewer",
    },
    {
        icon: Briefcase,
        title: "Job Tracker",
        description: "Track every application",
    },
    {
        icon: Route,
        title: "Career Roadmap",
        description: "Plan your learning journey",
    },
    {
        icon: UserCircle,
        title: "AI Mentor",
        description: "Get personalized guidance",
    },
];

const HeroRight = () => {
    return (
        <motion.div
            className="workspace"
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
        >
            <div className="workspace-header">

                <h3>Everything you need in one place.</h3>

                <p>
                    Explore TalentHub's complete career ecosystem.
                </p>

            </div>

            <div className="workspace-list">

                {features.map((item, index) => {
                    const Icon = item.icon;

                    return (
                        <div
                            key={index}
                            className={`workspace-card ${
                                index === 0 ? "active" : ""
                            }`}
                        >
                            <div className="workspace-icon">

                                <Icon size={22} />

                            </div>

                            <div className="workspace-content">

                                <h4>{item.title}</h4>

                                <p>{item.description}</p>

                            </div>

                            <ArrowRight size={18} />

                        </div>
                    );
                })}
            </div>

            <div className="workspace-preview">

                <span className="preview-tag">

                    Resume Builder

                </span>

                <h2>

                    Build professional resumes in minutes.

                </h2>

                <p>

                    Modern templates, ATS optimization,
                    AI suggestions, and one-click export —
                    everything from a single workspace.

                </p>

            </div>
        </motion.div>
    );
};

export default HeroRight;