import { useEffect, useState } from 'react';

/**
 * Cycles through a list of strings, typing and erasing each one.
 *
 * @param {string[]} words
 * @param {object}   opts  { typeSpeed, deleteSpeed, holdTime }
 */
export function useTypewriter(
  words = [],
  { typeSpeed = 80, deleteSpeed = 50, holdTime = 1400 } = {}
) {
  const [index, setIndex] = useState(0); // current word index
  const [subIndex, setSubIndex] = useState(0); // current char index
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (words.length === 0) return undefined;
    const current = words[index % words.length];

    // Done typing -> hold -> start deleting
    if (!deleting && subIndex === current.length) {
      const t = setTimeout(() => setDeleting(true), holdTime);
      return () => clearTimeout(t);
    }
    // Done deleting -> next word
    if (deleting && subIndex === 0) {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
      return undefined;
    }

    const speed = deleting ? deleteSpeed : typeSpeed;
    const t = setTimeout(() => {
      setSubIndex((s) => s + (deleting ? -1 : 1));
    }, speed);
    return () => clearTimeout(t);
  }, [subIndex, index, deleting, words, typeSpeed, deleteSpeed, holdTime]);

  const text = words.length === 0 ? '' : words[index % words.length].slice(0, subIndex);

  return { text, isDeleting: deleting, isWaiting: !deleting && subIndex > 0 };
}
