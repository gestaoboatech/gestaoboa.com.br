import styled, { keyframes } from "styled-components";

export const Container = styled.div`
  display: flex;
  width: 100%;
  flex-direction: column;
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr;

  .seo-navigation {
    display: none;
    visibility: hidden;
    position: absolute;
    left: -9999px;
  }
`;

const levitate = keyframes`
  0% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-15px);
  }
  100% {
    transform: translateY(0);
  }
`;

const pulseGlow = keyframes`
  0% {
    box-shadow: 0 0 0 0 rgba(0, 180, 216, 0.4);
  }
  70% {
    box-shadow: 0 0 0 8px rgba(0, 180, 216, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(0, 180, 216, 0);
  }
`;

export const HeroBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(0, 180, 216, 0.06);
  border: 1px solid rgba(0, 180, 216, 0.25);
  padding: 6px 16px;
  border-radius: 100px;
  font-size: 14px;
  font-weight: 600;
  color: #0077b6;
  width: fit-content;
  margin-bottom: -10px;
  cursor: pointer;
  user-select: none;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  animation: ${pulseGlow} 3s infinite;

  &:hover {
    background: rgba(0, 180, 216, 0.1);
    border-color: rgba(0, 180, 216, 0.4);
    transform: translateY(-1px);
    box-shadow: 0 4px 14px rgba(0, 180, 216, 0.18);
  }

  &:active {
    transform: scale(0.98);
  }

  span.emoji {
    font-size: 16px;
  }

  span.highlight {
    background: linear-gradient(90deg, #03045e, #0077b6);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    font-weight: 700;
  }

  @media (max-width: 960px) {
    align-self: center;
    margin-bottom: 0px;
  }

  @media (max-width: 600px) {
    font-size: 12px;
    padding: 4px 12px;
  }
`;

export const HeroFeaturePills = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 28px;
  position: relative;
  z-index: 5;
  max-width: 900px;

  @media (max-width: 600px) {
    gap: 8px;
    margin-top: 20px;
  }
`;

export const HeroFeaturePill = styled.button<{ $active?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border-radius: 999px;
  font-size: 0.9rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  border: 1.5px solid ${({ $active }) => ($active ? "#0077b6" : "rgba(148, 163, 184, 0.32)")};
  background: ${({ $active }) =>
    $active
      ? "linear-gradient(135deg, #03045e 0%, #0077b6 100%)"
      : "rgba(255, 255, 255, 0.9)"};
  color: ${({ $active }) => ($active ? "#ffffff" : "#334155")};
  box-shadow: ${({ $active }) =>
    $active
      ? "0 8px 22px -4px rgba(0, 119, 182, 0.4)"
      : "0 2px 8px rgba(15, 23, 42, 0.04)"};
  backdrop-filter: blur(8px);

  &:hover {
    transform: translateY(-2px);
    border-color: #0077b6;
    box-shadow: ${({ $active }) =>
      $active
        ? "0 10px 26px -4px rgba(0, 119, 182, 0.48)"
        : "0 6px 16px rgba(0, 119, 182, 0.14)"};
    color: ${({ $active }) => ($active ? "#ffffff" : "#0077b6")};
  }

  &:active {
    transform: scale(0.97);
  }

  .pill-emoji {
    font-size: 1.05rem;
    line-height: 1;
  }

  @media (max-width: 600px) {
    padding: 8px 13px;
    font-size: 0.8rem;
    gap: 6px;

    .pill-emoji {
      font-size: 0.95rem;
    }
  }
`;

export const HeroInteractiveScreen = styled.div`
  width: 100%;
  min-height: 440px;
  background: #f8fafc;
  padding: 28px 32px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  text-align: left;
  box-sizing: border-box;
  gap: 20px;

  .screen-top-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 12px;
    padding-bottom: 16px;
    border-bottom: 1px solid #e2e8f0;

    .screen-title-group {
      display: flex;
      flex-direction: column;
      gap: 4px;

      .screen-tag {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 0.75rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: #0077b6;
        background: rgba(0, 119, 182, 0.1);
        padding: 4px 10px;
        border-radius: 999px;
        width: fit-content;
      }

      h3 {
        margin: 0;
        font-size: 1.35rem;
        font-weight: 800;
        color: #0f172a;
      }

      p {
        margin: 0;
        font-size: 0.9rem;
        color: #64748b;
      }
    }

    .screen-metric-badge {
      background: linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%);
      border: 1px solid #a7f3d0;
      color: #065f46;
      padding: 8px 14px;
      border-radius: 12px;
      display: flex;
      flex-direction: column;
      align-items: flex-end;

      strong {
        font-size: 1.1rem;
        font-weight: 800;
        color: #047857;
      }

      span {
        font-size: 0.74rem;
        font-weight: 600;
      }
    }
  }

  .screen-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
    flex: 1;
  }

  .screen-card {
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 14px;
    padding: 18px;
    box-shadow: 0 4px 12px rgba(15, 23, 42, 0.03);
    display: flex;
    flex-direction: column;
    gap: 10px;

    .card-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;

      .card-title {
        font-size: 0.92rem;
        font-weight: 700;
        color: #0f172a;
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .card-pill {
        font-size: 0.72rem;
        font-weight: 700;
        padding: 3px 9px;
        border-radius: 999px;
        background: #e0f2fe;
        color: #0369a1;

        &.green {
          background: #dcfce7;
          color: #15803d;
        }

        &.amber {
          background: #fef3c7;
          color: #b45309;
        }
      }
    }

    .card-desc {
      margin: 0;
      font-size: 0.84rem;
      color: #475569;
      line-height: 1.45;
    }

    .card-highlight-box {
      margin-top: auto;
      background: #f8fafc;
      border: 1px dashed #cbd5e1;
      border-radius: 10px;
      padding: 10px 12px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 0.82rem;
      font-weight: 600;
      color: #1e293b;

      .price-up {
        color: #16a34a;
        font-weight: 800;
      }
    }
  }

  @media (max-width: 800px) {
    padding: 18px 16px;
    min-height: auto;

    .screen-grid {
      grid-template-columns: 1fr;
    }

    .screen-top-bar .screen-metric-badge {
      align-items: flex-start;
    }
  }
