import styled from "styled-components";

export const Container = styled.div<{ isMenuOpen?: boolean; $isScrolled?: boolean }>`
    display: flex;
    width: 100%;
    justify-content: space-between;
    align-items: center;
    grid-column: span 12;
    padding: 8px 5%;
    position: fixed;
    z-index: 200;
    background-color: ${({ $isScrolled }) => $isScrolled ? "rgba(255, 255, 255, 0.98)" : "rgba(255, 255, 255, 0.92)"};
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border-bottom: 1px solid ${({ $isScrolled }) => $isScrolled ? "rgba(203, 213, 225, 0.9)" : "rgba(226, 232, 240, 0.8)"};
    box-shadow: ${({ $isScrolled }) => $isScrolled ? "0 4px 20px rgba(0, 0, 0, 0.07)" : "0 2px 10px rgba(0, 0, 0, 0.03)"};
    top: 0;
    left: 0;
    right: 0;
    min-height: 54px;
    transition: background-color 0.25s ease, box-shadow 0.25s ease, border-bottom 0.25s ease;

    &::after {
        content: '';
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        opacity: ${({ isMenuOpen }) => isMenuOpen ? 1 : 0};
        visibility: ${({ isMenuOpen }) => isMenuOpen ? 'visible' : 'hidden'};
        transition: all 0.3s ease-in-out;
        z-index: 200;
        pointer-events: ${({ isMenuOpen }) => isMenuOpen ? 'auto' : 'none'};
    }

    nav {
        .pricing {
            color: #03045E;
            font-weight: bold;
            padding: 6px 12px;
            border-radius: 4px;
            background: #90e0ef;
            transition: all 0.3s ease;

            &:hover {
                background: #caf0f8;
                transform: translateY(-1px);
            }
        }
    }

    @media (max-width: 1030px) {
        width: 100%;
        padding: 8px 20px;
        justify-content: space-between;
        align-items: center;
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        min-height: 48px;
    }

    @media (max-width: 800px){
        padding: 6px 15px;
        min-height: 46px;
    }

    @media (max-width: 750px){
        padding: 6px 15px;
        min-height: 44px;
    }

    @media (max-width: 480px) {
        padding: 4px 10px;
        min-height: 40px;
    }

    @media (max-width: 768px) {
        nav {
            .pricing {
                width: 100%;
                text-align: center;
                margin-top: 10px;
            }
        }
    }
`

export const Logo = styled.div`
    display: flex;
    align-items: center;
    gap: 10px;
    font-family: "Montserrat";
    cursor: pointer;
    user-select: none;
    transition: opacity 0.2s ease, transform 0.2s ease;

    &:hover {
        opacity: 0.92;
    }

    &:active {
        transform: scale(0.98);
    }
    
    @media (max-width: 1030px) {
        flex: 1;
        justify-content: flex-start;
    }
    
    @media (max-width: 480px) {
        gap: 8px;
        flex: 1;
    }
`

export const LogoImg = styled.img`
    width: 38px;
    height: 38px;
    border-radius: 10px;
    object-fit: contain;
    user-select: none;
    -webkit-user-drag: none;

    @media (max-width: 1030px){
        width: 36px;
        height: 36px;
    }

    @media (max-width: 800px){
        width: 34px;
        height: 34px;
    }
    
    @media (max-width: 480px) {
        width: 32px;
        height: 32px;
    }
`

export const Title = styled.div`
    font-size: 22px;
    font-weight: 700;
    color: #03045E;

    @media (max-width: 1030px){
        font-size: 19px;
    }

    @media (max-width: 800px){
        font-size: 18px;
    }
    
    @media (max-width: 480px) {
        font-size: 16px;
    }
    
    @media (max-width: 360px) {
        font-size: 15px;
    }
`

export const Links = styled.div`
    display: flex;
    align-items: center;
    gap: 20px;
    color: #03045E;

    @media (max-width: 1030px){
        display: none;
    }
`

