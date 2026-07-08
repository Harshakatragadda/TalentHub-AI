import FeatureSection from "../FeatureSection";
import "./Resume.css";

const resumeFeatures = [
    {
        icon: "✨",
        title: "AI Resume Suggestions",
        description:
            "Generate recruiter-quality resume content with AI assistance."
    },
    {
        icon: "🎯",
        title: "ATS Optimization",
        description:
            "Improve compatibility with Applicant Tracking Systems."
    },
    {
        icon: "📄",
        title: "Professional Templates",
        description:
            "Choose from beautiful modern resume templates."
    },
    {
        icon: "⚡",
        title: "One-click Export",
        description:
            "Download polished PDF resumes instantly."
    }
];

function ResumePreview() {

    return (

        <div className="resume-window">

            <div className="window-header">

                <span className="red"></span>
                <span className="yellow"></span>
                <span className="green"></span>

            </div>

            <div className="window-body">

                <h3>TalentHub Resume Builder</h3>

                <div className="resume-demo">

                    <div className="demo-name">
                        Alex Johnson
                    </div>

                    <div className="demo-role">
                        Full Stack Developer
                    </div>

                    <div className="line long"></div>
                    <div className="line"></div>
                    <div className="line short"></div>

                    <div className="demo-heading">
                        💼 EXPERIENCE
                    </div>

                    <div className="line long"></div>
                    <div className="line"></div>

                    <div className="demo-heading">
                        🎓 EDUCATION
                    </div>

                    <div className="line long"></div>

                    <div className="demo-heading">
                        🚀 SKILLS
                    </div>

                    <div className="skill-tags">

                        <span>React</span>
                        <span>Node.js</span>
                        <span>Python</span>
                        <span>MongoDB</span>

                    </div>

                </div>

                <div className="ats-card">

                    <div className="ats-top">

                        <span>Demo ATS Compatibility</span>

                        <strong>95%</strong>

                    </div>

                    <div className="ats-bar">

                        <div className="ats-progress"></div>

                    </div>

                </div>

            </div>

        </div>

    );

}

function Resume() {

    return (

        <FeatureSection

            badge="01 • Resume Builder"

            title="Build resumes that"

            highlight="get interviews."

            description="Create professional ATS-friendly resumes with AI-powered suggestions, beautiful templates, and recruiter-focused optimization."

            features={resumeFeatures}

            button="Start Building →"

            preview={<ResumePreview />}

        />

    );

}

export default Resume;