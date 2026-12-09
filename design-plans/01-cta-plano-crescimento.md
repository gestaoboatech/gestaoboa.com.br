# Plano 1: Padronizar o texto do CTA do plano Crescimento

- **Status:** pendente
- **Commit auditado:** `0711fcf`
- **Confiança:** alta
- **Superfície:** `/barbearia`, seção de planos

## Problema
No cartão de planos de `/barbearia`, o botão do plano Crescimento diz "Escolher Plano Crescimento", enquanto os outros três dizem "Começar Teste Grátis". Os quatro chamam `handleSelectPlan` e levam a `/criar-conta?plano=<nome>` com o teste grátis de 10 dias, sem cartão. O texto do Crescimento contradiz a promessa da página e dos irmãos.

## Evidência
- `src/pages/Barbershop/index.tsx`: `text="Começar Teste Grátis"` nos planos Básico, Empresarial e Ilimitado, e `text="Escolher Plano Crescimento"` no Crescimento.
- Todos usam `method={() => handleSelectPlan("<plano>")}`, que faz `navigate("/criar-conta?plano=...")`.

## Mudança
Em `src/pages/Barbershop/index.tsx`, no `Button` do plano Crescimento (`method={() => handleSelectPlan("crescimento")}`), trocar:

```diff
-                  text="Escolher Plano Crescimento"
+                  text="Começar Teste Grátis"
```

Não alterar `type="focused"` (destaque do plano mais popular), estilos nem o handler.

## Fora de escopo
Textos dos outros CTAs ("Criar Minha Conta Grátis", "Testar grátis por 10 dias →"), a fonte Outfit da página e qualquer mudança de layout.

## Validação
1. Rodar `./node_modules/.bin/tsc --noEmit -p .` (sem erros).
2. Abrir `/barbearia`, rolar até Planos e conferir que os quatro botões dizem "Começar Teste Grátis".
3. Clicar no botão do Crescimento e conferir que abre `/criar-conta?plano=crescimento`.
