import React, { useState, useEffect, lazy, Suspense } from "react";
import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router-dom";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Button from "../../components/Button";
import { FB_PIXEL } from "../../utils/pixel";
import BarbershopHeroForm from "./components/BarbershopHeroForm";
import LazyVideo from "../../components/LazyVideo";
import AnimatedChat, { ChatMessage } from "./components/AnimatedChat";
import { CanvasErrorBoundary } from "../../components/CanvasErrorBoundary";

const HeroDepthCanvas = lazy(() => import("../../components/HeroDepthCanvas"));
import { CheckCircleIcon, StarIcon } from "@heroicons/react/24/solid";
import {
  CalendarDaysIcon,
  ChatBubbleBottomCenterTextIcon,
  ChartBarIcon,
  CurrencyDollarIcon,
  HeartIcon,
  TicketIcon,
  DevicePhoneMobileIcon,
  ComputerDesktopIcon,
} from "@heroicons/react/24/outline"; // Importing icons for features

import {
  Container,
  Content,
  HeroSection,
  HeroGridContainer,
  HeroLeftContent,
  HeroBadge,
  HeroChecklist,
  HeroChecklistItem,
  HeroSocialProofStrip,
  HeroTitle,
  HeroSubtitle,
  AuthorityStrip,
  EssentialsSection,
  EssentialsGrid,
  EssentialCard,
  EssentialIcon,
  EssentialTitle,
  EssentialText,
  SectionTitle,
  SectionSubtitle,
  PricingSection,
  PlanTypeSelector,
  PlanTypeButton,
  PlanTypeDiscount,
  PricingGrid,
  PlanCard,
  PlanBadge,
  PlanName,
  PlanUserLimit,
  PriceContainer,
  OriginalPriceStrikethrough,
  PlanPrice,
  DailyPriceSmall,
  PlanFeatures,
  TestimonialsSection,
  TestimonialGrid,
  TestimonialCard,
  ReviewsSummary,
  FinalCTASection,
  VideoSection,
  VideoWrapper,
  VideoTextContent,
  VideoContainer,
  PlatformBadges,
  PlatformBadge,
  WhatsAppSection,
  WhatsAppContent,
  WhatsAppBadge,
  WhatsAppHeading,
  WhatsAppDescription,
  WhatsAppFeatures,
  WhatsAppFeatureCard,
  WhatsAppCTA,
  WhatsAppMockupContainer,
} from "./styles";

type PlanPeriod = "Anual" | "Semestral" | "Mensal";

const PLAN_PRICES: Record<
  PlanPeriod,
  {
    basico: number;
    crescimento: number;
    empresarial: number;
    ilimitado: number;
  }
> = {
  Mensal: {
    basico: 79.9,
    crescimento: 99.9,
    empresarial: 129.9,
    ilimitado: 179.9,
  },
  Semestral: {
    basico: 69.9,
    crescimento: 89.9,
    empresarial: 119.9,
    ilimitado: 169.9,
  },
  Anual: {
    basico: 64.9,
    crescimento: 79.9,
    empresarial: 109.9,
    ilimitado: 159.9,
  },
};


const AI_CHAT: ChatMessage[] = [
  { from: "bot", time: "16:52", content: "Oi! Em que posso te ajudar? 😊" },
  { from: "user", time: "16:52", content: "quero um agendamento" },
  {
    from: "bot",
    time: "16:52",
    content: (
      <>
        Qual serviço você gostaria de agendar?
        <br />• Corte Degradê por R$40,00
        <br />• Barba por R$35,00
        <br />• Corte+Sobrancelha por R$55,00
        <br />• Cabelo+Barba por R$75,00
      </>
    ),
  },
  { from: "user", time: "16:52", content: "corte+sobrancelha" },
  {
    from: "bot",
    time: "16:53",
    content: "Não temos horários livres hoje. Quer outro dia? Qual dia prefere?",
  },
  { from: "user", time: "16:53", content: "pode ser para amanhã" },
  {
    from: "bot",
    time: "16:54",
    content:
      "Amanhã temos horários com o Weller a partir das 08:30. Qual horário você prefere?",
  },
  { from: "user", time: "16:55", content: "pode ser 8:30 com o Weller" },
  {
    from: "bot",
    time: "16:55",
    content: (
      <>
        Seu agendamento está confirmado: <strong>Corte+Sobrancelha</strong> com
        o Weller amanhã às <strong>08:30</strong>, por R$55,00. ✅
      </>
    ),
  },
];

