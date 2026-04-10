"use client";

import { useState } from "react";

const verses = [
  {
    text: "She is clothed with strength and dignity; she can laugh at the days to come.",
    ref: "Proverbs 31:25",
  },
  {
    text: "For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you.",
    ref: "Jeremiah 29:11",
  },
  {
    text: "Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.",
    ref: "Joshua 1:9",
  },
  {
    text: "Trust in the Lord with all your heart and lean not on your own understanding.",
    ref: "Proverbs 3:5",
  },
  {
    text: "I can do all things through Christ who strengthens me.",
    ref: "Philippians 4:13",
  },
  {
    text: "The Lord is my shepherd; I shall not want. He makes me lie down in green pastures.",
    ref: "Psalm 23:1-2",
  },
  {
    text: "And let us not grow weary of doing good, for in due season we will reap, if we do not give up.",
    ref: "Galatians 6:9",
  },
];

export default function InspirationCard() {
  const [index, setIndex] = useState(
    () => Math.floor(Date.now() / 86400000) % verses.length
  );

  const verse = verses[index];

  return (
    <div className="bg-sage-50 rounded-2xl p-6 border border-sage-200">
      <p className="text-sand-700 italic leading-relaxed text-[15px]">
        &ldquo;{verse.text}&rdquo;
      </p>
      <p className="text-sage-600 text-xs font-semibold mt-3 tracking-wide">
        {verse.ref}
      </p>
      <div className="mt-4 pt-3 border-t border-sage-200">
        <p className="text-xs text-sage-500 italic">
          How does this challenge you today?
        </p>
      </div>
      <button
        onClick={() => setIndex((i) => (i + 1) % verses.length)}
        className="mt-3 text-xs text-sage-500 hover:text-sage-700 transition-colors"
      >
        Next verse &rarr;
      </button>
    </div>
  );
}