`;

export const Banner = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  grid-column: span 12;
  padding: 95px 24px 44px;
  min-height: auto;
  position: relative;
  overflow: hidden;
  background: linear-gradient(180deg, #f8fafc 0%, #eff6ff 100%);
  scroll-margin-top: 70px;

  /* Soft modern radial glows for background depth */
  &::before {
    content: '';
    position: absolute;
    width: 600px;
    height: 600px;
    background: radial-gradient(circle, rgba(0, 180, 216, 0.08) 0%, rgba(0, 180, 216, 0) 70%);
    top: -200px;
    right: -100px;
    border-radius: 50%;
    filter: blur(80px);
    z-index: 1;
    pointer-events: none;
  }

  &::after {
    content: '';
    position: absolute;
    width: 600px;
    height: 600px;
    background: radial-gradient(circle, rgba(3, 4, 94, 0.05) 0%, rgba(3, 4, 94, 0) 70%);
    bottom: -200px;
    left: -100px;
    border-radius: 50%;
    filter: blur(80px);
    z-index: 1;
    pointer-events: none;
  }

  .content, .dual-showcase-container {
    position: relative;
    z-index: 2;
  }

  .content {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 18px;
    max-width: 820px;
  }

  .content .badge-link {
    text-decoration: none;
    width: fit-content;
    border-radius: 100px;
    display: inline-flex;

    &:focus-visible {
      outline: 2px solid #0077b6;
      outline-offset: 4px;
    }
  }

  .content .title {
    font-weight: 800;
    font-size: 42px;
    text-align: center;
    max-width: 800px;
    line-height: 1.15;
    color: #0f172a;
    letter-spacing: -1px;

    span.highlight-text {
      background: linear-gradient(90deg, #0077b6 0%, #00b4d8 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
  }

  .content .subtitle {
    font-weight: 400;
    font-size: 1.05rem;
    color: #475569;
    text-align: center;
    max-width: 620px;
    line-height: 1.55;
  }

  .content .subtitle span {
    font-weight: 700;
    color: #0077b6;
  }

  .content .buttons {
    display: flex;
    gap: 14px;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    margin-top: 4px;
  }

  .content .buttons .button-link {
    text-decoration: none;
    display: inline-flex;
    border-radius: 10px;
    user-select: none;
    transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);

    &:hover {
      transform: translateY(-2px);
    }

    &:active {
      transform: scale(0.98);
    }

    &:focus-visible {
      outline: 2px solid #0077b6;
      outline-offset: 3px;
    }
  }

  .content .buttons .button {
    width: auto;
    min-width: 200px;
  }

  .dual-showcase-container {
    display: flex;
    position: relative;
    width: 100%;
    max-width: 960px;
    margin-top: 36px;
    align-items: flex-end;
    justify-content: center;
    padding-right: 40px;

    .showcase-glow-flare {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 95%;
      height: 85%;
      background: radial-gradient(ellipse at center, rgba(0, 180, 216, 0.22) 0%, rgba(3, 4, 94, 0.06) 55%, transparent 80%);
      filter: blur(65px);
      pointer-events: none;
      z-index: 1;
    }

    /* Computador / Web Browser Mockup */
    .desktop-web-mockup {
      position: relative;
      z-index: 2;
      width: 86%;
      max-width: 820px;
      background: #0f172a;
      border-radius: 20px;
      border: 1px solid rgba(255, 255, 255, 0.22);
      box-shadow:
        0 30px 80px -15px rgba(3, 4, 94, 0.28),
        0 0 0 1px rgba(255, 255, 255, 0.08),
        inset 0 1px 0 rgba(255, 255, 255, 0.25);
      overflow: hidden;
      transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1);

      &:hover {
        transform: translateY(-4px);
        box-shadow:
          0 40px 100px -20px rgba(0, 180, 216, 0.35),
          0 0 0 1px rgba(255, 255, 255, 0.15),
          inset 0 1px 0 rgba(255, 255, 255, 0.3);

        .desktop-screen img {
          transform: scale(1.01);
        }
      }

      .desktop-window-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        background: #1e293b;
        padding: 12px 20px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);

        .window-dots {
          display: flex;
          align-items: center;
          gap: 8px;

          .dot {
            width: 12px;
            height: 12px;
            border-radius: 50%;
            display: inline-block;
            cursor: pointer;
            transition: transform 0.2s ease;

            &:hover {
              transform: scale(1.18);
            }

            &.red { background: #ef4444; }
            &.yellow { background: #f59e0b; }
            &.green { background: #10b981; }
          }
        }

        .window-address-bar {
          display: flex;
          align-items: center;
          gap: 6px;
          background: rgba(15, 23, 42, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: #94a3b8;
          padding: 6px 20px;
          border-radius: 50px;
          font-size: 0.82rem;
          font-weight: 600;
          user-select: none;
          transition: all 0.25s ease;

          &:hover {
            background: rgba(15, 23, 42, 0.85);
            border-color: rgba(0, 180, 216, 0.35);
            color: #cbd5e1;
          }

          .lock-icon {
            font-size: 0.75rem;
          }
        }

        .window-badge {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.78rem;
          font-weight: 700;
          color: #38bdf8;
          background: rgba(56, 189, 248, 0.1);
          padding: 4px 12px;
          border-radius: 50px;
          user-select: none;
        }
      }

      .desktop-screen {
        width: 100%;
        background: #ffffff;
        border-top: 1px solid rgba(255, 255, 255, 0.08);
        overflow: hidden;

        img {
          width: 100%;
          height: auto;
          max-height: 520px;
          object-fit: cover;
          display: block;
          user-select: none;
          -webkit-user-drag: none;
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
      }
    }

    /* Celular / Mobile Smartphone Mockup Sobreposto */
    .mobile-app-mockup {
      position: absolute;
      right: 0;
      bottom: -20px;
      z-index: 10;
      width: 240px;
      background: #090d16;
      border-radius: 36px;
      padding: 12px 8px 12px;
      box-shadow:
        0 30px 70px -10px rgba(0, 0, 0, 0.65),
        0 10px 25px -5px rgba(3, 4, 94, 0.35),
        inset 0 1px 0 rgba(255, 255, 255, 0.25);
      border: 2.5px solid rgba(255, 255, 255, 0.18);
      animation: ${levitate} 6s ease-in-out infinite;
      transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.35s ease;

      &:hover {
        animation-play-state: paused;
        transform: translateY(-4px) scale(1.02);
        box-shadow:
          0 35px 85px -10px rgba(0, 0, 0, 0.75),
          0 14px 30px -5px rgba(3, 4, 94, 0.45),
          inset 0 1px 0 rgba(255, 255, 255, 0.3);
      }

      .phone-top-speaker {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        margin-bottom: 7px;
        height: 5px;

        .speaker-bar {
          width: 34px;
          height: 3px;
          border-radius: 3px;
          background: #232d3d;
        }

        .camera-lens {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #151d28;
          border: 1px solid #283447;
        }
      }

      .phone-screen {
        width: 100%;
        background: #03045E;
        border-radius: 26px;
        overflow: hidden;
        line-height: 0;

        img {
          width: 100%;
          height: auto;
          display: block;
          object-fit: cover;
          border-radius: 26px;
          user-select: none;
          -webkit-user-drag: none;
        }
      }
    }
  }

  @media (max-width: 1300px) {
    padding: 90px 24px 38px;

    .content .title {
      font-size: 38px;
      max-width: 700px;
    }

    .dual-showcase-container {
      max-width: 880px;

      .mobile-app-mockup {
        width: 210px;
        right: 0;
        bottom: -15px;
      }
    }
  }

  @media (max-width: 960px) {
    padding: 85px 20px 32px;

    .content .title {
      font-size: 32px;
      max-width: 100%;
    }

    .content .subtitle {
      font-size: 1rem;
    }

    .dual-showcase-container {
      padding-right: 0;
      flex-direction: column;
      align-items: center;

      .desktop-web-mockup {
        width: 100%;
        max-width: 650px;
      }

      .mobile-app-mockup {
        position: relative;
        right: auto;
        bottom: auto;
        margin-top: -35px;
        width: 200px;
        animation: none;
      }
    }
  }

  @media (max-width: 800px) {
    padding: 80px 16px 28px;

    .content .title {
      font-size: 28px;
    }

    .content .subtitle {
      font-size: 0.95rem;
    }

    .content .buttons .button {
      width: 180px;
    }

    .dual-showcase-container {
      margin-top: 24px;

      .desktop-web-mockup .desktop-window-header {
        padding: 8px 12px;

        .window-badge {
          display: none;
        }
      }
    }
  }

  @media (max-width: 600px) {
    padding: 72px 14px 24px;

    .content {
      gap: 14px;
      width: 100%;
    }

    .content .title {
      font-size: 23px;
      letter-spacing: -0.5px;
    }

    .content .subtitle {
      font-size: 0.9rem;
    }

    .content .buttons {
      flex-direction: column;
      gap: 10px;
      width: 100%;
    }

    .content .buttons .button-link {
      width: 100%;
    }

    .content .buttons .button {
      width: 100%;
      min-width: unset;
    }

    .dual-showcase-container {
      margin-top: 18px;

      .desktop-web-mockup {
        border-radius: 12px;

        .desktop-window-header .window-address-bar {
          font-size: 0.72rem;
          padding: 4px 10px;
        }
      }

      .mobile-app-mockup {
        margin-top: -25px;
        width: 195px;
        border-radius: 30px;
        padding: 10px 7px 10px;

        .phone-screen {
          border-radius: 22px;

          img {
            border-radius: 22px;
          }
        }
      }
    }
  }
`;

export const Awards = styled.div`
  display: flex;
  grid-column: span 12;
  justify-content: space-around;
  width: 100%;
  padding-top: 26px;
  padding-bottom: 26px;
  background-color: #03045e;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);

  .item {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px;
    color: #fff;
    padding: 8px 16px;
    border-radius: 12px;
    justify-content: center;
    transition: transform 0.3s ease, background-color 0.25s ease;
    user-select: none;

    &:hover {
      transform: translateY(-2px);
      background: rgba(255, 255, 255, 0.05);

      .number {
        color: #00b4d8;
        text-shadow: 0 0 16px rgba(0, 180, 216, 0.4);
      }
    }
  }

  .award-pair {
    display: flex;
    align-items: center;
    gap: 12px;
    margin: 0 10px;
    position: relative;

    &:not(:last-child)::after {
      content: '';
      position: absolute;
      right: -15px;
      top: 15%;
      height: 70%;
      width: 1px;
      background: rgba(255, 255, 255, 0.12);
      pointer-events: none;
    }
  }

  .item .number {
    font-weight: bold;
    font-size: 34px;
    font-variant-numeric: tabular-nums;
    letter-spacing: -0.02em;
    transition: color 0.25s ease, text-shadow 0.25s ease;
  }

  .item .text {
    font-size: 14.5px;
    max-width: 290px;
    line-height: 1.35;
    margin-bottom: 0px;
  }

  @media (max-width: 768px) {
    .item {
      flex-direction: column;
      text-align: center;
    }

    .award-pair {
      flex-direction: column;
      margin-bottom: 14px;

      &:not(:last-child)::after {
        display: none;
      }
    }

    .item .number {
      font-size: 28px;
    }

    .item .text {
      font-size: 14px;
      max-width: 100%;
      padding: 0 8px;
    }
  }

  @media (max-width: 600px) {
    .item .number {
      font-size: 24px;
    }

    .item .text {
      font-size: 13.5px;
    }
  }
`;

