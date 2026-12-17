import { GraduationCap, FlaskConical, ScanEye, Cpu } from "lucide-react";
import { profile } from "../data/profile";
import { Reveal, Section, SectionHeading } from "./ui";
import { Portrait } from "./Portrait";

const facts = [
  { icon: GraduationCap, label: "Formação", value: "Engenharia de Computação, IFPB" },
  { icon: FlaskConical, label: "Atuação", value: "Desenvolvedora Full Stack no Laboratório ASSERT" },
  { icon: ScanEye, label: "Pesquisa", value: "Visão computacional com Python, OpenCV e YOLO" },
  { icon: Cpu, label: "Hardware", value: "FPGA, Verilog e microcontroladores STM32" },
];

export function About() {
  return (
    <Section id="sobre" tone="petal">
      <SectionHeading
        id="sobre"
        title="Sobre mim"
        intro="Do código da interface ao sinal no pino do microcontrolador: gosto de entender o sistema inteiro."
      />

      <Portrait className="mb-16 lg:hidden" size="max-w-[17rem]" delay={0} />

      <div className="grid gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-12">
        <Reveal className="order-2 md:order-1">
          <dl className="divide-y divide-line rounded-2xl bg-blush/60 p-2 ring-1 ring-line">
            {facts.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-4 px-4 py-4">
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-petal text-dusty ring-1 ring-line">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <div>
                  <dt className="text-sm text-ink-soft">{label}</dt>
                  <dd className="font-medium text-ink">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.08} className="order-1 space-y-6 text-[1.125rem] leading-[1.75] text-ink md:order-2">
          {profile.about.map((p, i) => (
            <p key={i} className={i === 0 ? "font-display text-[1.5rem] leading-[1.45] sm:text-[1.7rem]" : "text-ink-soft"}>
              {p}
            </p>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
