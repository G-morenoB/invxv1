import Section from "../components/Section";
import Backdrop from "../components/Backdrop";
import ImageSlot from "../components/ImageSlot";
import Reveal from "../components/Reveal";
import { GiftIcon, MoneyEnvelopeIcon } from "../components/Icons";
import { invitation } from "../config/invitation";

const ICONS = { money: MoneyEnvelopeIcon, gift: GiftIcon };

export default function Gift() {
  const { title, options = [] } = invitation.gift;

  return (
    <Section id="regalo">
      <Backdrop slot="gift" fallback="bg-paper" />
      <ImageSlot slot="giftRabbit" label="Conejo con trompeta" variant="right" delay={900} className="absolute -right-2 top-2 h-32 w-28" />

      <Reveal variant="up" className="relative z-10 w-full max-w-xs">
        <div className="flex flex-col items-center rounded-2xl border border-ink/20 bg-paper-light/90 px-6 py-10 text-ink shadow-lg">
          <Reveal variant="down" delay={250}>
            <h2 className="font-display text-4xl uppercase leading-tight tracking-wider text-wine">{title}</h2>
          </Reveal>

          {options.map((opt, i) => {
            const Icon = ICONS[opt.icon] ?? GiftIcon;
            return (
              <div key={i} className="mt-9 flex flex-col items-center">
                <Reveal variant="zoom" delay={600 + i * 500}>
                  <div className="wiggle"><Icon className="h-16 w-16" /></div>
                </Reveal>
                <Reveal variant="up" delay={850 + i * 500}>
                  <p className="mt-3 font-title text-2xl uppercase tracking-widest">{opt.title}</p>
                </Reveal>
                {opt.note && (
                  <Reveal variant="up" delay={1000 + i * 500}>
                    <p className="mt-2 max-w-[16rem] font-body text-base uppercase leading-snug text-ink/80">{opt.note}</p>
                  </Reveal>
                )}
              </div>
            );
          })}
        </div>
      </Reveal>
    </Section>
  );
}