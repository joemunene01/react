import { useEffect, useState } from "react";

export default function Headline({
  words = ["My Web App", "Bank Logs", "Secure Access"],
  typingSpeed = 60,
  deletingSpeed = 30,
  pauseTime = 1200,
}) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout;

    const currentWord = words[index];

    const update = () => {
      if (!isDeleting) {
        setText(currentWord.substring(0, text.length + 1));

        if (text === currentWord) {
          timeout = setTimeout(() => setIsDeleting(true), pauseTime);
        } else {
          timeout = setTimeout(update, typingSpeed);
        }
      } else {
        setText(currentWord.substring(0, text.length - 1));

        if (text === "") {
          setIsDeleting(false);
          setIndex((prev) => (prev + 1) % words.length);
          timeout = setTimeout(update, typingSpeed);
        } else {
          timeout = setTimeout(update, deletingSpeed);
        }
      }
    };

    timeout = setTimeout(update, typingSpeed);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, index, words, typingSpeed, deletingSpeed, pauseTime]);

  return (
    <h1 className="banner-headline">
      <b>{text}</b>
      <b className="cursor">█</b>
    </h1>
  );
}