import styled, { keyframes, css } from "styled-components";

// Animations
const float = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(0px); }
`;

// Shared Styles
const SectionBase = styled.section`
  padding: 5rem 1rem;
  position: relative;
  overflow: hidden;
  scroll-margin-top: 80px;

  @media (max-width: 768px) {
    padding: 3rem 1rem;
  }
`;

export const Container = styled.div`
  min-height: 100vh;
  background-color: #ffffff;
  font-family: "Outfit", sans-serif;
  overflow-x: hidden;
`;

export const Content = styled.div`
  width: 100%;
  max-width: 100%;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
`;

// --- HERO SECTION ---
export const HeroSection = styled.section`
  min-height: 90vh;
  background: radial-gradient(circle at 50% 0%, #1a2332 0%, #0d1117 100%);
  color: #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 8rem 1rem 4rem;
  position: relative;
  overflow: hidden;

  /* Abstract background shapes */
  &::before {
    content: "";
    position: absolute;
    top: -20%;
    left: -10%;
    width: 60%;
    height: 60%;
    background: radial-gradient(
      circle,
      rgba(59, 130, 246, 0.15) 0%,
      transparent 70%
    );
    filter: blur(60px);
    z-index: 0;
    animation: ${float} 8s ease-in-out infinite;
  }

  &::after {
    content: "";
    position: absolute;
    bottom: -10%;
    right: -5%;
    width: 50%;
    height: 50%;
    background: radial-gradient(
      circle,
      rgba(245, 158, 11, 0.1) 0%,
      transparent 70%
    );
    filter: blur(60px);
    z-index: 0;
    animation: ${float} 10s ease-in-out infinite reverse;
  }
`;

export const HeroTitle = styled.h1`
  font-size: 2.6rem;
  font-weight: 800;
  line-height: 1.15;
  margin-bottom: 1.25rem;
  max-width: 900px;
  z-index: 1;
  letter-spacing: -0.02em;

  span {
    background: linear-gradient(90deg, #60a5fa 0%, #3b82f6 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  @media (max-width: 768px) {
    font-size: 1.85rem;
  }

  @media (max-width: 480px) {
    font-size: 1.6rem;
  }
`;

export const HeroSubtitle = styled.p`
  font-size: 1.05rem;
  color: #cbd5e1;
  max-width: 600px;
  margin-bottom: 1.75rem;
  line-height: 1.55;
  z-index: 1;
  font-weight: 400;

  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

export const HeroGridContainer = styled.div`
  display: grid;
  grid-template-columns: 1.15fr 0.95fr;
  gap: 2.5rem;
  align-items: center;
  max-width: 1240px;
  width: 100%;
  margin: 0 auto;
  position: relative;
  z-index: 1;
  text-align: left;
  padding: 1rem 1.5rem;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 2.5rem;
  }
`;

export const HeroLeftContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;

  @media (max-width: 1024px) {
    align-items: center;
  }
`;

export const HeroBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(59, 130, 246, 0.12);
  border: 1px solid rgba(96, 165, 250, 0.3);
  color: #93c5fd;
  padding: 0.4rem 1rem;
  border-radius: 999px;
  font-size: 0.88rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
  user-select: none;
  transition: all 0.25s ease;

  &:hover {
    background: rgba(59, 130, 246, 0.2);
    border-color: rgba(96, 165, 250, 0.5);
    transform: translateY(-1px);
    box-shadow: 0 4px 14px rgba(59, 130, 246, 0.2);
  }

  &:active {
    transform: scale(0.98);
  }
`;

export const HeroChecklist = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0 0 2rem 0;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  width: 100%;

  @media (max-width: 1024px) {
    align-items: center;
    max-width: 500px;
  }
`;

export const HeroChecklistItem = styled.li`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: #e2e8f0;
  font-size: 1rem;
  user-select: none;
  transition: transform 0.2s ease, color 0.2s ease;

  &:hover {
    transform: translateX(4px);
    svg {
      transform: scale(1.15);
      color: #60a5fa;
    }
  }

  svg {
    color: #38bdf8;
    width: 22px;
    height: 22px;
    flex-shrink: 0;
    transition: transform 0.2s ease, color 0.2s ease;
  }

  strong {
    color: #ffffff;
  }
`;

export const HeroSocialProofStrip = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding-top: 1rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  width: 100%;
  color: #94a3b8;
  font-size: 0.9rem;
  user-select: none;

  .stars {
    color: #f59e0b;
    font-size: 1.1rem;
    letter-spacing: 2px;
    transition: transform 0.25s ease;
  }

  &:hover .stars {
    transform: scale(1.06);
  }

  @media (max-width: 1024px) {
    justify-content: center;
  }
`;

export const CTAButtonContainer = styled.div`
  z-index: 1;
  display: flex;
  justify-content: center;
  gap: 1rem;
  transition: transform 0.25s ease;

  &:hover {
    transform: translateY(-2px);
  }

  &:active {
    transform: scale(0.98);
  }

  button {
    box-shadow: 0 10px 25px -5px rgba(59, 130, 246, 0.45) !important;
    transition: box-shadow 0.25s ease, transform 0.25s ease !important;

    &:hover {
      box-shadow: 0 14px 30px -5px rgba(59, 130, 246, 0.6) !important;
    }

    &:focus-visible {
      outline: 2px solid #60a5fa !important;
      outline-offset: 3px !important;
    }
  }

  @media (max-width: 480px) {
    flex-direction: column;
    width: 100%;
    padding: 0 1rem;

    button, div {
      width: 100% !important;
    }
  }
`;

// --- STATS/AUTHORITY STRIP ---
export const AuthorityStrip = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 3rem;
  padding: 2rem;
  background: rgba(255, 255, 255, 0.03);
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(8px);
  width: 100%;
  margin-top: 3rem;
  z-index: 1;
  flex-wrap: wrap;

  div {
    display: flex;
    flex-direction: column;
    align-items: center;
    color: #fff;
    padding: 8px 24px;
    border-radius: 12px;
    transition: transform 0.25s ease, background-color 0.25s ease;
    user-select: none;
    position: relative;

    &:not(:last-child)::after {
      content: '';
      position: absolute;
      right: -1.5rem;
      top: 20%;
      height: 60%;
      width: 1px;
      background: rgba(255, 255, 255, 0.12);
    }

    &:hover {
      transform: translateY(-2px);
      background: rgba(255, 255, 255, 0.06);
    }

    strong {
      font-size: 1.65rem;
      font-weight: 800;
      color: #60a5fa;
      letter-spacing: -0.01em;
      font-variant-numeric: tabular-nums;
      transition: text-shadow 0.25s ease;
    }

    &:hover strong {
      text-shadow: 0 0 16px rgba(96, 165, 250, 0.4);
    }

    span {
      font-size: 0.85rem;
      color: #94a3b8;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      margin-top: 2px;
    }
  }

  @media (max-width: 768px) {
    gap: 1.5rem;
    padding: 1.5rem 1rem;

    div:not(:last-child)::after {
      display: none;
    }
  }

  @media (max-width: 480px) {
    display: grid;
    grid-template-columns: 1fr;
    gap: 0.75rem;
    padding: 1.25rem 1rem;

    div {
      width: 100%;
      min-width: unset;
      padding: 10px 16px;
    }
  }
`;

// --- ESSENTIALS SECTION ---
export const EssentialsSection = styled(SectionBase)`
  background: #fff;
  text-align: center;
`;

export const SectionTitle = styled.h2`
  font-size: 2rem;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 0.75rem;

  @media (max-width: 768px) {
    font-size: 1.6rem;
  }
`;

export const SectionSubtitle = styled.p`
  font-size: 1.125rem;
  color: #64748b;
  max-width: 600px;
  margin: 0 auto 4rem;

  @media (max-width: 768px) {
    font-size: 1rem;
    margin-bottom: 2rem;
  }
`;

export const EssentialsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    gap: 1.25rem;
  }
`;

export const EssentialIcon = styled.div`
  width: 50px;
  height: 50px;
  background: #eff6ff;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  color: #3b82f6;
  font-size: 1.5rem;
  user-select: none;
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.3s ease;

  svg {
    transition: transform 0.3s ease;
  }
`;

export const EssentialCard = styled.div`
  background: #f8fafc;
  padding: 2.5rem;
  border-radius: 24px;
  text-align: left;
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.35s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease;
  border: 1px solid #e2e8f0;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 24px;
    right: 24px;
    height: 3px;
    background: linear-gradient(90deg, #3b82f6, #60a5fa);
    opacity: 0;
    transition: opacity 0.3s ease;
    border-radius: 4px;
    pointer-events: none;
  }

  h3 {
    transition: color 0.25s ease;
  }

  &:hover {
    background: #fff;
    transform: translateY(-5px);
    box-shadow: 0 20px 40px -10px rgba(59, 130, 246, 0.12);
    border-color: #cbd5e1;

    &::before {
      opacity: 1;
    }

    h3 {
      color: #2563eb;
    }

    p {
      color: #334155;
    }

    ${EssentialIcon} {
      transform: scale(1.08);
      background: #dbeafe;

      svg {
        transform: scale(1.1);
      }
    }
  }

  &:active {
    transform: scale(0.99);
  }

  @media (max-width: 640px) {
    padding: 1.75rem 1.25rem;
    border-radius: 18px;
  }
`;

export const EssentialTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 0.75rem;
`;

export const EssentialText = styled.p`
  color: #64748b;
  line-height: 1.6;
  transition: color 0.25s ease;
`;

// --- VIDEO SECTION ---
export const VideoSection = styled(SectionBase)`
  background: linear-gradient(180deg, #f8fafc 0%, #e2e8f0 100%);
  text-align: center;
`;

export const VideoWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 4rem;
  max-width: 1000px;
  margin: 0 auto;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 2rem;
  }
`;

export const VideoTextContent = styled.div`
  text-align: left;
  max-width: 400px;

  h2 {
    font-size: 2.5rem;
    font-weight: 700;
    color: #0f172a;
    margin-bottom: 1rem;
    line-height: 1.2;
  }

  p {
    font-size: 1.125rem;
    color: #64748b;
    margin-bottom: 2rem;
    line-height: 1.6;
  }

  @media (max-width: 768px) {
    text-align: center;
    max-width: 100%;

    h2 {
      font-size: 1.85rem;
    }
  }

  @media (max-width: 480px) {
    h2 {
      font-size: 1.6rem;
    }
  }
`;

export const VideoContainer = styled.div`
  max-width: 270px;
  width: 100%;
  margin: 0 auto;
  flex-shrink: 0;
  border-radius: 32px;
  padding: 8px;
  border: 1px solid rgba(59, 130, 246, 0.4);
  overflow: hidden;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.45), 0 0 20px rgba(59, 130, 246, 0.15);
  background: #0f172a;
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 28px 55px -10px rgba(0, 0, 0, 0.5), 0 0 25px rgba(59, 130, 246, 0.25);
  }

  &:active {
    transform: scale(0.99);
  }

  video {
    width: 100%;
    max-height: 480px;
    height: auto;
    display: block;
    border-radius: 24px;
    object-fit: cover;
    user-select: none;
    transition: transform 0.3s ease;

    &:focus-visible {
      outline: 3px solid #3b82f6;
      outline-offset: 2px;
    }
  }

  &:hover video {
    transform: scale(1.01);
  }

  @media (max-width: 768px) {
    max-width: 240px;
    padding: 6px;
    border-radius: 28px;

    video {
      max-height: 420px;
      border-radius: 22px;
    }
  }
`;

export const PlatformBadges = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;

  @media (max-width: 768px) {
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
  }
`;

export const PlatformBadge = styled.a`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  background: #fff;
  padding: 1rem 1.5rem;
  border-radius: 12px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  border: 1px solid #e2e8f0;
  color: #1e293b;
  font-weight: 600;
  user-select: none;
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.25s ease, border-color 0.25s ease;
  text-align: left;
  text-decoration: none;

  svg {
    transition: transform 0.25s ease, color 0.25s ease;
    flex-shrink: 0;
  }

  &:hover {
    transform: translateX(5px);
    border-color: #93c5fd;
    color: #2563eb;
    box-shadow: 0 8px 20px rgba(59, 130, 246, 0.15);

    svg {
      transform: scale(1.15);
      color: #2563eb;
    }
  }

  &:active {
    transform: scale(0.98);
  }

  &:focus-visible {
    outline: 2px solid #3b82f6;
    outline-offset: 2px;
  }

  @media (max-width: 768px) {
    flex: 1;
    min-width: 140px;
    justify-content: center;

    &:hover {
      transform: translateY(-3px);
    }
  }

  svg {
    width: 24px;
    height: 24px;
    flex-shrink: 0;
    color: #3b82f6;
    transition: transform 0.25s ease;
  }

  &:hover svg {
    transform: scale(1.08);
  }
`;

// --- PRICING SECTION ---
export const PricingSection = styled(SectionBase)`
  background: #0f172a;
  color: #fff;
  text-align: center;

  ${SectionTitle} {
    color: #fff;
  }

  ${SectionSubtitle} {
    color: #94a3b8;
  }
`;

export const PlanTypeSelector = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.75rem;
  margin: 0 auto 3rem;
  flex-wrap: wrap;

  @media (max-width: 480px) {
    gap: 0.5rem;
    margin-bottom: 2rem;
  }
`;

export const PlanTypeButton = styled.button<{ $active: boolean }>`
  padding: 0.75rem 1.5rem;
  background-color: ${(props) => (props.$active ? "#3b82f6" : "#1e293b")};
  border: 2px solid ${(props) => (props.$active ? "#3b82f6" : "#334155")};
  border-radius: 14px;
  color: #ffffff;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 600;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  min-width: 130px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  box-shadow: ${(props) =>
    props.$active
      ? "0 6px 20px rgba(59, 130, 246, 0.4)"
      : "0 2px 8px rgba(0, 0, 0, 0.2)"};

  &:hover {
    border-color: #60a5fa;
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(59, 130, 246, 0.3);
  }

  &:active {
    transform: scale(0.98);
  }

  user-select: none;
  -webkit-tap-highlight-color: transparent;

  &:focus-visible {
    outline: 2px solid #60a5fa;
    outline-offset: 2px;
  }

  @media (max-width: 480px) {
    min-width: 96px;
    padding: 0.65rem 0.85rem;
    font-size: 0.9rem;
  }
`;

export const PlanTypeDiscount = styled.span<{ $active: boolean }>`
  font-size: 0.75rem;
  font-weight: 700;
  color: ${(props) => (props.$active ? "#1e293b" : "#93c5fd")};
  background-color: ${(props) => (props.$active ? "#ffffff" : "rgba(59, 130, 246, 0.2)")};
  padding: 2px 8px;
  border-radius: 9999px;
  user-select: none;
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.3px;
  transition: all 0.3s ease;
`;

export const PricingGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
  max-width: 1360px;
  margin: 0 auto;
  align-items: stretch;
  padding: 0 1rem;

  @media (max-width: 1200px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.75rem;
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

export const PlanUserLimit = styled.span`
  display: inline-block;
  font-size: 0.85rem;
  font-weight: 600;
  color: #93c5fd;
  background: rgba(59, 130, 246, 0.15);
  border: 1px solid rgba(59, 130, 246, 0.3);
  padding: 0.25rem 0.75rem;
  border-radius: 8px;
  margin-bottom: 0.85rem;
  width: fit-content;
  user-select: none;
  font-variant-numeric: tabular-nums;
  transition: all 0.25s ease;
`;

export const DailyPriceSmall = styled.div`
  font-size: 0.82rem;
  color: #94a3b8;
  margin-top: 5px;
  font-variant-numeric: tabular-nums;
  user-select: none;
  transition: color 0.25s ease;
`;

export const PlanCard = styled.div<{ $featured?: boolean }>`
  background: ${(props) =>
    props.$featured
      ? "linear-gradient(145deg, #1e293b 0%, #0f172a 100%)"
      : "#1e293b"};
  border: 1px solid ${(props) => (props.$featured ? "#3b82f6" : "#334155")};
  padding: 2.75rem 1.85rem 2.25rem;
  border-radius: 26px;
  text-align: left;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition:
    transform 0.3s cubic-bezier(0.16, 1, 0.3, 1),
    box-shadow 0.3s cubic-bezier(0.16, 1, 0.3, 1),
    border-color 0.3s ease;

  &:hover {
    transform: translateY(-6px);
    border-color: rgba(59, 130, 246, 0.6);
    box-shadow: 0 20px 45px -10px rgba(59, 130, 246, 0.3);

    h3 {
      color: #60a5fa;
    }

    ${PlanUserLimit} {
      background: rgba(59, 130, 246, 0.28);
      border-color: rgba(96, 165, 250, 0.5);
      color: #bfdbfe;
    }

    ${DailyPriceSmall} {
      color: #cbd5e1;
    }
  }

  &:active {
    transform: scale(0.99);
  }

  ${(props) =>
    props.$featured &&
    css`
      transform: scale(1.03);
      z-index: 2;
      box-shadow: 0 25px 50px -12px rgba(59, 130, 246, 0.35);

      &:hover {
        transform: scale(1.03) translateY(-6px);
      }

      &:active {
        transform: scale(1.01);
      }

      @media (max-width: 1200px) {
        transform: none;

        &:hover {
          transform: translateY(-6px);
        }

        &:active {
          transform: scale(0.99);
        }
      }
    `}

  @media (max-width: 1200px) {
    padding: 2.25rem 1.5rem;
  }

  @media (max-width: 768px) {
    padding: 2rem 1.25rem;
  }

  button, div[class*="Container"] {
    transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1) !important;
    cursor: pointer;

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 24px rgba(59, 130, 246, 0.35);
    }

    &:active {
      transform: scale(0.98) !important;
    }

    &:focus-visible {
      outline: 2px solid #60a5fa !important;
      outline-offset: 3px !important;
    }
  }
`;

export const PlanBadge = styled.span`
  position: absolute;
  top: -14px;
  left: 50%;
  transform: translateX(-50%);
  background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
  color: #fff;
  padding: 5px 16px;
  border-radius: 20px;
  font-size: 0.76rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  white-space: nowrap;
  box-shadow: 0 4px 14px rgba(59, 130, 246, 0.45);
  user-select: none;
  pointer-events: none;
`;

export const PlanName = styled.h3`
  font-size: 1.55rem;
  font-weight: 700;
  margin-bottom: 0.4rem;
  color: #fff;
  user-select: none;
`;

export const PriceContainer = styled.div`
  margin-bottom: 1.75rem;
`;

export const OriginalPriceStrikethrough = styled.div`
  font-size: 0.88rem;
  color: #64748b;
  text-decoration: line-through;
  margin-bottom: 3px;
  font-variant-numeric: tabular-nums;
  user-select: none;
`;

export const PlanPrice = styled.div`
  font-size: 2.75rem;
  font-weight: 800;
  color: #fff;
  line-height: 1;
  display: flex;
  align-items: baseline;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.02em;
  user-select: none;

  span.currency {
    font-size: 1.35rem;
    font-weight: 600;
    margin-right: 4px;
  }

  span.period {
    font-size: 1rem;
    font-weight: 400;
    color: #94a3b8;
    margin-left: 4px;
  }
`;

export const PlanFeatures = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0 0 2.25rem 0;
  flex: 1;

  li {
    margin-bottom: 1rem;
    color: #cbd5e1;
    display: flex;
    align-items: center;
    gap: 0.85rem;
    font-size: 0.98rem;
    transition: transform 0.2s ease, color 0.2s ease;

    &:hover {
      transform: translateX(4px);
      color: #ffffff;
    }

    svg {
      color: #3b82f6;
      flex-shrink: 0;
      user-select: none;
      transition: transform 0.2s ease;
    }

    &:hover svg {
      transform: scale(1.15);
    }
  }
`;

// --- TESTIMONIALS ---
export const TestimonialsSection = styled(SectionBase)`
  background: #f8fafc;
`;

export const TestimonialGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

export const TestimonialCard = styled.div`
  background: #fff;
  padding: 2rem;
  border-radius: 16px;
  border: 1px solid #e2e8f0;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease, border-color 0.3s ease;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg, #3b82f6, #60a5fa);
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  &::after {
    content: "“";
    position: absolute;
    top: 0.5rem;
    right: 1.25rem;
    font-size: 4rem;
    font-family: Georgia, serif;
    color: rgba(59, 130, 246, 0.12);
    line-height: 1;
    user-select: none;
    pointer-events: none;
    transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), color 0.3s ease;
  }

  p {
    transition: color 0.25s ease;
  }

  strong {
    transition: color 0.25s ease;
  }

  img {
    border: 2px solid #e2e8f0;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
    transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
    user-select: none;
    -webkit-user-drag: none;
  }

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 16px 32px -8px rgba(0, 0, 0, 0.08);
    border-color: #cbd5e1;

    &::before {
      opacity: 1;
    }

    &::after {
      color: rgba(59, 130, 246, 0.28);
      transform: scale(1.1) rotate(-6deg);
    }

    img {
      transform: scale(1.06);
      border-color: #3b82f6;
      box-shadow: 0 4px 12px rgba(59, 130, 246, 0.25);
    }

    p {
      color: #1e293b;
    }

    strong {
      color: #2563eb;
    }
  }

  &:active {
    transform: scale(0.99);
  }
`;

export const ReviewsSummary = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
  font-weight: 600;
  color: #1e293b;
  font-variant-numeric: tabular-nums;
  background: #f1f5f9;
  border: 1px solid #e2e8f0;
  padding: 6px 18px;
  border-radius: 999px;
  width: fit-content;
  margin-left: auto;
  margin-right: auto;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.03);
  user-select: none;
  transition: transform 0.25s ease;

  &:hover {
    transform: translateY(-1px);
  }

  &:active {
    transform: scale(0.98);
  }

  span {
    color: #f59e0b;
  }
`;

// --- FAQ / ADDITIONAL SECTIONS ---
export const FAQSection = styled(SectionBase)`
  background: #fff;
  max-width: 800px;
  margin: 0 auto;
`;

export const FinalCTASection = styled.div`
  background: radial-gradient(circle at 50% 100%, #1e293b 0%, #0f172a 100%);
  padding: 6rem 1rem;
  text-align: center;
  color: #fff;
  position: relative;
  overflow: hidden;
  scroll-margin-top: 80px;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 600px;
    height: 250px;
    background: radial-gradient(circle, rgba(59, 130, 246, 0.12) 0%, transparent 70%);
    pointer-events: none;
  }

  h2 {
    font-size: 3rem;
    font-weight: 800;
    user-select: none;
    margin-bottom: 1.5rem;
    position: relative;
    z-index: 1;

    @media (max-width: 768px) {
      font-size: 2rem;
    }
  }

  p {
    color: #94a3b8;
    margin-bottom: 3rem;
    font-size: 1.25rem;
    max-width: 600px;
    margin-left: auto;
    margin-right: auto;
    position: relative;
    z-index: 1;
  }

  button, div[class*="Container"] {
    transition: transform 0.25s ease, box-shadow 0.25s ease;

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 12px 28px rgba(59, 130, 246, 0.45);
    }

    &:active {
      transform: scale(0.98);
    }

    &:focus-visible {
      outline: 2px solid #ffffff;
      outline-offset: 3px;
    }
  }

  @media (max-width: 480px) {
    padding: 4rem 1rem;

    p {
      font-size: 1.1rem;
      margin-bottom: 2rem;
    }

    button, div > button {
      width: 100% !important;
      padding: 1.1rem 1.5rem !important;
    }
  }
`;

export const MobileFixedCTAButton = styled.div`
  display: none !important;
`;

// Legacy exports to prevent crashes if I miss any imports in index.tsx before I update it
// I will just map them to Empty divs or similar if strictly needed, but I plan to replace index.tsx fully.
// However, to be safe during the transition, I'll export them as aliases.

export const HeroTitle_Legacy = HeroTitle;

// =============================================
// WHATSAPP SECTION - BARBERSHOP
// =============================================

const countPulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.04); }
  100% { transform: scale(1); }