export const Solutions = styled.div`
  display: flex;
  flex-direction: column;
  grid-column: span 12;
  position: relative;
  scroll-margin-top: 70px;

  .solutionBanner {
    width: 100%;
    display: flex;
    height: 360px;
    background-image: url(/entrepreneur.png);
    background-position: center;
    background-size: cover;
    position: relative;
    justify-content: center;
    align-items: end;
  }

  .solutionBanner .vignette {
    display: flex;
    width: 100%;
    position: absolute;
    height: 360px;
    background: linear-gradient(rgba(0, 0, 0, 0.1) 20%, rgba(0, 0, 0, 0.8));
  }

  .solutionBanner .title {
    font-size: 38px;
    font-weight: bold;
    margin-bottom: 30px;
    color: #fff;
    z-index: 100;
  }

  /* Seção de Métricas - Números que falam por si */
  .metrics-section {
    background: linear-gradient(135deg, #03045e 0%, #0077b6 100%);
    padding: 2.75rem 1.5rem;
    text-align: center;

    .metrics-title {
      font-size: 2rem;
      font-weight: 700;
      color: #ffffff;
      margin-bottom: 0.5rem;
    }

    .metrics-subtitle {
      font-size: 1rem;
      color: rgba(255, 255, 255, 0.8);
      margin-bottom: 2rem;
    }

    .metrics-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1.25rem;
      max-width: 1200px;
      margin: 0 auto;
    }

    .metric-card {
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.15);
      border-top: 1px solid rgba(255, 255, 255, 0.28);
      border-radius: 14px;
      padding: 1.5rem 1.25rem;
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
      position: relative;
      overflow: hidden;
      cursor: default;
      user-select: none;

      &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 16px;
        right: 16px;
        height: 2px;
        background: linear-gradient(90deg, #0077b6, #00b4d8);
        opacity: 0;
        transition: opacity 0.3s ease;
        border-radius: 2px;
        pointer-events: none;
      }

      &:hover {
        background: rgba(255, 255, 255, 0.13);
        border-color: rgba(255, 255, 255, 0.3);
        transform: translateY(-5px);
        box-shadow: 0 12px 28px rgba(0, 0, 0, 0.2);

        &::before {
          opacity: 1;
        }

        .metric-value {
          transform: scale(1.02);
          text-shadow: 0 0 16px rgba(0, 180, 216, 0.45);
        }
      }

      &:nth-child(4):hover {
        border-color: rgba(37, 211, 102, 0.4);
        box-shadow: 0 12px 28px rgba(37, 211, 102, 0.2);

        &::before {
          background: linear-gradient(90deg, #25d366, #128c7e);
        }

        .metric-icon {
          background: rgba(37, 211, 102, 0.2);
        }

        .metric-value {
          text-shadow: 0 0 16px rgba(37, 211, 102, 0.5);
        }
      }

      &:active {
        transform: translateY(-2px) scale(0.98);
      }

      .metric-icon {
        width: 56px;
        height: 56px;
        background: rgba(255, 255, 255, 0.1);
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto 1.25rem;
        transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.3s ease;

        svg {
          stroke: #00b4d8;
          transition: transform 0.3s ease;
        }
      }

      &:hover .metric-icon {
        transform: scale(1.08);
        background: rgba(255, 255, 255, 0.18);

        svg {
          transform: scale(1.1);
        }
      }

      .metric-value {
        font-size: 2rem;
        font-weight: 700;
        color: #ffffff;
        margin-bottom: 0.5rem;
        font-variant-numeric: tabular-nums;
        letter-spacing: -0.01em;
        user-select: none;
        transition: transform 0.25s ease, text-shadow 0.25s ease;
      }

      .metric-label {
        font-size: 1.1rem;
        font-weight: 600;
        color: #ffffff;
        margin-bottom: 0.25rem;
        user-select: none;
      }

      .metric-description {
        font-size: 0.9rem;
        color: rgba(255, 255, 255, 0.7);
        user-select: none;
      }
    }

    @media (max-width: 1024px) {
      padding: 3rem 1.5rem;

      .metrics-title {
        font-size: 2rem;
      }

      .metrics-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 1.25rem;
      }

      .metric-card {
        padding: 1.5rem 1rem;

        .metric-value {
          font-size: 2rem;
        }
      }
    }

    @media (max-width: 600px) {
      padding: 2.5rem 1rem;

      .metrics-title {
        font-size: 1.75rem;
      }

      .metrics-subtitle {
        font-size: 1rem;
        margin-bottom: 2rem;
      }

      .metrics-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 1rem;
      }

      .metric-card {
        padding: 1.25rem 0.75rem;

        .metric-icon {
          width: 44px;
          height: 44px;
          margin-bottom: 1rem;

          svg {
            width: 22px;
            height: 22px;
          }
        }

        .metric-value {
          font-size: 1.75rem;
        }

        .metric-label {
          font-size: 0.95rem;
        }

        .metric-description {
          font-size: 0.8rem;
        }
      }
    }
  }

  .benefits {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.5rem;
    padding: 3rem 4rem;
    max-width: 1400px;
    margin: 0 auto;

    .benefit {
      background: #ffffff;
      border-radius: 12px;
      padding: 1.5rem;
      text-align: left;
      transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.35s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
      border: 1px solid #f0f0f0;

      &:hover {
        transform: translateY(-4px);
        box-shadow: 0 12px 28px rgba(3, 4, 94, 0.08);
        border-color: rgba(0, 119, 182, 0.2);
      }

      &:active {
        transform: scale(0.99);
      }

      .benefit-icon {
        width: 48px;
        height: 48px;
        margin-bottom: 1rem;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #f5f8fc;
        border-radius: 12px;
        transition: transform 0.3s ease, background-color 0.3s ease;

        svg {
          width: 24px;
          height: 24px;
        }
      }

      &:hover .benefit-icon {
        transform: scale(1.06);
        background: #eef5fc;
      }

      .info {
        .title {
          font-size: 1.1rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
          color: #1a1a1a;
          transition: color 0.25s ease;
        }

        .subtitle {
          font-size: 0.9rem;
          color: #666;
          line-height: 1.5;
          margin-bottom: 1rem;
        }
      }

      .benefit-button {
        text-decoration: none;
        display: inline-flex;
        align-items: center;
        color: #0077b6;
        font-size: 0.9rem;
        font-weight: 500;
        transition: color 0.2s ease, transform 0.2s ease;
        
        &:hover {
          color: #03045e;
        }

        &:active {
          transform: scale(0.98);
        }

        &:focus-visible {
          outline: 2px solid #0077b6;
          outline-offset: 2px;
          border-radius: 4px;
        }
      }
    }

    @media (max-width: 1024px) {
      padding: 2rem;
      gap: 1.25rem;
    }

    @media (max-width: 768px) {
      grid-template-columns: repeat(2, 1fr);
      gap: 1rem;
      padding: 1.5rem;

      .benefit {
        padding: 1.25rem;
      }
    }

    @media (max-width: 480px) {
      grid-template-columns: 1fr;
      padding: 1rem;
    }
  }

  .benefits-section {
    padding: 3.5rem 1.5rem;
    background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
    
    .benefits-title {
      text-align: center;
      font-size: 2rem;
      font-weight: 800;
      color: #03045e;
      margin-bottom: 2.25rem;
    }

    .benefits {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.25rem;
      max-width: 1400px;
      margin: 0 auto;

      .benefit {
        display: flex;
        align-items: flex-start;
        gap: 1.15rem;
        background: rgba(255, 255, 255, 0.7);
        backdrop-filter: blur(12px);
        border-radius: 16px;
        padding: 1.5rem 1.25rem;
        transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        box-shadow: 0 10px 30px -10px rgba(3, 4, 94, 0.04);
        border: 1px solid rgba(226, 232, 240, 0.8);

        &:hover {
          background: #ffffff;
          transform: translateY(-6px);
          box-shadow: 0 20px 40px -15px rgba(3, 4, 94, 0.1);
          border-color: rgba(0, 119, 182, 0.25);

          .benefit-content .benefit-title {
            color: #0077b6;
          }

          .benefit-content .benefit-description {
            color: #334155;
          }

          .benefit-link {
            color: #03045e;
            transform: translateX(4px);
            gap: 7px;
          }
        }

        &:active {
          transform: translateY(-2px) scale(0.99);
        }

        .benefit-icon {
          flex-shrink: 0;
          width: 52px;
          height: 52px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(0, 119, 182, 0.06);
          border: 1px solid rgba(0, 119, 182, 0.15);
          border-radius: 14px;
          user-select: none;
          transition: all 0.3s ease;

          svg {
            width: 24px;
            height: 24px;
            stroke: #0077b6;
            transition: transform 0.3s ease;
          }
        }

        &:hover .benefit-icon {
          background: #0077b6;
          border-color: #0077b6;
          box-shadow: 0 6px 16px rgba(0, 119, 182, 0.3);

          svg {
            stroke: #ffffff;
            transform: scale(1.1);
          }
        }

        &::before {
          content: '';
          position: absolute;
          top: 0;
          left: 16px;
          right: 16px;
          height: 3px;
          background: linear-gradient(90deg, #0077b6, #00b4d8);
          opacity: 0;
          transition: opacity 0.3s ease;
          border-radius: 4px;
          pointer-events: none;
        }

        &:hover::before {
          opacity: 1;
        }

        .benefit-content {
          flex: 1;
          text-align: left;

          .benefit-title {
            font-size: 1.15rem;
            font-weight: 700;
            margin-bottom: 0.5rem;
            color: #1e293b;
            transition: color 0.25s ease;
          }

          .benefit-description {
            font-size: 0.95rem;
            color: #64748b;
            line-height: 1.6;
            margin-bottom: 0.75rem;
            transition: color 0.25s ease;
          }

          .benefit-link {
            text-decoration: none;
            display: inline-flex;
            align-items: center;
            gap: 4px;
            color: #0077b6;
            font-size: 0.9rem;
            font-weight: 700;
            transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
            
            &:hover {
              color: #03045e;
              transform: translateX(4px);
              gap: 7px;
            }

            &:active {
              transform: scale(0.98);
            }

            &:focus-visible {
              outline: 2px solid #0077b6;
              outline-offset: 2px;
              border-radius: 4px;
            }
          }
        }
      }
    }

    @media (max-width: 1200px) {
      padding: 4rem 1.5rem;
      
      .benefits-title {
        font-size: 2.2rem;
        margin-bottom: 3rem;
      }
      
      .benefits {
        gap: 1.5rem;
      }
    }

    @media (max-width: 960px) {
      .benefits {
        grid-template-columns: repeat(2, 1fr);
        gap: 1.25rem;
      }
    }

    @media (max-width: 768px) {
      padding: 3rem 1rem;
      
      .benefits-title {
        font-size: 1.85rem;
        margin-bottom: 2rem;
      }
      
      .benefits {
        grid-template-columns: repeat(2, 1fr);
        gap: 1rem;

        .benefit {
          padding: 1.5rem 1.25rem;
        }
      }
    }

    @media (max-width: 600px) {
      .benefits {
        grid-template-columns: 1fr;
      }
    }
  }

  .try-free-button-container {
    display: flex;
    justify-content: center;
    margin: 3rem 0;

    .try-free-button {
      text-decoration: none;
      max-width: 300px;
      width: 100%;
      display: inline-block;
      transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);

      &:hover {
        transform: translateY(-2px);
      }

      &:active {
        transform: scale(0.98);
      }

      &:focus-visible {
        outline: 2px solid #0077b6;
        outline-offset: 3px;
        border-radius: 10px;
      }
    }
  }

  .tutorial {
    display: grid;
    padding: 44px 5%;
    align-items: center;
    justify-content: center;
    width: 100%;
    max-width: 1200px;
    margin: 1.5rem auto 3rem;
    box-sizing: border-box;
    grid-template-columns: 3fr 1.2fr;
    grid-column-gap: 36px;
    background: #ffffff;
    border: 1px solid rgba(226, 232, 240, 0.9);
    border-radius: 28px;
    box-shadow: 0 10px 30px -10px rgba(3, 4, 94, 0.05);
  }

  .tutorial .callout {
    display: flex;
    flex-direction: column;
    gap: 24px;
    justify-content: center;
  }

  .tutorial .callout .title {
    font-size: 34px;
    font-weight: 800;
    color: #03045e;
    line-height: 1.18;
    letter-spacing: -0.02em;
  }

  .tutorial .callout .description {
    font-size: 16px;
    color: #475569;
    line-height: 1.6;
  }

  .tutorial .callout span {
    font-weight: 800;
    background: linear-gradient(135deg, #0077b6 0%, #00b4d8 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .tutorial .callout .buttons {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 20px;

    .or {
      font-size: 0.95rem;
      font-weight: 700;
      color: #94a3b8;
      user-select: none;
      text-transform: lowercase;
    }
  }

  .tutorial .callout .buttons .top {
    display: flex;
    gap: 72px;
    align-items: center;
  }

  .tutorial .callout .buttons a {
    width: 276px;
    height: 50px;
    text-align: center;
    text-decoration: none;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 10px;
    font-weight: bold;
    gap: 10px;
    user-select: none;
  }

  .tutorial .callout .buttons img.ios-icon {
    margin-top: -6px;
  }

  a.unfocused {
    border: 1.5px solid #03045e;
    color: #03045e;
    transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);

    img {
      transition: transform 0.25s ease;
    }

    &:hover {
      background: rgba(3, 4, 94, 0.06);
      transform: translateY(-2px);
      box-shadow: 0 6px 16px rgba(3, 4, 94, 0.12);

      img {
        transform: scale(1.12);
      }
    }

    &:active {
      transform: scale(0.98);
    }

    &:focus-visible {
      outline: 2px solid #0077b6;
      outline-offset: 3px;
    }
  }

  a.focused {
    background-color: #03045e;
    color: #fff;
    transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);

    &:hover {
      background-color: #0077b6;
      transform: translateY(-2px);
      box-shadow: 0 8px 24px rgba(3, 4, 94, 0.25);
    }

    &:active {
      transform: scale(0.98);
    }

    &:focus-visible {
      outline: 2px solid #03045e;
      outline-offset: 3px;
    }
  }

  .player {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
  }

  @media (max-width: 1780px) {
    .solutionBanner .title {
      font-size: 64px;
      width: calc(100% - 200px);
    }

    .benefits {
      align-items: center;
      width: calc(100% - 200px);
    }

    .tutorial {
      padding: 50px 36px;
      width: calc(100% - 40px);
      max-width: 1200px;
      grid-template-columns: 1.3fr 1fr;
    }

    .tutorial .callout .buttons {
      gap: 30px;
    }

    .tutorial .callout .buttons .top {
      gap: 30px;
    }
  }

  @media (max-width: 1280px) {
    .benefits {
      grid-template-columns: 1fr 1fr;
    }

    .tutorial {
      display: flex;
      flex-direction: column;
      gap: 70px;
    }
  }

  @media (max-width: 1024px) {
  }

  @media (max-width: 800px) {
    .benefits {
      align-items: center;
      width: calc(100%);
      padding: 0px;
      padding-top: 50px;
      padding-bottom: 50px;
      grid-column-gap: 50px;
    }

    .benefits .benefit img {
      width: 250px;
      height: 250px;
    }

    .benefits .benefit .title {
      width: 250px;
    }

    .benefits .benefit .subtitle {
      width: 250px;
    }
  }

  @media (max-width: 800px) {
    .tutorial .callout .buttons .top {
      display: flex;
      flex-direction: column;
      gap: 30px;
    }

    .solutionBanner .title {
      font-size: 48px;
      justify-content: center;
      text-align: center;
    }

    .tutorial .callout .buttons .or {
      display: none;
    }
  }

  @media (max-width: 600px) {
    gap: 60px;

    .solutionBanner {
      height: 350px;
      background-image: url(/unsplash_-sRVfY0f2d8.png);
    }

    .solutionBanner .vignette {
      height: 350px;
      background: linear-gradient(rgba(0, 0, 0, 0.5) 20%, rgba(0, 0, 0, 0.8));
      background-position: left;
    }

    .solutionBanner .title {
      font-size: 32px;
      margin-bottom: 60px;
      justify-content: center;
      text-align: center;
    }

    .benefits {
      padding: 10px;
      display: flex;
      width: calc(100% - 20px);
      flex-direction: column;
      padding-top: 30px;
      gap: 50px;
    }

    .benefits .benefit {
      display: flex;
      flex-direction: column;
      gap: 24px;
      align-items: center;
      height: fit-content;
    }

    .benefits .benefit img {
      width: 250px;
      height: 250px;
    }

    .benefits .benefit .title {
      width: calc(100% - 20px);
      font-size: 26px;
    }

    .benefits .benefit .subtitle {
      width: calc(100% - 20px);
      font-weight: normal;
      font-size: 16px;
    }

    .tutorial {
      display: flex;
      flex-direction: column;
      padding: 32px 20px;
      width: calc(100% - 24px);
      margin: 20px auto 50px;
      border-radius: 20px;
    }

    .tutorial .callout {
      width: 100%;
      margin-bottom: 40px;
    }

    .tutorial .callout .title {
      font-size: 32px;
    }

    .tutorial .callout .description {
      font-size: 20px;
    }

    .tutorial .callout .buttons {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      gap: 30px;

      a {
        width: 100%;
        max-width: 280px;
      }
    }
  }
`;

