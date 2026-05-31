import React from "react";

interface HighlightedTextProps {
  text: string;
  phrases: string[];
}

export const HighlightedText: React.FC<HighlightedTextProps> = ({ text, phrases }) => {
  if (!phrases || phrases.length === 0) {
    return <span className="whitespace-pre-line">{text}</span>;
  }

  // Escape special regex characters
  const escapedPhrases = phrases.map(p => p.replace(/[-\\^$*+?.()|[\]{}]/g, '\\$&'));
  // Match any of the phrases
  const regex = new RegExp(`(${escapedPhrases.join('|')})`, 'g');

  const parts = text.split(regex);

  return (
    <span className="whitespace-pre-line leading-relaxed">
      {parts.map((part, index) => {
        const isMatch = phrases.some(p => p === part);
        return isMatch ? (
          <mark key={index} className="highlight-phrase">
            {part}
          </mark>
        ) : (
          part
        );
      })}
    </span>
  );
};
export default HighlightedText;
