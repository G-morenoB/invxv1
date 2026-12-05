import Section from "../components/Section";
import Backdrop from "../components/Backdrop";
import ImageSlot from "../components/ImageSlot";
import Reveal from "../components/Reveal";
import { invitation } from "../config/invitation";

const SHADOW = "[text-shadow:0_2px_5px_rgba(0,0,0,0.55)]";

const Lines = ({ lines }) => (
  <p className={`font-body text-xl uppercase leading-snug tracking-wide ${SHADOW}`}>
    {lines.map((l, i) => (
      <span key={i} className="block">{l}</span>
    ))}
  </p>
);

/** Bordes de papel roto (se dibujan con clip-path, no necesitan imagen propia) */
const TORN_TOP = "polygon(0 0,100% 0,100% 78%,94% 90%,88% 74%,80% 88%,72% 72%,63% 86%,55% 70%,46% 90%,38% 76%,30% 92%,22% 74%,14% 88%,7% 76%,0 90%)";
const TORN_BOTTOM_LEFT = "polygon(0 14%,7% 0,14% 20%,22% 8%,30% 32%,38% 22%,46% 50%,55% 40%,64% 72%,74% 62%,84% 92%,100% 100%,0 100%)";

export default function Parents() {
  const { intro, mother, father, thanks, madrina, intro2 } = invitation.parents;
  const bg = invitation.backgrounds;

  return (
    <Section id="padres" className="text-paper-light" padding="px-6 pb-32 pt-28">
      <Backdrop slot="parents" fallback="bg-wine" />

      {/* Franja de llaves arriba (usa el fondo de la galería) y franja de naipes abajo a la izquierda (fondo del regalo) */}

      {/*
        Objetos de las orillas: solo se pone el ANCHO (w-[..%]) y la imagen conserva su proporción.
        -left / -right negativos = cuánto sale de la pantalla (para que se vea cortado como en la original).
        top / bottom = altura. rotate = inclinación en grados.
      */}
      <ImageSlot slot="parentsTopLeft" label="Conejo con carta" variant="left" delay={800}
        className="absolute -left-[5%] top-[-1%] z-20 w-[25%]" />
      <ImageSlot slot="parentsTopRight" label="Corona" variant="down" delay={1000} rotate={-8}
        className="absolute -right-[17%] top-[-5%] z-20 w-[35%]" />
      <ImageSlot slot="parentsLeft" label="Naipe reina" variant="left" delay={1200} rotate={-8}
        className="absolute -left-[30%] top-[30%] z-20 w-[55%]" />
      <ImageSlot slot="parentsBottomRight" label="Conejo con trompeta" variant="up" delay={1500}
        className="absolute -bottom-[1%] -right-[6%] z-20 w-[29%]" />

      <div className="relative z-10 max-w-[20rem]">
        <Reveal variant="up" delay={100}>
          <p className={`font-title text-[1.7rem] uppercase leading-snug tracking-wider ${SHADOW}`}>{intro}</p>
        </Reveal>

        <div className="my-8 space-y-4">
          <Reveal variant="up" delay={950}><Lines lines={father} /></Reveal>
          <Reveal variant="zoom" delay={700}><p className={`font-title text-3xl ${SHADOW}`}>&</p></Reveal>
          <Reveal variant="up" delay={450}><Lines lines={mother} /></Reveal>

        </div>

        {intro2 && (
          <>
            <Reveal variant="up" delay={100}>
              <p className={`font-title text-[1.7rem] uppercase leading-snug tracking-wider ${SHADOW}`}>{intro2}</p>
            </Reveal>
            <div className="my-8 space-y-4">
              <Reveal variant="up" delay={450}><Lines lines={madrina} /></Reveal>
            </div>
          </>
        )}

        <Reveal variant="up" delay={1300}>
          <p className={`font-title text-2xl uppercase leading-snug tracking-wider ${SHADOW}`}>{thanks}</p>
        </Reveal>
      </div>
    </Section>
  );
}
