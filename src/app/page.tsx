import SectionDivider from "@/components/SectionDivider";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const WHATSAPP_LINK =
  "https://wa.me/5541987886113?text=Oi%20VelorStack!%20Quero%20um%20or%C3%A7amento.%0A%0AMeu%20objetivo%3A%20____%0AO%20que%20eu%20preciso%3A%20(site%2Fsistema%2Fautoma%C3%A7%C3%A3o)%0APrazo%20ideal%3A%20____%0AOr%C3%A7amento%20estimado%3A%20____%0ARefer%C3%AAncias%2Flinks%3A%20____";

const services = [
  {
    title: "Sites que vendem",
    desc: "Landing pages e sites institucionais rápidos, com SEO e foco em conversão.",
    badge: "Web",
  },
  {
    title: "Sistemas sob medida",
    desc: "Painéis, dashboards, ERPs internos e soluções personalizadas para sua operação.",
    badge: "Software",
  },
  {
    title: "Automações & Integrações",
    desc: "Conectamos ferramentas e eliminamos tarefas manuais com APIs, webhooks e workflows.",
    badge: "Automação",
  },
  {
    title: "SaaS & Micro-SaaS",
    desc: "MVP rápido com base escalável: login, pagamentos, permissões e multiusuário.",
    badge: "Produto",
  },
  {
    title: "Manutenção & Evolução",
    desc: "Correções, melhorias contínuas, monitoramento e suporte pós-entrega.",
    badge: "Suporte",
  },
];

const cases = [
  {
    title: "Automação de Leads (WhatsApp + Qualificação)",
    problem: "Leads chegando sem resposta rápida e sem prioridade clara.",
    solution:
      "Fluxo de qualificação automática, roteamento por tipo de cliente e registro organizado de contatos.",
    delivery: "Integração WhatsApp/CRM/planilha, tags, notificações e painel simples.",
    outcome: "Menos lead perdido, atendimento mais rápido e previsibilidade no funil.",
    tags: ["Demo", "Integração", "Automação"],
  },
  {
    title: "Painel de Operações (Sistema Interno)",
    problem: "Controle em planilhas, difícil de auditar e escalar processos.",
    solution:
      "Sistema web com login, níveis de acesso, registros e relatórios para decisão rápida.",
    delivery: "CRUD, filtros avançados, exportação, logs e permissões por perfil.",
    outcome: "Mais organização, rastreabilidade e tempo de gestão economizado.",
    tags: ["Demo", "Dashboard", "Sistema"],
  },
  {
    title: "Landing de Alta Conversão (Serviço Local)",
    problem: "Site bonito, mas poucos contatos e baixa conversão.",
    solution:
      "Landing com copy, CTA forte, performance e SEO técnico para captar mais leads.",
    delivery:
      "Seções persuasivas, formulário, WhatsApp, métricas e otimização de velocidade.",
    outcome: "Mais leads com o mesmo tráfego (otimizando a taxa de conversão).",
    tags: ["Demo", "SEO", "Conversão"],
  },
];

const faqs = [
  {
    q: "Quanto custa um projeto?",
    a: "Depende do escopo. A VelorStack trabalha com orçamento claro e fases bem definidas (MVP → evolução). Você recebe uma proposta com prazo e entregáveis.",
  },
  {
    q: "Vocês fazem manutenção depois da entrega?",
    a: "Sim. Podemos manter, evoluir e monitorar o projeto com um plano mensal ou por demanda.",
  },
  {
    q: "Em quanto tempo vocês entregam?",
    a: "Varia por complexidade, mas trabalhamos com sprints curtas e atualizações frequentes. Para landing pages, normalmente é rápido; sistemas dependem do escopo.",
  },
  {
    q: "Quais tecnologias vocês usam?",
    a: "Escolhemos a stack pela necessidade do projeto. Para web moderna: Next.js/React, APIs, bancos de dados e integrações — sempre com foco em performance, segurança e escalabilidade.",
  },
];

