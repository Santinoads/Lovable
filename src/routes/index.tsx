import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  BadgeCheck,
  Check,
  Download,
  Gift,
  Layers3,
  LockKeyhole,
  MousePointerClick,
  ShieldCheck,
  Sparkles,
  WandSparkles,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useState, type MouseEvent, type ReactNode, type SyntheticEvent } from "react";
import vsl from "@/assets/lp/vsl.mp4.asset.json";
import vslCapa from "@/assets/lp/vsl-capa.jpg.asset.json";
import depo1 from "@/assets/lp/depoimento-1.webp.asset.json";
import depo2 from "@/assets/lp/depoimento-2.webp.asset.json";
import depo3 from "@/assets/lp/depoimento-3.webp.asset.json";
import depo4 from "@/assets/lp/depoimento-4.webp.asset.json";
import depo5 from "@/assets/lp/depoimento-5.webp.asset.json";
import depo6 from "@/assets/lp/depoimento-6.webp.asset.json";
import pack from "@/assets/lp/pack.png.asset.json";
import bonusCortes from "@/assets/lp/bonus-cortes.webp.asset.json";
import bonusAula from "@/assets/lp/bonus-aula.webp.asset.json";
import resultados from "@/assets/lp/resultados.webp.asset.json";
import h1 from "@/assets/lp/historia-1.mp4.asset.json";
import h2 from "@/assets/lp/historia-2.mp4.asset.json";
import h3 from "@/assets/lp/historia-3.mp4.asset.json";
import h4 from "@/assets/lp/historia-4.mp4.asset.json";
import c1 from "@/assets/lp/historia-1-capa.jpg.asset.json";
import c2 from "@/assets/lp/historia-2-capa.jpg.asset.json";
import c3 from "@/assets/lp/historia-3-capa.jpg.asset.json";
import c4 from "@/assets/lp/historia-4-capa.jpg.asset.json";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Pack Frutinhas Falantes | +1.500 vídeos prontos para postar" },
      {
        name: "description",
        content: "Baixe +1.500 vídeos de frutinhas falantes, receba 2 bônus exclusivos e comece a postar hoje. Pagamento único e acesso imediato.",
      },
      { property: "og:title", content: "Pack Frutinhas Falantes | +1.500 vídeos prontos" },
      {
        property: "og:description",
        content: "Conteúdo pronto para postar, 2 bônus exclusivos e acesso imediato. Escolha seu pack a partir de R$ 9,99.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

const CHECKOUT_BASIC = "https://pay.lowify.com.br/checkout?product_id=1XpC9V";
const CHECKOUT_PREMIUM = "https://pay.lowify.com.br/checkout?product_id=PmQHym";
const CHECKOUT_PREMIUM_OFFER = "https://pay.lowify.com.br/checkout?product_id=xw5b9n";
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid", "src", "sck"];

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

function withUtm(url: string) {
  try {
    const u = new URL(url);
    const p = new URLSearchParams(window.location.search);
    UTM_KEYS.forEach((k) => {
      const v = p.get(k);
      if (v && !u.searchParams.has(k)) u.searchParams.set(k, v);
    });
    return u.toString();
  } catch {
    return url;
  }
}

function goCheckout(e: MouseEvent, url: string, value: number, name: string) {
  e.preventDefault();
  const final = withUtm(url);
  window.fbq?.("track", "InitiateCheckout", { value, currency: "BRL", content_name: name });
  window.setTimeout(() => {
    window.location.href = final;
  }, 250);
}

function pauseOthers(e: SyntheticEvent<HTMLVideoElement>) {
  const t = e.currentTarget;
  document.querySelectorAll("video").forEach((v) => {
    if (v !== t) v.pause();
  });
}

const historias = [
  [h1, c1],
  [h2, c2],
  [h3, c3],
  [h4, c4],
] as const;

const dores = [
  "Fica horas gravando e editando e o vídeo não viraliza",
  "Não sabe o que postar para atrair seguidores",
  "Tem dificuldade de manter uma rotina de publicações",
  "Gasta com ferramentas caras de edição sem retorno",
  "Não tem tempo para criar conteúdo todo dia",
];

const passos = [
  {
    icon: MousePointerClick,
    title: "Escolha seu pack",
    description: "Selecione o Básico ou o Premium e faça um pagamento único e seguro.",
  },
  {
    icon: Download,
    title: "Receba tudo na hora",
    description: "O pack e os 2 bônus são liberados logo após a confirmação da compra.",
  },
  {
    icon: Zap,
    title: "Escolha e poste",
    description: "Baixe seus vídeos favoritos e publique nas suas redes sociais.",
  },
];

const bonus = [
  {
    img: bonusCortes.url,
    tag: "Bônus 1",
    title: "+50.000 vídeos virais para se inspirar",
    desc: "Cortes prontos de alta retenção — mentalidade, disciplina, motivação e muito mais. É só escolher e postar.",
    bullets: ["+50 mil cortes prontos", "Alto potencial de engajamento", "Categorias variadas"],
  },
  {
    img: bonusAula.url,
    tag: "Bônus 2",
    title: "Videoaula completa: aprenda a criar do zero",
    desc: "Passo a passo para criar as suas próprias frutas falantes, do roteiro até a animação final.",
    bullets: ["Escolha da fruta e roteiro", "Geração de voz e sincronia", "Edição e finalização"],
  },
];

type PlanItem = [string, string];

const itensBasico: PlanItem[] = [
  ["Mega Pack de Frutas Falantes", "Todo o conteúdo principal reunido em um só lugar."],
  ["1.500 vídeos prontos", "Conteúdos para você baixar, usar e postar."],
  ["Bônus 1: +50 mil vídeos virais", "Uma biblioteca gigante para nunca ficar sem ideias."],
  ["Bônus 2: videoaula exclusiva", "Aprenda o passo a passo para criar seus próprios vídeos."],
];

const itensPremium: PlanItem[] = [
  ...itensBasico,
  ["+1.130 vídeos do GTA 6", "Mega pack com vídeos prontos para criar conteúdo e buscar monetização."],
  ["+1.200 cortes de filmes e séries virais 2026", "Vídeos prontos para você postar nas redes sociais."],
  ["100 prompts de frutinhas falantes", "Ideias e comandos prontos para criar suas próprias frutinhas."],
];

function Cta({ children = "Quero meu pack a partir de R$ 9,99" }: { children?: ReactNode }) {
  return (
    <a
      href="#planos"
      className="group inline-flex w-full max-w-lg items-center justify-center gap-3 rounded-2xl border-2 border-ink bg-primary px-6 py-4 text-center font-display text-xl uppercase tracking-wide text-primary-foreground shadow-sticker transition-transform hover:-translate-y-1 sm:px-8 sm:text-2xl"
    >
      <span>{children}</span>
      <ArrowDown className="size-6 shrink-0 transition-transform group-hover:translate-y-1" aria-hidden="true" />
    </a>
  );
}

function SectionTitle({ kicker, children, description }: { kicker: string; children: ReactNode; description?: string }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <p className="mb-4 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-secondary px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-secondary-foreground">
        <Sparkles className="size-3.5" aria-hidden="true" />
        {kicker}
      </p>
      <h2 className="text-balance font-display text-4xl uppercase leading-[1.02] sm:text-5xl lg:text-6xl">{children}</h2>
      {description && <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{description}</p>}
    </div>
  );
}