`;

const floatAnimation = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
`;

const onlinePulse = keyframes`
  0% {
    box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.7);
  }
  70% {
    box-shadow: 0 0 0 6px rgba(37, 211, 102, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(37, 211, 102, 0);
  }
`;

export const WhatsAppSection = styled.section`
  width: 100%;
  background: linear-gradient(180deg, #f8fafc 0%, #eff6ff 50%, #ffffff 100%);
  padding: 50px 20px;
  position: relative;
  overflow: hidden;
  scroll-margin-top: 70px;

  &::before {
    content: '';
    position: absolute;
    width: 600px;
    height: 600px;
    background: radial-gradient(circle, rgba(59, 130, 246, 0.08) 0%, transparent 70%);
    top: -150px;
    right: -100px;
    border-radius: 50%;
    filter: blur(60px);
    pointer-events: none;
  }

  &::after {
    content: '';
    position: absolute;
    width: 500px;
    height: 500px;
    background: radial-gradient(circle, rgba(37, 211, 102, 0.06) 0%, transparent 70%);
    bottom: -100px;
    left: -100px;
    border-radius: 50%;
    filter: blur(50px);
    pointer-events: none;
  }

  .whatsapp-inner {
    max-width: 1200px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: 1.1fr 0.9fr;
    gap: 60px;
    align-items: center;
    position: relative;
    z-index: 2;
  }

  @media (max-width: 960px) {
    padding: 60px 16px;
    .whatsapp-inner {
      grid-template-columns: 1fr;
      gap: 40px;
    }
  }
`;

