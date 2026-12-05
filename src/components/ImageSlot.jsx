import { invitation } from "../config/invitation";
import Reveal from "./Reveal";

/**
 * Espacio para una imagen decorativa (con animación de entrada y flotado suave).
 *  - `slot`     : clave dentro de `images` en config/invitation.js
 *  - `label`    : texto del recuadro mientras no hay imagen
 *  - `className`: posición y tamaño (Tailwind). Si solo pones el ancho (w-[..%]) la imagen
 *                 mantiene su proporción natural; si pones también h-.. o aspect-.. se ajusta a esa caja.
 *                 TRUCO PARA QUE SOLO SE VEA UNA ESQUINA: usa offsets negativos.
 *                 Ej: "absolute -right-[17%] top-[5%] w-[30%] aspect-[691/1056]"
 *                 (la sección recorta lo que sale de la pantalla).
 *  - `rotate`   : grados de inclinación (ej. -12). Positivo = hacia la derecha.
 *  - `variant`  : animación de entrada (up | down | left | right | zoom | spin | flip | fade)
 *  - `delay`    : retraso en ms
 *  - `float`    : false para quitar el flotado
 *  - `shadow`   : false para quitar la sombra bajo la imagen
 */
export default function ImageSlot({
  slot,
  label,
  className = "",
  variant = "zoom",
  delay = 0,
  float = true,
  rotate = 0,
  shadow = true,
}) {
  const src = invitation.images[slot];
  const floatClass = float ? "float-soft" : "";
  const floatStyle = { animationDelay: `${delay}ms` };
  const rotation = rotate ? { rotate: `${rotate}deg` } : undefined;

  if (!src && !invitation.showPlaceholders) return null;

  return (
    <Reveal variant={variant} delay={delay} className={`pointer-events-none ${className}`} style={rotation}>
      {src ? (
        <img
          src={src}
          alt=""
          draggable={false}
          className={`h-full w-full select-none object-contain ${shadow ? "drop-shadow-[0_6px_6px_rgba(0,0,0,0.35)]" : ""} ${floatClass}`}
          style={floatStyle}
        />
      ) : (
        <div
          className={`flex h-full min-h-16 w-full items-center justify-center rounded-lg border-2 border-dashed border-black/40 bg-white/45 p-1 text-center font-body text-[10px] leading-tight text-black/70 backdrop-blur-[1px] ${floatClass}`}
          style={floatStyle}
        >
          <span>
            {label}
            <br />
            <span className="opacity-60">({slot})</span>
          </span>
        </div>
      )}
    </Reveal>
  );
}
