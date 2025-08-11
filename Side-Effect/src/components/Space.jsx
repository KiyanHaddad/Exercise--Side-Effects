import { useEffect, useRef, useState } from "react";
import Star from "./Star.jsx";
import styles from "./Space.module.css";

const STAR_SIZE = 40;          // match solution
const INTERVAL_MS = 2500;

export default function Space() {
  const [stars, setStars] = useState([]);
  const idRef = useRef(0);

  useEffect(() => {
    const intervalId = setInterval(addStar, INTERVAL_MS);
    return () => clearInterval(intervalId);
  }, []);

  function addStar() {
    const maxX = Math.max(0, window.innerWidth - STAR_SIZE);
    const maxY = Math.max(0, window.innerHeight - STAR_SIZE);
    const x = Math.random() * maxX;
    const y = Math.random() * maxY;
    const id = `${Date.now()}-${(Math.random() * 1e6) | 0}`; // timestamp+rand like the solution

    setStars((prev) => [...prev, { id, x, y }]);
  }

  function destroyStar(id) {
    setStars((prev) => prev.filter((s) => s.id !== id));
  }

  return (
    <div className={styles.space} role="application" aria-label="Star field">
      {stars.map((s) => (
        <Star key={s.id} id={s.id} x={s.x} y={s.y} onDestroy={destroyStar} />
      ))}
    </div>
  );
}
