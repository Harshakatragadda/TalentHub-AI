import { useState } from "react";
import "./Roadmap.css";
export default function Roadmap() {

  const roadmap = [
    { id: "c", title: "C Programming", desc: "Logic & fundamentals", xp: 10 },
    { id: "dsa", title: "DSA", desc: "Problem solving skills", xp: 20 },
    { id: "python", title: "Python", desc: "AI-friendly language", xp: 30 },
    { id: "web", title: "Web Development", desc: "Frontend + Backend", xp: 40 },
    { id: "ml", title: "Machine Learning", desc: "Data-driven models", xp: 60 },
    { id: "ai", title: "AI Fundamentals", desc: "Neural networks", xp: 80 },
    { id: "genai", title: "Generative AI", desc: "LLMs & modern tools", xp: 100 },
    { id: "engineer", title: "AI/ML Engineer", desc: "Final career goal", xp: 120 }
    
  ];

  const [unlocked, setUnlocked] = useState(["c"]);
  const [xp, setXp] = useState(0);

  const unlockNode = (id, xpValue) => {

    if (unlocked.includes(id)) return;

    const index = roadmap.findIndex((r) => r.id === id);

    // dependency rule (must unlock previous)
    if (index > 0 && !unlocked.includes(roadmap[index - 1].id)) {
      alert("🔒 Unlock previous skill first!");
      return;
    }

    setUnlocked([...unlocked, id]);
    setXp(xp + xpValue);
  };

  return (
    <section className="roadmap">

      {/* HEADER */}
      <div className="roadmap-header">
        <h2>🎮 My RPG Learning Roadmap</h2>
        <p>Level up your skills step by step like a game</p>
        <div className="xp-box">🔥 XP: {xp}</div>
      </div>

      {/* ROADMAP */}
      <div className="roadmap-container"> 

        {roadmap.map((item, index) => {

          const isUnlocked = unlocked.includes(item.id);
          const isLocked = !isUnlocked;

          return (
            <div key={item.id} className="node-wrapper">

              {/* NODE */}
              <div
                className={`node ${isUnlocked ? "unlocked" : "locked"}`}
                onClick={() => unlockNode(item.id, item.xp)}
                
                
              >
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <span>+{item.xp} XP</span>

                {isUnlocked && <div className="status">✔ Unlocked</div>}
                {isLocked && <div className="status">🔒 Locked</div>}
                {isUnlocked && <div className="glow-dot"></div>}
              </div>

              {/* LINE */}
              {index !== roadmap.length - 1 && (
                <div className={`line ${isUnlocked ? "active-line" : ""}`}></div>
              )}

            </div>
          );
        })}

      </div>

      {/* CTA */}
      <div className="roadmap-footer">
        <button>Continue Journey 🚀</button>
      </div>

    </section>
  );
}