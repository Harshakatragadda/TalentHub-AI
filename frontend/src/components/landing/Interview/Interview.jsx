import "./Interview.css";

import {
    BrainCircuit,
    Mic,
    Sparkles,
    ArrowRight
} from "lucide-react";

export default function InterviewSection() {

    return (

<section className="interview-section">

    <div className="interview-wrapper">

        {/* LEFT SIDE */}

        <div className="interview-preview">

            <div className="interview-card">

                <div className="interview-header">

                    <div className="dots">
                        <span className="red"></span>
                        <span className="yellow"></span>
                        <span className="green"></span>
                    </div>

                    <p>AI Interview Assistant</p>

                </div>

                <div className="chat-window">

                    <div className="ai-message">

                        <BrainCircuit size={18}/>

                        <div>

                            <h4>AI Interviewer</h4>

                            <p>
                                Tell me about yourself.
                            </p>

                        </div>

                    </div>

                    <div className="user-message">

                        <Mic size={18}/>

                        <div>

                            <h4>You</h4>

                            <p>
                                I recently built an AI-powered
                                recruitment platform...
                            </p>

                        </div>

                    </div>

                    <div className="analysis-card">

                        <div className="analysis-top">

                            <Sparkles size={18}/>

                            <span>Live AI Analysis</span>

                        </div>

                        <div className="score">

                            <p>Confidence</p>

                            <div className="bar">
                                <span style={{width:"91%"}}></span>
                            </div>

                        </div>

                        <div className="score">

                            <p>Communication</p>

                            <div className="bar">
                                <span style={{width:"87%"}}></span>
                            </div>

                        </div>

                        <div className="score">

                            <p>Technical</p>

                            <div className="bar">
                                <span style={{width:"94%"}}></span>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

        {/* RIGHT SIDE */}

        <div className="interview-content">

            <span className="section-tag">
                02 • AI Interview
            </span>

            <h2>
                Practice interviews
                <br/>
                with your own
                <span> AI Coach.</span>
            </h2>

            <p>

                Simulate real interview experiences with
                intelligent AI feedback, communication analysis,
                technical evaluation and personalized suggestions.

            </p>

            <div className="interview-features">

                <div>

                    <BrainCircuit size={20}/>

                    <span>AI Interviewer</span>

                </div>

                <div>

                    <Mic size={20}/>

                    <span>Voice Feedback</span>

                </div>

                <div>

                    <Sparkles size={20}/>

                    <span>Instant Analysis</span>

                </div>

            </div>

            <button className="interview-btn">

                Start Practice

                <ArrowRight size={18}/>

            </button>

        </div>

    </div>

</section>

    );

}