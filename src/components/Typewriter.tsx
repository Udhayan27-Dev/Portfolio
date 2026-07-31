"use client";

import { useState, useEffect } from "react";

export type TypewriterWord = {
  text: string;
  colorClass: string;
};

export function Typewriter({ 
  words, 
  typingSpeed = 80, 
  deletingSpeed = 40, 
  delayBetweenWords = 2000 
}: {
  words: TypewriterWord[];
  typingSpeed?: number;
  deletingSpeed?: number;
  delayBetweenWords?: number;
}) {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
      if (text === "") {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
        timeout = setTimeout(() => {}, 500); // Small pause before typing next
      } else {
        timeout = setTimeout(() => {
          setText(text.slice(0, -1));
        }, deletingSpeed);
      }
    } else {
      if (text === currentWord.text) {
        timeout = setTimeout(() => {
          setIsDeleting(true);
        }, delayBetweenWords);
      } else {
        timeout = setTimeout(() => {
          setText(currentWord.text.slice(0, text.length + 1));
        }, typingSpeed);
      }
    }
    
    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, delayBetweenWords]);

  return (
    <span className={`inline-block min-w-[20px] transition-colors duration-300 ${words[wordIndex].colorClass}`}>
      {text}
      <span className="animate-[blink_1s_infinite] inline-block ml-[4px] w-[12px] md:w-[16px] h-[0.9em] bg-current align-middle -mt-1 opacity-70"></span>
    </span>
  );
}