export const WhatsAppContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 22px;

  @media (max-width: 960px) {
    text-align: center;
    align-items: center;
  }
`;

export const WhatsAppBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(59, 130, 246, 0.08);
  border: 1px solid rgba(59, 130, 246, 0.25);
  padding: 6px 16px;
  border-radius: 100px;
  font-size: 13px;
  font-weight: 700;
  color: #2563eb;
  width: fit-content;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  transition: all 0.25s ease;
  user-select: none;

  &:hover {
    background: rgba(59, 130, 246, 0.15);
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(59, 130, 246, 0.18);
  }
`;

export const WhatsAppHeading = styled.h2`
  font-size: 2.6rem;
  font-weight: 800;
  color: #0f172a;
  line-height: 1.18;
  margin: 0;
  letter-spacing: -0.02em;

  span {
    background: linear-gradient(90deg, #2563eb 0%, #38bdf8 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  @media (max-width: 768px) {
    font-size: 2.1rem;
  }

  @media (max-width: 480px) {
    font-size: 1.7rem;
  }
`;

export const WhatsAppDescription = styled.p`
  font-size: 1.08rem;
  color: #475569;
  line-height: 1.65;
  margin: 0;
  max-width: 520px;

  @media (max-width: 960px) {
    max-width: 100%;
  }
`;

