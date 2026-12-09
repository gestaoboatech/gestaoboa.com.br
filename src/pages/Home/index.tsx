/* eslint-disable no-irregular-whitespace */
import emailjs from "@emailjs/browser";
import { FormHandles, SubmitHandler } from "@unform/core";
import { Form } from "@unform/web";
import { FunctionComponent, Suspense, lazy, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import ScrollSpy from "react-ui-scrollspy";
import * as yup from "yup";
import Button from "../../components/Button";
import CustomInput from "../../components/CustomInput";
import CustomTextarea from "../../components/CustomTextArea";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import LazyVideo from "../../components/LazyVideo";
import { CanvasErrorBoundary } from "../../components/CanvasErrorBoundary";

const HeroDepthCanvas = lazy(() => import("../../components/HeroDepthCanvas"));
import { UnformErrors } from "../../interfaces/interfaces";
import { FB_PIXEL } from "../../utils/pixel";

import { Helmet } from "react-helmet-async";
import {
  Banner,
  HeroBadge,
  PlansCTA,
  ContactContainer,
  ContactInfo,
  ContactTitle,
  ContactSocial,
  ContactFormColumn,
  ContactFormBox,
  FormGroup,
  FormInputWrapper,
  FormLabel,
  FormButtonWrapper,
  Container,
  FAQ,
  Grid,
  InstagramSection,
  Segments,
  Solutions,
  VideoContainer,
  WhatsAppSection,
  WhatsAppContent,
  WhatsAppBadge,
  WhatsAppHeading,
  WhatsAppDescription,
  WhatsAppCounter,
  WhatsAppFeatures,
  WhatsAppFeatureCard,
  WhatsAppCTA,
  WhatsAppMockupContainer,
  WAChatMockup,
  WAChatHeader,
  WAChatBody,
  WABubble,
} from "./styles";

// Import the carousel styles
import "./performance.css";

const Home: FunctionComponent = () => {
  const navigate = useNavigate();
  const formRef = useRef<FormHandles>(null);
  const viewedSections = useRef(new Set<string>());
  const showcaseRef = useRef<HTMLDivElement>(null);
  const [showDesktop3D, setShowDesktop3D] = useState(false);

  useEffect(() => {
    const isDesktop = window.innerWidth >= 960;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isDesktop && !reducedMotion) {
      setShowDesktop3D(true);
    }
  }, []);

  const handleShowcaseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!showDesktop3D || !showcaseRef.current) return;
    const rect = showcaseRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    showcaseRef.current.style.transform = `perspective(1200px) rotateX(${(-ny * 5).toFixed(2)}deg) rotateY(${(nx * 6).toFixed(2)}deg)`;
  };

  const handleShowcaseLeave = () => {
    if (!showcaseRef.current) return;
    showcaseRef.current.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg)";
  };

  // Estado do carrossel
  const [currentSegmentIndex, setCurrentSegmentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(1);

  // Atualizar itens por página baseado no tamanho da tela
  useEffect(() => {
    const updateItemsPerPage = () => {
      if (window.innerWidth >= 1200) {
        setItemsPerPage(3);
      } else if (window.innerWidth >= 768) {
        setItemsPerPage(2);
      } else {
        setItemsPerPage(1);
      }
    };

    updateItemsPerPage();
    window.addEventListener("resize", updateItemsPerPage);
    return () => window.removeEventListener("resize", updateItemsPerPage);
  }, []);

  // Dados dos segmentos
  const segments = [
    {
      image:
        "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400&h=300&fit=crop&crop=center",
      alt: "Barbearia",
      title: "Barbearia",
      description:
        "Você vai liberar tempo na sua rotina para vender mais com um sistema para agendamentos para barbearia, gerenciamento de equipe, controle de estoque, lembretes antes do agendamento para fidelizar os seus clientes e app para barbeiros.",
      features: [
        "Controle de agenda online",
        "App para profissionais",
        "Lembrete para clientes no whatsApp",
      ],
      link: "/barbearia",
      linkText: "Soluções para barbearias",
    },
    {
      image:
        "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=400&h=300&fit=crop&crop=center",
      alt: "Salão de beleza",
      title: "Salão de beleza",
      description:
        "Seja qual for o tamanho do seu salão de beleza, tenha total controle dos agendamentos, gerencie seus profissionais, fidelize seus clientes e ganhe tempo automatizando a sua gestão.",
      features: [
        "Controle de agenda online",
        "Cálculo e pagamento de comissões",
        "Fluxo de caixa",
      ],
      link: "/salao-estetica",
      linkText: "Soluções para salões de beleza",
    },
    {
      image:
        "https://images.unsplash.com/photo-1616391182219-e080b4d1043a?w=400&h=300&fit=crop&crop=center",
      alt: "Clínica de Estética",
      title: "Clínica de Estética",
      description:
        "Faça a gestão dos seus profissionais e atraia mais clientes para a sua clínica de estética com ferramentas de comunicação e marketing exclusivas, criação de pacotes.",
      features: [
        "Gestão de pacotes",
        "Histórico de clientes",
        "Controle de estoque",
      ],
      link: "/salao-estetica",
      linkText: "Soluções para clínicas de estética",
    },
    {
      image:
        "https://images.unsplash.com/photo-1559599101-f09722fb4948?w=400&h=300&fit=crop&crop=center",
      alt: "Profissionais Autônomos",
      title: "Profissionais Autônomos",
      description:
        "Organize sua agenda, fidelize clientes e profissionalize seu atendimento com ferramentas especializadas para profissionais autônomos da área de beleza e bem-estar.",
      features: [
        "Agenda personalizada",
        "Gestão financeira",
        "Marketing digital",
      ],
      link: "/solucao",
      linkText: "Conhecer Soluções",
    },
  ];

  const handleSolucaoNavigation = (
    e: React.MouseEvent<HTMLAnchorElement>,
    hash: string
  ) => {
    e.preventDefault();
    navigate(`/solucao${hash}`);
  };

  // Funções do carrossel
  const nextSegment = () => {
    setCurrentSegmentIndex((prevIndex) => {
      const maxIndex = segments.length - itemsPerPage;
      return prevIndex >= maxIndex ? 0 : prevIndex + 1;
    });
  };

  const prevSegment = () => {
    setCurrentSegmentIndex((prevIndex) => {
      const maxIndex = segments.length - itemsPerPage;
      return prevIndex === 0 ? maxIndex : prevIndex - 1;
    });
  };

  const handleNextSegment = () => {
    nextSegment();
  };

  const goToSegment = (index: number) => {
    const maxIndex = segments.length - itemsPerPage;
    setCurrentSegmentIndex(Math.min(index, maxIndex));
  };

  // Função para obter os itens visíveis
  const getVisibleSegments = () => {
    const endIndex = Math.min(
      currentSegmentIndex + itemsPerPage,
      segments.length
    );
    return segments.slice(currentSegmentIndex, endIndex);
  };

  // Rastreia visualização da página quando o componente é montado
  useEffect(() => {
    FB_PIXEL.pageView();

    // Rastrear visualização de conteúdo importante quando a página carrega
    FB_PIXEL.trackCustomEvent("ViewHomePage", {
      page_type: "home",
      content_category: "landing_page",
    });

    // Configurar rastreamento de scrolls para seções importantes
    const handleScroll = () => {
      const sections = ["solution", "contact", "demonstration"];
      sections.forEach((section) => {
        const element = document.getElementById(section);
        if (
          element &&
          isElementInViewport(element) &&
          !viewedSections.current.has(section)
        ) {
          viewedSections.current.add(section);
          FB_PIXEL.trackCustomEvent("ViewSection", {
            section_name: section,
            page: "home",
          });
        }
      });
    };

    const isElementInViewport = (el: Element) => {
      const rect = el.getBoundingClientRect();
      return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <=
          (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <=
          (window.innerWidth || document.documentElement.clientWidth)
      );
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSubmit: SubmitHandler<FormData> = async (data) => {
    formRef.current?.setErrors({});
    try {
      const schemaLogin = yup
        .object()
        .shape({
          name: yup.string().required("Informe o seu nome"),
          email: yup
            .string()
            .email("Email inválido")
            .required("Informe o seu email"),
          phone: yup.string().required("Informe o seu número de celular"),
          message: yup.string(),
        })
        .required();

      await schemaLogin.validate(data, { abortEarly: false });

      console.log("Passou tudo");

      const emailBody = {
        from_name: formRef.current?.getFieldValue("name"),
        email: formRef.current?.getFieldValue("email"),
        phone: formRef.current?.getFieldValue("phone"),
        message: formRef.current?.getFieldValue("message"),
      };

      emailjs
        .send(
          import.meta.env.VITE_EMAIL_JS_SERVICE_ID,
          import.meta.env.VITE_EMAIL_JS_TEMPLATE_ID,
          emailBody,
          import.meta.env.VITE_EMAIL_JS_PUBLIC_KEY
        )
        .then((res) => {
          if (res && res.status == 200) {
            // Rastreie o evento de lead após o envio bem-sucedido do formulário
            FB_PIXEL.trackLead({
              content_name: "Formulário de Contato",
              content_category: "contato",
              value: 1,
            });

            formRef.current?.clearField("name");
            formRef.current?.clearField("email");
            formRef.current?.clearField("phone");
            formRef.current?.clearField("message");
          }
        });
    } catch (err) {
      const validationErrors: UnformErrors = {};
      if (err instanceof yup.ValidationError) {
        err.inner.forEach((error) => {
          if (error.path) validationErrors[error.path] = error.message;
        });
        formRef.current?.setErrors(validationErrors);
        console.log("validationErrors ", validationErrors);
      }
    }
  };

  // Funções para rastreamento de eventos do Facebook Pixel
  const trackAppDownload = (platform: string) => {
    FB_PIXEL.trackCustomEvent("AppDownloadClick", { platform });
  };

  const trackDemonstrationClick = () => {
    FB_PIXEL.trackStartTrial({
      content_name: "Demonstração",
      content_category: "demonstração",
    });
  };

  return (
    <ScrollSpy>
      <Container>
        <Helmet>
          <title>
            Gestão Boa - Sistema de Gestão completo | Aumente suas Vendas
          </title>
          <meta
            name="description"
            content="Sistema de Gestão completo com automação de WhatsApp: chatbot inteligente, lembretes automáticos, mensagens de aniversário, agendamentos, controle financeiro e CRM. +25.000 mensagens WhatsApp enviadas. Teste grátis por 10 dias!"
          />
          <meta
            name="keywords"
            content="sistema de gestão, software de gestão, CRM, controle financeiro, agendamento online, gestão de estoque, comissões, gestão de clientes, ERP, sistema para pequenas e micros empresas, automação whatsapp, chatbot whatsapp, lembrete whatsapp, mensagem automática whatsapp"
          />
          <meta name="author" content="Gestão Boa" />
          <meta name="robots" content="index, follow" />
          <link rel="canonical" href="https://gestaoboa.com.br/" />

          {/* Open Graph Meta Tags */}
          <meta property="og:type" content="website" />
          <meta
            property="og:title"
            content="Gestão Boa - Sistema de Gestão completo"
          />
          <meta
            property="og:description"
            content="Sistema de Gestão completo: agendamentos, controle financeiro, CRM, estoque e comissões. Teste grátis por 10 dias!"
          />
          <meta property="og:url" content="https://gestaoboa.com.br/" />
          <meta property="og:site_name" content="Gestão Boa" />
          <meta
            property="og:image"
            content="https://gestaoboa.com.br/cellphone.png"
          />
          <meta property="og:image:width" content="1200" />
          <meta property="og:image:height" content="630" />
          <meta property="og:image:alt" content="Gestão Boa - App de gestão" />
          <meta property="og:locale" content="pt_BR" />

          {/* Twitter Card Meta Tags */}
          <meta name="twitter:card" content="summary_large_image" />
          <meta
            name="twitter:title"
            content="Gestão Boa - Sistema de Gestão completo"
          />
          <meta
            name="twitter:description"
            content="Sistema de Gestão completo: agendamentos, controle financeiro, CRM, estoque e comissões. Teste grátis por 10 dias!"
          />
          <meta
            name="twitter:image"
            content="https://gestaoboa.com.br/cellphone.png"
          />
          <meta name="twitter:image:alt" content="Gestão Boa - App de gestão" />

          {/* Additional SEO Meta Tags */}
          <meta name="theme-color" content="#007BFF" />
          <meta name="msapplication-TileColor" content="#007BFF" />
          <meta name="application-name" content="Gestão Boa" />
          <meta name="apple-mobile-web-app-title" content="Gestão Boa" />
          <meta name="apple-mobile-web-app-capable" content="yes" />
          <meta
            name="apple-mobile-web-app-status-bar-style"
            content="default"
          />

          {/* Schema.org structured data - Otimizado */}
          <script type="application/ld+json">
            {`{"@context":"https://schema.org","@type":"SoftwareApplication","name":"Gestão Boa","description":"Sistema de Gestão completo com agendamentos, controle financeiro, CRM, estoque e comissões","url":"https://gestaoboa.com.br","applicationCategory":"BusinessApplication","offers":{"@type":"Offer","price":"49.90","priceCurrency":"BRL"},"aggregateRating":{"@type":"AggregateRating","ratingValue":"4.8","reviewCount":"500"},"review":[{"@type":"Review","author":{"@type":"Person","name":"Marcela","jobTitle":"Proprietária do Studio Marcela Hair","image":"https://gestaoboa.com.br/Marcela.jpeg"},"reviewRating":{"@type":"Rating","ratingValue":"5","bestRating":"5"},"reviewBody":"O sistema mudou completamente a organização do meu salão. Minhas clientes adoram agendar online pelo link e eu não preciso mais ficar atendendo WhatsApp o dia inteiro. Recomendo muito!"},{"@type":"Review","author":{"@type":"Person","name":"Pedro Arthur","jobTitle":"Proprietário da Prime Barbershop","image":"https://gestaoboa.com.br/PedroArthur.jpg"},"reviewRating":{"@type":"Rating","ratingValue":"5","bestRating":"5"},"reviewBody":"O app da gestão boa vem me ajudando muito desde o primeiro dia, consigo saber com exatidão quantos clientes eu tenho e atendo, faturamento, venda de produtos, etc."},{"@type":"Review","author":{"@type":"Person","name":"Gustavo Fonseca","jobTitle":"Barbeiro"},"reviewRating":{"@type":"Rating","ratingValue":"5","bestRating":"5"},"reviewBody":"Fora de série, fora de série mesmo! Eu te chamo, tu me responde. Tinha muito receio, pois já contratei outros serviços e não tinha esse retorno pra tirar minhas dúvidas. Tu responde, tira minhas dúvidas, não faz corpo mole, e me mostra tudo certinho. Cara, tá show de bola!"}]}`}
          </script>
        </Helmet>
        <Grid>
          <Header />

          {/* Hidden navigation links for Google sitelinks */}
          <nav className="seo-navigation" aria-label="Navegação principal">
            <ul>
              <li>
                <a
                  href="https://gestaoboa.com.br/"
                  title="Cresça com a gestão boa"
                >
                  Home - Cresça com a Gestão Boa
                </a>
              </li>
              <li>
                <a
                  href="https://gestaoboa.com.br/criar-conta"
                  title="Teste gratuito por 10 dias"
                >
                  Teste Gratuito
                </a>
              </li>
              <li>
                <a
                  href="https://gestaoboa.com.br/sobre"
                  title="Fale com especialista"
                >
                  Fale com Especialista
                </a>
              </li>
              <li>
                <a
                  href="https://gestaoboa.com.br/sobre"
                  title="Conheça nossa empresa e equipe"
                >
                  Conheça a Gestão Boa
                </a>
              </li>
              <li>
                <a
                  href="https://gestaoboa.com.br/solucao"
                  title="Funcionalidades e recursos completos"
                >
                  Soluções
                </a>
              </li>
            </ul>
          </nav>

          <Banner id="start">
            {showDesktop3D && (
              <CanvasErrorBoundary fallback={null}>
                <Suspense fallback={null}>
                  <HeroDepthCanvas theme="light" />
                </Suspense>
              </CanvasErrorBoundary>
            )}
            <div className="content">
              <a
                href="/criar-conta"
                className="badge-link"
                onClick={(e) => {
                  e.preventDefault();
                  navigate("/criar-conta");
                }}
              >
                <HeroBadge>
                  <span className="emoji">⚡️</span>
                  <span>Teste Grátis por 10 dias —</span>
                  <span className="highlight">Sem Cartão de Crédito</span>
                </HeroBadge>
              </a>
              <h1 className="title">Gestão inteligente para o seu negócio</h1>
              <div className="subtitle">
                Atendente virtual com IA que responde e agenda no WhatsApp,
                mensagens automáticas para seus clientes, controle financeiro e
                comissões em um só sistema.
              </div>

              <div className="buttons">
                <a
                  className="button button-link"
                  href="/criar-conta"
                  title="TESTAR GRÁTIS"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate("/criar-conta");
                  }}
                >
                  <Button
                    width="100%"
                    text="TESTAR GRÁTIS!"
                    method={() => {}}
                    type={"focused"}
                  />
                </a>
                <a
                  className="button button-link"
                  href="/solucao"
                  title="SAIBA MAIS"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate("/solucao");
                  }}
                >
                  <Button
                    width="99%"
                    text="SAIBA MAIS"
                    method={() => {}}
                    type={"unfocused"}
                  />
                </a>
              </div>
            </div>

            <div
              ref={showcaseRef}
              className="dual-showcase-container"
              onMouseMove={handleShowcaseMove}
              onMouseLeave={handleShowcaseLeave}
              style={{ transition: "transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)", willChange: "transform" }}
            >
              <div className="showcase-glow-flare" />
              
              {/* Moldura do Computador (Web) */}
              <div className="desktop-web-mockup">
                <div className="desktop-window-header">
                  <div className="window-dots">
                    <span className="dot red" />
                    <span className="dot yellow" />
                    <span className="dot green" />
                  </div>
                  <div className="window-address-bar">
                    <span className="lock-icon">🔒</span> app.gestaoboa.com.br
                  </div>
                  <div className="window-badge">
                    🤖 IA + WhatsApp 24h Ativos
                  </div>
                </div>
                <div className="desktop-screen">
                  <img
                    src="/web-agenda.png"
                    alt="Gestão Boa Sistema Web - Agenda sincronizada com Atendente de IA e WhatsApp Automático"
                    loading="eager"
                    width="1000"
                    height="580"
                  />
                </div>
              </div>

              {/* Moldura do Celular (App Mobile) */}
              <div className="mobile-app-mockup">
                <div className="phone-top-speaker">
                  <span className="speaker-bar" />
                  <span className="camera-lens" />
                </div>
                <div className="phone-screen">
                  <img
                    src="/alerta.png"
                    alt="Notificação automática no WhatsApp enviada pelo Gestão Boa"
                    loading="eager"
                    width="461"
                    height="931"
                  />
                </div>
              </div>
            </div>
          </Banner>

          <Solutions id="solution">
            <div className="metrics-section">
              <h2 className="metrics-title">Números que falam por si</h2>
              <p className="metrics-subtitle">
                Empresas já transformaram sua gestão com a Gestão Boa
              </p>

              <div className="metrics-grid">
                <div className="metric-card">
                  <div className="metric-icon">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#0077b6"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                      <circle cx="9" cy="7" r="4"></circle>
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                      <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                    </svg>
                  </div>
                  <div className="metric-value">+100</div>
                  <div className="metric-label">Profissionais cadastrados</div>
                  <div className="metric-description">
                    Confiam na nossa plataforma
                  </div>
                </div>

                <div className="metric-card">
                  <div className="metric-icon">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#0077b6"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect
                        x="3"
                        y="4"
                        width="18"
                        height="18"
                        rx="2"
                        ry="2"
                      ></rect>
                      <line x1="16" y1="2" x2="16" y2="6"></line>
                      <line x1="8" y1="2" x2="8" y2="6"></line>
                      <line x1="3" y1="10" x2="21" y2="10"></line>
                    </svg>
                  </div>
                  <div className="metric-value">+35.000</div>
                  <div className="metric-label">Agendamentos</div>
                  <div className="metric-description">
                    Realizados com sucesso
                  </div>
                </div>

                <div className="metric-card">
                  <div className="metric-icon">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#0077b6"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="12" y1="1" x2="12" y2="23"></line>
                      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                    </svg>
                  </div>
                  <div className="metric-value">+R$ 3.000.000</div>
                  <div className="metric-label">Gerenciados</div>
                  <div className="metric-description">Através do app</div>
                </div>

                <div className="metric-card">
                  <div className="metric-icon">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#25d366"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                    </svg>
                  </div>
                  <div className="metric-value">+25.000</div>
                  <div className="metric-label">Mensagens WhatsApp</div>
                  <div className="metric-description">
                    Enviadas automaticamente
                  </div>
                </div>

              </div>
            </div>

          </Solutions>

          {/* ===== WHATSAPP HERO SECTION ===== */}
          <WhatsAppSection id="whatsapp-automacao">
            <div className="whatsapp-inner">
              <WhatsAppContent>
                <WhatsAppBadge>🤖 IA + Automação no WhatsApp</WhatsAppBadge>
                <WhatsAppHeading>
                  Seu negócio no <span>piloto automático</span> pelo WhatsApp
                </WhatsAppHeading>
                <WhatsAppDescription>
                  O Gestão Boa conta com atendente virtual com IA que responde seus
                  clientes e agenda horários no WhatsApp, além de enviar lembretes,
                  feliz aniversário com cupom, aviso ao profissional e convite de
                  retorno. Tudo sem você precisar digitar uma única mensagem.
                </WhatsAppDescription>

                <WhatsAppCounter>
                  <div className="counter-number">+25.000</div>
                  <div className="counter-label">
                    mensagens WhatsApp<br />enviadas automaticamente
                  </div>
                </WhatsAppCounter>

                <WhatsAppFeatures>
                  <WhatsAppFeatureCard>
                    <div className="feature-icon">⏰</div>
                    <div className="feature-title">Lembrete de Agendamento</div>
                    <div className="feature-desc">Cliente lembrado 1 dia antes. Evite faltas e horários vazios.</div>
                  </WhatsAppFeatureCard>
                  <WhatsAppFeatureCard>
                    <div className="feature-icon">🎂</div>
                    <div className="feature-title">Feliz Aniversário</div>
                    <div className="feature-desc">Mensagem automática com cupom de desconto personalizado.</div>
                  </WhatsAppFeatureCard>
                  <WhatsAppFeatureCard>
                    <div className="feature-icon">📣</div>
                    <div className="feature-title">Aviso ao Profissional</div>
                    <div className="feature-desc">Funcionário notificado na hora que um cliente agenda pelo site.</div>
                  </WhatsAppFeatureCard>
                  <WhatsAppFeatureCard>
                    <div className="feature-icon">🔄</div>
                    <div className="feature-title">Convite de Retorno</div>
                    <div className="feature-desc">Re-engaje clientes que não visitam há tempo automaticamente.</div>
                  </WhatsAppFeatureCard>
                </WhatsAppFeatures>

                <WhatsAppCTA
                  href="/criar-conta"
                  title="Quero automatizar meu WhatsApp"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate("/criar-conta");
                  }}
                >
                  Quero automatizar meu WhatsApp →
                </WhatsAppCTA>
              </WhatsAppContent>

              <WhatsAppMockupContainer>
                <WAChatMockup>
                  <div className="phone-notch" />
                  <div className="phone-screen">
                    <WAChatHeader>
                      <div className="avatar">GB</div>
                      <div className="info">
                        <strong>Gestão Boa Bot 🤖</strong>
                        <span>• Online agora</span>
                      </div>
                      <span className="bot-tag">Automático</span>
                    </WAChatHeader>

                    <WAChatBody>
                      {/* Bubble 1: Lembrete de Agendamento */}
                      <WABubble>
                        <span className="bubble-badge">⏰ Lembrete de Horário</span>
                        <div>
                          Olá, <strong>Mariana</strong>! 💇‍♀️ Passando para lembrar do seu horário de{" "}
                          <strong>Corte & Hidratação</strong> amanhã às <strong>14:30</strong> com o Bruno.
                        </div>
                        <div className="time">
                          10:30
                          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                        </div>
                      </WABubble>

                      {/* Bubble 3: Feliz Aniversário */}
                      <WABubble>
                        <span
                          className="bubble-badge"
                          style={{
                            background: "#fce7f3",
                            color: "#be185d",
                          }}
                        >
                          🎂 Feliz Aniversário!
                        </span>
                        <div>
                          🎉 Parabéns, <strong>Mariana</strong>! Toda a equipe deseja um dia incrível!
                          Preparamos um presente: use o cupom <strong>NIVER15</strong> e ganhe{" "}
                          <strong>15% OFF</strong> no seu próximo procedimento! 🎁✨
                        </div>
                        <div className="time">
                          09:00
                          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                        </div>
                      </WABubble>

                      {/* Bubble 4: Aviso ao Profissional */}
                      <WABubble>
                        <span
                          className="bubble-badge"
                          style={{
                            background: "#fef3c7",
                            color: "#b45309",
                          }}
                        >
                          📣 Novo Agendamento!
                        </span>
                        <div>
                          Ei <strong>Bruno</strong>! 🙌 Novo agendamento confirmado: <strong>Mariana Silva</strong>{" "}
                          — <strong>Corte & Hidratação</strong> amanhã às <strong>14:30</strong>.
                        </div>
                        <div className="time">
                          10:33
                          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                        </div>
                      </WABubble>
                    </WAChatBody>
                  </div>
                </WAChatMockup>
              </WhatsAppMockupContainer>
            </div>
          </WhatsAppSection>

          {/* Segments Section */}
          <Segments id="segments">
            <h2 className="section-title">Segmentos que Atendemos</h2>
            <p className="section-subtitle">
              Oferecemos soluções especializadas para diferentes tipos de
              negócios de beleza e bem-estar
            </p>

            <div className="carousel-container">
              {/* Botão anterior */}
              <button
                className="carousel-btn carousel-btn-prev"
                onClick={prevSegment}
                aria-label="Segmento anterior"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
              </button>

              {/* Container dos cards visíveis */}
              <div className="carousel-track">
                {getVisibleSegments().map((segment, index) => (
                  <div
                    key={currentSegmentIndex + index}
                    className="carousel-card"
                  >
                    <img
                      src={segment.image}
                      alt={segment.alt}
                      className="segment-image"
                      loading="lazy"
                      decoding="async"
                    />
                    <h3 className="segment-title">{segment.title}</h3>
                    <p className="segment-description">{segment.description}</p>
                    <ul className="segment-features">
                      {segment.features.map((feature, featureIndex) => (
                        <li key={featureIndex}>{feature}</li>
                      ))}
                    </ul>
                    <a
                      href={segment.link}
                      className="segment-link"
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(segment.link);
                      }}
                    >
                      {segment.linkText}
                    </a>
                  </div>
                ))}
              </div>

              {/* Botão próximo */}
              <button
                className="carousel-btn carousel-btn-next"
                onClick={handleNextSegment}
                aria-label="Próximo segmento"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
              </button>
            </div>

            {/* Indicadores de posição */}
            <div className="carousel-indicators">
              {Array.from(
                { length: Math.ceil(segments.length / itemsPerPage) },
                (_, pageIndex) => (
                  <button
                    key={pageIndex}
                    className={`carousel-indicator ${
                      Math.floor(currentSegmentIndex / itemsPerPage) ===
                      pageIndex
                        ? "active"
                        : ""
                    }`}
                    onClick={() => goToSegment(pageIndex * itemsPerPage)}
                    aria-label={`Ir para página ${pageIndex + 1}`}
                  />
                )
              )}
            </div>
          </Segments>

          <Solutions>
            {/* Benefícios / Soluções */}
            <div className="benefits-section">
              <h2 className="benefits-title">
                Como a Gestão Boa pode turbinar o seu negócio?
              </h2>
              <div className="benefits">
                <div className="benefit">
                  <div className="benefit-icon">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#0077b6"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect
                        x="3"
                        y="4"
                        width="18"
                        height="18"
                        rx="2"
                        ry="2"
                      ></rect>
                      <line x1="16" y1="2" x2="16" y2="6"></line>
                      <line x1="8" y1="2" x2="8" y2="6"></line>
                      <line x1="3" y1="10" x2="21" y2="10"></line>
                    </svg>
                  </div>
                  <div className="benefit-content">
                    <h3 className="benefit-title">Agenda Simplificada</h3>
                    <p className="benefit-description">
                      Mantenha seus compromissos sempre à mão. Sistema intuitivo
                      de agendamento com notificações automáticas.
                    </p>
                    <a
                      href="/solucao#agenda"
                      className="benefit-link"
                      onClick={(e) => handleSolucaoNavigation(e, "#agenda")}
                    >
                      Saiba mais →
                    </a>
                  </div>
                </div>

                <div className="benefit">
                  <div className="benefit-icon">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#0077b6"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                      <line x1="3" y1="6" x2="21" y2="6"></line>
                      <path d="M16 10a4 4 0 0 1-8 0"></path>
                    </svg>
                  </div>
                  <div className="benefit-content">
                    <h3 className="benefit-title">Gerenciamento de Produtos</h3>
                    <p className="benefit-description">
                      Controle completo do estoque com análise detalhada de
                      vendas e giro de produtos.
                    </p>
                    <a
                      href="/solucao#produtos"
                      className="benefit-link"
                      onClick={(e) => handleSolucaoNavigation(e, "#produtos")}
                    >
                      Saiba mais →
                    </a>
                  </div>
                </div>

                <div className="benefit">
                  <div className="benefit-icon">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#0077b6"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="12" y1="1" x2="12" y2="23"></line>
                      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                    </svg>
                  </div>
                  <div className="benefit-content">
                    <h3 className="benefit-title">Controle Financeiro</h3>
                    <p className="benefit-description">
                      Gestão completa de entradas e saídas com relatórios
                      detalhados por método de pagamento.
                    </p>
                    <a
                      href="/solucao#financeiro"
                      className="benefit-link"
                      onClick={(e) => handleSolucaoNavigation(e, "#financeiro")}
                    >
                      Saiba mais →
                    </a>
                  </div>
                </div>

                <div className="benefit">
                  <div className="benefit-icon">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#0077b6"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="18" y1="20" x2="18" y2="10"></line>
                      <line x1="12" y1="20" x2="12" y2="4"></line>
                      <line x1="6" y1="20" x2="6" y2="14"></line>
                    </svg>
                  </div>
                  <div className="benefit-content">
                    <h3 className="benefit-title">Análises Detalhadas</h3>
                    <p className="benefit-description">
                      Dashboard completo com métricas em tempo real para
                      decisões baseadas em dados.
                    </p>
                    <a
                      href="/solucao#analytics"
                      className="benefit-link"
                      onClick={(e) => handleSolucaoNavigation(e, "#analytics")}
                    >
                      Saiba mais →
                    </a>
                  </div>
                </div>

                <div className="benefit">
                  <div className="benefit-icon">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#0077b6"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                    </svg>
                  </div>
                  <div className="benefit-content">
                    <h3 className="benefit-title">Fidelização de Clientes</h3>
                    <p className="benefit-description">
                      Automatize mensagens personalizadas e construa
                      relacionamentos duradouros.
                    </p>
                    <a
                      href="/solucao#clientes"
                      className="benefit-link"
                      onClick={(e) => handleSolucaoNavigation(e, "#clientes")}
                    >
                      Saiba mais →
                    </a>
                  </div>
                </div>

                <div className="benefit">
                  <div className="benefit-icon">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#0077b6"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                      <circle cx="9" cy="7" r="4"></circle>
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                      <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                    </svg>
                  </div>
                  <div className="benefit-content">
                    <h3 className="benefit-title">Gestão de Comissões</h3>
                    <p className="benefit-description">
                      Calcule automaticamente comissões de equipe com total
                      transparência e precisão.
                    </p>
                    <a
                      href="/solucao#comissoes"
                      className="benefit-link"
                      onClick={(e) => handleSolucaoNavigation(e, "#comissoes")}
                    >
                      Saiba mais →
                    </a>
                  </div>
                </div>

                <div className="benefit">
                  <div className="benefit-icon">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#0077b6"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                    </svg>
                  </div>
                  <div className="benefit-content">
                    <h3 className="benefit-title">Automação WhatsApp Completa</h3>
                    <p className="benefit-description">
                      Lembretes de agendamento, feliz aniversário com cupom,
                      aviso ao profissional e convite de retorno — tudo 100%
                      automático pelo WhatsApp. +25.000 mensagens já enviadas.
                    </p>
                    <a
                      href="#whatsapp-automacao"
                      className="benefit-link"
                      onClick={(e) => {
                        e.preventDefault();
                        const el = document.getElementById("whatsapp-automacao");
                        if (el) el.scrollIntoView({ behavior: "smooth" });
                      }}
                    >
                      Saiba mais →
                    </a>
                  </div>
                </div>

                <div className="benefit">
                  <div className="benefit-icon">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#0077b6"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
                    </svg>
                  </div>
                  <div className="benefit-content">
                    <h3 className="benefit-title">Link Personalizado</h3>
                    <p className="benefit-description">
                      Seu link exclusivo para clientes agendarem 24h.
                      Compartilhe no Instagram e WhatsApp.
                    </p>
                    <a
                      href="/solucao#link-agendamentos"
                      className="benefit-link"
                      onClick={(e) => handleSolucaoNavigation(e, "#link-agendamentos")}
                    >
                      Saiba mais →
                    </a>
                  </div>
                </div>

                <div className="benefit">
                  <div className="benefit-icon">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#0077b6"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"></path>
                      <path d="M3 5v14a2 2 0 0 0 2 2h16v-5"></path>
                      <path d="M18 12a2 2 0 0 0 0 4h4v-4Z"></path>
                    </svg>
                  </div>
                  <div className="benefit-content">
                    <h3 className="benefit-title">Gestão de Assinaturas</h3>
                    <p className="benefit-description">
                      Controle de mensalidades e pacotes com cobrança recorrente
                      e acompanhamento de uso.
                    </p>
                    <a
                      href="/solucao#clientes"
                      className="benefit-link"
                      onClick={(e) => handleSolucaoNavigation(e, "#clientes")}
                    >
                      Saiba mais →
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Botão Experimente gratuitamente */}
            <div className="try-free-button-container">
              <a
                className="try-free-button"
                href="/criar-conta"
                title="EXPERIMENTE GRATUITAMENTE"
                onClick={(e) => {
                  e.preventDefault();
                  navigate("/criar-conta");
                }}
              >
                <Button
                  width="100%"
                  text="EXPERIMENTE GRATUITAMENTE"
                  method={() => {}}
                  type={"focused"}
                />
              </a>
            </div>

            <div className="testimonies">
              <div className="heading">
                Empreendedores de sucesso já contam com nossa solução: organize,
                cresça e fidelize seus clientes!
              </div>
              <div className="card featured-testimonial">
                <video
                  controls
                  preload="metadata"
                  playsInline
                  poster="/leandro-thumbnail.jpg"
                  onPlay={() =>
                    FB_PIXEL.trackCustomEvent("VideoPlay", {
                      video: "depoimentoLeandro",
                      type: "testimonial",
                    })
                  }
                  onPause={() =>
                    FB_PIXEL.trackCustomEvent("VideoPause", {
                      video: "depoimentoLeandro",
                      type: "testimonial",
                    })
                  }
                >
                  <source src="/depoimentoLeandro.mp4" type="video/mp4" />
                  Seu navegador não suporta vídeos.
                </video>
                <div className="texts">
                  <div className="title">Uso e recomendo</div>
                  <div className="desc">
                    Se tem uma coisa que mudou o jogo aqui na minha barbearia
                    foi começar a usar o Gestão Boa. Antes era tudo no papel, na
                    cabeça ou em planilhas. Hoje eu tenho clareza total dos
                    números, consigo tomar decisões mais inteligentes e garantir
                    a saúde financeira da barbearia. Eu uso e indico para
                    qualquer barbearia que queira crescer com gestão.
                  </div>
                  <div className="person">
                    - Leandro Figueiredo, Proprietário da Barbearia Duque
                  </div>
                </div>
              </div>

              {/* Depoimento em destaque Lucas (Atendimento de Qualidade) */}
              <div className="card featured-testimonial">
                <video
                  controls
                  preload="metadata"
                  playsInline
                  poster="/lucas-thumbnail.jpg"
                  onPlay={() =>
                    FB_PIXEL.trackCustomEvent("VideoPlay", {
                      video: "fala_do_lucas",
                      type: "testimonial",
                    })
                  }
                  onPause={() =>
                    FB_PIXEL.trackCustomEvent("VideoPause", {
                      video: "fala_do_lucas",
                      type: "testimonial",
                    })
                  }
                >
                  <source src="/fala_do_lucas.mp4" type="video/mp4" />
                  Seu navegador não suporta vídeos.
                </video>
                <div className="texts">
                  <div className="title">Atendimento de altíssima qualidade e suporte humanizado!</div>
                  <div className="desc">
                    O que realmente se destaca no Gestão Boa é o atendimento. O suporte é rápido, eficiente 
                    e muito humanizado. Sempre que precisei de ajuda para esclarecer dúvidas ou configurar 
                    recursos, o time me atendeu prontamente e com excelente atenção. Ter essa segurança de 
                    um suporte parceiro que realmente resolve as coisas é essencial para a gestão do meu negócio!
                  </div>
                  <div className="person">
                    - Lucas Cunha, Proprietário do Autêntica Barbearia
                  </div>
                </div>
              </div>

              {/* Outros depoimentos em grid fixo */}
              <div className="testimonials-grid">
                {/* Depoimento Gustavo Fonseca */}
                <div
                  className="testimonial-card-new"
                  itemScope
                  itemType="https://schema.org/Review"
                >
                  <div className="testimonial-quote">"</div>
                  <div className="testimonial-header">
                    <img
                      src="/gustavo.png"
                      alt="Gustavo Fonseca"
                      className="testimonial-avatar"
                      itemProp="image"
                      loading="lazy"
                    />
                    <div className="testimonial-info">
                      <h4
                        itemProp="author"
                        itemScope
                        itemType="https://schema.org/Person"
                      >
                        <span itemProp="name">Gustavo Fonseca</span>
                      </h4>
                      <p itemProp="jobTitle">Barbeiro</p>
                    </div>
                  </div>

                  <div className="testimonial-rating">
                    <span className="star">★</span>
                    <span className="star">★</span>
                    <span className="star">★</span>
                    <span className="star">★</span>
                    <span className="star">★</span>
                  </div>

                  <h3 className="testimonial-title" itemProp="name">
                    Fora de série!
                  </h3>

                  <p className="testimonial-text" itemProp="reviewBody">
                    Fora de série, fora de série mesmo! Eu te chamo, tu me
                    responde. Tinha muito receio, pois já contratei outros
                    serviços e não tinha esse retorno pra tirar minhas dúvidas.
                    Poderia ser um sistema funcional, mas quando eu tinha
                    dúvidas, eles não supriam. Tu responde, tira minhas dúvidas,
                    não faz corpo mole, e me mostra tudo certinho. Cara, tá show
                    de bola!
                  </p>

                  <div
                    itemProp="reviewRating"
                    itemScope
                    itemType="https://schema.org/Rating"
                    className="hidden-rating"
                  >
                    <meta itemProp="ratingValue" content="5" />
                    <meta itemProp="bestRating" content="5" />
                  </div>
                </div>

                {/* Depoimento Marcela */}
                <div
                  className="testimonial-card-new"
                  itemScope
                  itemType="https://schema.org/Review"
                >
                  <div className="testimonial-quote">"</div>
                  <div className="testimonial-header">
                    <img
                      src="/Marcela.jpeg"
                      alt="Marcela"
                      className="testimonial-avatar"
                      itemProp="image"
                      loading="lazy"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.onerror = null;
                        target.src =
                          "https://placehold.co/64x64/007BFF/FFFFFF?text=M";
                      }}
                    />
                    <div className="testimonial-info">
                      <h4
                        itemProp="author"
                        itemScope
                        itemType="https://schema.org/Person"
                      >
                        <span itemProp="name">Marcela</span>
                      </h4>
                      <p itemProp="jobTitle">Proprietária do Studio Marcela Hair</p>
                    </div>
                  </div>

                  <div className="testimonial-rating">
                    <span className="star">★</span>
                    <span className="star">★</span>
                    <span className="star">★</span>
                    <span className="star">★</span>
                    <span className="star">★</span>
                  </div>

                  <h3 className="testimonial-title" itemProp="name">
                    Revolucionou meu salão!
                  </h3>

                  <p className="testimonial-text" itemProp="reviewBody">
                    O sistema mudou completamente a organização do meu salão.
                    Minhas clientes adoram agendar online pelo link e eu não
                    preciso mais ficar atendendo WhatsApp o dia inteiro. Recomendo muito!
                  </p>

                  <div
                    itemProp="reviewRating"
                    itemScope
                    itemType="https://schema.org/Rating"
                    className="hidden-rating"
                  >
                    <meta itemProp="ratingValue" content="5" />
                    <meta itemProp="bestRating" content="5" />
                  </div>
                </div>

                {/* Depoimento Pedro Arthur */}
                <div
                  className="testimonial-card-new"
                  itemScope
                  itemType="https://schema.org/Review"
                >
                  <div className="testimonial-quote">"</div>
                  <div className="testimonial-header">
                    <img
                      src="/PedroArthur.jpg"
                      alt="Pedro Arthur"
                      className="testimonial-avatar"
                      itemProp="image"
                      loading="lazy"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.onerror = null;
                        target.src =
                          "https://placehold.co/64x64/007BFF/FFFFFF?text=PA";
                      }}
                    />
                    <div className="testimonial-info">
                      <h4
                        itemProp="author"
                        itemScope
                        itemType="https://schema.org/Person"
                      >
                        <span itemProp="name">Pedro Arthur</span>
                      </h4>
                      <p itemProp="jobTitle">
                        Proprietário da Prime Barbershop
                      </p>
                    </div>
                  </div>

                  <div className="testimonial-rating">
                    <span className="star">★</span>
                    <span className="star">★</span>
                    <span className="star">★</span>
                    <span className="star">★</span>
                    <span className="star">★</span>
                  </div>

                  <h3 className="testimonial-title" itemProp="name">
                    Controle total do negócio
                  </h3>

                  <p className="testimonial-text" itemProp="reviewBody">
                    O app da gestão boa vem me ajudando muito desde o primeiro
                    dia, consigo saber com exatidão quantos clientes eu tenho e
                    atendo, faturamento, venda de produtos, etc. Comecei a ter
                    controle não só dos cortes, mas das vendas dos produtos e
                    dos custos. A atenção do suporte também é um ponto
                    importante de citar.
                  </p>

                  <div
                    itemProp="reviewRating"
                    itemScope
                    itemType="https://schema.org/Rating"
                    className="hidden-rating"
                  >
                    <meta itemProp="ratingValue" content="5" />
                    <meta itemProp="bestRating" content="5" />
                  </div>
                </div>
              </div>
            </div>
            <div className="tutorial" id="demonstration">
              <div className="callout">
                <div className="title">
                  Gestão financeira e vendas <span>na palma da sua mão</span>
                </div>
                <div className="description">
                  Veja nossa demonstração, onde mostramos o passo a passo para
                  adicionar serviço, registrar vendas e custos, agendar
                  serviços, adicionar clientes. Além de ver relatórios que te
                  ajudam a entender seus lucros, melhores clientes e gráficos de
                  vendas.
                </div>

                <div className="buttons">
                  <div className="top">
                    <a
                      href="https://play.google.com/store/apps/details?id=com.beasier&pcampaignid=web_share"
                      className="unfocused"
                      onClick={() => trackAppDownload("Android")}
                    >
                      <img
                        src="/Vector.svg"
                        alt="Ícone Android - baixar app para Android"
                        loading="lazy"
                        width="24"
                        height="24"
                      />
                      ANDROID
                    </a>

                    <div className="or">ou</div>

                    <a
                      href="https://apps.apple.com/br/app/gest%C3%A3o-boa/id6741593872"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="unfocused"
                      onClick={() => trackAppDownload("iOS")}
                    >
                      <img
                        src="/mage_playstore.svg"
                        alt="Ícone da App Store"
                        className="ios-icon"
                        loading="lazy"
                        width="24"
                        height="24"
                      />
                      IOS
                    </a>
                  </div>
                  <a
                    href="https://app.gestaoboa.com.br"
                    className="focused"
                    onClick={trackDemonstrationClick}
                  >
                    Desktop
                  </a>
                </div>
              </div>{" "}
              <div className="player">
                <VideoContainer>
                  <div className="phone-notch" />
                  <LazyVideo
                    src="/video-app-leve.mp4"
                    poster="/video-app-poster.jpg"
                    onClick={(e) => {
                      const video = e.currentTarget;
                      if (video.paused) {
                        video.play();
                      } else {
                        video.pause();
                      }
                    }}
                    style={{ cursor: "pointer" }}
                    title="Clique para pausar ou reproduzir"
                    onPlay={() =>
                      FB_PIXEL.trackCustomEvent("DemoVideoPlay", {
                        video: "demonstracao",
                        section: "demonstration",
                      })
                    }
                    onPause={() =>
                      FB_PIXEL.trackCustomEvent("DemoVideoPause", {
                        video: "demonstracao",
                        section: "demonstration",
                      })
                    }
                    onTimeUpdate={(e) => {
                      const video = e.currentTarget;
                      if (!video.duration) return;
                      const progress = Math.floor(
                        (video.currentTime / video.duration) * 100
                      );
                      if (
                        progress === 25 ||
                        progress === 50 ||
                        progress === 75
                      ) {
                        FB_PIXEL.trackCustomEvent("DemoVideoProgress", {
                          video: "demonstracao",
                          progress: `${progress}%`,
                        });
                      }
                    }}
                  />
                </VideoContainer>
              </div>
            </div>
          </Solutions>


          <PlansCTA>
            <h2 className="cta-title">Escolha o plano ideal para o seu negócio</h2>
            <p className="cta-text">
              Planos sem fidelidade ou taxas de cancelamento. Teste gratuitamente por 10 dias e comprove!
            </p>
            <a
              href="/preco"
              className="cta-button"
              title="Ver Planos e Preços"
              onClick={(e) => {
                e.preventDefault();
                navigate("/preco");
              }}
            >
              Conhecer Nossos Planos & Preços ➔
            </a>
            <span className="plans-info">Assinaturas a partir de R$ 69,90/mês</span>
          </PlansCTA>

          {/* FAQ Section */}
          <FAQ id="faq">
            <h2 className="section-title text-center">Perguntas Frequentes</h2>
            <div className="faq-container">
              <details className="faq-item">
                <summary>
                  O que é a Gestão boa e como ela pode me ajudar?
                </summary>
                <p>
                  A Gestão boa é uma plataforma completa de gestão para o seu
                  negócio. Nós centralizamos tudo o que você precisa em um só
                  lugar: agendamentos online, controle de fluxo de caixa, gestão
                  de clientes (CRM), pagamento de comissões, controle de estoque
                  e muito mais. Nosso objetivo é que você tenha mais tempo e
                  possa tomar decisões inteligentes e fazer sua empresa crescer
                  com segurança e tecnologia.
                </p>
              </details>

              <details className="faq-item">
                <summary>É possível migrar dados de outro sistema?</summary>
                <p>
                  Sim, oferecemos serviço de migração de dados de praticamente
                  qualquer sistema existente para a Gestão Boa.
                </p>
              </details>

              <details className="faq-item">
                <summary>O sistema funciona em dispositivos móveis?</summary>
                <p>
                  Sim! A Gestão Boa é totalmente responsiva e funciona
                  perfeitamente em smartphones e tablets, além de contar com
                  aplicativos nativos para iOS e Android.
                </p>
              </details>

              <details className="faq-item">
                <summary>
                  {" "}
                  Quais são os planos? Existe um período de teste?
                </summary>
                <p>
                  Temos planos flexíveis que se adaptam ao tamanho e à
                  necessidade do seu negócio, começando em R$ 69,90 e indo até
                  R$ 159,90 por mês. Todos os planos incluem as funcionalidades
                  essenciais para uma gestão de ponta. E você pode experimentar
                  gratuitamente por 10 dias, sem necessidade de cartão de
                  crédito!
                </p>
              </details>

              <details className="faq-item">
                <summary>
                  Preciso ter conhecimento técnico para usar o sistema? Como
                  funciona a implantação?
                </summary>
                <p>
                  Não! Nossa plataforma é 100% intuitiva e foi pensada para o
                  dia a dia do empreendedor, não para especialistas em
                  tecnologia. A implantação é simples e nossa equipe está pronta
                  para te auxiliar nos primeiros passos, garantindo que você e
                  seus funcionários consigam usar todas as ferramentas desde o
                  primeiro dia.
                </p>
              </details>

              <details className="faq-item">
                <summary>
                  O sistema é seguro? Meus dados ficam protegidos?
                </summary>
                <p>
                  Sim! Utilizamos criptografia de ponta a ponta, servidores
                  seguros com certificação SSL e backup automático diário. Seus
                  dados são protegidos por protocolos de segurança bancária e
                  nunca são compartilhados com terceiros.
                </p>
              </details>

              <details className="faq-item">
                <summary>
                  Como funciona a automação de WhatsApp?
                </summary>
                <p>
                  O Gestão Boa possui um atendente virtual com IA que responde
                  clientes e faz agendamentos direto no WhatsApp, além de enviar
                  mensagens automáticas: lembretes de agendamento, feliz
                  aniversário com cupom de desconto, aviso ao profissional quando
                  um cliente agenda, e convites de retorno para clientes que não
                  visitam há tempo.
                </p>
              </details>
            </div>
          </FAQ>

          <InstagramSection>
            <div className="section-header">
              <h2>Siga nosso Instagram</h2>
              <p>
                Acompanhe dicas diárias de gestão, finanças, organização de agenda e crescimento para o seu negócio de beleza!
              </p>
            </div>

            <div className="profile-header">
              <img
                src="/3.png"
                alt="Gestão Boa Profile"
                className="avatar"
              />
              <div className="info">
                <span className="username">
                  gestaoboa
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="#0095f6" style={{ marginLeft: "4px" }}>
                    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                  </svg>
                </span>
                <span className="followers">Educação e Gestão</span>
              </div>
              <a
                href="https://www.instagram.com/gestaoboa/"
                target="_blank"
                rel="noopener noreferrer"
                className="follow-btn"
              >
                Seguir
              </a>
            </div>

            <div className="carousel-container">
              <div className="carousel-track">
                <a
                  href="https://www.instagram.com/gestaoboa/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="post-card"
                >
                  <div className="image-wrapper">
                    <img
                      src="/time.png"
                      alt="3 formas de reduzir faltas"
                      loading="lazy"
                    />
                    <div className="overlay">
                      <span>❤️ 142</span>
                      <span>💬 12</span>
                    </div>
                  </div>
                  <div className="card-footer">
                    <span className="caption">
                      🚫 Cansado de no-shows? Confira 3 estratégias infalíveis para reduzir as faltas dos clientes hoje mesmo.
                    </span>
                    <span className="action-text">Ver no Instagram ➔</span>
                  </div>
                </a>

                <a
                  href="https://www.instagram.com/gestaoboa/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="post-card"
                >
                  <div className="image-wrapper">
                    <img
                      src="/south_summit.jpg"
                      alt="Sua agenda sempre lotada"
                      loading="lazy"
                    />
                    <div className="overlay">
                      <span>❤️ 198</span>
                      <span>💬 24</span>
                    </div>
                  </div>
                  <div className="card-footer">
                    <span className="caption">
                      📅 Agenda vazia? Descubra como automatizar seus lembretes e manter seus horários sempre preenchidos!
                    </span>
                    <span className="action-text">Ver no Instagram ➔</span>
                  </div>
                </a>

                <a
                  href="https://www.instagram.com/gestaoboa/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="post-card"
                >
                  <div className="image-wrapper">
                    <img
                      src="/insta_post_3.png"
                      alt="Adeus planilhas de comissão"
                      loading="lazy"
                    />
                    <div className="overlay">
                      <span>❤️ 165</span>
                      <span>💬 18</span>
                    </div>
                  </div>
                  <div className="card-footer">
                    <span className="caption">
                      💸 O cálculo de comissão da equipe te consome horas? Veja como automatizar tudo sem dor de cabeça.
                    </span>
                    <span className="action-text">Ver no Instagram ➔</span>
                  </div>
                </a>
              </div>
            </div>
          </InstagramSection>

          <ContactContainer id="contact">
            <ContactInfo>
              <ContactTitle>
                Entre em contato e acelere seu crescimento!
              </ContactTitle>
              <ContactSocial>
                <a href="https://www.instagram.com/gestaoboa/">
                  <img
                    src="/instagram-1@2x.png"
                    alt="Instagram da Gestão Boa - siga-nos nas redes sociais"
                    loading="lazy"
                    width="32"
                    height="32"
                  />
                  @gestaoboa
                </a>
              </ContactSocial>
            </ContactInfo>

            <ContactFormColumn>
              <ContactFormBox>
                <Form
                  ref={formRef}
                  onSubmit={handleSubmit}
                  placeholder={undefined}
                  onPointerEnterCapture={undefined}
                  onPointerLeaveCapture={undefined}
                  style={{ display: "flex", flexDirection: "column", gap: "24px", width: "100%" }}
                >
                  <FormGroup>
                    <FormInputWrapper>
                      <FormLabel>Nome completo</FormLabel>
                      <CustomInput width="100%" name="name" placeholder="Nome" />
                    </FormInputWrapper>
                    <FormInputWrapper>
                      <FormLabel>Telefone</FormLabel>
                      <CustomInput
                        width="100%"
                        name="phone"
                        placeholder="(00) 00000-0000"
                      />
                    </FormInputWrapper>
                  </FormGroup>
                  <FormInputWrapper>
                    <FormLabel>Email</FormLabel>
                    <CustomInput
                      width="100%"
                      name="email"
                      placeholder="seumelhoremail@mail.com"
                    />
                  </FormInputWrapper>
                  <FormInputWrapper>
                    <FormLabel>Mensagem</FormLabel>
                    <CustomTextarea
                      width="100%"
                      name="message"
                      placeholder="Olá, tudo bem?"
                    />
                  </FormInputWrapper>
                  
                  <FormButtonWrapper>
                    <Button
                      width={"100%"}
                      text="Enviar"
                      method={() => formRef.current?.submitForm()}
                      type="focused"
                    />
                  </FormButtonWrapper>
                </Form>
              </ContactFormBox>
            </ContactFormColumn>
          </ContactContainer>

          <Footer />
        </Grid>
      </Container>
    </ScrollSpy>
  );
};

export default Home;