export const Team = styled.div`
  display: flex;
  flex-direction: column;
  grid-column: span 12;
  padding: 48px 24px;
  background: linear-gradient(135deg, #03045e 0%, #023e8a 100%);
  color: #fff;
  gap: 28px;
  position: relative;

  .title {
    text-align: center;
    font-weight: 800;
    font-size: 36px;
    background: linear-gradient(90deg, #fff 0%, #caf0f8 100%);
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    margin-bottom: 14px;
  }

  .subtitle {
    text-align: center;
    font-size: 17px;
    color: #90e0ef;
    max-width: 800px;
    margin: 0 auto;
  }

  .scroll-container {
    position: relative;
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
  }

  .items {
    display: flex;
    overflow-x: hidden;
    gap: 40px;
    padding: 20px;
    width: 100%;
    max-width: 1400px;
    margin: 0 auto;
    scroll-behavior: smooth;
    scroll-snap-type: x mandatory;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none; /* Firefox */
    -ms-overflow-style: none; /* IE and Edge */

    &::-webkit-scrollbar {
      display: none; /* Chrome, Safari and Opera */
    }
  }

  .member {
    display: flex;
    flex-direction: column;
    align-items: center;
    background: rgba(255, 255, 255, 0.05);
    border-radius: 20px;
    padding: 20px 20px;
    transition: all 0.3s ease;
    position: relative;
    overflow: hidden;
    min-width: calc((100% - 80px) / 3);
    flex: 0 0 auto;
    scroll-snap-align: center;
    user-select: none;

    &:hover {
      transform: translateY(-10px);
      background: rgba(255, 255, 255, 0.1);
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);

      &::before {
        transform: translateX(100%);
      }
    }

    &::before {
      content: "";
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(
        90deg,
        transparent,
        rgba(255, 255, 255, 0.2),
        transparent
      );
      transition: transform 0.5s;
    }

    img {
      width: 160px;
      height: 160px;
      border-radius: 20px;
      object-fit: cover;
      margin-bottom: 15px;
      border: 4px solid rgba(255, 255, 255, 0.1);
      transition: all 0.3s ease;

      &:hover {
        border-color: #90e0ef;
        transform: scale(1.05);
      }
    }

    .name {
      font-size: 22px;
      font-weight: bold;
      margin: 8px 0;
      color: #fff;
    }

    .subtitle {
      font-size: 22px;
      color: #90e0ef;
      text-align: center;
      font-style: bold;
    }

    .role-description {
      font-size: 14px;
      color: #caf0f8;
      text-align: center;
      margin-top: 10px;
      line-height: 1.3;
      opacity: 0.9;
    }
  }

  .scroll-button {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.2);
    border: 2px solid rgba(255, 255, 255, 0.3);
    color: white;
    font-size: 20px;
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    user-select: none;
    -webkit-tap-highlight-color: transparent;
    z-index: 10;
    display: flex;
    align-items: center;
    justify-content: center;

    &:hover {
      background: rgba(255, 255, 255, 0.3);
      border-color: rgba(255, 255, 255, 0.45);
      transform: translateY(-50%) scale(1.05);
    }

    &:active {
      transform: translateY(-50%) scale(0.92);
    }

    &:focus-visible {
      outline: 2px solid #caf0f8;
      outline-offset: 2px;
    }

    &.left {
      left: 5px;
    }

    &.right {
      right: 5px;
    }

    @media (max-width: 768px) {
      width: 35px;
      height: 35px;
      font-size: 18px;
      background: rgba(255, 255, 255, 0.25);
      border-color: rgba(255, 255, 255, 0.35);
      top: calc(50% - 30px);

      &.left {
        left: 2px;
      }

      &.right {
        right: 2px;
      }

      &:active {
        background: rgba(255, 255, 255, 0.35);
        transform: translateY(-50%) scale(0.95);
      }
    }

    @media (max-width: 480px) {
      width: 30px;
      height: 30px;
      font-size: 16px;
    }
  }

  @media (max-width: 1024px) {
    padding: 38px 20px;

    .title {
      font-size: 30px;
    }

    .subtitle {
      font-size: 16px;
    }

    .member {
      min-width: calc(50% - 20px); /* 2 items per view on smaller screens */
    }

    .member img {
      width: 140px;
      height: 140px;
    }
  }

  @media (max-width: 768px) {
    padding: 30px 10px;
    gap: 20px;

    .title {
      font-size: 24px;
      margin-bottom: 10px;
    }

    .subtitle {
      font-size: 16px;
      padding: 0 15px;
    }

    .items {
      padding: 10px;
      gap: 15px;
      overflow-x: auto; // Change to auto for better mobile scrolling
    }

    .member {
      min-width: calc(100% - 30px);
      padding: 15px;
      margin: 0 15px;

      img {
        width: 100px;
        height: 100px;
        margin-bottom: 10px;
      }

      .name {
        font-size: 18px;
        margin: 5px 0;
      }

      .subtitle {
        font-size: 14px;
        padding: 0;
      }

      .role-description {
        font-size: 12px;
        margin-top: 8px;
        padding: 0 10px;
      }

      &:hover {
        transform: translateY(-5px); // Reduce hover effect on mobile
      }
    }

    // Add visual cue for scrolling
    &::after {
      content: "";
      position: absolute;
      bottom: 15px;
      left: 50%;
      transform: translateX(-50%);
      width: 50px;
      height: 4px;
      background: rgba(255, 255, 255, 0.2);
      border-radius: 2px;
      animation: pulse 2s infinite;
    }

    @keyframes pulse {
      0% {
        opacity: 0.2;
      }
      50% {
        opacity: 0.8;
      }
      100% {
        opacity: 0.2;
      }
    }
  }

  @media (max-width: 480px) {
    padding: 30px 5px;

    .member {
      margin: 0 10px;

      img {
        width: 80px;
        height: 80px;
      }

      .name {
        font-size: 16px;
      }

      .subtitle {
        font-size: 12px;
      }

      .role-description {
        font-size: 11px;
        line-height: 1.2;
      }
    }
  }
`;