const AUTO_CHAT: ChatMessage[] = [
  {
    from: "bot",
    badge: "⏰ Lembrete de Horário",
    time: "10:30",
    content:
      "Fala, Lucas! 💈 Passando para lembrar do seu horário de Corte & Barba amanhã às 15:00.",
  },
  {
    from: "bot",
    badge: "🎂 Feliz Aniversário",
    time: "09:00",
    content:
      "Parabéns, Lucas! Preparamos um presente: use o cupom NIVERVIP e ganhe 15% OFF na sua próxima visita! 🍺✂️",
  },
  {
    from: "bot",
    badge: "🔄 Convite de Retorno",
    time: "11:00",
    content:
      "Sentimos sua falta por aqui, Lucas! Bora renovar o visual? Agende pelo nosso link. 💈",
  },
];

const FAQ_ITEMS = [
  {
    q: "Preciso instalar alguma coisa?",
    a: "Não. Você pode usar pelo navegador, pelo app Android ou pelo iPhone. O cliente agenda pelo seu link ou pelo WhatsApp.",
  },
  {
    q: "Como o atendente de IA funciona no WhatsApp?",
    a: "Ele responde seus clientes, mostra serviços e valores, consulta a agenda real dos barbeiros e confirma o agendamento na conversa.",
  },
  {
    q: "Preciso de cartão de crédito para testar?",
    a: "Não. O teste de 10 dias é grátis e sem cartão de crédito.",
  },
  {
    q: "Posso cancelar quando quiser?",
    a: "Sim, sem burocracia. Você pode mudar de plano ou cancelar quando precisar.",
  },
  {
    q: "Tem suporte se eu tiver dúvidas?",
    a: "Sim. Nossa equipe te ajuda na configuração e no dia a dia pelo WhatsApp.",
  },
];

