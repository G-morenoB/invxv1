import Section from "../components/Section";
import ImageSlot from "../components/ImageSlot";
import Reveal from "../components/Reveal";
import MagicClockButton from "../components/MagicClockButton";
import { invitation } from "../config/invitation";

export default function Intro({ onOpen }) {
  // clockTop / clockBottom son opcionales en el config; si no existen se usan estos textos
  const { clockTop = "Dale clic para", clockBottom = "Empezar la magia", paragraphs } = invitation.intro;

  return (
    <Section id="intro" className="bg-parchment" padding="px-2.5 pb-14 pt-6" justify="justify-start">
      {/* Continuación del fondo de la portada: se ve en las esquinas de arriba, a los lados del arco */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-[30%]"
        style={{
          backgroundImage: invitation.backgrounds.cover ? `url(${invitation.backgrounds.cover})` : undefined,
          backgroundSize: "cover",
          backgroundPosition: "center bottom",
          maskImage: "linear-gradient(to bottom, #000 78%, transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, #000 78%, transparent)",
        }}
      />

      {/* Arco de papel (casi todo el ancho de la pantalla) */}
      <Reveal variant="up" className="relative z-10 w-full">
        <div className="flex w-full flex-col items-center rounded-t-[999px] rounded-b-2xl bg-paper-light px-8 pb-12 pt-16 shadow-[0_0_0_1px_rgba(43,29,23,0.08)]">
          <Reveal variant="spin" delay={400}>
            <MagicClockButton onClick={onOpen} top={clockTop} bottom={clockBottom} className="h-52 w-52" />
          </Reveal>

          <div className="mt-6 max-w-[16rem] space-y-8 font-hand text-[1.3rem] uppercase leading-[1.45] tracking-wide text-wine-dark">
            {paragraphs.map((p, i) => (
              <Reveal key={i} variant="up" delay={800 + i * 350}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </Reveal>

      {/*
        Objetos de las orillas, encima del arco (z-20). Los offsets negativos hacen que
        solo se vea una parte. Ajusta -left/-right (cuánto sale), top (altura), w (tamaño) y rotate.
      */}
      <ImageSlot slot="introTopLeft" label="Naipe" variant="left" delay={600} rotate={-8}
        className="absolute -left-[22%] top-[27%] z-20 aspect-[736/1104] w-[28%]" />
      <ImageSlot slot="introMiddleLeft" label="Sombrero" variant="left" delay={800} rotate={-8}
        className="absolute -left-[7%] top-[54%] z-20 aspect-[418/349] w-[32%]" />
      <ImageSlot slot="introRight" label="Rosa" variant="right" delay={700} rotate={12}
        className="absolute -right-[14%] top-[28%] z-20 aspect-square w-[28%]" />
      <ImageSlot slot="introBottomRight" label="Naipe" variant="right" delay={900} rotate={12}
        className="absolute -right-[12%] top-[62%] z-20 aspect-[736/1030] w-[27%]" />
    </Section>
  );
}
