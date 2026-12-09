import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router-dom";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import { FB_PIXEL } from "../../utils/pixel";
import {
  FEATURE_GROUPS,
  PLAN_LIST,
  PLAN_PRICES,
  PlanMeta,
  formatBRL,
} from "../Price/pricingData";
import {
  BlackFridayBadge,
  CardTop,
  CheckIcon,
  ComparisonSection,
  ComparisonTable,
  CountdownBlocks,
  CountdownLabel,
  CountdownUnit,
  CountdownWrapper,
  CrossIcon,
  DailyEquivalent,
  DiscountTag,
  DiscountedPrice,
  HeroSection,
  HeroSubtitle,
  HeroTitle,
  MainContent,
  OriginalPrice,
  PageContainer,
  PlanCard,
  PlanTitle,
  PlansGrid,
  PopularRibbon,
  SavingsPill,
  SectionHeading,
  SelectPlanButton,
  SupportBox,
  SupportButton,
  TableWrapper,
  TrustBanner,
  UserLimit,
} from "./styles";

const DISCOUNT_RATE = 0.5;
const BLACK_FRIDAY_COUPON = "BLACKFRIDAY50";

const getRemainingTimeToMidnight = () => {
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(23, 59, 59, 999);
  const diff = Math.max(0, midnight.getTime() - now.getTime());

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  return {
    hours: String(hours).padStart(2, "0"),
    minutes: String(minutes).padStart(2, "0"),
    seconds: String(seconds).padStart(2, "0"),
  };
};

