import Section from "../components/Section";
import Backdrop from "../components/Backdrop";
import ImageSlot from "../components/ImageSlot";
import Reveal from "../components/Reveal";
import AnimatedText from "../components/AnimatedText";
import { invitation } from "../config/invitation";

const pad = (n) => String(n).padStart(2, "0");

/**
 * Tamaño del nombre según su largo, para que nunca se salga de la pantalla
 * (nombres cortos = letra grande, nombres largos = letra más chica).
 */
function nameSize(name) {
  const k = Math.max(name.length, 4) * 0.6;
  return `min(7rem, ${(20 / k).toFixed(2)}rem, calc((100vw - 4rem) / ${k.toFixed(2)}))`;
}

export default function Cover() {
  const { title, name, event } = invitation;
  const dateParts = [pad(event.day), pad(event.month), String(event.year).slice(-2)];

  return (
    // Un poco más corta que la pantalla para que se asome el arco de la intro abajo
    <Section id="portada" minH="min-h-[92svh]">
      <Backdrop slot="cover" fallback="bg-wine-dark" />

      {/*
        Objetos de las esquinas: están puestos con offsets NEGATIVOS (-left / -right / -bottom)
        para que solo se vea una parte, como en la invitación original.
        Para ver más o menos del objeto, cambia el número del offset (ej. -left-[14%] → -left-[8%]).
        Tamaño: w-[..%] (porcentaje del ancho de la pantalla). Inclinación: rotate={grados}.
      */}
      <ImageSlot slot="coverTopLeft" label="Reloj de bolsillo" variant="left" delay={900} rotate={-6}
        className="absolute -left-[14%] -top-[1%] aspect-[4/5] w-[38%]" />
      <ImageSlot slot="coverTopRight" label="Cartas" variant="right" delay={1050} rotate={9}
        className="absolute -right-[17%] top-[6%] aspect-[691/1056] w-[30%]" />
      <ImageSlot slot="coverBottomLeft" label="Naipe" variant="left" delay={1200} rotate={-14}
        className="absolute -left-[21%] top-[56%] aspect-[674/1037] w-[38%]" />
      <ImageSlot slot="coverBottomRight" label="Hongo" variant="right" delay={1350}
        className="absolute -bottom-[3%] -right-[12%] aspect-[736/801] w-[50%]" />

      <Reveal variant="down" delay={100}>
        <p className="text-gold font-name text-[1.7rem] uppercase leading-none tracking-[0.06em]">{title}</p>
      </Reveal>

      <h1
        className="name-shadow mt-4 whitespace-nowrap font-name leading-none text-white"
        style={{ fontSize: nameSize(name) }}
      >
        <AnimatedText text={name} delay={350} step={150} wobble />
      </h1>

      <Reveal variant="up" delay={1100}>
        <p className="text-gold mt-8 flex gap-7 font-name text-3xl leading-none">
          {dateParts.map((d, i) => (
            <span key={i}>{d}</span>
          ))}
        </p>
      </Reveal>
    </Section>
  );
}