export const WhatsAppCounter = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 16px;
  background: #ffffff;
  border: 1px solid rgba(226, 232, 240, 0.9);
  padding: 14px 22px;
  border-radius: 16px;
  box-shadow: 0 10px 25px -5px rgba(15, 23, 42, 0.06);
  width: fit-content;
  animation: ${countPulse} 4s ease-in-out infinite;
  user-select: none;
  transition: transform 0.25s ease, box-shadow 0.25s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 14px 30px -5px rgba(37, 211, 102, 0.18);
  }

  .counter-number {
    font-size: 2.2rem;
    font-weight: 900;
    color: #2563eb;
    letter-spacing: -0.5px;
    font-variant-numeric: tabular-nums;
  }

  .counter-label {
    font-size: 0.9rem;
    color: #475569;
    line-height: 1.35;
    font-weight: 600;
  }

  @media (max-width: 480px) {
    .counter-number {
      font-size: 1.8rem;
    }
    .counter-label {
      font-size: 0.82rem;
    }
  }
`;

export const WhatsAppFeatures = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  margin-top: 4px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

export const WhatsAppFeatureCard = styled.div`
  background: #ffffff;
  border-radius: 16px;
  padding: 18px;
  border: 1px solid rgba(226, 232, 240, 0.9);
  box-shadow: 0 4px 16px rgba(15, 23, 42, 0.04);
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  display: flex;
  flex-direction: column;
  text-align: left;
  -webkit-tap-highlight-color: transparent;

  &:hover {
    background: #ffffff;
    transform: translateY(-4px);
    box-shadow: 0 16px 32px -8px rgba(37, 99, 235, 0.12);
    border-color: rgba(37, 99, 235, 0.3);
  }

  &:active {
    transform: scale(0.98);
  }

  .feature-icon {
    width: 42px;
    height: 42px;
    border-radius: 12px;
    background: rgba(37, 99, 235, 0.08);
    border: 1px solid rgba(37, 99, 235, 0.15);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.3rem;
    margin-bottom: 10px;
    transition: all 0.3s ease;
  }

  &:hover .feature-icon {
    background: #2563eb;
    border-color: #2563eb;
    transform: scale(1.06);
  }

  .feature-title {
    font-size: 0.98rem;
    font-weight: 700;
    color: #0f172a;
    margin-bottom: 4px;
    transition: color 0.25s ease;
  }

  &:hover .feature-title {
    color: #2563eb;
  }

  .feature-desc {
    font-size: 0.82rem;
    color: #64748b;
    line-height: 1.5;
    transition: color 0.25s ease;
  }

  &:hover .feature-desc {
    color: #334155;
  }