export default function Page() {
  return (
    <main className="min-h-screen">
      {/* Background glow (mais suave e espalhado) */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-48 left-1/2 h-[620px] w-[620px] -translate-x-1/2 rounded-full bg-primary/12 blur-3xl" />
        <div className="absolute top-[35%] left-[-140px] h-[520px] w-[520px] rounded-full bg-primary/8 blur-3xl" />
        <div className="absolute bottom-[-120px] right-[-140px] h-[520px] w-[520px] rounded-full bg-primary/10 blur-3xl" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/70 bg-background/70 backdrop-blur">
        <div className="container-pad flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-primary/15 ring-1 ring-primary/35" />
            <div className="leading-tight">
              <div className="font-semibold">VelorStack</div>
              <div className="text-xs text-muted-foreground">
                Soluções Digitais
              </div>
            </div>
          </div>

          <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
            <a className="hover:text-foreground" href="#servicos">
              Serviços
            </a>
            <a className="hover:text-foreground" href="#processo">
              Processo
            </a>
            <a className="hover:text-foreground" href="#cases">
              Cases
            </a>
            <a className="hover:text-foreground" href="#faq">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <Button variant="outline" className="hidden md:inline-flex" asChild>
              <a href="#contato">Solicitar proposta</a>
            </Button>
            <Button className="glow" asChild>
              <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
                Falar no WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="container-hero section pt-14 md:pt-20">
        <div className="grid items-start gap-16 md:grid-cols-2">
          <div className="max-w-xl">
            <Badge className="mb-6 bg-primary/15 text-primary hover:bg-primary/20">
              Desenvolvimento • Automação • Sistemas
            </Badge>

            <h1 className="text-4xl font-bold leading-[1.08] tracking-tight md:text-6xl">
              Sistemas, sites e automações que fazem sua empresa{" "}
              <span className="text-gradient">ganhar tempo</span> e{" "}
              <span className="text-gradient">vender mais</span>.
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              A VelorStack constrói soluções sob medida — do site institucional
              ao SaaS e automações que eliminam tarefas manuais. Entrega
              profissional, base escalável e suporte pós-go live.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button size="lg" className="glow" asChild>
                <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
                  Pedir orçamento no WhatsApp
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#cases">Ver cases</a>
              </Button>
            </div>

            <div className="mt-7 flex flex-wrap gap-2 text-sm text-muted-foreground">
              <span>✅ Prazo e orçamento claros</span>
              <span className="opacity-50">•</span>
              <span>✅ Código escalável</span>
              <span className="opacity-50">•</span>
              <span>✅ Suporte pós-entrega</span>
            </div>
            <div className="mt-7 grid grid-cols-3 gap-3 max-w-lg">
              {[
                ["MVP rápido", "para validar"],
                ["Base escalável", "sem refazer tudo"],
                ["Entrega clara", "prazo + escopo"],
              ].map(([t, d]) => (
                <div key={t} className="rounded-2xl border border-white/5 bg-background/20 p-3">
                  <div className="text-sm font-semibold">{t}</div>
                  <div className="text-xs text-muted-foreground">{d}</div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Mock card (mais leve, menos "caixa") */}
          <Card className="bg-card/70 backdrop-blur border border-white/10 shadow-[0_0_0_1px_rgba(255,255,255,0.06)]">
            <CardHeader>
              <CardTitle className="text-lg">Visão rápida do que entregamos</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="rounded-2xl border border-white/10 bg-background/40 p-5">
                <div className="text-sm text-muted-foreground">Exemplo</div>
                <div className="mt-1 font-semibold">
                  Dashboard + Automação de atendimento
                </div>
                <div className="mt-2 text-sm text-muted-foreground">
                  Leads → qualificação → distribuição → registro → relatórios
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {["Performance", "Escalabilidade", "Segurança"].map((t) => (
                  <div
                    key={t}
                    className="rounded-2xl border border-white/5 bg-background/20 p-3 text-center"
                  >
                    <div className="text-sm font-medium">{t}</div>
                    <div className="text-xs text-muted-foreground">
                      Boas práticas
                    </div>
                  </div>
                ))}
              </div>

              <Separator className="bg-border/70" />

              <div className="text-sm text-muted-foreground">
                Você explica o objetivo. A VelorStack entrega o plano, o código e
                o deploy.
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <SectionDivider />

      {/* Services */}
      <section id="servicos" className="container-pad section">
        <div className="mb-10">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            O que a VelorStack constrói
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Soluções digitais com foco em resultado: conversão, eficiência e
            crescimento.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {services.map((s) => (
            <Card
              key={s.title}
              className="bg-card/50 backdrop-blur border border-white/5 shadow-[0_0_0_1px_rgba(255,255,255,0.04)] hover:shadow-[0_0_0_1px_rgba(30,215,96,0.18)] transition"
            >
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-base">{s.title}</CardTitle>
                <Badge variant="secondary">{s.badge}</Badge>
              </CardHeader>
              <CardContent className="pb-6 text-sm text-muted-foreground">
                {s.desc}
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-sm text-muted-foreground">
            Quer algo específico? A gente desenha o escopo e sugere a melhor
            arquitetura.
          </div>
          <Button asChild className="glow">
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
              Falar com a VelorStack
            </a>
          </Button>
        </div>
      </section>

      <SectionDivider />

      {/* Process (seção com bloco destacado pra quebrar o ritmo) */}
      <section id="processo" className="section">
        <div className="container-pad">
          <div className="rounded-3xl border border-white/5 bg-white/5 p-6 md:p-10">
            <div className="mb-8">
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
                Como funciona (sem dor de cabeça)
              </h2>
              <p className="mt-3 max-w-2xl text-muted-foreground">
                Processo enxuto, transparente e com entregas frequentes.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-4">
              {[
                ["1) Diagnóstico", "Entendemos objetivo, prioridade e contexto em 15–30 min."],
                ["2) Plano & proposta", "Escopo, prazo, stack e orçamento claros, sem surpresa."],
                ["3) Desenvolvimento", "Sprints curtas + atualizações. Você acompanha tudo."],
                ["4) Entrega & suporte", "Deploy, documentação e evolução pós-go live."],
              ].map(([t, d]) => (
                <div
                  key={t}
                  className="rounded-2xl border border-white/5 bg-background/20 p-4"
                >
                  <div className="font-semibold">{t}</div>
                  <div className="mt-2 text-sm text-muted-foreground">{d}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Cases */}
      <section id="cases" className="container-pad section">
        <div className="mb-10">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Cases (demos profissionais)
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Demos mostram capacidade técnica e visão de produto — sem inventar
            cliente.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {cases.map((c) => (
            <Card
              key={c.title}
              className="bg-card/50 backdrop-blur border border-white/5 shadow-[0_0_0_1px_rgba(255,255,255,0.04)] hover:shadow-[0_0_0_1px_rgba(30,215,96,0.18)] transition"
            >
              <CardHeader>
                <CardTitle className="text-base">{c.title}</CardTitle>
                <div className="mt-3 flex flex-wrap gap-2">
                  {c.tags.map((t) => (
                    <Badge key={t} variant="secondary">
                      {t}
                    </Badge>
                  ))}
                </div>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div>
                  <div className="text-xs text-muted-foreground">Problema</div>
                  <div className="text-muted-foreground">{c.problem}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Solução</div>
                  <div className="text-muted-foreground">{c.solution}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Entrega</div>
                  <div className="text-muted-foreground">{c.delivery}</div>
                </div>
                <Separator className="bg-border/70" />
                <div>
                  <div className="text-xs text-muted-foreground">Impacto</div>
                  <div className="text-muted-foreground">{c.outcome}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <SectionDivider />

      {/* Contact */}
      <section id="contato" className="container-pad section">
        <Card className="glow bg-card/50 backdrop-blur border border-white/5">
          <CardHeader>
            <CardTitle className="text-3xl tracking-tight md:text-4xl">
              Vamos construir sua solução com a VelorStack?
            </CardTitle>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              Envie uma mensagem no WhatsApp ou preencha o formulário.
              Respondemos com um plano de execução.
            </p>
          </CardHeader>

          <CardContent className="grid gap-8 md:grid-cols-2">
            <div className="space-y-4">
              <Button size="lg" className="glow w-full" asChild>
                <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
                  Falar no WhatsApp (mais rápido)
                </a>
              </Button>

              <div className="rounded-2xl border border-white/5 bg-background/20 p-5 text-sm text-muted-foreground">
                Dica: mande <b>objetivo + prazo + referência</b> (se tiver). A
                gente retorna com escopo e proposta.
              </div>
            </div>

            <form className="space-y-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <Input placeholder="Seu nome" />
                <Input placeholder="Seu WhatsApp" />
              </div>
              <Input placeholder="Seu e-mail (opcional)" />
              <Textarea
                placeholder="O que você quer construir? (site, sistema, automação...)"
                className="min-h-[140px]"
              />
              <Button type="button" variant="outline" className="w-full">
                Enviar (integre depois)
              </Button>
              <p className="text-xs text-muted-foreground">
                *Placeholder: dá pra integrar com Formspree/Resend/API route em 10
                min.
              </p>
            </form>
          </CardContent>
        </Card>
      </section>

      <SectionDivider />

      {/* FAQ */}
      <section id="faq" className="container-pad section">
        <div className="mb-10">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">FAQ</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Respostas rápidas pras dúvidas mais comuns.
          </p>
        </div>

        <Card className="bg-card/50 backdrop-blur border border-white/5 shadow-[0_0_0_1px_rgba(255,255,255,0.04)]">
          <CardContent className="p-4 md:p-6">
            <Accordion type="single" collapsible>
              {faqs.map((f) => (
                <AccordionItem key={f.q} value={f.q}>
                  <AccordionTrigger>{f.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/70 py-10">
        <div className="container-pad flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} VelorStack | Soluções Digitais
          </div>
          <div className="flex gap-4 text-sm text-muted-foreground">
            <a className="hover:text-foreground" href="#servicos">
              Serviços
            </a>
            <a className="hover:text-foreground" href="#cases">
              Cases
            </a>
            <a
              className="hover:text-foreground"
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}