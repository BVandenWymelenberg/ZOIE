"use client";

import { useState } from "react";

const postPrompts = [
  {
    topic: "Why the unboxing experience is your most underrated sales tool",
    outline:
      "Hook: Most brands stop caring after checkout.\nBody: Share how Woodchuck thinks about packaging as a first impression — the texture, the note inside, the detail that makes someone pause. Tie it to customer retention.\nCTA: What's one brand that nailed your unboxing experience?",
  },
  {
    topic: "What nature taught me about building a customer-first business",
    outline:
      "Hook: I spent a week in the woods and came back with a new business framework.\nBody: Draw parallels between ecosystems and customer experience — everything is connected, nothing is wasted. Mention Nature Link's mission.\nCTA: How does nature influence the way you lead?",
  },
  {
    topic: "The one metric we track at Woodchuck that most companies ignore",
    outline:
      "Hook: It's not revenue. It's not followers. It's repeat gift-givers.\nBody: Explain why tracking customers who buy gifts for others reveals true brand love. Share a real example or stat.\nCTA: What's your 'hidden' metric?",
  },
  {
    topic: "3 small touches that turn a customer into an advocate",
    outline:
      "Hook: Your product isn't what makes people talk about you.\nBody: Share 3 specific things Woodchuck does post-purchase — handwritten notes, follow-up, surprise details. Keep it actionable.\nCTA: What's one thing you do to surprise your customers?",
  },
  {
    topic: "Balancing two missions: selling products and protecting nature",
    outline:
      "Hook: I run two companies with very different bottom lines.\nBody: Talk about the tension and harmony between Woodchuck (commerce) and Nature Link (impact). Be honest about the challenges.\nCTA: Have you ever felt pulled between profit and purpose?",
  },
  {
    topic: "What I wish I knew about sales before year one",
    outline:
      "Hook: I used to think sales was about convincing people.\nBody: Share 2-3 mindset shifts — listening over pitching, serving over selling, long game over quick wins. Ground it in Woodchuck's journey.\nCTA: What's a sales lesson that changed everything for you?",
  },
];

export default function LinkedInPrompt() {
  const [index, setIndex] = useState(0);
  const prompt = postPrompts[index];

  const googleDocUrl = `https://docs.new`;

  return (
    <div className="space-y-3">
      {/* Post idea with navigation */}
      <div className="bg-clay-50 rounded-xl p-4 border border-clay-200">
        <div className="flex items-start justify-between gap-3 mb-2">
          <div className="flex-1">
            <p className="text-xs font-semibold text-clay-500 uppercase tracking-wider mb-1">
              Post Idea {index + 1} of {postPrompts.length}
            </p>
            <p className="text-sm font-medium text-sand-800 leading-snug">
              {prompt.topic}
            </p>
          </div>
          <a
            href={googleDocUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 px-3 py-1.5 bg-clay-600 text-white text-[11px] font-bold uppercase tracking-wider rounded-lg hover:bg-clay-700 transition-colors"
          >
            Post LinkedIn
          </a>
        </div>

        {/* Outline preview */}
        <div className="mt-3 bg-white/60 rounded-lg p-3 border border-clay-200">
          <p className="text-xs text-sand-500 font-medium mb-1.5 uppercase tracking-wider">
            Outline
          </p>
          {prompt.outline.split("\n").map((line, i) => (
            <p key={i} className="text-xs text-sand-600 leading-relaxed">
              {line}
            </p>
          ))}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-3 pt-2 border-t border-clay-200">
          <button
            onClick={() =>
              setIndex((i) => (i - 1 + postPrompts.length) % postPrompts.length)
            }
            className="text-xs text-clay-500 hover:text-clay-700 transition-colors"
          >
            &larr; Previous idea
          </button>
          <div className="flex gap-1">
            {postPrompts.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`w-1.5 h-1.5 rounded-full transition-colors ${
                  i === index ? "bg-clay-500" : "bg-clay-200"
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => setIndex((i) => (i + 1) % postPrompts.length)}
            className="text-xs text-clay-500 hover:text-clay-700 transition-colors"
          >
            Next idea &rarr;
          </button>
        </div>
      </div>
    </div>
  );
}
