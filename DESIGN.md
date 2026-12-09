---
version: alpha
name: Gestão Boa
description: Site de marketing e vendas do Gestão Boa, sistema de gestão e atendimento por WhatsApp para barbearias, salões e clínicas.
colors:
  brand-navy: "#03045e"
  brand-blue: "#0077b6"
  text: "#1e293b"
  text-muted: "#64748b"
  surface: "#ffffff"
  surface-muted: "#f8fafc"
  border: "#e2e8f0"
  success: "#22c55e"
typography:
  sans:
    fontFamily: Mulish
rounded:
  sm: 8px
  md: 12px
  lg: 16px
---

## Overview

Site de marketing em React que apresenta e vende o sistema Gestão Boa (agenda online, mensagens automáticas no WhatsApp, atendente virtual com IA e gestão financeira). Cada landing page de segmento (por exemplo `/barbearia`) leva o visitante ao cadastro em `/criar-conta`.

## Colors

As cores estão como variáveis CSS em `:root` no `src/index.css`. Use `brand-navy` para o CTA principal e `brand-blue` para foco e seleção de texto. Texto corrido usa `text`, e textos de apoio usam `text-muted`.

## Typography

O corpo do site usa Mulish, definida em `src/index.css`. O tamanho base da raiz diminui em telas menores, então dimensione textos em `rem`.

## Shapes

Use `sm` em elementos pequenos, `md` em cards e campos, e `lg` em painéis e seções destacadas.

## Components

Botões usam o componente compartilhado `Button` com três variantes: `focused` (azul-marinho preenchido, ação principal), `unfocused` (contorno azul-marinho) e `clean` (sem fundo, ação terciária). Use `focused` para o CTA de cadastro e as demais variantes para ações secundárias.