const Barbershop: React.FC = () => {
  const navigate = useNavigate();
  const [planPeriod, setPlanPeriod] = useState<PlanPeriod>("Anual");
  const [showDesktop3D, setShowDesktop3D] = useState(false);

  useEffect(() => {
    const isDesktop = window.innerWidth >= 960;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isDesktop && !reducedMotion) {
      setShowDesktop3D(true);
    }
  }, []);

  const getPriceInfo = (key: keyof (typeof PLAN_PRICES)["Mensal"]) => {
    const currentPrice = PLAN_PRICES[planPeriod][key];
    const monthlyBase = PLAN_PRICES["Mensal"][key];
    const daily = currentPrice / 30;
    const monthlyStr = currentPrice.toFixed(2).replace(".", ",");
    const originalStr = monthlyBase.toFixed(2).replace(".", ",");
    const hasDiscount = planPeriod !== "Mensal" && currentPrice < monthlyBase;
    return {
      dailyStr: daily.toFixed(2).replace(".", ","),
      monthlyStr,
      originalStr,
      hasDiscount,
    };
  };

  const handleStartFree = () => {
    FB_PIXEL.trackCustomEvent("BarbershopStartFree", {
      page: "barbershop",
      timestamp: new Date().toISOString(),
    });
    navigate("/criar-conta");
  };

  const handleSelectPlan = (planName: string) => {
    FB_PIXEL.trackCustomEvent("BarbershopSelectPlan", {
      page: "barbershop",
      plan: planName,
      timestamp: new Date().toISOString(),
    });
    navigate(`/criar-conta?plano=${planName}`);
  };

  useEffect(() => {
    FB_PIXEL.pageView();
    FB_PIXEL.trackCustomEvent("ViewBarbershopPage", {
      page: "barbershop",
      timestamp: new Date().toISOString(),
    });
  }, []);

  return (
    <>
      <Helmet>
        <title>Gestão Boa - Atendente com IA no WhatsApp para Barbearias</title>
        <meta
          name="description"
          content="Atendente virtual com IA que agenda pelo WhatsApp, mensagens automáticas e gestão completa para sua barbearia. Teste grátis por 10 dias."
        />
      </Helmet>

      <Header />

      <Container>
        <Content>
          {/* HERO SECTION */}
          <HeroSection>
            {showDesktop3D && (
              <CanvasErrorBoundary fallback={null}>
                <Suspense fallback={null}>
                  <HeroDepthCanvas />
                </Suspense>
              </CanvasErrorBoundary>
            )}
            <HeroGridContainer>
              <HeroLeftContent>
                <HeroBadge>
                  <span>💈</span>
                  Atendente com IA + gestão para barbearias
                </HeroBadge>

                <HeroTitle>
                  Sua barbearia lotada.
                  <br />
                  <span>A IA atende o WhatsApp por você.</span>
                </HeroTitle>

                <HeroSubtitle>
                  Atendente virtual com IA que responde e agenda pelo WhatsApp,
                  mensagens automáticas para seus clientes e gestão completa do
                  negócio em um só sistema.
                </HeroSubtitle>

                <HeroChecklist>
                  <HeroChecklistItem>
                    <CheckCircleIcon />
                    <span>
                      <strong>10 dias de teste grátis</strong> sem pegadinhas
                    </span>
                  </HeroChecklistItem>
                  <HeroChecklistItem>
                    <CheckCircleIcon />
                    <span>
                      <strong>Sem cartão de crédito</strong> para começar
                    </span>
                  </HeroChecklistItem>
                  <HeroChecklistItem>
                    <CheckCircleIcon />
                    <span>
                      <strong>Atendente de IA</strong> agenda clientes 24h no WhatsApp
                    </span>
                  </HeroChecklistItem>
                </HeroChecklist>

                <HeroSocialProofStrip>
                  <div className="stars">★★★★★</div>
                  <span>
                    Nota <strong>4.9/5</strong> • Mais de <strong>60 mil</strong> agendamentos realizados
                  </span>
                </HeroSocialProofStrip>
              </HeroLeftContent>

              <div style={{ display: "flex", justifyContent: "center", width: "100%" }}>
                <BarbershopHeroForm />
              </div>
            </HeroGridContainer>

            <AuthorityStrip>
              <div>
                <strong>+R$3.000.000,00</strong>
                <span>Reais gerenciados</span>
              </div>
              <div>
                <strong>+60 mil</strong>
                <span>Agendamentos</span>
              </div>
              <div>
                <strong>4.9/5</strong>
                <span>Avaliação Média</span>
              </div>
            </AuthorityStrip>
          </HeroSection>

          {/* PILAR 1: ATENDENTE DE IA */}
          <WhatsAppSection id="atendente-ia">
            <div className="whatsapp-inner">
              <WhatsAppContent>
                <WhatsAppBadge>🤖 Atendente virtual com IA</WhatsAppBadge>
                <WhatsAppHeading>
                  Um atendente que responde e <span>agenda por você</span> no
                  WhatsApp
                </WhatsAppHeading>
                <WhatsAppDescription>
                  Seu cliente chama no WhatsApp, a IA mostra os serviços e
                  valores, verifica os horários livres de cada barbeiro e
                  confirma o agendamento. De dia, de noite e enquanto você
                  corta.
                </WhatsAppDescription>
                <WhatsAppFeatures>
                  <WhatsAppFeatureCard>
                    <div className="feature-icon">💬</div>
                    <div className="feature-title">Responde dúvidas</div>
                    <div className="feature-desc">Serviços, preços e horários na hora, sem você digitar.</div>
                  </WhatsAppFeatureCard>
                  <WhatsAppFeatureCard>
                    <div className="feature-icon">📅</div>
                    <div className="feature-title">Agenda sozinho</div>
                    <div className="feature-desc">Consulta a agenda real e confirma com o barbeiro escolhido.</div>
                  </WhatsAppFeatureCard>
                </WhatsAppFeatures>
                <WhatsAppCTA
                  href="/criar-conta"
                  onClick={(e) => {
                    e.preventDefault();
                    handleStartFree();
                  }}
                >
                  Testar grátis por 10 dias →
                </WhatsAppCTA>
              </WhatsAppContent>
              <WhatsAppMockupContainer>
                <AnimatedChat
                  title="Barbearia Gestão Boa 💈"
                  tag="IA"
                  messages={AI_CHAT}
                />
              </WhatsAppMockupContainer>
            </div>
          </WhatsAppSection>

          {/* PILAR 2: MENSAGENS AUTOMÁTICAS */}
          <WhatsAppSection id="whatsapp-automacao">
            <div className="whatsapp-inner">
              <WhatsAppMockupContainer style={{ order: 0 }}>
                <AnimatedChat
                  title="Barbearia Gestão Boa 💈"
                  tag="Automático"
                  messages={AUTO_CHAT}
                />
              </WhatsAppMockupContainer>
              <WhatsAppContent>
                <WhatsAppBadge>⚡ Mensagens automáticas</WhatsAppBadge>
                <WhatsAppHeading>
                  Lembretes e promoções <span>no piloto automático</span>
                </WhatsAppHeading>
                <WhatsAppDescription>
                  Lembrete de horário, feliz aniversário com cupom, aviso ao
                  barbeiro e convite de retorno para quem sumiu. Tudo enviado
                  pelo WhatsApp sem você pausar o corte.
                </WhatsAppDescription>
                <WhatsAppFeatures>
                  <WhatsAppFeatureCard>
                    <div className="feature-icon">⏰</div>
                    <div className="feature-title">Lembrete de Horário</div>
                    <div className="feature-desc">Cliente avisado antes do horário para evitar cadeira vazia.</div>
                  </WhatsAppFeatureCard>
                  <WhatsAppFeatureCard>
                    <div className="feature-icon">🎂</div>
                    <div className="feature-title">Feliz Aniversário</div>
                    <div className="feature-desc">Mensagem com cupom exclusivo no dia do cliente.</div>
                  </WhatsAppFeatureCard>
                  <WhatsAppFeatureCard>
                    <div className="feature-icon">📣</div>
                    <div className="feature-title">Aviso ao Barbeiro</div>
                    <div className="feature-desc">Barbeiro notificado a cada novo agendamento.</div>
                  </WhatsAppFeatureCard>
                  <WhatsAppFeatureCard>
                    <div className="feature-icon">🔄</div>
                    <div className="feature-title">Convite de Retorno</div>
                    <div className="feature-desc">Reativa clientes que não voltam há semanas.</div>
                  </WhatsAppFeatureCard>
                </WhatsAppFeatures>
              </WhatsAppContent>
            </div>
          </WhatsAppSection>


          {/* PILAR 3: GESTÃO */}
          <EssentialsSection id="beneficios">
            <SectionTitle>Gestão completa na palma da mão</SectionTitle>
            <SectionSubtitle>
              Agenda, financeiro, comissões e clientes em um só app. Você foca no que importa: o corte.
            </SectionSubtitle>

            <EssentialsGrid>
              <EssentialCard>
                <EssentialIcon>
                  <CalendarDaysIcon style={{ width: "28px" }} />
                </EssentialIcon>
                <EssentialTitle>Agenda Online 24h</EssentialTitle>
                <EssentialText>
                  Seus clientes agendam sozinhos pelo seu link personalizado, a
                  qualquer hora do dia ou da noite.
                </EssentialText>
              </EssentialCard>

              <EssentialCard>
                <EssentialIcon>
                  <ChatBubbleBottomCenterTextIcon style={{ width: "28px" }} />
                </EssentialIcon>
                <EssentialTitle>Lembretes WhatsApp</EssentialTitle>
                <EssentialText>
                  O sistema avisa seus clientes automaticamente. Reduza os furos
                  na agenda.
                </EssentialText>
              </EssentialCard>

              <EssentialCard>
                <EssentialIcon>
                  <CurrencyDollarIcon style={{ width: "28px" }} />
                </EssentialIcon>
                <EssentialTitle>Gestão Financeira</EssentialTitle>
                <EssentialText>
                  Saiba exatamente quanto faturou, suas despesas e o lucro
                  líquido do dia, semana ou mês.
                </EssentialText>
              </EssentialCard>

              <EssentialCard>
                <EssentialIcon>
                  <ChartBarIcon style={{ width: "28px" }} />
                </EssentialIcon>
                <EssentialTitle>Comissões Automáticas</EssentialTitle>
                <EssentialText>
                  Cálculo automático de comissões para sua equipe. Adeus
                  planilhas e contas no papel.
                </EssentialText>
              </EssentialCard>

              <EssentialCard>
                <EssentialIcon>
                  <HeartIcon style={{ width: "28px" }} />
                </EssentialIcon>
                <EssentialTitle>Fidelização de Clientes</EssentialTitle>
                <EssentialText>
                  Mantenha seus clientes voltando com programas de fidelidade e
                  acompanhamento de histórico completo.
                </EssentialText>
              </EssentialCard>

              <EssentialCard>
                <EssentialIcon>
                  <TicketIcon style={{ width: "28px" }} />
                </EssentialIcon>
                <EssentialTitle>Cupons Personalizados</EssentialTitle>
                <EssentialText>
                  Crie cupons de desconto exclusivos para atrair novos clientes
                  e aumentar suas vendas.
                </EssentialText>
              </EssentialCard>
            </EssentialsGrid>
          </EssentialsSection>

          {/* VIDEO DEMO SECTION */}
          <VideoSection>
            <VideoWrapper>
              <VideoContainer>
                <LazyVideo src="/video-app-leve.mp4" poster="/video-app-poster.jpg" />
              </VideoContainer>

              <VideoTextContent>
                <h2>Veja o App em Ação</h2>
                <p>
                  Um sistema completo, simples e intuitivo. Disponível onde você
                  precisar.
                </p>

                <PlatformBadges>
                  <PlatformBadge
                    href="https://play.google.com/store/apps/details?id=com.beasier"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <DevicePhoneMobileIcon />
                    Android
                  </PlatformBadge>
                  <PlatformBadge
                    href="https://apps.apple.com/br/app/gest%C3%A3o-boa/id6741593872"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <DevicePhoneMobileIcon />
                    iOS (iPhone/iPad)
                  </PlatformBadge>
                  <PlatformBadge
                    href="https://app.gestaoboa.com.br"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ComputerDesktopIcon />
                    Desktop (Web)
                  </PlatformBadge>
                </PlatformBadges>
              </VideoTextContent>
            </VideoWrapper>
          </VideoSection>

          {/* TESTIMONIALS */}
          <TestimonialsSection id="depoimentos">
            <ReviewsSummary>
              <div style={{ display: "flex" }}>
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} width={20} color="#f59e0b" />
                ))}
              </div>
              <span>4.9/5</span> de avaliação dos clientes
            </ReviewsSummary>
            <SectionTitle>Quem usa, cresce.</SectionTitle>

            <TestimonialGrid>
              <TestimonialCard>
                <p
                  style={{
                    fontStyle: "italic",
                    color: "#475569",
                    marginBottom: "1.5rem",
                  }}
                >
                  "Antes eu perdia uns 3, 4 clientes por semana porque esquecia
                  de confirmar. Agora o sistema manda lembrete sozinho. Meu
                  faturamento subiu!"
                </p>
                <div
                  style={{ display: "flex", alignItems: "center", gap: "1rem" }}
                >
                  <img
                    src="/leandro.png"
                    loading="lazy"
                    alt="Leandro"
                    style={{ width: 50, height: 50, borderRadius: "50%" }}
                  />
                  <div>
                    <strong style={{ display: "block", color: "#0f172a" }}>
                      Leandro Figueiredo
                    </strong>
                    <span style={{ fontSize: "0.9rem", color: "#64748b" }}>
                      Barbearia Duque
                    </span>
                  </div>
                </div>
              </TestimonialCard>

                          <TestimonialCard>
                <p
                  style={{
                    fontStyle: "italic",
                    color: "#475569",
                    marginBottom: "1.5rem",
                  }}
                >
                  "Fora de série! Eu te chamo, tu me responde. Tinha muito
                  receio, pois já contratei outros serviços e não tinha esse
                  retorno pra tirar minhas dúvidas. Tu responde, tira minhas
                  dúvidas, não faz corpo mole e me mostra tudo certinho. Cara,
                  tá show de bola!"
                </p>
                <div>
                  <strong style={{ display: "block", color: "#0f172a" }}>
                    Gustavo Fonseca
                  </strong>
                  <span style={{ fontSize: "0.9rem", color: "#64748b" }}>
                    Conceito Barbearia
                  </span>
                </div>
              </TestimonialCard>