const BlackFriday: React.FC = () => {
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(getRemainingTimeToMidnight);

  useEffect(() => {
    FB_PIXEL.pageView();
    FB_PIXEL.trackCustomEvent("ViewBlackFridayPage", {
      page: "black_friday",
      discount: "50%",
      billingCycle: "Anual",
      timestamp: new Date().toISOString(),
    });
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getRemainingTimeToMidnight());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const getBlackFridayPrice = (plan: PlanMeta) => {
    const monthlyBasePrice = PLAN_PRICES.Mensal[plan.key];
    const discountedMonthly = monthlyBasePrice * DISCOUNT_RATE;
    const daily = discountedMonthly / 30;
    const savings = monthlyBasePrice - discountedMonthly;

    return {
      originalStr: formatBRL(monthlyBasePrice),
      discountedStr: formatBRL(discountedMonthly),
      dailyStr: formatBRL(daily),
      savingsStr: formatBRL(savings),
    };
  };

  const handleSelectPlan = (plan: PlanMeta) => {
    const priceInfo = getBlackFridayPrice(plan);
    FB_PIXEL.trackCustomEvent("BlackFridayPurchaseClick", {
      page: "black_friday",
      plan: plan.slug,
      billingCycle: "Anual",
      discountedPrice: priceInfo.discountedStr,
      coupon: BLACK_FRIDAY_COUPON,
      timestamp: new Date().toISOString(),
    });
    navigate(
      `/criar-conta?plano=${plan.slug}&cupom=${BLACK_FRIDAY_COUPON}&periodo=anual`
    );
  };

  const renderFeatureVal = (val: boolean | string) => {
    if (typeof val === "string") {
      return <span>{val}</span>;
    }
    return val ? (
      <CheckIcon aria-label="Sim">✔</CheckIcon>
    ) : (
      <CrossIcon aria-label="Não">✖</CrossIcon>
    );
  };

  return (
    <PageContainer>
      <Helmet>
        <title>BLACK FRIDAY - Gestão Boa | Todos os Planos com 50% de Desconto</title>
        <meta
          name="description"
          content="Black Friday Gestão Boa: 50% de desconto no valor mensal ao contratar o plano anual em 12x! Planos a partir de 12x de R$ 39,95/mês."
        />
        <meta
          name="keywords"
          content="black friday gestão boa, 50% desconto planos, sistema de gestão promoção, black friday software"
        />
        <link rel="canonical" href="https://gestaoboa.com.br/black-friday" />
        <meta property="og:title" content="BLACK FRIDAY - Gestão Boa | 50% OFF em Todos os Planos" />
        <meta
          property="og:description"
          content="Todos os planos da Gestão Boa com 50% de desconto nesta Black Friday. Teste grátis por 10 dias!"
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://gestaoboa.com.br/black-friday" />
      </Helmet>

      <Header />

      <MainContent>
        <HeroSection>
          <BlackFridayBadge>🔥 BLACK FRIDAY GESTÃO BOA • 50% OFF</BlackFridayBadge>
          <HeroTitle>
            Todos os planos com <span>50% DE DESCONTO</span>
          </HeroTitle>
          <HeroSubtitle>
            Contrate o <strong>plano anual em 12x</strong> com{" "}
            <strong>50% de desconto sobre o valor mensal</strong> em todos os planos da
            Gestão Boa.
          </HeroSubtitle>

          <CountdownWrapper aria-label="Tempo restante da oferta">
            <CountdownLabel>⏳ Oferta válida hoje por:</CountdownLabel>
            <CountdownBlocks>
              <CountdownUnit>
                <strong>{countdown.hours}</strong>
                <small>Horas</small>
              </CountdownUnit>
              <CountdownUnit>
                <strong>{countdown.minutes}</strong>
                <small>Min</small>
              </CountdownUnit>
              <CountdownUnit>
                <strong>{countdown.seconds}</strong>
                <small>Seg</small>
              </CountdownUnit>
            </CountdownBlocks>
          </CountdownWrapper>

          <TrustBanner>
            <span>🛡️ 10 dias de teste grátis</span>
            <span className="dot">•</span>
            <span>💳 Sem cartão de crédito</span>
            <span className="dot">•</span>
            <span>🏷️ Cupom {BLACK_FRIDAY_COUPON} aplicado</span>
          </TrustBanner>
        </HeroSection>

        <PlansGrid>
          {PLAN_LIST.map((plan) => {
            const price = getBlackFridayPrice(plan);
            return (
              <PlanCard key={plan.key} $popular={plan.popular}>
                {plan.popular && <PopularRibbon>⭐ Mais Popular</PopularRibbon>}
                <CardTop>
                  <DiscountTag>-50% OFF NO ANUAL</DiscountTag>
                  <PlanTitle>{plan.title}</PlanTitle>
                  <UserLimit>{plan.userLimit}</UserLimit>
                  <OriginalPrice>De R$ {price.originalStr}/mês</OriginalPrice>
                  <DiscountedPrice>
                    <span>12x de </span>R$ {price.discountedStr}
                    <span>/mês</span>
                  </DiscountedPrice>
                  <DailyEquivalent>
                    (equivalente a R$ {price.dailyStr} por dia)
                  </DailyEquivalent>
                  <SavingsPill>Economize R$ {price.savingsStr}/mês</SavingsPill>
                </CardTop>

                <SelectPlanButton
                  type="button"
                  $popular={plan.popular}
                  onClick={() => handleSelectPlan(plan)}
                >
                  GARANTIR 50% OFF
                </SelectPlanButton>
              </PlanCard>
            );
          })}
        </PlansGrid>

        <ComparisonSection>
          <SectionHeading>Compare tudo que está incluso nos planos</SectionHeading>
          <TableWrapper>
            <ComparisonTable>
              <thead>
                <tr>
                  <th>Recursos do Sistema</th>
                  <th>Básico</th>
                  <th className="popular-col">Crescimento</th>
                  <th>Empresarial</th>
                  <th>Ilimitado</th>
                </tr>
              </thead>
              <tbody>
                {FEATURE_GROUPS.map((group) => (
                  <React.Fragment key={group.name}>
                    <tr className="group-row">
                      <td colSpan={5}>{group.name}</td>
                    </tr>
                    {group.features.map((feature) => (
                      <tr key={feature.name}>
                        <td>{feature.name}</td>
                        <td>{renderFeatureVal(feature.basico)}</td>
                        <td className="popular-col">
                          {renderFeatureVal(feature.crescimento)}
                        </td>
                        <td>{renderFeatureVal(feature.empresarial)}</td>
                        <td>{renderFeatureVal(feature.ilimitado)}</td>
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </ComparisonTable>
          </TableWrapper>
        </ComparisonSection>

        <SupportBox>
          <h2>Ficou com alguma dúvida sobre a Black Friday?</h2>
          <p>
            Fale com nosso time pelo WhatsApp e garanta seu plano com 50% de desconto.
          </p>
          <SupportButton
            type="button"
            onClick={() =>
              window.open(
                "https://wa.me/5553999461550?text=" +
                  encodeURIComponent(
                    "Olá! Quero aproveitar a promoção de Black Friday com 50% de desconto nos planos."
                  )
              )
            }
          >
            FALAR COM SUPORTE NO WHATSAPP
          </SupportButton>
        </SupportBox>
      </MainContent>

      <Footer />
    </PageContainer>
  );
};

export default BlackFriday;
