import { useContext } from "react";
import { SectionContext } from "./SectionContext";

// Inclinaciones pequeñas para que las letras queden "chuecas" como a mano
const WOBBLE = [-4, 3, -2, 4, -3, 2, -4, 3, -2, 3];

/**
 * Texto cuyas letras caen una a una (efecto "cayendo por la madriguera").
 *  wobble: true → cada letra queda con una ligera inclinación distinta.
 */
export default function AnimatedText({ text, className = "", delay = 0, step = 90, wobble = false }) {
  const inView = useContext(SectionContext);
  return (
    <span className={className} aria-label={text}>
      {[...text].map((ch, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="letter inline-block"
          data-in={inView}
          style={{ "--d": `${delay + i * step}ms`, "--r": wobble ? `${WOBBLE[i % WOBBLE.length]}deg` : "0deg" }}
        >
          {ch === " " ? "\u00A0" : ch}
        </span>
      ))}
    </span>
  );
}
