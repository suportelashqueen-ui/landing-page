import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, Star, Shield, Sparkles, Clock, Crown, ChevronRight, ArrowRight, PlayCircle, BadgeCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

// ======================================
// Landing Page VSL (sem vídeo) – LASH QUEEN
// Tecnologias: React + Tailwind + shadcn/ui + Framer Motion
// Observações:
// 1) Substitua os LINKS dos botões de compra (href) pelo seu checkout (Hotmart, Kiwify, Eduzz, etc.).
// 2) Ajuste preço, bônus e depoimentos.
// 3) As seções possuem IDs para navegação e Analytics.
// 4) Copy em PT-BR focada em transformação e autoridade.
// ======================================

const benefits = [
  "Domine alongamento de cílios do zero ao avançado",
  "Aprenda mapeamento, curvaturas e retenção profissional",
  "Atenda com segurança, higiene e protocolos atualizados",
  "Crie portfólio irresistível e conquiste clientes premium",
  "Precifique com lucro e agenda cheia (sem depender de indicações)",
];

const whatsInside = [
  {
    title: "Módulo 1 – Fundamentos Lash Queen",
    items: [
      "Materiais essenciais e montagem do kit",
      "Biossegurança, assepsia e ergonomia",
      "Ciclo dos fios e contraindicações",
    ],
  },
  {
    title: "Módulo 2 – Técnicas que vendem",
    items: [
      "Clássico 1D, Híbrido, Volume e Mega",
      "Mapeamentos populares (Doll, Fox, Cat)",
      "Curvaturas, espessuras e fans perfeitos",
    ],
  },
  {
    title: "Módulo 3 – Retenção & Acabamento",
    items: [
      "Adesivo sem segredos (umidade/temperatura)",
      "Isolamento rápido e acabamento impecável",
      "Manutenção e remoção sem danos",
    ],
  },
  {
    title: "Módulo 4 – Negócio & Marca Pessoal",
    items: [
      "Preço, agenda, políticas e contrato",
      "Fotos que vendem (setup simples)",
      "Instagram e posicionamento premium",
    ],
  },
];

const bonuses = [
  {
    title: "E-book: Tabela de Mapeamentos",
    desc: "Os mapeamentos queridinhos das clientes, prontos para aplicar.",
  },
  { title: "Modelo de Contrato", desc: "Proteja seu trabalho e sua agenda." },
  { title: "Checklist Pré-Atendimento", desc: "O passo a passo para zero erros." },
  { title: "Guia de Fotos", desc: "Setup, ângulos e luz para portfólio irresistível." },
];

const testimonials = [
  {
    name: "Camila S.",
    text:
      "Em 30 dias já estava cobrando o dobro e preenchendo a agenda. O módulo de retenção vale ouro!",
  },
  {
    name: "Bruna R.",
    text:
      "Comecei do zero. Hoje faço clássico e volume com segurança. A copy do Instagram trouxe clientes na primeira semana!",
  },
  {
    name: "Nathalia P.",
    text:
      "O curso é direto e prático. O suporte tirou minhas dúvidas rápidas e o portfólio ficou lindo!",
  },
];

const faqs = [
  {
    q: "Para quem é o Lash Queen?",
    a: "Para iniciantes que querem começar do zero com técnica e para lash artists que desejam melhorar retenção, acabamento e posicionamento no Instagram.",
  },
  {
    q: "Quanto tempo tenho de acesso?",
    a: "Acesso por 1 ano com atualizações durante o período e suporte via comunidade/WhatsApp em horário comercial.",
  },
  {
    q: "Preciso de experiência prévia?",
    a: "Não. Você vai do básico ao avançado com exercícios guiados e checklists.",
  },
  {
    q: "Recebo certificado?",
    a: "Sim, após concluir as aulas e avaliação final você emite seu certificado digital.",
  },
  {
    q: "Quais materiais preciso?",
    a: "Lista completa no Módulo 1 com opções acessíveis e links de compra sugeridos.",
  },
];