// Contact Section Redesign
export const ContactContainer = styled.section`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 56px 5%;
  max-width: 1300px;
  grid-column: span 12;
  margin: 0 auto;
  gap: 48px;
  width: 100%;
  scroll-margin-top: 70px;

  @media (max-width: 1024px) {
    padding: 44px 24px;
    flex-direction: column;
    align-items: center;
    gap: 36px;
  }

  @media (max-width: 768px) {
    padding: 36px 16px;
    gap: 24px;
  }
`;

export const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  flex: 1;
  max-width: 540px;

  @media (max-width: 1024px) {
    max-width: 100%;
    align-items: center;
    text-align: center;
  }
`;

export const ContactTitle = styled.h2`
  font-weight: 800;
  font-size: 34px;
  line-height: 1.15;
  color: #03045e;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 26px;
  }
`;

export const ContactSocial = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;

  a {
    display: flex;
    align-items: center;
    gap: 16px;
    color: #0077b6;
    width: fit-content;
    font-weight: 600;
    font-size: 24px;
    text-decoration: none;
    transition: all 0.2s ease;

    img {
      transition: transform 0.25s ease;
      user-select: none;
      -webkit-user-drag: none;
    }

    &:hover {
      color: #03045e;
      transform: translateX(5px);

      img {
        transform: scale(1.1) rotate(-4deg);
      }
    }

    &:active {
      transform: scale(0.98);
    }

    &:focus-visible {
      outline: 2px solid #0077b6;
      outline-offset: 4px;
      border-radius: 6px;
    }
  }

  @media (max-width: 768px) {
    a {
      font-size: 20px;
    }
  }
`;

export const ContactFormColumn = styled.div`
  flex: 1;
  max-width: 600px;
  width: 100%;
`;

export const ContactFormBox = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  background-color: #03045e;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 20px;
  padding: 40px;
  box-shadow: 0 20px 40px rgba(3, 4, 94, 0.18);
  transition: border-color 0.3s ease, box-shadow 0.3s ease;

  &:focus-within {
    border-color: rgba(0, 180, 216, 0.45);
    box-shadow: 0 24px 50px rgba(3, 4, 94, 0.28);
  }

  @media (max-width: 768px) {
    padding: 30px 20px;
  }
`;

export const FormGroup = styled.div`
  display: flex;
  gap: 20px;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 24px;
  }
`;

export const FormInputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;

  &:focus-within span {
    color: #00b4d8;
  }
`;

export const FormLabel = styled.span`
  color: #fff;
  font-weight: 600;
  font-size: 16px;
  margin-left: 4px;
  user-select: none;
  transition: color 0.2s ease;
`;

export const FormButtonWrapper = styled.div`
  width: 100%;
  margin-top: 10px;
  display: flex;
  justify-content: flex-end; /* Align button to the right for a cleaner look, or center if preferred. Going with full width typically or end. */

  button {
    transition: transform 0.25s ease, box-shadow 0.25s ease !important;

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 22px rgba(0, 180, 216, 0.35);
    }

    &:active {
      transform: scale(0.98) !important;
    }

    &:focus-visible {
      outline: 2px solid #00b4d8 !important;
      outline-offset: 3px !important;
    }
  }

  @media (max-width: 768px) {
    justify-content: center;

    button {
      width: 100% !important;
    }
  }
`;

const faqFadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const FAQ = styled.section`
  padding: 3.5rem 1.5rem;
  grid-column: span 12;
  background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
  scroll-margin-top: 70px;

  .section-title {
    text-align: center;
    font-size: 2rem;
    font-weight: 800;
    margin-bottom: 2rem;
    color: #03045e;
  }

  .faq-container {
    max-width: 800px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: 0.85rem;

    .faq-item {
      border: 1px solid #e2e8f0;
      border-radius: 16px;
      overflow: hidden;
      background-color: #ffffff;
      box-shadow: 0 4px 20px -5px rgba(3, 4, 94, 0.02);
      transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);

      &:hover {
        border-color: rgba(0, 119, 182, 0.25);
        box-shadow: 0 10px 25px -10px rgba(3, 4, 94, 0.06);
      }

      &[open] {
        border-color: rgba(0, 119, 182, 0.45);
        border-left: 3.5px solid #0077b6;
        background-color: #fcfdfe;
        box-shadow: 0 12px 30px -10px rgba(3, 4, 94, 0.08);
      }

      summary {
        padding: 1.4rem 1.5rem;
        position: relative;
        cursor: pointer;
        font-weight: 700;
        font-size: 1.1rem;
        color: #1e293b;
        list-style: none;
        background-color: transparent;
        transition: color 0.2s ease, transform 0.2s ease;
        display: flex;
        align-items: center;
        justify-content: space-between;
        user-select: none;
        -webkit-tap-highlight-color: transparent;

        &:hover {
          color: #0077b6;
          background-color: rgba(0, 119, 182, 0.03);
        }

        &:active {
          transform: scale(0.995);
        }

        &:focus-visible {
          outline: 2px solid #0077b6;
          outline-offset: 2px;
          border-radius: 12px;
        }

        &::-webkit-details-marker {
          display: none;
        }

        &::after {
          content: '';
          width: 8px;
          height: 8px;
          border-right: 2px solid #0077b6;
          border-bottom: 2px solid #0077b6;
          transform: rotate(45deg);
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s;
          margin-right: 4px;
        }
      }

      &[open] summary {
        color: #03045e;
        border-bottom: 1px solid #e2e8f0;
        
        &::after {
          transform: rotate(-135deg);
          border-color: #03045e;
        }
      }

      p {
        padding: 1.25rem 1.5rem;
        margin: 0;
        color: #475569;
        font-size: 1rem;
        line-height: 1.6;
        background-color: #fcfdfe;
        animation: ${faqFadeIn} 0.35s ease-out;
      }
    }
  }

  @media (max-width: 768px) {
    padding: 2.5rem 1rem;

    .section-title {
      font-size: 1.6rem;
      margin-bottom: 1.5rem;
    }

    .faq-container {
      gap: 0.75rem;

      .faq-item {
        border-radius: 12px;

        summary {
          padding: 0.9rem 1.1rem;
          font-size: 0.92rem;
        }

        p {
          padding: 0.85rem 1.1rem;
          font-size: 0.88rem;
        }
      }
    }
  }
`;

export const Segments = styled.section`
  padding: 2.5rem 1.5rem;
  grid-column: span 12;
  background: linear-gradient(135deg, #03045e 0%, #0077b6 100%);
  color: white;

  .section-title {
    text-align: center;
    font-size: 1.85rem;
    font-weight: bold;
    margin-bottom: 0.6rem;
    color: white;
    background: linear-gradient(90deg, #fff 0%, #90e0ef 100%);
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .section-subtitle {
    text-align: center;
    font-size: 0.95rem;
    margin-bottom: 1.75rem;
    color: #90e0ef;
    max-width: 700px;
    margin-left: auto;
    margin-right: auto;
  }

  .carousel-container {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1rem;
    max-width: 1400px;
    margin: 0 auto;
    position: relative;
  }

  .carousel-btn {
    background: rgba(255, 255, 255, 0.16);
    border: 1px solid rgba(255, 255, 255, 0.28);
    color: white;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.6rem;
    line-height: 1;
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    z-index: 2;
    flex-shrink: 0;
    user-select: none;
    -webkit-tap-highlight-color: transparent;

    svg {
      transition: transform 0.25s ease;
    }

    &.carousel-btn-prev:hover svg {
      transform: translateX(-2px);
    }

    &.carousel-btn-next:hover svg {
      transform: translateX(2px);
    }

    &:hover {
      background: rgba(255, 255, 255, 0.28);
      border-color: rgba(255, 255, 255, 0.45);
      transform: scale(1.08);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
    }

    &:active {
      transform: scale(0.95);
    }

    &:focus-visible {
      outline: 2px solid #ffffff;
      outline-offset: 2px;
    }
  }

  .carousel-track {
    display: flex;
    gap: 1.5rem;
    flex: 1;
    overflow: hidden;
    justify-content: center;
  }

  .carousel-card {
    background: rgba(255, 255, 255, 0.08);
    backdrop-filter: blur(8px);
    border: 1px solid rgba(255, 255, 255, 0.15);
    border-radius: 16px;
    padding: 1.5rem;
    transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), background 0.3s ease, border-color 0.3s ease, box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    position: relative;
    overflow: hidden;
    flex: 1;
    max-width: 400px;
    min-height: 500px;
    display: flex;
    flex-direction: column;

    &:hover {
      transform: translateY(-8px);
      background: rgba(255, 255, 255, 0.12);
      border-color: rgba(255, 255, 255, 0.25);
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);

      .segment-image {
        transform: scale(1.04);
      }

      .segment-title {
        color: #90e0ef;
      }
    }

    &:active {
      transform: scale(0.99);
    }

    &::before {
      content: "";
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(
        90deg,
        transparent,
        rgba(255, 255, 255, 0.05),
        transparent
      );
      transition: transform 0.6s;
    }

    &:hover::before {
      transform: translateX(200%);
    }
  }

  .segment-image {
    width: 100%;
    height: 200px;
    object-fit: cover;
    border-radius: 12px;
    margin-bottom: 1rem;
    transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    user-select: none;
    -webkit-user-drag: none;
  }

  .segment-title {
    font-size: 1.3rem;
    font-weight: bold;
    margin-bottom: 0.8rem;
    color: white;
    transition: color 0.25s ease;
  }

  .segment-description {
    font-size: 0.9rem;
    line-height: 1.5;
    margin-bottom: 1rem;
    color: #e0e7ff;
  }

  .segment-features {
    list-style: none;
    padding: 0;
    margin: 1rem 0;

    li {
      background: rgba(255, 255, 255, 0.1);
      padding: 0.5rem 0.8rem;
      margin: 0.3rem 0;
      border-radius: 8px;
      font-size: 0.85rem;
      position: relative;
      transition: transform 0.2s ease, background-color 0.2s ease;

      &:hover {
        transform: translateX(3px);
        background: rgba(255, 255, 255, 0.16);
      }

      &:before {
        content: "✓";
        color: #90e0ef;
        font-weight: bold;
        margin-right: 0.5rem;
      }
    }
  }

  .segment-link {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #0077b6 0%, #00b4d8 100%);
    color: white;
    text-decoration: none;
    padding: 0.8rem 1.5rem;
    border-radius: 8px;
    font-weight: 500;
    transition: all 0.3s ease;
    margin-top: auto;
    user-select: none;

    &:hover {
      background: linear-gradient(135deg, #005577 0%, #0096c7 100%);
      transform: translateY(-2px);
      box-shadow: 0 4px 15px rgba(0, 150, 199, 0.3);
    }

    &:active {
      transform: scale(0.98);
    }

    &:focus-visible {
      outline: 2px solid #90e0ef;
      outline-offset: 2px;
    }
  }

  .carousel-indicators {
    display: flex;
    justify-content: center;
    gap: 0.6rem;
    margin-top: 2rem;
  }

  .carousel-indicator {
    width: 10px;
    height: 10px;
    border-radius: 999px;
    border: none;
    background: rgba(255, 255, 255, 0.35);
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    padding: 0;
    user-select: none;
    -webkit-tap-highlight-color: transparent;

    &.active {
      background: white;
      width: 28px;
      border-radius: 6px;
      box-shadow: 0 0 10px rgba(255, 255, 255, 0.5);
    }

    &:hover:not(.active) {
      background: rgba(255, 255, 255, 0.7);
    }

    &:focus-visible {
      outline: 2px solid #ffffff;
      outline-offset: 3px;
    }
  }

  @media (max-width: 1200px) {
    .carousel-track {
      gap: 1rem;
    }

    .carousel-card {
      max-width: 350px;
    }
  }

  @media (max-width: 768px) {
    padding: 2rem 1rem;

    .section-title {
      font-size: 1.8rem;
    }

    .carousel-container {
      gap: 0.8rem;
    }

    .carousel-btn {
      width: 40px;
      height: 40px;
      font-size: 1.2rem;
    }

    .carousel-track {
      gap: 0;
    }

    .carousel-card {
      min-height: 450px;
      max-width: none;
      padding: 1.2rem;
    }

    .segment-title {
      font-size: 1.1rem;
    }

    .segment-description {
      font-size: 0.85rem;
    }

    .segment-link {
      width: 100%;
      text-align: center;
    }
  }

  @media (max-width: 480px) {
    padding: 1.5rem 0.8rem;

    .carousel-container {
      gap: 0.5rem;
    }

    .carousel-btn {
      width: 35px;
      height: 35px;
      font-size: 1rem;
    }

    .carousel-card {
      min-height: 400px;
      padding: 1rem;
    }

    .segment-title {
      font-size: 1rem;
    }

    .segment-description {
      font-size: 0.8rem;
    }

    .segment-features li {
      font-size: 0.75rem;
    }
  }
`;