export const LinkItem = styled.a<{ $active?: boolean }>`
    cursor: pointer;
    text-decoration: none;
    color: ${({ $active }) => ($active ? "#0077b6" : "#03045E")} !important;
    font-size: 0.85rem;
    font-weight: 700;
    letter-spacing: 0.5px;
    padding: 6px 2px;
    position: relative;
    transition: color 0.2s ease;

    &::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 0;
        width: ${({ $active }) => ($active ? "100%" : "0%")};
        height: 2px;
        background-color: #0077b6;
        border-radius: 2px;
        transition: width 0.25s ease;
    }

    &:hover {
        color: #0077b6 !important;

        &::after {
            width: 100%;
        }
    }

    &:focus-visible {
        outline: 2px solid #0077b6;
        outline-offset: 4px;
        border-radius: 4px;
    }
`

export const TestNow = styled.div`
    display: flex;
    align-items: center;

    @media (max-width: 1030px){
        display: none;
    }
`

export const MenuButton = styled.button<{ isOpen: boolean }>`
    display: none;
    flex-direction: column;
    justify-content: space-around;
    width: 24px;
    height: 18px;
    background: transparent;
    border: none;
    cursor: pointer;
    padding: 0;
    z-index: 300;
    align-items: center;
    transition: transform 0.2s ease;

    &:active {
        transform: scale(0.92);
    }

    &:focus-visible {
        outline: 2px solid #0077b6;
        outline-offset: 4px;
        border-radius: 4px;
    }

    span {
        width: 24px;
        height: 2px;
        background: #03045E;
        border-radius: 10px;
        transition: all 0.3s linear;
        position: relative;
        transform-origin: 1px;

        &:first-child {
            transform: ${({ isOpen }) => isOpen ? 'rotate(45deg)' : 'rotate(0)'};
        }

        &:nth-child(2) {
            opacity: ${({ isOpen }) => isOpen ? '0' : '1'};
            transform: ${({ isOpen }) => isOpen ? 'translateX(20px)' : 'translateX(0)'};
        }

        &:nth-child(3) {
            transform: ${({ isOpen }) => isOpen ? 'rotate(-45deg)' : 'rotate(0)'};
        }
    }

    @media (max-width: 1030px) {
        display: flex;
        margin-left: auto;
    }
    
    @media (max-width: 480px) {
        width: 22px;
        height: 16px;
        
        span {
            width: 22px;
            height: 2px;
        }
    }
`;

export const MobileLinks = styled.div<{ isOpen: boolean }>`
    display: none;
    flex-direction: column;
    position: fixed;
    top: 0;
    right: ${({ isOpen }) => isOpen ? '0' : '-100%'};
    height: 100vh;
    width: 80%;
    max-width: 300px;
    background: #fff;
    padding: 80px 20px 20px;
    transition: right 0.35s cubic-bezier(0.16, 1, 0.3, 1);
    z-index: 250;
    box-shadow: ${({ isOpen }) => isOpen ? '-8px 0 24px rgba(3, 4, 94, 0.12)' : 'none'};

    ${LinkItem} {
        padding: 15px 0;
        font-size: 17px;
        border-bottom: 1px solid #f1f5f9;
        text-align: center;
        transition: all 0.2s ease;

        &:hover {
            color: #0077b6 !important;
            background: rgba(0, 119, 182, 0.04);
            border-radius: 8px;
        }

        &:active {
            transform: scale(0.98);
        }

        &.pricing {
            margin: 10px 0;
            display: block;
        }
    }

    a:last-child {
        margin-top: 20px;
    }

    @media (max-width: 1030px) {
        display: flex;
    }
    
    @media (max-width: 480px) {
        width: 85%;
        max-width: 280px;
        padding: 70px 15px 15px;
        
        ${LinkItem} {
            padding: 12px 0;
            font-size: 16px;
        }
    }
    
    @media (max-width: 360px) {
        width: 90%;
        max-width: 250px;
        padding: 60px 10px 10px;
        
        ${LinkItem} {
            padding: 10px 0;
            font-size: 15px;
        }
    }
`;

export const ButtonLink = styled.a`
    text-decoration: none;
    display: block;
    transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);

    &:hover {
        transform: translateY(-1px);
    }

    &:active {
        transform: scale(0.97);
    }

    &:focus-visible {
        outline: 2px solid #0077b6;
        outline-offset: 3px;
        border-radius: 8px;
    }
`;