function Rail({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="rail -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 sm:mx-0 sm:px-2">{children}</div>
      <p className="text-center text-xs font-bold uppercase tracking-widest text-muted-foreground">Arraste para o lado para ver mais →</p>
    </>
  );
}

function Plan({
  name,
  price,
  items,
  featured,
  onClick,
  href,
  cta,
}: {
  name: string;
  price: string;
  items: PlanItem[];
  featured?: boolean;
  onClick: (e: MouseEvent) => void;
  href: string;
  cta: string;
}) {
  return (
    <article
      className={`relative flex flex-col rounded-[2rem] border-2 border-ink p-6 sm:p-8 ${
        featured ? "bg-secondary text-secondary-foreground shadow-sticker" : "bg-card text-card-foreground"
      }`}
    >
      {featured && (
        <span className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border-2 border-ink bg-primary px-5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-primary-foreground">
          Mais conteúdo
        </span>
      )}
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-extrabold uppercase tracking-[0.18em] opacity-70">Pack {name}</p>
          <p className="mt-3 font-display text-6xl sm:text-7xl">{price}</p>
          <p className="mt-1 text-sm font-semibold opacity-70">pagamento único • acesso imediato</p>
        </div>
        <span className={`rounded-2xl border-2 border-ink p-3 ${featured ? "bg-card text-card-foreground" : "bg-secondary text-secondary-foreground"}`}>
          {featured ? <WandSparkles className="size-7" aria-hidden="true" /> : <Layers3 className="size-7" aria-hidden="true" />}
        </span>
      </div>
      <div className="my-7 border-t-2 border-dashed border-ink/30" />
      <ul className="mb-8 flex-1 space-y-5">
        {items.map(([title, description]) => (
          <li key={title} className="flex gap-3 text-sm">
            <span className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border-2 border-ink ${featured ? "bg-primary text-primary-foreground" : "bg-accent text-accent-foreground"}`}>
              <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
            </span>
            <span>
              <b className="text-sm uppercase leading-snug">{title}</b>
              <span className="mt-1 block leading-relaxed opacity-70">{description}</span>
            </span>
          </li>
        ))}
      </ul>
      <a
        href={href}
        onClick={onClick}
        className={`group inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-ink px-6 py-4 text-center font-display text-xl uppercase tracking-wide transition-transform hover:-translate-y-1 ${
          featured ? "bg-ink text-ink-foreground" : "bg-primary text-primary-foreground"
        }`}
      >
        {cta}
        <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </a>
    </article>
  );
}

function Index() {
  const [offer, setOffer] = useState(false);

  useEffect(() => {
    if (!offer) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOffer(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [offer]);

  return (
    <div className="landing-refresh min-h-screen overflow-x-hidden bg-background font-sans text-foreground">
      <div className="sticky top-0 z-40 border-b-2 border-ink bg-ink px-4 py-2.5 text-ink-foreground">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 text-center text-xs font-bold sm:gap-3 sm:text-sm">
          <Gift className="size-4 shrink-0 text-secondary" aria-hidden="true" />
          <span>2 bônus inclusos • Pagamento único • A partir de R$ 9,99</span>
        </div>
      </div>

      <header className="bg-dots border-b-2 border-ink">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5" aria-label="Navegação principal">
          <a href="#" className="flex items-center gap-2 font-display text-2xl uppercase tracking-wide">
            <span className="flex size-10 items-center justify-center rounded-xl border-2 border-ink bg-primary text-primary-foreground shadow-sticker-sm">
              <Sparkles className="size-5" aria-hidden="true" />
            </span>
            Frutinhas<span className="text-primary">!</span>
          </a>
          <div className="hidden items-center gap-7 text-sm font-bold md:flex">
            <a href="#como-funciona" className="transition-colors hover:text-primary">Como funciona</a>
            <a href="#bonus" className="transition-colors hover:text-primary">Bônus</a>
            <a href="#amostras" className="transition-colors hover:text-primary">Amostras</a>
          </div>
          <a href="#planos" className="rounded-xl border-2 border-ink bg-secondary px-4 py-2.5 text-sm font-extrabold text-secondary-foreground shadow-sticker-sm transition-transform hover:-translate-y-0.5">
            Ver planos
          </a>
        </nav>

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-8 lg:grid-cols-[1.08fr_0.92fr] lg:pb-24 lg:pt-14">
          <div className="text-center lg:text-left">
            <span className="inline-flex -rotate-2 items-center gap-2 rounded-full border-2 border-ink bg-accent px-4 py-2 text-xs font-extrabold uppercase tracking-[0.16em] text-accent-foreground shadow-sticker-sm">
              <BadgeCheck className="size-4" aria-hidden="true" />
              Conteúdo pronto. Você só posta.
            </span>
            <h1 className="mt-7 text-balance font-display text-[3.5rem] uppercase leading-[0.94] sm:text-7xl lg:text-[5.6rem]">
              <span className="text-primary">+1.500 vídeos</span><br />de frutinhas falantes
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground lg:mx-0">
              Pare de quebrar a cabeça para criar conteúdo. Escolha seus vídeos favoritos, baixe e <strong className="text-foreground">comece a postar hoje.</strong>
            </p>
            <div className="mt-7 overflow-hidden rounded-2xl border border-white/15 bg-black/30 p-2"><p className="mb-2 text-sm font-bold text-foreground">Assista e conheça o pack</p><video src={vsl.url} poster={vslCapa.url} controls playsInline preload="none" onPlay={pauseOthers} className="max-h-[65vh] w-full rounded-xl object-contain" aria-label="Apresentação do Pack Frutinhas" /></div>
            <div className="mt-8 flex flex-col items-center gap-5 lg:items-start">
              <Cta />
              <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-bold text-muted-foreground lg:justify-start">
                <span className="inline-flex items-center gap-1.5"><LockKeyhole className="size-4 text-primary" aria-hidden="true" /> Pagamento seguro</span>
                <span className="inline-flex items-center gap-1.5"><Zap className="size-4 text-primary" aria-hidden="true" /> Acesso imediato</span>
                <span className="inline-flex items-center gap-1.5"><ShieldCheck className="size-4 text-primary" aria-hidden="true" /> Sem mensalidade</span>
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg lg:mx-0">
            <div className="absolute -left-3 top-12 z-10 -rotate-6 rounded-xl border-2 border-ink bg-secondary px-4 py-2 font-display text-lg uppercase text-secondary-foreground shadow-sticker-sm sm:-left-8">
              Pronto para postar
            </div>
            <div className="rotate-2 rounded-[2.5rem] border-2 border-ink bg-secondary p-5 shadow-sticker sm:p-8">
              <div className="rounded-[1.8rem] border-2 border-ink bg-card p-3">
                <img src={pack.url} alt="Pack Frutinhas Falantes com mais de 1.500 vídeos" width={1186} height={1306} className="mx-auto w-full" />
              </div>
            </div>
            <div className="absolute -bottom-6 right-1 z-10 flex rotate-3 items-center gap-2 rounded-xl border-2 border-ink bg-primary px-4 py-3 font-display text-xl uppercase text-primary-foreground shadow-sticker-sm sm:-right-4">
              <Zap className="size-5" aria-hidden="true" /> +2 bônus
            </div>
          </div>
        </div>
      </header>

      <div className="border-b-2 border-ink bg-secondary py-4 text-secondary-foreground">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-5 text-xs font-extrabold uppercase tracking-widest sm:text-sm">
          <span className="inline-flex items-center gap-2"><Check className="size-4" strokeWidth={3} /> Sem editar</span>
          <span className="inline-flex items-center gap-2"><Check className="size-4" strokeWidth={3} /> Sem gravar</span>
          <span className="inline-flex items-center gap-2"><Check className="size-4" strokeWidth={3} /> Sem mensalidade</span>
          <span className="inline-flex items-center gap-2"><Check className="size-4" strokeWidth={3} /> Download imediato</span>
        </div>
      </div>

      <section id="como-funciona" className="scroll-mt-20 px-5 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <SectionTitle kicker="Simples de verdade" description="Você não precisa aparecer, gravar ou aprender a editar. O conteúdo já está pronto para usar.">
            Da compra à postagem em <span className="text-primary">3 passos</span>
          </SectionTitle>
          <div className="grid gap-6 md:grid-cols-3">
            {passos.map((passo, index) => {
              const Icon = passo.icon;
              return (
                <article key={passo.title} className="relative rounded-[2rem] border-2 border-ink bg-card p-7 shadow-sticker-sm">
                  <span className="absolute right-6 top-4 font-display text-6xl text-primary/20">0{index + 1}</span>
                  <span className="flex size-14 items-center justify-center rounded-2xl border-2 border-ink bg-accent text-accent-foreground">
                    <Icon className="size-7" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 font-display text-3xl uppercase">{passo.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{passo.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="bonus" className="scroll-mt-20 border-y-2 border-ink bg-ink px-5 py-20 text-ink-foreground sm:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border-2 border-secondary bg-secondary px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-secondary-foreground">
              <Gift className="size-4" aria-hidden="true" /> Bônus exclusivos
            </p>
            <h2 className="text-balance font-display text-4xl uppercase leading-[1.02] sm:text-5xl lg:text-6xl">
              Compre hoje e leve <span className="text-secondary">2 presentes</span>
            </h2>
            <p className="mt-5 text-lg text-ink-foreground/70">Incluídos na sua compra, sem nenhum custo extra.</p>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            {bonus.map((b) => (
              <article key={b.tag} className="overflow-hidden rounded-[2rem] border-2 border-secondary bg-card text-card-foreground shadow-bonus">
                <div className="relative border-b-2 border-ink">
                  <img src={b.img} alt={b.title} loading="lazy" className="aspect-video w-full object-cover" />
                  <span className="absolute left-5 top-5 rounded-full border-2 border-ink bg-secondary px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-secondary-foreground shadow-sticker-sm">{b.tag}</span>
                </div>
                <div className="p-7 sm:p-8">
                  <h3 className="font-display text-3xl uppercase leading-tight">{b.title}</h3>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{b.desc}</p>
                  <ul className="mt-6 space-y-3 text-sm font-semibold">
                    {b.bullets.map((item) => (
                      <li key={item} className="flex items-center gap-2"><Check className="size-5 text-primary" strokeWidth={3} aria-hidden="true" /> {item}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="lg:sticky lg:top-24">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-primary">Se isso soa familiar...</p>
            <h2 className="mt-4 text-balance font-display text-4xl uppercase leading-[1.02] sm:text-5xl">
              Criar conteúdo não deveria ser <span className="text-primary">tão difícil.</span>
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">O pack resolve a parte mais trabalhosa para você sair da ideia e colocar conteúdo no ar.</p>
          </div>
          <ul className="space-y-4">
            {dores.map((dor) => (
              <li key={dor} className="flex items-center gap-4 rounded-2xl border-2 border-ink bg-card p-5 font-semibold shadow-sticker-sm">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-destructive text-destructive-foreground"><X className="size-5" strokeWidth={3} aria-hidden="true" /></span>
                {dor}
              </li>
            ))}
            <li className="rounded-2xl border-2 border-ink bg-accent p-6 text-accent-foreground shadow-sticker-sm">
              <p className="font-display text-2xl uppercase sm:text-3xl">Com o pack, está tudo pronto para você postar agora.</p>
            </li>
          </ul>
        </div>
      </section>

      <section id="amostras" className="scroll-mt-20 border-y-2 border-ink bg-muted px-5 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <SectionTitle kicker="Veja por dentro" description="Conheça o formato dos vídeos antes de escolher seu pack.">
            Algumas histórias que <span className="text-primary">você vai receber</span>
          </SectionTitle>
          <Rail>
            {historias.map(([video, capa], index) => (
              <div key={video.url} className="w-60 shrink-0 snap-center overflow-hidden rounded-[1.5rem] border-2 border-ink bg-ink shadow-sticker-sm sm:w-64">
                <video src={video.url} poster={capa.url} controls playsInline preload="none" onPlay={pauseOthers} className="aspect-[9/16] w-full object-cover" aria-label={`Amostra de história ${index + 1}`} />
              </div>
            ))}
          </Rail>
        </div>
      </section>

      <section className="px-5 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl">
          <SectionTitle kicker="Resultados reais" description="Conteúdos simples, criativos e feitos para prender a atenção nas redes sociais.">
            Veja exemplos de <span className="text-primary">resultados</span>
          </SectionTitle>
          <div className="rotate-1 rounded-[2rem] border-2 border-ink bg-secondary p-3 shadow-sticker sm:p-5">
            <img src={resultados.url} alt="Resultados de visualizações alcançados com os vídeos" loading="lazy" className="w-full rounded-[1.3rem] border-2 border-ink" />
          </div>
          <div className="mt-14 flex justify-center"><Cta>Quero meus vídeos agora</Cta></div>
        </div>
      </section>

      <section id="depoimentos" className="px-5 py-16 sm:py-20 border-t border-white/10"><div className="mx-auto max-w-6xl"><SectionTitle kicker="Depoimentos" description="Confira os registros de feedback sobre o pack.">O que dizem <span className="text-primary">os clientes</span></SectionTitle><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{[depo1,depo2,depo3,depo4,depo5,depo6].map((d,i)=><figure key={d.url} className="rounded-2xl border border-white/10 bg-card p-3"><a href={d.url} target="_blank" rel="noreferrer"><img src={d.url} alt={`Registro de depoimento ${i+1}`} loading="lazy" className="w-full rounded-xl object-contain" /></a></figure>)}</div></div></section>
      <section id="planos" className="scroll-mt-16 border-t-2 border-ink bg-dots px-5 py-20 sm:py-24">
        <div className="mx-auto max-w-5xl">
          <SectionTitle kicker="Escolha o seu pack" description="Pague uma vez, receba na hora e acesse tudo para sempre. Sem mensalidade.">
            Qual pack combina <span className="text-primary">com você?</span>
          </SectionTitle>
          <div className="grid items-start gap-10 md:grid-cols-2 md:gap-8">
            <Plan
              name="Básico"
              price="R$ 9,99"
              items={itensBasico}
              href={CHECKOUT_BASIC}
              onClick={(e) => {
                e.preventDefault();
                setOffer(true);
              }}
              cta="Quero o básico"
            />
            <Plan
              featured
              name="Premium"
              price="R$ 19,90"
              items={itensPremium}
              href={CHECKOUT_PREMIUM}
              onClick={(e) => goCheckout(e, CHECKOUT_PREMIUM, 19.9, "Mega Pack Frutinhas - Premium")}
              cta="Quero o premium"
            />
          </div>
          <p className="mt-10 flex items-center justify-center gap-2 text-center text-sm font-semibold text-muted-foreground">
            <LockKeyhole className="size-4 text-primary" aria-hidden="true" /> Compra segura • Pagamento único • Acesso imediato
          </p>
        </div>
      </section>

      <footer className="border-t-2 border-ink bg-ink px-5 py-12 text-center text-ink-foreground">
        <div className="mx-auto max-w-4xl">
          <p className="font-display text-3xl uppercase">Frutinhas<span className="text-secondary">!</span></p>
          <p className="mt-4 text-xs text-ink-foreground/60">© 2026 Pack Frutinhas Falantes. Todos os direitos reservados.</p>
          <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-ink-foreground/60">Este produto não garante resultados. Os resultados variam conforme a aplicação e o esforço de cada pessoa.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-5 text-xs font-semibold"><a href="#" className="hover:text-secondary">Termos de uso</a><a href="#" className="hover:text-secondary">Política de privacidade</a><a href="#" className="hover:text-secondary">Contato</a></div>
        </div>
      </footer>

      {offer && (
        <div role="dialog" aria-modal="true" aria-labelledby="offer-title" className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-5 backdrop-blur-sm" onClick={() => setOffer(false)}>
          <div className="relative w-full max-w-md rounded-[2rem] border-2 border-ink bg-card p-7 text-center text-card-foreground shadow-bonus sm:p-9" onClick={(e) => e.stopPropagation()}>
            <button aria-label="Fechar oferta" onClick={() => setOffer(false)} className="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full border-2 border-ink bg-muted transition-colors hover:bg-secondary">
              <X className="size-5" aria-hidden="true" />
            </button>
            <span className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-accent-foreground"><Zap className="size-4" /> Oferta de upgrade</span>
            <h3 id="offer-title" className="mt-5 text-balance font-display text-4xl uppercase leading-tight">Leve o <span className="text-primary">Premium</span> com desconto</h3>
            <p className="my-5 flex items-end justify-center gap-3"><span className="pb-2 text-lg text-muted-foreground line-through">R$ 19,90</span><span className="font-display text-6xl">R$ 15,99</span></p>
            <p className="mb-7 text-sm leading-relaxed text-muted-foreground">Inclui GTA 6, cortes de filmes e séries e 100 prompts de frutinhas.</p>
            <a href={CHECKOUT_PREMIUM_OFFER} onClick={(e) => goCheckout(e, CHECKOUT_PREMIUM_OFFER, 15.99, "Mega Pack Frutinhas - Premium (oferta)")} className="group flex items-center justify-center gap-2 rounded-2xl border-2 border-ink bg-primary px-5 py-4 font-display text-xl uppercase text-primary-foreground shadow-sticker-sm transition-transform hover:-translate-y-1">
              Sim! Quero o Premium <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a href={CHECKOUT_BASIC} onClick={(e) => goCheckout(e, CHECKOUT_BASIC, 9.99, "Mega Pack Frutinhas - Básico")} className="mt-5 block text-sm font-semibold text-muted-foreground underline underline-offset-4">Não, quero só o Básico por R$ 9,99</a>
          </div>
        </div>
      )}
    </div>
  );
}