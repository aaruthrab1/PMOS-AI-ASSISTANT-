import React, { useState, useEffect, useRef } from 'react';

export default function TypewriterText({ text, speed = 18, onComplete, active = true }) {
  const [displayed, setDisplayed] = useState(active ? '' : text);
  const [done, setDone] = useState(!active);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (!active) {
      setDisplayed(text);
      setDone(true);
      return undefined;
    }
    setDisplayed('');
    setDone(false);
    let i = 0;
    let timer;
    const tick = () => {
      i += 1;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        setDone(true);
        onCompleteRef.current?.();
        return;
      }
      timer = window.setTimeout(tick, speed + Math.random() * 12);
    };
    timer = window.setTimeout(tick, speed);
    return () => clearTimeout(timer);
  }, [text, active, speed]);

  return (
    <span className="sakhi-typewriter">
      {displayed}
      {!done && <span className="sakhi-typewriter-cursor" aria-hidden="true" />}
    </span>
  );
}