export const InstagramSection = styled.section`
  grid-column: span 12;
  padding: 48px 20px;
  background: linear-gradient(180deg, #f8fafc 0%, #eff6ff 100%);
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;

  .section-header {
    text-align: center;
    margin-bottom: 1.75rem;
    max-width: 600px;

    h2 {
      font-size: 2rem;
      font-weight: 800;
      color: #03045e;
      margin-bottom: 0.75rem;
    }

    p {
      font-size: 1rem;
      color: #64748b;
      line-height: 1.55;
    }
  }

  .profile-header {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-bottom: 2rem;
    background: #ffffff;
    padding: 10px 20px;
    border-radius: 50px;
    box-shadow: 0 10px 30px -10px rgba(3, 4, 94, 0.05);
    border: 1px solid #e2e8f0;
    position: relative;
    z-index: 2;
    transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;

    &:hover {
      transform: translateY(-2px);
      border-color: rgba(0, 119, 182, 0.35);
      box-shadow: 0 14px 34px -10px rgba(3, 4, 94, 0.12);

      .avatar {
        transform: scale(1.06);
        border-color: #03045e;
      }
    }

    .avatar {
      width: 50px;
      height: 50px;
      border-radius: 50%;
      border: 2px solid #0077b6;
      user-select: none;
      -webkit-user-drag: none;
      transition: transform 0.25s ease, border-color 0.25s ease;
    }

    .info {
      display: flex;
      flex-direction: column;
      text-align: left;
      
      .username {
        font-weight: 800;
        color: #1e293b;
        font-size: 1.05rem;
        display: flex;
        align-items: center;
        gap: 4px;
      }
      
      .followers {
        font-size: 0.85rem;
        color: #64748b;
      }
    }

    .follow-btn {
      text-decoration: none;
      background: #0077b6;
      color: white;
      font-weight: 700;
      font-size: 0.9rem;
      padding: 8px 16px;
      border-radius: 20px;
      transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);

      &:hover {
        background: #03045e;
        transform: translateY(-1px);
        box-shadow: 0 4px 12px rgba(0, 119, 182, 0.28);
      }

      &:active {
        transform: scale(0.96);
      }

      &:focus-visible {
        outline: 2px solid #0077b6;
        outline-offset: 2px;
      }
    }
  }

  .carousel-container {
    width: 100%;
    max-width: 1200px;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 2;
  }

  .carousel-track {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2rem;
    width: 100%;

    @media (max-width: 960px) {
      grid-template-columns: repeat(2, 1fr);
      gap: 1.5rem;
    }

    @media (max-width: 600px) {
      grid-template-columns: 1fr;
      max-width: 360px;
    }
  }

  .post-card {
    text-decoration: none;
    background: #ffffff;
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 10px 30px -10px rgba(3, 4, 94, 0.05);
    border: 1px solid #e2e8f0;
    transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    display: flex;
    flex-direction: column;

    &:hover {
      transform: translateY(-6px);
      box-shadow: 0 20px 40px -15px rgba(3, 4, 94, 0.12);
      border-color: rgba(0, 119, 182, 0.25);
    }

    &:active {
      transform: scale(0.99);
    }

    &:focus-visible {
      outline: 2px solid #0077b6;
      outline-offset: 3px;
    }

    .image-wrapper {
      width: 100%;
      aspect-ratio: 1;
      position: relative;
      overflow: hidden;
      background: #f1f5f9;

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.5s ease;
        user-select: none;
        -webkit-user-drag: none;
      }

      .overlay {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(3, 4, 94, 0.7);
        backdrop-filter: blur(3px);
        -webkit-backdrop-filter: blur(3px);
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 20px;
        opacity: 0;
        transition: opacity 0.3s ease;
        color: white;
        font-weight: 700;
        font-size: 1.1rem;
        user-select: none;
        pointer-events: none;

        span {
          display: flex;
          align-items: center;
          gap: 6px;
        }
      }
    }

    &:hover .image-wrapper {
      img {
        transform: scale(1.05);
      }
      
      .overlay {
        opacity: 1;
      }
    }

    .card-footer {
      padding: 1.25rem;
      text-align: left;
      display: flex;
      flex-direction: column;
      gap: 8px;

      .caption {
        font-size: 0.9rem;
        color: #475569;
        line-height: 1.5;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }

      .action-text {
        font-size: 0.85rem;
        color: #0077b6;
        font-weight: 700;
        display: flex;
        align-items: center;
        gap: 4px;
        transition: transform 0.25s ease, color 0.25s ease;
      }
    }

    &:hover .card-footer .action-text {
      transform: translateX(4px);
      color: #03045e;
    }
  }

  @media (max-width: 768px) {
    padding: 40px 20px;
    margin: 0;

    .section-header {
      h2 {
        font-size: 1.85rem;
      }
      p {
        font-size: 1rem;
      }
    }
  }
`;