export default function LashQueenVSL() {
  const [lead, setLead] = useState({ name: "", email: "" });
  const [sent, setSent] = useState(false);

  const onSubmitLead = (e) => {
    e.preventDefault();
    // Integre com seu provedor (Mailchimp, RD, LeadLovers, etc.)
    console.log("LEAD:", lead);
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-fuchsia-50 via-white to-white text-zinc-900">
      {/* NAV */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Crown className="w-6 h-6" />
            <span className="font-bold">Lash Queen</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#beneficios" className="hover:text-fuchsia-700">Benefícios</a>
            <a href="#conteudo" className="hover:text-fuchsia-700">Conteúdo</a>
            <a href="#bonus" className="hover:text-fuchsia-700">Bônus</a>
            <a href="#preco" className="hover:text-fuchsia-700">Oferta</a>
            <a href="#faq" className="hover:text-fuchsia-700">FAQ</a>
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild className="bg-fuchsia-600 hover:bg-fuchsia-700 rounded-2xl px-4">
              <a href="#preco">Quero ser Lash Queen</a>
            </Button>
          </div>
        </div>
      </header>

      {/* HERO (copy no formato VSL sem vídeo) */}
      <section className="relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 py-12 md:py-20 grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 text-xs font-medium bg-fuchsia-100 text-fuchsia-800 px-3 py-1 rounded-full">
              <Sparkles className="w-4 h-4" /> Vagas limitadas – Turma atual
            </span>
            <h1 className="mt-4 text-4xl md:text-5xl font-extrabold leading-tight">
              Torne-se <span className="text-fuchsia-700">Lash Queen</span> e lote sua agenda em
              <span className="whitespace-nowrap"> 30 a 60 dias</span>
            </h1>
            <p className="mt-4 text-lg text-zinc-600">
              Um método prático para dominar alongamento de cílios, criar um portfólio irresistível e cobrar como profissional valorizada —
              mesmo começando do zero.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              {benefits.map((b, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Check className="w-5 h-5 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Button asChild className="bg-fuchsia-600 hover:bg-fuchsia-700 rounded-2xl px-6 py-6 text-base">
                <a href="#preco">Quero minha vaga agora <ArrowRight className="w-5 h-5 ml-2" /></a>
              </Button>
              <a href="#depoimentos" className="inline-flex items-center justify-center rounded-2xl border px-6 py-3 text-sm hover:bg-zinc-50">
                Ver histórias reais <ChevronRight className="w-4 h-4 ml-1" />
              </a>
            </div>
            <div className="mt-6 flex items-center gap-4 text-sm text-zinc-600">
              <div className="flex items-center gap-1"><Star className="w-4 h-4" /> 4.9/5</div>
              <div className="flex items-center gap-1"><BadgeCheck className="w-4 h-4" /> Certificado incluso</div>
              <div className="flex items-center gap-1"><Clock className="w-4 h-4" /> Acesso 12 meses</div>
            </div>
          </motion.div>

          {/* Captura de lead */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
            <Card className="rounded-3xl shadow-xl border-fuchsia-100">
              <CardHeader>
                <CardTitle className="text-xl">
                  Leia com atenção: <span className="text-fuchsia-700 font-extrabold">como virar referência</span> em cílios na sua cidade
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-zinc-600">
                  Deixe seu melhor e-mail para receber um resumo do método, lista de materiais e um cupom surpresa de pré-venda.
                </p>
                <form onSubmit={onSubmitLead} className="space-y-3">
                  <Input required placeholder="Seu nome" value={lead.name} onChange={(e) => setLead({ ...lead, name: e.target.value })} />
                  <Input required type="email" placeholder="Seu melhor e-mail" value={lead.email} onChange={(e) => setLead({ ...lead, email: e.target.value })} />
                  <Button type="submit" className="w-full bg-zinc-900 hover:bg-zinc-800 rounded-2xl py-5">
                    Receber guia e cupom
                  </Button>
                </form>
                {sent && (
                  <p className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-xl p-3">
                    Pronto! Confira seu e-mail. (Integre este formulário ao seu provedor de e-mail marketing.)
                  </p>
                )}
                <p className="text-[11px] text-zinc-500">
                  Prometemos não enviar spam. Você pode sair a qualquer momento.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* BENEFÍCIOS */}
      <section id="beneficios" className="py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Técnica impecável", desc: "Do clássico ao volume com acabamento de salão premium." },
              { title: "Retenção de verdade", desc: "Protocolos para 3–5 semanas sem surpresas." },
              { title: "Cliente encantada", desc: "Experiência do agendamento ao pós-atendimento." },
            ].map((b, i) => (
              <Card key={i} className="rounded-3xl">
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg">{b.title}</h3>
                  <p className="text-sm text-zinc-600 mt-2">{b.desc}</p>
                  <div className="mt-4 flex items-center gap-2 text-fuchsia-700 text-sm">
                    <Check className="w-4 h-4" /> Método validado em alunas reais
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CONTEÚDO */}
      <section id="conteudo" className="py-16 md:py-20 bg-gradient-to-b from-white to-fuchsia-50/40">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-extrabold">O que você vai aprender</h2>
            <p className="text-zinc-600 mt-3">Passo a passo claro, direto ao ponto e aplicável na prática.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {whatsInside.map((block, i) => (
              <Card key={i} className="rounded-3xl">
                <CardHeader>
                  <CardTitle className="text-lg">{block.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    {block.items.map((it, idx) => (
                      <li key={idx} className="flex items-start gap-2"><ChevronRight className="w-4 h-4 mt-[2px]" /> {it}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* BÔNUS */}
      <section id="bonus" className="py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-extrabold">Bônus exclusivos</h2>
            <p className="text-zinc-600 mt-3">Somente para as matrículas desta turma.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {bonuses.map((b, i) => (
              <Card key={i} className="rounded-3xl">
                <CardContent className="p-6">
                  <h3 className="font-bold">{b.title}</h3>
                  <p className="text-sm text-zinc-600 mt-2">{b.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* DEPOIMENTOS */}
      <section id="depoimentos" className="py-16 md:py-20 bg-gradient-to-b from-fuchsia-50/40 to-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-extrabold">Histórias reais de alunas</h2>
            <p className="text-zinc-600 mt-3">Resultados que falam por si.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <Card key={i} className="rounded-3xl">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 text-amber-500 mb-3">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-zinc-700">“{t.text}”</p>
                  <p className="mt-4 text-sm font-semibold">{t.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* OFERTA / PREÇO */}
      <section id="preco" className="py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8 items-start">
            <Card className="lg:col-span-2 rounded-3xl">
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-extrabold">Lash Queen – Formação Completa</h3>
                    <p className="text-sm text-zinc-600 mt-1">Acesso 12 meses • Atualizações inclusas • Certificado</p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm line-through text-zinc-500">de R$ 997,00</div>
                    <div className="text-4xl font-extrabold">R$ 497,00</div>
                    <div className="text-sm text-zinc-600">ou 12x de R$ 48,94*</div>
                  </div>
                </div>
                <ul className="mt-6 space-y-2 text-sm">
                  {[
                    "Aulas passo a passo (básico ao avançado)",
                    "Checklist, contratos e templates",
                    "Suporte em comunidade por 3 meses",
                    "Certificado digital",
                  ].map((i, idx) => (
                    <li key={idx} className="flex items-start gap-2"><Check className="w-4 h-4 mt-[3px]" /> {i}</li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <Button asChild className="bg-fuchsia-600 hover:bg-fuchsia-700 rounded-2xl px-6 py-6 text-base w-full sm:w-auto">
                    <a href="https://seu-checkout-aqui.com" target="_blank" rel="noreferrer">Garantir minha vaga agora</a>
                  </Button>
                  <a href="https://wa.me/5599999999999" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-2xl border px-6 py-3 text-sm hover:bg-zinc-50 w-full sm:w-auto">
                    Falar com suporte <ChevronRight className="w-4 h-4 ml-1" />
                  </a>
                </div>
                <p className="text-[11px] text-zinc-500 mt-3">*Simulação. Ajuste conforme seu gateway de pagamento.</p>
              </CardContent>
            </Card>

            <Card className="rounded-3xl border-fuchsia-200">
              <CardContent className="p-8">
                <div className="flex items-center gap-2 text-fuchsia-700"><Shield className="w-5 h-5" /> Garantia incondicional 7 dias</div>
                <p className="text-sm text-zinc-600 mt-3">
                  Se você sentir que o curso não é para você, devolvemos 100% do investimento, sem letra miúda.
                </p>
                <div className="mt-6 p-4 rounded-2xl bg-fuchsia-50 text-sm">
                  <p className="font-semibold">Bônus desta turma</p>
                  <ul className="mt-2 space-y-1 list-disc list-inside">
                    {bonuses.slice(0,3).map((b, i) => (
                      <li key={i}>{b.title}</li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 md:py-20 bg-gradient-to-b from-white to-fuchsia-50/40">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-8">Dúvidas frequentes</h2>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger>{f.q}</AccordionTrigger>
                <AccordionContent>{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 border-t">
        <div className="max-w-6xl mx-auto px-4 text-sm text-zinc-600">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <p>© {new Date().getFullYear()} Lash Queen. Todos os direitos reservados.</p>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-zinc-900">Política de Privacidade</a>
              <a href="#" className="hover:text-zinc-900">Termos de Uso</a>
              <a href="#" className="hover:text-zinc-900">Suporte</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
