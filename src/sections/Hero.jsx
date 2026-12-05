import Cover from "./Cover";
import Intro from "./Intro";
import { invitation } from "../config/invitation";

/**
 * Portada + Intro con UN SOLO fondo continuo.
 * La imagen de fondo de la portada se extiende por detrás de la parte de arriba del arco
 * de la intro (misma imagen, misma escala), así el patrón de rombos no se corta.
 *
 *  - Para que el patrón baje MÁS (se vea más en las esquinas del arco), sube el número de `+17rem`.
 *  - Para cambiar la imagen: `backgrounds.cover` en config/invitation.js
 */
export default function Hero({ onOpen }) {
  const src = invitation.backgrounds.cover;

  return (
    <div className="relative isolate bg-parchment">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-[calc(92svh+17rem)]"
        style={{
          backgroundImage: src ? `url(${src})` : undefined,
          backgroundColor: "#7d0b14",
          backgroundSize: "cover",
          backgroundPosition: "center top",
          // se desvanece hacia el papel al final, donde el arco ya cubre todo
          maskImage: "linear-gradient(to bottom, #000 calc(100% - 5rem), transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, #000 calc(100% - 5rem), transparent)",
        }}
      />
      <Cover />
      <Intro onOpen={onOpen} />
    </div>
  );
}
