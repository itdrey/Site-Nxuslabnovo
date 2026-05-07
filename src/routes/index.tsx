import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import {
  Rocket,
  Globe,
  Zap,
  Shield,
  TrendingUp,
  Search,
  Smartphone,
  Check,
  MessageCircle,
  Sparkles,
  Code2,
  ArrowRight,
  AlertTriangle,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nxuslab — Sites e Landing Pages que Vendem" },
      {
        name: "description",
        content:
          "Criação e hospedagem de landing pages profissionais. Coloque sua empresa no digital a partir de R$197. Hospedagem por R$29,99/mês.",
      },
      { property: "og:title", content: "Nxuslab — Sua empresa no digital, do jeito certo" },
      {
        property: "og:description",
        content: "Landing pages futuristas, rápidas e que convertem. A partir de R$197.",
      },
    ],
  }),
  component: Landing,
});

const WHATSAPP_URL =
  "https://wa.me/5527992679128?text=Ol%C3%A1!%20Quero%20saber%20mais%20sobre%20a%20Nxuslab.";

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Header />
      <Hero />
      <ProblemSection />
      <FeaturesSection />
      <PricingSection />
      <FinalCTA />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 backdrop-blur-xl bg-background/70 border-b border-border/50">
      <div className="container mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-lg bg-gradient-primary flex items-center justify-center shadow-glow">
            <Sparkles className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold tracking-tight">
            Nxus<span className="text-gradient">lab</span>
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          <a href="#problema" className="hover:text-foreground transition-smooth">Por quê?</a>
          <a href="#servicos" className="hover:text-foreground transition-smooth">Serviços</a>
          <a href="#precos" className="hover:text-foreground transition-smooth">Preços</a>
        </nav>
        <Button variant="hero" size="sm" asChild>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            Quero meu site
          </a>
        </Button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative pt-32 pb-24 md:pt-40 md:pb-32 bg-gradient-hero">
      <div className="absolute inset-0 grid-bg pointer-events-none" />
      <div className="absolute top-20 -left-20 h-96 w-96 rounded-full bg-primary/30 blur-3xl animate-float" />
      <div className="absolute bottom-0 -right-20 h-96 w-96 rounded-full bg-accent/30 blur-3xl animate-float" style={{ animationDelay: "2s" }} />

      <div className="container relative mx-auto px-4 sm:px-6 max-w-5xl text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-sm mb-8">
          <Sparkles className="h-3.5 w-3.5 text-primary-glow" />
          <span className="text-xs font-medium text-primary-glow">
            Sites de alta conversão a partir de R$197
          </span>
        </div>

        <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.05] mb-6">
          Sua empresa não existe<br />
          se ela não está <span className="text-gradient">online.</span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
          Enquanto você adia, seus concorrentes vendem. A Nxuslab cria
          <span className="text-foreground font-semibold"> landing pages futuristas</span> que
          transformam visitantes em clientes — rápido, elegante e sem complicação.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button variant="hero" size="xl" asChild>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-5 w-5" />
              Falar no WhatsApp agora
            </a>
          </Button>
          <Button variant="outline" size="xl" asChild>
            <a href="#precos">
              Ver planos <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
        </div>

        <div className="mt-16 grid grid-cols-3 gap-4 sm:gap-8 max-w-2xl mx-auto">
          {[
            { value: "24h", label: "Entrega expressa" },
            { value: "100%", label: "Responsivo" },
            { value: "∞", label: "Possibilidades" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-2xl sm:text-4xl font-bold text-gradient">{s.value}</div>
              <div className="text-xs sm:text-sm text-muted-foreground mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProblemSection() {
  const problems = [
    "Clientes pesquisam sua empresa no Google e não acham nada.",
    "Concorrentes com sites parecem mais profissionais que você.",
    "Você perde vendas porque depende só do Instagram.",
    "Sem site, sua marca passa desconfiança no digital.",
  ];

  return (
    <section id="problema" className="py-24 relative">
      <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-destructive/10 border border-destructive/30 mb-4">
            <AlertTriangle className="h-4 w-4 text-destructive" />
            <span className="text-xs font-semibold text-destructive uppercase tracking-wider">
              A dura verdade
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Por que sua empresa <span className="text-gradient">ainda não tem site?</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            75% dos consumidores julgam a credibilidade de uma empresa pelo site.
            Sem ele, você está deixando dinheiro na mesa todos os dias.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {problems.map((p) => (
            <div
              key={p}
              className="bg-gradient-card border border-border rounded-xl p-6 flex gap-4 shadow-card hover:border-primary/50 transition-smooth"
            >
              <div className="h-10 w-10 rounded-lg bg-destructive/10 border border-destructive/30 flex items-center justify-center flex-shrink-0">
                <AlertTriangle className="h-5 w-5 text-destructive" />
              </div>
              <p className="text-base md:text-lg text-foreground/90 leading-snug">{p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  const features = [
    { icon: Rocket, title: "Performance Absurda", desc: "Carregamento em milissegundos. Cada segundo a mais derruba 7% das vendas." },
    { icon: Smartphone, title: "100% Responsivo", desc: "Perfeito em celulares, tablets e desktops. Onde seu cliente estiver, sua marca brilha." },
    { icon: Search, title: "Otimizado para Google", desc: "SEO técnico de verdade para você ser encontrado por quem está pronto pra comprar." },
    { icon: Shield, title: "Hospedagem Segura", desc: "Servidores blindados com SSL e uptime de 99.9%. Sua marca sempre no ar." },
    { icon: TrendingUp, title: "Foco em Conversão", desc: "Cada pixel pensado para transformar visitantes em clientes pagantes." },
    { icon: Code2, title: "Tecnologia de Ponta", desc: "Stack moderno, design futurista e código limpo. Bem-vindo ao próximo nível." },
  ];

  return (
    <section id="servicos" className="py-24 relative">
      <div className="absolute inset-0 grid-bg pointer-events-none opacity-40" />
      <div className="container relative mx-auto px-4 sm:px-6 max-w-6xl">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            O que você ganha com a <span className="text-gradient">Nxuslab</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Não entregamos só uma página. Entregamos uma máquina de vendas digital.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="group bg-gradient-card border border-border rounded-2xl p-7 shadow-card hover:border-primary/60 hover:-translate-y-1 transition-smooth"
            >
              <div className="h-12 w-12 rounded-xl bg-gradient-primary flex items-center justify-center mb-5 shadow-glow group-hover:scale-110 transition-smooth">
                <Icon className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-2">{title}</h3>
              <p className="text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PricingSection() {
  return (
    <section id="precos" className="py-24 relative">
      <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Investimento <span className="text-gradient">descomplicado</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Preços honestos. Resultado profissional. Sem letras miúdas.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {/* Landing Page */}
          <div className="relative bg-gradient-card border border-border rounded-3xl p-8 shadow-card">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-12 w-12 rounded-xl bg-secondary flex items-center justify-center">
                <Globe className="h-6 w-6 text-primary-glow" />
              </div>
              <h3 className="text-2xl font-bold">Landing Page</h3>
            </div>
            <p className="text-muted-foreground mb-6">Sua presença digital pronta para vender.</p>

            <div className="mb-8">
              <div className="flex items-baseline gap-2">
                <span className="text-sm text-muted-foreground">R$</span>
                <span className="text-6xl font-bold text-gradient">197</span>
              </div>
              <span className="text-sm text-muted-foreground">pagamento único</span>
            </div>

            <ul className="space-y-3 mb-8">
              {[
                "Design exclusivo e futurista",
                "Totalmente responsiva",
                "Otimizada para conversão",
                "SEO básico configurado",
                "Integração com WhatsApp",
                "Entrega rápida",
              ].map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-primary-glow flex-shrink-0 mt-0.5" />
                  <span className="text-sm">{f}</span>
                </li>
              ))}
            </ul>

            <Button variant="outline" size="lg" className="w-full" asChild>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                Quero minha landing page
              </a>
            </Button>
          </div>

          {/* Hospedagem - Destaque */}
          <div className="relative bg-gradient-card border-2 border-primary rounded-3xl p-8 shadow-elegant animate-pulse-glow">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-primary text-xs font-bold text-primary-foreground tracking-wider uppercase">
              Mais escolhido
            </div>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-12 w-12 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow">
                <Zap className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-bold">Hospedagem Pro</h3>
            </div>
            <p className="text-muted-foreground mb-6">
              Mantenha seu site sempre no ar com nosso subdomínio:{" "}
              <span className="text-foreground font-mono text-sm">suaempresa.nxuslab.com</span>
            </p>

            <div className="mb-8">
              <div className="flex items-baseline gap-2">
                <span className="text-sm text-muted-foreground">R$</span>
                <span className="text-6xl font-bold text-gradient">29,99</span>
                <span className="text-muted-foreground">/mês</span>
              </div>
              <span className="text-sm text-muted-foreground">cancele quando quiser</span>
            </div>

            <ul className="space-y-3 mb-8">
              {[
                "Subdomínio suaempresa.nxuslab.com",
                "Certificado SSL incluso (HTTPS)",
                "Uptime 99.9% garantido",
                "Servidores rápidos e seguros",
                "Suporte técnico dedicado",
                "Atualizações inclusas",
              ].map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-primary-glow flex-shrink-0 mt-0.5" />
                  <span className="text-sm">{f}</span>
                </li>
              ))}
            </ul>

            <Button variant="hero" size="lg" className="w-full" asChild>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                Contratar hospedagem
              </a>
            </Button>
          </div>
        </div>

        <p className="text-center text-sm text-muted-foreground mt-8">
          💡 Combine os dois e tenha sua presença digital completa por menos do que um almoço por mês.
        </p>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
        <div className="relative bg-gradient-primary rounded-3xl p-10 md:p-16 text-center overflow-hidden shadow-elegant">
          <div className="absolute inset-0 grid-bg opacity-30" />
          <div className="relative">
            <h2 className="text-3xl md:text-5xl font-bold text-primary-foreground mb-4">
              Pronto para sair da invisibilidade?
            </h2>
            <p className="text-primary-foreground/90 text-lg mb-8 max-w-2xl mx-auto">
              Cada dia sem site é dinheiro indo para o concorrente.
              Fale com a gente agora e tenha sua landing page no ar essa semana.
            </p>
            <Button variant="whatsapp" size="xl" asChild>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-5 w-5" />
                Chamar no WhatsApp: (27) 99267-9128
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/50 py-10">
      <div className="container mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-md bg-gradient-primary flex items-center justify-center">
            <Sparkles className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="font-semibold text-foreground">Nxuslab</span>
          <span>© {new Date().getFullYear()}</span>
        </div>
        <div>Criação e hospedagem de páginas web.</div>
      </div>
    </footer>
  );
}

function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full bg-[oklch(0.7_0.18_150)] text-white flex items-center justify-center shadow-elegant hover:scale-110 transition-smooth animate-pulse-glow"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}
