import Section from "../components/Section";
import Backdrop from "../components/Backdrop";
import ImageSlot from "../components/ImageSlot";
import Reveal from "../components/Reveal";
import { GiftIcon, MoneyEnvelopeIcon } from "../components/Icons";
import { invitation } from "../config/invitation";

const ICONS = { money: MoneyEnvelopeIcon, gift: GiftIcon };

export default function Gift() {
  const { title, intro, options = [], outro } = invitation.gift;

  // Tiempo base para que las opciones entren después del texto de arriba
  const base = intro ? 900 : 400;

  return (
    <Section id="regalo">
      <Backdrop slot="gift" fallback="bg-paper" />
      <ImageSlot slot="giftRabbit" label="Conejo con trompeta" variant="right" delay={900} className="absolute -right-2 top-2 h-32 w-28" />

      <Reveal variant="up" className="relative z-10 w-full max-w-xs">
        <div className="flex flex-col items-center rounded-2xl border border-ink/20 bg-paper-light/90 px-6 py-10 text-ink shadow-lg">
          {title && (
            <Reveal variant="down" delay={250}>
              <h2 className="mb-6 font-display text-4xl uppercase leading-tight tracking-wider text-wine">{title}</h2>
            </Reveal>
          )}

          {intro && (
            <Reveal variant="up" delay={400}>
              <p className="font-body text-lg leading-snug text-ink">{intro}</p>
            </Reveal>
          )}

          {options.map((opt, i) => {
            const Icon = ICONS[opt.icon] ?? GiftIcon;
            return (
              <div key={i} className="mt-10 flex flex-col items-center">
                <Reveal variant="up" delay={base + i * 600}>
                  <p className="font-title text-2xl uppercase tracking-widest">{opt.title}</p>
                </Reveal>
                {opt.note && (
                  <Reveal variant="up" delay={base + 150 + i * 600}>
<p className="mt-2 max-w-[16rem] font-body text-sm leading-snug text-ink/80">{opt.note}</p>                  </Reveal>
                )}
                <Reveal variant="zoom" delay={base + 300 + i * 600} className="mt-6">
                  <div className="wiggle"><Icon className="h-20 w-20" /></div>
                </Reveal>
              </div>
            );
          })}

          {outro && (
            <Reveal variant="up" delay={base + options.length * 600 + 300}>
              <p className="mt-10 font-body text-lg text-ink">{outro}</p>
            </Reveal>
          )}
        </div>
      </Reveal>
    </Section>
  );
}