`;

export const WhatsAppCTA = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
  color: #ffffff;
  font-size: 1.05rem;
  font-weight: 700;
  padding: 16px 34px;
  border-radius: 50px;
  text-decoration: none;
  box-shadow: 0 8px 24px rgba(37, 99, 235, 0.28);
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  width: fit-content;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 12px 30px rgba(37, 99, 235, 0.38);
    filter: brightness(1.06);
  }

  &:active {
    transform: scale(0.98);
  }

  &:focus-visible {
    outline: 2px solid #2563eb;
    outline-offset: 3px;
  }

  @media (max-width: 480px) {
    width: 100%;
    justify-content: center;
    font-size: 0.95rem;
    padding: 14px 24px;
  }
`;

export const WhatsAppMockupContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  animation: ${floatAnimation} 6s ease-in-out infinite;

  @media (max-width: 960px) {
    order: -1;
  }
`;

export const WAChatMockup = styled.div`
  width: 100%;
  max-width: 380px;
  background: #0f172a;
  border-radius: 38px;
  padding: 16px 8px 12px;
  box-shadow: 0 25px 60px -15px rgba(15, 23, 42, 0.2),
    0 0 0 1px rgba(255, 255, 255, 0.08);
  border: 3px solid #1e293b;
  position: relative;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica,
    Arial, sans-serif;
  text-align: left;
  transition: transform 0.4s ease, box-shadow 0.4s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 35px 80px -15px rgba(15, 23, 42, 0.3);
  }

  .phone-notch {
    width: 75px;
    height: 12px;
    background: #000000;
    border-radius: 10px;
    margin: 0 auto 12px;
  }

  .phone-screen {
    border-radius: 26px;
    overflow: hidden;
    background: #efeae2;
  }
