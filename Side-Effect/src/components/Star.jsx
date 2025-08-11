import { useEffect, useRef } from "react";
import styles from "./Star.module.css";

const SIZE = 40;

export default function Star({ id, x, y, onDestroy }) {
  const ref = useRef(null);

  useEffect(() => {
    ref.current?.focus();
  }, []);

  return (
    <div
      ref={ref}
      role="button"
      tabIndex={0}
      aria-label={`Star ${id}. Click to destroy`}
      className={styles.star}
      style={{ left: x, top: y, width: SIZE, height: SIZE }}
      onClick={() => onDestroy(id)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onDestroy(id);
      }}
    />
  );
}
