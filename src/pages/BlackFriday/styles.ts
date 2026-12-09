import styled, { keyframes } from "styled-components";

const pulse = keyframes`
  0%, 100% {
    transform: scale(1);
    box-shadow: 0 4px 20px rgba(255, 87, 34, 0.45);
  }
  50% {
    transform: scale(1.04);
    box-shadow: 0 6px 28px rgba(255, 193, 7, 0.65);
  }
`;

export const PageContainer = styled.div`
  min-height: 100vh;
  background: radial-gradient(circle at top center, #1e1b2e 0%, #0d0f17 45%, #07080d 100%);
  color: #f8fafc;
  display: flex;
  flex-direction: column;
`;

export const MainContent = styled.main`
  flex: 1;
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 48px 20px 80px;

  @media (max-width: 768px) {
    padding: 32px 16px 56px;
  }
`;

export const HeroSection = styled.section`
  text-align: center;
  max-width: 820px;
  margin: 0 auto 40px;
`;

export const BlackFridayBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: linear-gradient(135deg, #ff5722 0%, #ff9800 100%);
  color: #ffffff;
  padding: 10px 22px;
  border-radius: 999px;
  font-weight: 800;
  font-size: 0.875rem;
  text-transform: uppercase;
  letter-spacing: 1.2px;
  margin-bottom: 20px;
  animation: ${pulse} 2.2s infinite ease-in-out;
`;

export const HeroTitle = styled.h1`
  font-size: clamp(2rem, 4.5vw, 3.25rem);
  font-weight: 800;
  line-height: 1.15;
  margin: 0 0 16px;
  color: #ffffff;

  span {
    background: linear-gradient(135deg, #ff7a00 0%, #ffd54f 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
`;

export const HeroSubtitle = styled.p`
  font-size: 1.125rem;
  line-height: 1.6;
  color: #cbd5e1;
  margin: 0 auto 28px;
  max-width: 680px;

  strong {
    color: #ffd54f;
    font-weight: 700;
  }

  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

export const CountdownWrapper = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 12px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 193, 7, 0.25);
  border-radius: 16px;
  padding: 12px 22px;
  margin-bottom: 28px;
  flex-wrap: wrap;
  justify-content: center;
`;

export const CountdownLabel = styled.span`
  font-size: 0.875rem;
  font-weight: 600;
  color: #e2e8f0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

export const CountdownBlocks = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const CountdownUnit = styled.div`
  background: rgba(255, 122, 0, 0.16);
  border: 1px solid rgba(255, 122, 0, 0.45);
  border-radius: 10px;
  padding: 6px 12px;
  min-width: 54px;
  text-align: center;

  strong {
    display: block;
    font-size: 1.25rem;
    font-weight: 800;
    color: #ffd54f;
    line-height: 1.1;
  }

  small {
    font-size: 0.65rem;
    text-transform: uppercase;
    color: #cbd5e1;
    letter-spacing: 0.5px;
  }
`;

export const TrustBanner = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 12px 20px;
  font-size: 0.95rem;
  color: #cbd5e1;
  margin-bottom: 32px;

  span.dot {
    color: #64748b;
    @media (max-width: 640px) {
      display: none;
    }
  }
`;

export const PlansGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 56px;
  align-items: stretch;

  @media (max-width: 1100px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

export const PlanCard = styled.div<{ $popular?: boolean }>`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background: ${({ $popular }) =>
    $popular
      ? "linear-gradient(180deg, #1f1b2e 0%, #141724 100%)"
      : "rgba(255, 255, 255, 0.04)"};
  border: 1.5px solid
    ${({ $popular }) => ($popular ? "#ff9800" : "rgba(255, 255, 255, 0.1)")};
  border-radius: 20px;
  padding: 28px 22px 24px;
  box-shadow: ${({ $popular }) =>
    $popular
      ? "0 16px 40px rgba(255, 152, 0, 0.18)"
      : "0 8px 24px rgba(0, 0, 0, 0.25)"};
  transition: transform 0.25s ease, border-color 0.25s ease;

  &:hover {
    transform: translateY(-4px);
    border-color: #ff9800;
  }
`;

export const PopularRibbon = styled.div`
  position: absolute;
  top: -13px;
  left: 50%;
  transform: translateX(-50%);
  background: linear-gradient(135deg, #ff5722 0%, #ffb300 100%);
  color: #ffffff;
  font-size: 0.75rem;
  font-weight: 800;
  padding: 5px 14px;
  border-radius: 999px;
  white-space: nowrap;
  letter-spacing: 0.4px;
  box-shadow: 0 4px 12px rgba(255, 87, 34, 0.4);
`;

export const CardTop = styled.div`
  text-align: center;
`;

export const DiscountTag = styled.span`
  display: inline-block;
  background: rgba(34, 197, 94, 0.16);
  border: 1px solid rgba(34, 197, 94, 0.45);
  color: #4ade80;
  font-size: 0.75rem;
  font-weight: 800;
  padding: 4px 12px;
  border-radius: 999px;
  margin-bottom: 12px;
  letter-spacing: 0.5px;
`;

export const PlanTitle = styled.h2`
  font-size: 1.4rem;
  font-weight: 800;
  color: #ffffff;
  margin: 0 0 4px;
`;

export const UserLimit = styled.p`
  font-size: 0.9rem;
  color: #94a3b8;
  margin: 0 0 18px;
`;

export const OriginalPrice = styled.div`
  font-size: 0.95rem;
  color: #94a3b8;
  text-decoration: line-through;
  margin-bottom: 4px;
`;

export const DiscountedPrice = styled.div`
  font-size: 2.2rem;
  font-weight: 800;
  color: #ffd54f;
  line-height: 1.1;
  margin-bottom: 6px;

  span {
    font-size: 0.95rem;
    font-weight: 600;
    color: #cbd5e1;
  }
`;

export const DailyEquivalent = styled.div`
  font-size: 0.82rem;
  color: #94a3b8;
  margin-bottom: 12px;
`;

export const SavingsPill = styled.div`
  display: inline-block;
  font-size: 0.8rem;
  font-weight: 700;
  color: #ffd54f;
  background: rgba(255, 213, 79, 0.1);
  border-radius: 8px;
  padding: 5px 10px;
  margin-bottom: 20px;
`;

export const SelectPlanButton = styled.button<{ $popular?: boolean }>`
  width: 100%;
  padding: 14px 18px;
  border-radius: 12px;
  border: none;
  font-size: 0.95rem;
  font-weight: 800;
  letter-spacing: 0.4px;
  cursor: pointer;
  color: #ffffff;
  background: ${({ $popular }) =>
    $popular
      ? "linear-gradient(135deg, #ff5722 0%, #ff9800 100%)"
      : "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)"};
  box-shadow: ${({ $popular }) =>
    $popular
      ? "0 8px 20px rgba(255, 87, 34, 0.35)"
      : "0 6px 16px rgba(37, 99, 235, 0.3)"};
  transition: transform 0.2s ease, filter 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    filter: brightness(1.08);
  }
`;

export const ComparisonSection = styled.section`
  margin-bottom: 56px;
`;

export const SectionHeading = styled.h2`
  text-align: center;
  font-size: 1.75rem;
  font-weight: 800;
  color: #ffffff;
  margin: 0 0 24px;
`;

export const TableWrapper = styled.div`
  overflow-x: auto;
  border-radius: 18px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.03);
`;

export const ComparisonTable = styled.table`
  width: 100%;
  min-width: 720px;
  border-collapse: collapse;

  th,
  td {
    padding: 14px 16px;
    text-align: center;
    border-bottom: 1px solid rgba(255, 255, 255, 0.07);
    font-size: 0.95rem;
  }

  th:first-child,
  td:first-child {
    text-align: left;
    font-weight: 600;
    color: #e2e8f0;
  }

  thead th {
    background: rgba(255, 255, 255, 0.04);
    color: #ffffff;
    font-weight: 800;
    font-size: 1rem;
  }

  thead th.popular-col {
    color: #ffd54f;
    background: rgba(255, 152, 0, 0.1);
  }

  td.popular-col {
    background: rgba(255, 152, 0, 0.05);
  }

  tr.group-row td {
    background: rgba(255, 255, 255, 0.06);
    color: #ffd54f;
    font-weight: 700;
    font-size: 0.88rem;
    text-transform: uppercase;
    letter-spacing: 0.6px;
  }
`;

export const CheckIcon = styled.span`
  color: #4ade80;
  font-weight: 800;
  font-size: 1.1rem;
`;

export const CrossIcon = styled.span`
  color: #64748b;
  font-size: 1rem;
`;

export const SupportBox = styled.section`
  text-align: center;
  background: linear-gradient(135deg, rgba(255, 87, 34, 0.12) 0%, rgba(255, 193, 7, 0.08) 100%);
  border: 1px solid rgba(255, 152, 0, 0.3);
  border-radius: 20px;
  padding: 36px 24px;

  h2 {
    font-size: 1.6rem;
    font-weight: 800;
    margin: 0 0 8px;
    color: #ffffff;
  }

  p {
    color: #cbd5e1;
    margin: 0 0 22px;
    font-size: 1rem;
  }
`;

export const SupportButton = styled.button`
  background: #22c55e;
  color: #ffffff;
  border: none;
  border-radius: 12px;
  padding: 14px 28px;
  font-size: 1rem;
  font-weight: 800;
  cursor: pointer;
  transition: transform 0.2s ease, background 0.2s ease;

  &:hover {
    background: #16a34a;
    transform: translateY(-2px);
  }
`;