`;

export const WAChatHeader = styled.div`
  background: #202c33;
  padding: 0.65rem 0.85rem;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  user-select: none;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);

  .back-arrow {
    color: #aebac1;
    display: flex;
    align-items: center;
    margin-right: 2px;
  }

  .avatar {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background: linear-gradient(135deg, #00a884 0%, #0077b6 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    color: #ffffff;
    font-weight: 700;
    font-size: 0.9rem;
    position: relative;
    flex-shrink: 0;

    &::after {
      content: '';
      position: absolute;
      bottom: 0px;
      right: 0px;
      width: 9px;
      height: 9px;
      background: #25d366;
      border: 2px solid #202c33;
      border-radius: 50%;
      animation: ${onlinePulse} 2s infinite ease-in-out;
    }
  }

  .info {
    flex: 1;
    min-width: 0;

    strong {
      display: block;
      color: #e9edef;
      font-size: 0.9rem;
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    span {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 0.72rem;
      color: #8696a0;
    }
  }

  .header-actions {
    display: flex;
    align-items: center;
    gap: 10px;
    color: #aebac1;
    flex-shrink: 0;
  }

  .bot-tag {
    background: rgba(0, 168, 132, 0.18);
    color: #00a884;
    font-size: 0.65rem;
    font-weight: 700;
    padding: 2px 7px;
    border-radius: 999px;
    text-transform: uppercase;
    letter-spacing: 0.03em;
  }
`;

const waPopIn = keyframes`
  0% {
    opacity: 0;
    transform: translateY(8px) scale(0.97);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`;

const waDotBounce = keyframes`
  0%, 60%, 100% { transform: translateY(0); opacity: 0.45; }
  30% { transform: translateY(-4px); opacity: 1; }
`;

export const WAChatBody = styled.div`
  background-color: #0b141a;
  background-image: radial-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px),
    radial-gradient(rgba(255, 255, 255, 0.025) 1px, transparent 1px);
  background-size: 24px 24px;
  background-position: 0 0, 12px 12px;
  padding: 0.85rem 0.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;

  .wa-date-pill {
    align-self: center;
    background: #182229;
    color: #8696a0;
    font-size: 0.68rem;
    font-weight: 600;
    padding: 4px 10px;
    border-radius: 8px;
    margin-bottom: 4px;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);
  }

  .wa-typing-dots {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 4px 2px;

    span {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #8696a0;
      animation: ${waDotBounce} 1.2s infinite ease-in-out;

      &:nth-child(2) {
        animation-delay: 0.18s;
      }
      &:nth-child(3) {
        animation-delay: 0.36s;
      }
    }
  }
`;

export const WABubble = styled.div<{ $outgoing?: boolean }>`
  max-width: 86%;
  align-self: ${(props) => (props.$outgoing ? "flex-end" : "flex-start")};
  background: ${(props) => (props.$outgoing ? "#005c4b" : "#202c33")};
  color: #e9edef;
  padding: 0.52rem 0.72rem 0.4rem;
  border-radius: ${(props) =>
    props.$outgoing ? "10px 2px 10px 10px" : "2px 10px 10px 10px"};
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.28);
  font-size: 0.83rem;
  line-height: 1.4;
  position: relative;
  animation: ${waPopIn} 0.24s cubic-bezier(0.22, 1, 0.36, 1);

  &::before {
    content: "";
    position: absolute;
    top: 0;
    ${(props) =>
      props.$outgoing
        ? "right: -6px; border-left: 7px solid #005c4b; border-bottom: 7px solid transparent;"
        : "left: -6px; border-right: 7px solid #202c33; border-bottom: 7px solid transparent;"}
    width: 0;
    height: 0;
  }

  .bubble-badge {
    display: inline-block;
    background: rgba(0, 168, 132, 0.16);
    color: #53bdeb;
    font-size: 0.67rem;
    font-weight: 700;
    padding: 2px 6px;
    border-radius: 4px;
    margin-bottom: 5px;
    text-transform: uppercase;
    user-select: none;
  }

  .time {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 3px;
    font-size: 0.65rem;
    color: rgba(233, 237, 239, 0.62);
    margin-top: 3px;
    user-select: none;

    svg {
      width: 15px;
      height: 11px;
      color: #53bdeb;
    }
  }
`;

export const WAChatFooter = styled.div`
  background: #0b141a;
  padding: 0.45rem 0.55rem 0.55rem;
  display: flex;
  align-items: center;
  gap: 0.45rem;
  user-select: none;

  .wa-input-box {
    flex: 1;
    background: #202c33;
    border-radius: 20px;
    padding: 0.42rem 0.75rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: #8696a0;
    font-size: 0.8rem;
    min-height: 34px;

    .draft-text {
      flex: 1;
      color: #e9edef;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .placeholder {
      flex: 1;
      color: #8696a0;
    }
  }

  .wa-mic-btn {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    background: #00a884;
    color: #0b141a;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
`;
