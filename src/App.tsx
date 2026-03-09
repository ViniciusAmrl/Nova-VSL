/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';

import { 
  CheckCircle2, 
  Play, 
  ShieldCheck, 
  Clock, 
  Target, 
  Zap, 
  Droplets,
  Video,
  Calendar,
  Table as TableIcon,
  Utensils,
  BookOpen,
  Ruler,
  MessageCircle,
  Star,
  BadgeCheck,
  Users
} from 'lucide-react';
import { motion } from 'motion/react';

// UI Components
import { Button } from './components/ui/Button';
import { Accordion } from './components/ui/Accordion';
import { Section } from './components/ui/Section';

// Sales Components
import { WhatsAppBubble } from './components/sales/WhatsAppBubble';
import { BenefitCard } from './components/sales/BenefitCard';
import { DelayedReveal } from './components/sales/DelayedReveal';
import { TestimonialCard } from './components/sales/TestimonialCard';

// Constants
import { COPY } from './constants/copy';

const REVEAL_DELAY_SECONDS = 15;

export default function App() {
  const benefitIcons = [ShieldCheck, Clock, Target, Zap, Droplets];
  const inclusionIcons = [Video, Calendar, TableIcon, Utensils, BookOpen];

  useEffect(() => {
    // ConverteAI Player Script
    const s = document.createElement("script");
    s.src = "https://scripts.converteai.net/lib/js/smartplayer-wc/v4/sdk.js";
    s.async = true;
    document.head.appendChild(s);
    
    return () => {
      document.head.removeChild(s);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      {/* 1. Dobra de Início - SEMPRE VISÍVEL */}
      <header className="px-4 pt-8 pb-12 bg-gradient-to-b from-sage/10 to-transparent">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto text-center"
        >
          <span className="inline-block px-4 py-1 bg-sage/20 text-sage font-sans font-bold text-xs rounded-full mb-4 uppercase tracking-widest">
            {COPY.HEADLINE.TAG}
          </span>
          <h1 className="text-3xl md:text-4xl lg:text-5xl mb-4 leading-tight font-bold text-graphite">
            <span className="text-pumpkin">Barriga inchada</span> mesmo quando você não come tanto?
          </h1>
          <p className="text-base md:text-lg text-graphite/70 mb-8 leading-relaxed max-w-xl mx-auto">
            Descubra como um <strong>protocolo intestinal de 14 dias</strong> pode ajudar seu corpo a <strong>reduzir inchaço, gases e retenção abdominal</strong>.
          </p>

          <div className="mb-4">
            <p className="text-sage font-bold flex items-center justify-center gap-2 text-sm md:text-base">
              <Play className="w-4 h-4 fill-current" />
              <strong>{COPY.HERO.CTA_WATCH}</strong>
            </p>
          </div>
          
          <div 
            className="mb-6 shadow-2xl rounded-3xl overflow-hidden mx-auto"
            style={{ maxWidth: '400px' }}
            dangerouslySetInnerHTML={{ __html: '<div id="ifr_69ae36c1a584f1a405fff6c4_wrapper" style="margin: 0 auto; width: 100%; max-width: 400px;"> <div style="position: relative; padding: 177.77777777777777% 0 0 0;" id="ifr_69ae36c1a584f1a405fff6c4_aspect"> <iframe frameborder="0" allowfullscreen src="about:blank" id="ifr_69ae36c1a584f1a405fff6c4" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;" referrerpolicy="origin" onload=" this.onload=null, this.src=\'https://scripts.converteai.net/5424b261-879a-442a-bd1c-6d611f84f856/players/69ae36c1a584f1a405fff6c4/v4/embed.html\' +(location.search||\'?\') +\'&vl=\' +encodeURIComponent(location.href)"></iframe> </div> </div>' }}
          />

          <div className="space-y-4">
            <div className="flex items-center justify-center gap-2 text-xs md:text-sm text-graphite/60 font-medium">
              <div className="flex -space-x-2">
                {[1,2,3].map(i => (
                  <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-sage/20 overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?u=${i}`} alt="user" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
              <span>{COPY.HERO.SOCIAL_PROOF}</span>
            </div>
            
            <p className="text-xs md:text-sm font-bold text-pumpkin bg-pumpkin/10 py-2 px-4 rounded-full inline-block">
              ⚠️ {COPY.HERO.RETENTION_WARNING}
            </p>
          </div>
        </motion.div>
      </header>

      {/* CONTEÚDO REVELADO APÓS O DELAY */}
      <DelayedReveal delaySeconds={REVEAL_DELAY_SECONDS}>
        <div className="flex flex-col">
          {/* Botão de CTA Imediato após o vídeo */}
          <div className="px-6 mb-10 max-w-xl mx-auto w-full">
            <a href="#ofertas" className="block w-full">
              <Button className="w-full">Começar meu protocolo agora</Button>
            </a>
          </div>

          {/* 2. Seção de Conscientização */}
          <Section className="bg-white">
            <h2 className="text-2xl text-center mb-8">{COPY.CONSCIENTIZACAO.TITLE}</h2>
            <div className="space-y-4 text-lg leading-relaxed text-graphite/90 italic">
              <p>{COPY.CONSCIENTIZACAO.TEXT_1}</p>
              <p>{COPY.CONSCIENTIZACAO.TEXT_2}</p>
              <p className="font-bold text-sage not-italic">
                {COPY.CONSCIENTIZACAO.HIGHLIGHT}
              </p>
            </div>
          </Section>

          {/* 3. Blocos de Benefícios */}
          <Section className="bg-sage/5">
            <h2 className="text-2xl text-center mb-12">O que você vai desbloquear</h2>
            <div className="grid gap-6">
              {COPY.BENEFITS.map((item, i) => (
                <BenefitCard 
                  key={i}
                  index={i}
                  icon={benefitIcons[i]}
                  title={item.title}
                  desc={item.desc}
                />
              ))}
            </div>
          </Section>

          {/* 4. Mecanismo Único */}
          <Section className="bg-white">
            <div className="mb-12 text-center">
              <h2 className="text-2xl mb-4">{COPY.MECANISMO.TITLE}</h2>
              <p className="text-lg text-graphite/70">{COPY.MECANISMO.SUBTITLE}</p>
            </div>
            
            <div className="relative mb-12">
              <img 
                src="https://lh3.googleusercontent.com/d/1JbSma-VKFe9DW9QQcxA21VkJSOU3BGXL" 
                alt="Compostos Naturais" 
                className="w-full h-64 object-cover rounded-3xl shadow-lg"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -right-4 bg-pumpkin text-white p-6 rounded-2xl shadow-xl max-w-[200px]">
                <p className="font-sans font-bold text-sm leading-tight">Compostos naturais que enfraquecem parasitas.</p>
              </div>
            </div>

            <ul className="space-y-4 mb-12">
              {COPY.MECANISMO.POINTS.map((text, i) => (
                <li key={i} className="flex items-center gap-3 text-lg">
                  <CheckCircle2 className="w-6 h-6 text-sage shrink-0" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>

            <div className="p-8 bg-sage/10 rounded-3xl border-2 border-dashed border-sage/30">
              <p className="text-center font-sans font-bold text-sage">
                {COPY.MECANISMO.QUOTE}
              </p>
            </div>
          </Section>

          {/* 5. Prova Social */}
          <Section className="bg-offwhite">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-black text-graphite mb-4">
                Resultados Reais
              </h2>
              <div className="flex flex-col items-center gap-2">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm font-bold text-graphite/60">
                  Média de 4,9/5 baseada em +4.000 alunos
                </p>
                <div className="flex items-center gap-2 px-3 py-1 bg-emerald-100 rounded-full text-[10px] font-bold text-emerald-700 uppercase tracking-wide">
                  <BadgeCheck className="w-3 h-3" />
                  Resultados Verificados
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
              {COPY.TESTIMONIALS.map((t, i) => (
                <TestimonialCard key={i} {...t} />
              ))}
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-xl border border-black/5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-sage/5 rounded-full -mr-32 -mt-32" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-pumpkin/5 rounded-full -ml-24 -mb-24" />
              
              <div className="relative z-10">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <div className="h-[1px] w-8 bg-sage/30" />
                  <span className="text-[10px] font-bold text-sage uppercase tracking-[0.2em]">Cronograma de Resultados</span>
                  <div className="h-[1px] w-8 bg-sage/30" />
                </div>
                <h3 className="text-center mb-10 text-2xl font-bold text-graphite">Evolução Esperada</h3>
                
                <div className="relative">
                  {/* Timeline Line */}
                  <div className="absolute top-1/2 left-0 w-full h-0.5 bg-sage/10 -translate-y-1/2 hidden md:block" />
                  
                  <div className="grid grid-cols-3 gap-4 md:gap-8 relative">
                    {COPY.EVOLUTION.map((item, i) => (
                      <motion.div 
                        key={i} 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.2 }}
                        className="text-center group relative"
                      >
                        <div className="relative mb-4">
                          <div className="aspect-[3/4] bg-sage/5 rounded-2xl overflow-hidden border-2 border-white shadow-md group-hover:shadow-lg transition-all duration-300 relative">
                            <img 
                              src={item.img} 
                              alt={item.day} 
                              className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all" 
                              referrerPolicy="no-referrer" 
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-graphite/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                            
                            {/* Before/After Labels */}
                            {i === 0 && (
                              <div className="absolute top-2 left-2 px-2 py-0.5 bg-black/50 backdrop-blur-sm rounded text-[8px] font-bold text-white uppercase tracking-widest">
                                Antes
                              </div>
                            )}
                            {i === 2 && (
                              <div className="absolute top-2 left-2 px-2 py-0.5 bg-emerald-500/80 backdrop-blur-sm rounded text-[8px] font-bold text-white uppercase tracking-widest">
                                Depois
                              </div>
                            )}
                          </div>
                          {/* Day Bubble */}
                          <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center border border-sage/20">
                            <span className="text-[10px] font-bold text-sage">{i + 1}º</span>
                          </div>
                        </div>
                        
                        <div className="space-y-1">
                          <p className="text-xs font-black text-graphite uppercase tracking-widest">{item.day}</p>
                          <div className={`inline-block px-3 py-1 rounded-full ${
                            i === 2 ? 'bg-emerald-500 text-white' : 'bg-sage/10 text-sage'
                          }`}>
                            <p className="text-[10px] font-bold uppercase tracking-tight">{item.label}</p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="mt-12 pt-8 border-t border-black/5">
                  <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-4 bg-offwhite p-4 rounded-2xl border border-black/5 w-full md:w-auto">
                      <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center shrink-0">
                        <ShieldCheck className="w-7 h-7 text-emerald-500" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-graphite leading-none mb-1">Garantia Blindada</p>
                        <p className="text-[10px] text-graphite/60 font-medium">30 dias para testar ou seu dinheiro de volta</p>
                      </div>
                    </div>
                    
                    <div className="flex flex-col items-center md:items-end gap-1">
                      <div className="flex items-center gap-1.5 text-emerald-600">
                        <BadgeCheck className="w-4 h-4 fill-emerald-50" />
                        <span className="text-[10px] font-bold uppercase tracking-wider">Protocolo Validado</span>
                      </div>
                      <p className="text-[10px] text-center md:text-right text-graphite/40 italic max-w-[200px]">
                        Resultados baseados na média de alunos que seguiram o protocolo à risca.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Section>

          {/* Nova Seção: Prévia Exclusiva */}
          <Section className="bg-offwhite overflow-hidden">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-black text-graphite mb-6 leading-tight">
                  O que te espera do <span className="text-pumpkin">outro lado da tela</span>
                </h2>
                <p className="text-lg text-graphite/70 max-w-2xl mx-auto leading-relaxed">
                  Esqueça aqueles PDFs chatos e cheios de texto. O Truque da Abóbora™ é um <strong>plano de ação visual</strong>, moderno e organizado por cores para que você saiba exatamente o que fazer em cada fase.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Mockup Visual */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  <div className="relative z-10 rounded-[40px] overflow-hidden shadow-2xl border-8 border-white bg-white">
                    <img 
                      src="https://lh3.googleusercontent.com/d/1pa0CyXldeeozTA7LOp6Su_35tSPtJzq2" 
                      alt="Visual do Produto Truque da Abóbora" 
                      className="w-full h-auto"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  
                  {/* Elementos flutuantes para dar profundidade */}
                  <div className="absolute -top-6 -left-6 w-24 h-24 bg-pumpkin rounded-full blur-3xl opacity-20 animate-pulse" />
                  <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-sage rounded-full blur-3xl opacity-20" />
                </motion.div>

                {/* Pilares do Produto */}
                <div className="space-y-8">
                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex gap-6 p-6 bg-white rounded-3xl shadow-sm border border-black/5 hover:shadow-md transition-shadow"
                  >
                    <div className="w-14 h-14 bg-sage/10 rounded-2xl flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-8 h-8 text-sage" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-graphite mb-1">Checklist Interativo de 14 Dias</h4>
                      <p className="text-sm text-graphite/60 leading-relaxed">
                        Marque seu progresso em tempo real e saiba exatamente o que fazer a cada manhã, tarde e noite. Sem adivinhações.
                      </p>
                    </div>
                  </motion.div>

                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="flex gap-6 p-6 bg-white rounded-3xl shadow-sm border border-black/5 hover:shadow-md transition-shadow"
                  >
                    <div className="w-14 h-14 bg-pumpkin/10 rounded-2xl flex items-center justify-center shrink-0">
                      <Utensils className="w-8 h-8 text-pumpkin" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-graphite mb-1">Guia de Receitas Ilustrado</h4>
                      <p className="text-sm text-graphite/60 leading-relaxed">
                        Pratos deliciosos e fáceis de preparar, com fotos em alta resolução que tornam o processo prazeroso e visual.
                      </p>
                    </div>
                  </motion.div>

                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="flex gap-6 p-6 bg-white rounded-3xl shadow-sm border border-black/5 hover:shadow-md transition-shadow"
                  >
                    <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center shrink-0">
                      <Ruler className="w-8 h-8 text-emerald-600" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-graphite mb-1">Tabela de Medidas Inteligente</h4>
                      <p className="text-sm text-graphite/60 leading-relaxed">
                        Acompanhe a redução de centímetros na sua cintura e veja os resultados matemáticos da sua transformação dia após dia.
                      </p>
                    </div>
                  </motion.div>

                  <div className="pt-6">
                    <p className="text-graphite/80 font-medium italic mb-6">
                      "Você está a apenas um clique de ter acesso a toda essa estrutura organizada diretamente no seu celular."
                    </p>
                    <Button 
                      onClick={() => document.getElementById('ofertas')?.scrollIntoView({ behavior: 'smooth' })}
                      className="w-full md:w-auto px-10 py-4 bg-pumpkin hover:bg-pumpkin/90 text-white rounded-full font-bold text-lg shadow-lg shadow-pumpkin/20"
                    >
                      QUERO MEU ACESSO AGORA
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </Section>

          {/* 7. Oferta Irresistível */}
          <section id="ofertas" className="px-6 py-20 bg-sage text-white relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
              <img src="https://www.transparenttextures.com/patterns/natural-paper.png" alt="texture" className="w-full h-full object-cover" />
            </div>
            
            <div className="max-w-4xl mx-auto text-center relative z-10">
              <h2 className="text-3xl mb-8">Escolha seu plano</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
                {COPY.OFFERS.map((offer, idx) => (
                  <div 
                    key={idx} 
                    className={`bg-white text-graphite p-8 md:p-10 rounded-[60px] shadow-2xl flex flex-col relative transition-all ${
                      offer.isVip ? 'border-[6px] border-pumpkin scale-105 z-20' : 'z-10 opacity-95 border border-black/5'
                    }`}
                  >
                    {offer.badge && (
                      <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-pumpkin text-white px-8 py-2 rounded-full text-sm font-black uppercase tracking-widest shadow-lg whitespace-nowrap">
                        {offer.badge}
                      </div>
                    )}
                    
                    <p className="font-sans font-bold text-sage uppercase tracking-widest text-sm mb-2">{offer.name}</p>
                    <div className="mb-8 flex items-center justify-center">
                      <div className="flex flex-col items-end mr-1 text-graphite/60 font-bold leading-none">
                        <span className="text-[10px]">R</span>
                        <span className="text-lg leading-none">$</span>
                      </div>
                      <span className="text-7xl font-sans font-extrabold text-pumpkin leading-none">
                        {offer.price.split(' ')[1].split(',')[0]}
                      </span>
                      <span className="text-3xl font-bold text-pumpkin self-end mb-1">,00</span>
                    </div>
                    
                    <ul className="text-left space-y-3 mb-10 flex-grow">
                      {offer.features.map((text, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-sage shrink-0" />
                          {text}
                        </li>
                      ))}
                    </ul>

                    <a href={offer.checkoutUrl} className="block w-full">
                      <Button className={offer.isVip ? 'bg-pumpkin w-full' : 'bg-sage w-full'}>
                        {offer.isVip ? 'Quero o Plano VIP' : 'Quero o Plano Básico'}
                      </Button>
                    </a>
                    
                    <div className="mt-6 flex items-center justify-center gap-4 text-graphite/40">
                      <div className="flex items-center gap-1 text-[10px] font-sans font-bold">
                        <ShieldCheck className="w-3 h-3" />
                        COMPRA SEGURA
                      </div>
                      <div className="flex items-center gap-1 text-[10px] font-sans font-bold">
                        <MessageCircle className="w-3 h-3" />
                        SUPORTE 24H
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 8. FAQ */}
          <Section className="bg-white">
            <h2 className="text-2xl text-center mb-8">Perguntas Frequentes</h2>
            <div className="divide-y divide-sage/10">
              {COPY.FAQ.map((item, i) => (
                <Accordion key={i} title={item.question}>
                  {item.answer}
                </Accordion>
              ))}
            </div>
          </Section>

          {/* Footer */}
          <section className="px-6 py-20 bg-graphite text-white text-center">
            <div className="max-w-xl mx-auto">
              <h2 className="text-2xl mb-8 italic font-serif font-normal">Última coisa...</h2>
              <div className="space-y-4 mb-12 text-lg text-white/80">
                <p>Se sua barriga vive inchada...</p>
                <p>Se você sente cansaço constante...</p>
                <p>E se parece que nada resolve...</p>
                <p className="text-white font-bold">O problema pode estar dentro do seu intestino.</p>
              </div>
              <a href="#ofertas" className="block w-full">
                <Button className="w-full">Quero desinchar agora</Button>
              </a>
              <p className="mt-12 text-[10px] text-white/30 font-sans">
                © {new Date().getFullYear()} Truque da Abóbora™. Todos os direitos reservados.<br/>
                Este site não faz parte do Facebook ou Google.
              </p>
            </div>
          </section>
        </div>
      </DelayedReveal>
    </div>
  );
}
