import { useEffect, useRef, useState } from "react";
import { SectionContext } from "./SectionContext";

/**
 * Contenedor base de cada pantalla. Detecta cuándo entra al viewport
 * y activa las animaciones de sus hijos (Reveal, ImageSlot, AnimatedText…).
 *
 * Props opcionales para ajustar la pantalla sin tocar el resto:
 *  - minH    : altura mínima        (default "min-h-svh")
 *  - padding : espacios internos    (default "px-8 py-16")
 *  - justify : alineación vertical  (default "justify-center")
 *  - overflow: "overflow-hidden" (default) recorta lo que sale; "overflow-visible" deja que sobresalga
 */
export default function Section({
  id,
  className = "",
  minH = "min-h-svh",
  padding = "px-8 py-16",
  justify = "justify-center",
  overflow = "overflow-hidden",
  children,
}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <SectionContext.Provider value={inView}>
      <section
        ref={ref}
        id={id}
        className={`relative isolate flex ${minH} w-full snap-start flex-col items-center ${justify} ${overflow} ${padding} text-center ${className}`}
      >
        {children}
      </section>
    </SectionContext.Provider>
  );
}