export const PlansCTA = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3.5rem 1.5rem;
  background: linear-gradient(135deg, #03045e 0%, #0077b6 100%);
  color: #ffffff;
  text-align: center;
  grid-column: span 12;
  position: relative;
  overflow: hidden;
  scroll-margin-top: 70px;

  /* Decorative glowing circles */
  &::before {
    content: '';
    position: absolute;
    width: 300px;
    height: 300px;
    background: radial-gradient(circle, rgba(0, 180, 216, 0.15) 0%, rgba(0, 180, 216, 0) 70%);
    top: -50px;
    left: -50px;
    border-radius: 50%;
    filter: blur(40px);
    pointer-events: none;
  }

  .cta-title {
    font-size: 2rem;
    font-weight: 800;
    margin-bottom: 0.75rem;
    max-width: 800px;
    line-height: 1.2;
    color: #ffffff;
    user-select: none;
  }

  .cta-text {
    font-size: 1.05rem;
    color: rgba(255, 255, 255, 0.9);
    margin-bottom: 1.75rem;
    max-width: 600px;
    line-height: 1.5;
  }

  .cta-button {
    text-decoration: none;
    background: #00b4d8;
    color: #03045e;
    font-size: 1.05rem;
    font-weight: 700;
    padding: 12px 28px;
    border-radius: 50px;
    box-shadow: 0 10px 25px rgba(0, 180, 216, 0.4);
    transition: all 0.3s ease;
    display: inline-flex;
    align-items: center;
    gap: 10px;
    cursor: pointer;
    user-select: none;

    svg {
      transition: transform 0.25s ease;
    }

    &:hover {
      background: #ffffff;
      color: #03045e;
      transform: translateY(-3px);
      box-shadow: 0 15px 30px rgba(255, 255, 255, 0.25);

      svg {
        transform: translateX(4px);
      }
    }

    &:active {
      transform: scale(0.98);
    }

    &:focus-visible {
      outline: 2px solid #ffffff;
      outline-offset: 3px;
    }
  }

  .plans-info {
    font-size: 0.95rem;
    color: rgba(255, 255, 255, 0.7);
    margin-top: 1rem;
    font-weight: 600;
    user-select: none;
  }

  @media (max-width: 768px) {
    padding: 4rem 1.5rem;

    .cta-title {
      font-size: 1.85rem;
    }

    .cta-text {
      font-size: 1.05rem;
      margin-bottom: 2rem;
    }

    .cta-button {
      font-size: 1.05rem;
      padding: 14px 28px;
      width: 100%;
      max-width: 360px;
      justify-content: center;
    }
  }
`;

// =============================================
// WHATSAPP HERO SECTION
// =============================================

const floatAnimation = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
`;

const countPulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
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
  grid-column: span 12;
  background: linear-gradient(180deg, #f8fafc 0%, #eff6ff 50%, #ffffff 100%);
  padding: 54px 24px;
  position: relative;
  overflow: hidden;
  scroll-margin-top: 70px;

  &::before {
    content: '';
    position: absolute;
    width: 600px;
    height: 600px;
    background: radial-gradient(circle, rgba(0, 180, 216, 0.08) 0%, transparent 70%);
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
    gap: 40px;
    align-items: center;
    position: relative;
    z-index: 2;
  }

  @media (max-width: 960px) {
    padding: 44px 16px;
    .whatsapp-inner {
      grid-template-columns: 1fr;
      gap: 32px;
    }
  }
`;

export const WhatsAppContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 18px;

  @media (max-width: 960px) {
    text-align: center;
    align-items: center;
  }
`;

export const WhatsAppBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(0, 119, 182, 0.08);
  border: 1px solid rgba(0, 119, 182, 0.2);
  padding: 5px 14px;
  border-radius: 100px;
  font-size: 12px;
  font-weight: 700;
  color: #0077b6;
  width: fit-content;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  transition: all 0.25s ease;
  user-select: none;

  &:hover {
    background: rgba(0, 119, 182, 0.14);
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(0, 119, 182, 0.12);
  }
`;

export const WhatsAppHeading = styled.h2`
  font-size: 2.1rem;
  font-weight: 800;
  color: #03045e;
  line-height: 1.18;
  margin: 0;
  letter-spacing: -0.5px;

  span {
    background: linear-gradient(90deg, #0077b6 0%, #00b4d8 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  @media (max-width: 768px) {
    font-size: 1.7rem;
  }

  @media (max-width: 480px) {
    font-size: 1.4rem;
  }
`;

export const WhatsAppDescription = styled.p`
  font-size: 0.98rem;
  color: #64748b;
  line-height: 1.6;
  margin: 0;
  max-width: 540px;

  @media (max-width: 960px) {
    max-width: 100%;
  }
`;

export const WhatsAppCounter = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 14px;
  background: #ffffff;
  border: 1px solid rgba(226, 232, 240, 0.9);
  padding: 10px 18px;
  border-radius: 14px;
  box-shadow: 0 10px 25px -5px rgba(3, 4, 94, 0.06);
  width: fit-content;
  animation: ${countPulse} 4s ease-in-out infinite;
  user-select: none;
  transition: transform 0.25s ease, box-shadow 0.25s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 14px 30px -5px rgba(0, 119, 182, 0.16);
  }

  .counter-number {
    font-size: 1.85rem;
    font-weight: 900;
    color: #0077b6;
    letter-spacing: -0.5px;
    font-variant-numeric: tabular-nums;
  }

  .counter-label {
    font-size: 0.85rem;
    color: #475569;
    line-height: 1.35;
    font-weight: 600;
  }

  @media (max-width: 480px) {
    .counter-number {
      font-size: 1.5rem;
    }
    .counter-label {
      font-size: 0.78rem;
    }
  }
`;

export const WhatsAppFeatures = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 2px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

export const WhatsAppFeatureCard = styled.div`
  background: #ffffff;
  border-radius: 14px;
  padding: 14px;
  border: 1px solid rgba(226, 232, 240, 0.8);
  box-shadow: 0 4px 16px rgba(3, 4, 94, 0.04);
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  display: flex;
  flex-direction: column;
  text-align: left;

  &:hover {
    background: #ffffff;
    transform: translateY(-3px);
    box-shadow: 0 14px 28px -8px rgba(3, 4, 94, 0.1);
    border-color: rgba(0, 119, 182, 0.3);
  }

  &:active {
    transform: scale(0.98);
  }

  .feature-icon {
    width: 38px;
    height: 38px;
    border-radius: 10px;
    background: rgba(0, 119, 182, 0.06);
    border: 1px solid rgba(0, 119, 182, 0.15);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.15rem;
    margin-bottom: 8px;
    transition: all 0.3s ease;
  }

  &:hover .feature-icon {
    background: #0077b6;
    border-color: #0077b6;
    transform: scale(1.06);
  }

  .feature-title {
    font-size: 0.92rem;
    font-weight: 700;
    color: #1e293b;
    margin-bottom: 4px;
    transition: color 0.25s ease;
  }

  &:hover .feature-title {
    color: #0077b6;
  }

  .feature-desc {
    font-size: 0.78rem;
    color: #64748b;
    line-height: 1.45;
  }
`;

export const WhatsAppCTA = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: linear-gradient(90deg, #0077b6 0%, #00b4d8 100%);
  color: #ffffff;
  font-size: 0.95rem;
  font-weight: 700;
  padding: 12px 28px;
  border-radius: 50px;
  text-decoration: none;
  box-shadow: 0 8px 24px rgba(0, 119, 182, 0.28);
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  width: fit-content;
  cursor: pointer;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 26px rgba(0, 119, 182, 0.35);
    filter: brightness(1.06);
  }

  &:active {
    transform: scale(0.98);
  }

  &:focus-visible {
    outline: 2px solid #0077b6;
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
  box-shadow: 0 25px 60px -15px rgba(3, 4, 94, 0.18),
    0 0 0 1px rgba(15, 23, 42, 0.08);
  border: 3px solid #1e293b;
  position: relative;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica,
    Arial, sans-serif;
  text-align: left;
  transition: transform 0.4s ease, box-shadow 0.4s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 35px 80px -15px rgba(3, 4, 94, 0.25);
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
  background: #008069;
  padding: 0.75rem 1rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  user-select: none;

  .avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #008069;
    font-weight: 800;
    font-size: 1.05rem;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
    position: relative;

    &::after {
      content: '';
      position: absolute;
      bottom: 0px;
      right: 0px;
      width: 10px;
      height: 10px;
      background: #25d366;
      border: 2px solid #008069;
      border-radius: 50%;
      animation: ${onlinePulse} 2s infinite ease-in-out;
    }
  }

  .info {
    flex: 1;

    strong {
      display: block;
      color: #ffffff;
      font-size: 0.95rem;
      font-weight: 600;
    }

    span {
      display: flex;
      align-items: center;
      gap: 5px;
      font-size: 0.75rem;
      color: #d1fae5;
    }
  }

  .bot-tag {
    background: rgba(255, 255, 255, 0.2);
    color: #ffffff;
    font-size: 0.7rem;
    font-weight: 700;
    padding: 3px 8px;
    border-radius: 999px;
    text-transform: uppercase;
    letter-spacing: 0.03em;
  }
`;

export const WAChatBody = styled.div`
  background: #efeae2;
  background-image: radial-gradient(#d1d7db 1.5px, transparent 1.5px);
  background-size: 16px 16px;
  padding: 1.15rem 0.9rem;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`;

export const WABubble = styled.div<{ $outgoing?: boolean }>`
  max-width: 90%;
  align-self: ${(props) => (props.$outgoing ? "flex-end" : "flex-start")};
  background: ${(props) => (props.$outgoing ? "#d9fdd3" : "#ffffff")};
  color: #111b21;
  padding: 0.75rem 0.95rem 0.55rem;
  border-radius: ${(props) =>
    props.$outgoing ? "14px 14px 2px 14px" : "14px 14px 14px 2px"};
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  font-size: 0.86rem;
  line-height: 1.45;
  position: relative;
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 3px 8px rgba(0, 0, 0, 0.09);
  }

  .bubble-badge {
    display: inline-block;
    background: ${(props) =>
    props.$outgoing ? "rgba(0, 119, 182, 0.1)" : "rgba(0, 119, 182, 0.1)"};
    color: #0077b6;
    font-size: 0.7rem;
    font-weight: 700;
    padding: 2px 7px;
    border-radius: 4px;
    margin-bottom: 6px;
    text-transform: uppercase;
    user-select: none;
  }

  .time {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 3px;
    font-size: 0.68rem;
    color: #667781;
    margin-top: 5px;
    user-select: none;

    svg {
      width: 14px;
      height: 14px;
      color: #53bdeb;
    }
  }
`;

// Video / App Demo Phone Mockup Container (semelhante a salao-estetica)
export const VideoContainer = styled.div`
  max-width: 280px;
  width: 100%;
  margin: 0 auto;
  background: #ffffff;
  padding: 10px 8px 12px;
  border-radius: 36px;
  border: 1px solid rgba(0, 119, 182, 0.35);
  box-shadow: 
    0 25px 50px -12px rgba(3, 4, 94, 0.18),
    0 0 0 4px #f8fafc,
    0 0 0 6px rgba(0, 119, 182, 0.2);
  overflow: hidden;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: transform 0.4s ease, box-shadow 0.4s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 
      0 35px 65px -15px rgba(3, 4, 94, 0.25),
      0 0 0 4px #f8fafc,
      0 0 0 6px rgba(0, 119, 182, 0.28);
  }

  &:active {
    transform: scale(0.99);
  }

  .phone-notch {
    width: 65px;
    height: 10px;
    background: #0f172a;
    border-radius: 10px;
    margin: 0 auto 10px;
    flex-shrink: 0;
  }

  video {
    width: 100%;
    max-height: 520px;
    height: auto;
    display: block;
    border-radius: 24px;
    object-fit: cover;
    user-select: none;
    transition: transform 0.3s ease;

    &:focus-visible {
      outline: 3px solid #0077b6;
      outline-offset: 2px;
    }
  }

  &:hover video {
    transform: scale(1.01);
  }

  @media (max-width: 768px) {
    max-width: 240px;
    padding: 8px 6px 10px;
    border-radius: 30px;

    .phone-notch {
      width: 50px;
      height: 8px;
      margin-bottom: 8px;
    }

    video {
      max-height: 440px;
      border-radius: 20px;
    }
  }
`;