</TestimonialGrid>
          </TestimonialsSection>

          {/* PRICING SECTION */}
          <PricingSection id="planos">
            <SectionTitle>Planos transparentes</SectionTitle>
            <SectionSubtitle>
              Escolha a melhor opção para o seu momento. Mude quando quiser.
            </SectionSubtitle>

            {/* Period Selector */}
            <PlanTypeSelector>
              {[
                { type: "Anual" as PlanPeriod, discount: "Mais Vantajoso" },
                {
                  type: "Semestral" as PlanPeriod,
                  discount: "Economia Semestral",
                },
                { type: "Mensal" as PlanPeriod },
              ].map((item) => (
                <PlanTypeButton
                  key={item.type}
                  $active={planPeriod === item.type}
                  onClick={() => setPlanPeriod(item.type)}
                >
                  <span>{item.type}</span>
                  {item.discount && (
                    <PlanTypeDiscount $active={planPeriod === item.type}>
                      {item.discount}
                    </PlanTypeDiscount>
                  )}
                </PlanTypeButton>
              ))}
            </PlanTypeSelector>

            <PricingGrid>
              {/* PLANO BÁSICO */}
              <PlanCard>
                <div>
                  <PlanName>Básico</PlanName>
                  <PlanUserLimit>1 Profissional</PlanUserLimit>
                  <PriceContainer>
                    {getPriceInfo("basico").hasDiscount && (
                      <OriginalPriceStrikethrough>
                        De R$ {getPriceInfo("basico").originalStr}/mês por
                      </OriginalPriceStrikethrough>
                    )}
                    <PlanPrice>
                      <span className="currency">R$</span>
                      {getPriceInfo("basico").monthlyStr}
                      <span className="period">/mês</span>
                    </PlanPrice>
                    <DailyPriceSmall>
                      (apenas R$ {getPriceInfo("basico").dailyStr} por dia)
                    </DailyPriceSmall>
                  </PriceContainer>
                  <PlanFeatures>
                    <li>
                      <CheckCircleIcon width={20} /> Agenda Online 24h
                    </li>
                    <li>
                      <CheckCircleIcon width={20} /> <strong>Atendente de IA no WhatsApp</strong>
                    </li>
                    <li>
                      <CheckCircleIcon width={20} /> Lembretes via WhatsApp
                    </li>
                    <li>
                      <CheckCircleIcon width={20} /> CRM com Histórico de
                      Clientes
                    </li>
                    <li>
                      <CheckCircleIcon width={20} /> Controle Financeiro
                    </li>
                    <li>
                      <CheckCircleIcon width={20} /> 1 Profissional
                    </li>
                  </PlanFeatures>
                </div>
                <Button
                  text="Começar Teste Grátis"
                  method={() => handleSelectPlan("basico")}
                  type="clean"
                  style={{
                    width: "100%",
                    border: "1px solid #334155",
                    color: "white",
                    padding: "1rem 1.5rem",
                    fontSize: "1rem",
                  }}
                />
              </PlanCard>

              {/* PLANO CRESCIMENTO */}
              <PlanCard $featured>
                <PlanBadge>MAIS POPULAR</PlanBadge>
                <div>
                  <PlanName>Crescimento</PlanName>
                  <PlanUserLimit>2-3 Profissionais</PlanUserLimit>
                  <PriceContainer>
                    {getPriceInfo("crescimento").hasDiscount && (
                      <OriginalPriceStrikethrough>
                        De R$ {getPriceInfo("crescimento").originalStr}/mês por
                      </OriginalPriceStrikethrough>
                    )}
                    <PlanPrice>
                      <span className="currency">R$</span>
                      {getPriceInfo("crescimento").monthlyStr}
                      <span className="period">/mês</span>
                    </PlanPrice>
                    <DailyPriceSmall>
                      (apenas R$ {getPriceInfo("crescimento").dailyStr} por dia)
                    </DailyPriceSmall>
                  </PriceContainer>
                  <PlanFeatures>
                    <li>
                      <CheckCircleIcon width={20} />{" "}
                      <strong>Tudo do Básico +</strong>
                    </li>
                    <li>
                      <CheckCircleIcon width={20} /> <strong>Atendente de IA no WhatsApp</strong>
                    </li>
                    <li>
                      <CheckCircleIcon width={20} /> 2 a 3 Profissionais
                    </li>
                    <li>
                      <CheckCircleIcon width={20} /> Comissões Automáticas
                    </li>
                    <li>
                      <CheckCircleIcon width={20} /> Gestão de Equipe
                    </li>
                    <li>
                      <CheckCircleIcon width={20} /> Relatórios de Desempenho
                    </li>
                  </PlanFeatures>
                </div>
                <Button
                  text="Começar Teste Grátis"
                  method={() => handleSelectPlan("crescimento")}
                  type="focused"
                  style={{
                    width: "100%",
                    padding: "1rem 1.5rem",
                    fontSize: "1rem",
                  }}
                />
              </PlanCard>

              {/* PLANO EMPRESARIAL */}
              <PlanCard>
                <div>
                  <PlanName>Empresarial</PlanName>
                  <PlanUserLimit>4-6 Profissionais</PlanUserLimit>
                  <PriceContainer>
                    {getPriceInfo("empresarial").hasDiscount && (
                      <OriginalPriceStrikethrough>
                        De R$ {getPriceInfo("empresarial").originalStr}/mês por
                      </OriginalPriceStrikethrough>
                    )}
                    <PlanPrice>
                      <span className="currency">R$</span>
                      {getPriceInfo("empresarial").monthlyStr}
                      <span className="period">/mês</span>
                    </PlanPrice>
                    <DailyPriceSmall>
                      (apenas R$ {getPriceInfo("empresarial").dailyStr} por dia)
                    </DailyPriceSmall>
                  </PriceContainer>
                  <PlanFeatures>
                    <li>
                      <CheckCircleIcon width={20} />{" "}
                      <strong>Tudo do Crescimento +</strong>
                    </li>
                    <li>
                      <CheckCircleIcon width={20} /> <strong>Atendente de IA no WhatsApp</strong>
                    </li>
                    <li>
                      <CheckCircleIcon width={20} /> 4 a 6 Profissionais
                    </li>
                    <li>
                      <CheckCircleIcon width={20} /> Gestão Completa de Equipe
                    </li>
                    <li>
                      <CheckCircleIcon width={20} /> Relatórios Avançados
                    </li>
                    <li>
                      <CheckCircleIcon width={20} /> Suporte Prioritário
                    </li>
                  </PlanFeatures>
                </div>
                <Button
                  text="Começar Teste Grátis"
                  method={() => handleSelectPlan("empresarial")}
                  type="clean"
                  style={{
                    width: "100%",
                    border: "1px solid #334155",
                    color: "white",
                    padding: "1rem 1.5rem",
                    fontSize: "1rem",
                  }}
                />
              </PlanCard>

              {/* PLANO ILIMITADO */}
              <PlanCard>
                <div>
                  <PlanName>Ilimitado</PlanName>
                  <PlanUserLimit>Profissionais Ilimitados</PlanUserLimit>
                  <PriceContainer>
                    {getPriceInfo("ilimitado").hasDiscount && (
                      <OriginalPriceStrikethrough>
                        De R$ {getPriceInfo("ilimitado").originalStr}/mês por
                      </OriginalPriceStrikethrough>
                    )}
                    <PlanPrice>
                      <span className="currency">R$</span>
                      {getPriceInfo("ilimitado").monthlyStr}
                      <span className="period">/mês</span>
                    </PlanPrice>
                    <DailyPriceSmall>
                      (apenas R$ {getPriceInfo("ilimitado").dailyStr} por dia)
                    </DailyPriceSmall>
                  </PriceContainer>
                  <PlanFeatures>
                    <li>
                      <CheckCircleIcon width={20} />{" "}
                      <strong>Tudo do Empresarial +</strong>
                    </li>
                    <li>
                      <CheckCircleIcon width={20} /> <strong>Atendente de IA no WhatsApp</strong>
                    </li>
                    <li>
                      <CheckCircleIcon width={20} /> Profissionais Ilimitados
                    </li>
                    <li>
                      <CheckCircleIcon width={20} /> Gestão de Múltiplas
                      Cadeiras
                    </li>
                    <li>
                      <CheckCircleIcon width={20} /> Relatórios Personalizados
                    </li>
                    <li>
                      <CheckCircleIcon width={20} /> Atendimento & Suporte VIP
                    </li>
                  </PlanFeatures>
                </div>
                <Button
                  text="Começar Teste Grátis"
                  method={() => handleSelectPlan("ilimitado")}
                  type="clean"
                  style={{
                    width: "100%",
                    border: "1px solid #334155",
                    color: "white",
                    padding: "1rem 1.5rem",
                    fontSize: "1rem",
                  }}
                />
              </PlanCard>
            </PricingGrid>
          </PricingSection>

          {/* FAQ */}
          <EssentialsSection id="duvidas">
            <SectionTitle>Perguntas frequentes</SectionTitle>
            <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "left" }}>
              {FAQ_ITEMS.map((item) => (
                <details
                  key={item.q}
                  style={{
                    background: "#ffffff",
                    border: "1px solid #e2e8f0",
                    borderRadius: 12,
                    padding: "1rem 1.25rem",
                    marginBottom: "0.75rem",
                  }}
                >
                  <summary
                    style={{
                      cursor: "pointer",
                      fontWeight: 700,
                      color: "#0f172a",
                    }}
                  >
                    {item.q}
                  </summary>
                  <p style={{ color: "#475569", marginTop: "0.75rem" }}>
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </EssentialsSection>


          {/* FINAL CTA */}
          <FinalCTASection>
            <h2>Comece a transformar sua barbearia hoje.</h2>
            <p>Teste gratuito de 10 dias. Sem compromisso.</p>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <Button
                text="Criar Minha Conta Grátis"
                method={handleStartFree}
                type="focused"
                style={{ padding: "1.25rem 3rem", fontSize: "1.2em" }}
              />
            </div>
          </FinalCTASection>
        </Content>
      </Container>

      <Footer />
    </>
  );
};

export default Barbershop;
