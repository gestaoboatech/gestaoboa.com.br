export type PlanType = "Anual" | "Semestral" | "Mensal";

export type PlanKey = "Basico" | "Standard" | "Premium" | "Ilimitado";

export const PLAN_PRICES: Record<PlanType, Record<PlanKey, number>> = {
  Mensal: {
    Basico: 79.9,
    Standard: 99.9,
    Premium: 129.9,
    Ilimitado: 179.9,
  },
  Semestral: {
    Basico: 69.9,
    Standard: 89.9,
    Premium: 119.9,
    Ilimitado: 169.9,
  },
  Anual: {
    Basico: 64.9,
    Standard: 79.9,
    Premium: 109.9,
    Ilimitado: 159.9,
  },
};

export interface PlanMeta {
  key: PlanKey;
  slug: "basico" | "crescimento" | "empresarial" | "ilimitado";
  title: string;
  userLimit: string;
  popular?: boolean;
}

export const PLAN_LIST: PlanMeta[] = [
  {
    key: "Basico",
    slug: "basico",
    title: "Básico",
    userLimit: "1 Usuário",
  },
  {
    key: "Standard",
    slug: "crescimento",
    title: "Crescimento",
    userLimit: "2-3 Usuários",
    popular: true,
  },
  {
    key: "Premium",
    slug: "empresarial",
    title: "Empresarial",
    userLimit: "4-6 Usuários",
  },
  {
    key: "Ilimitado",
    slug: "ilimitado",
    title: "Ilimitado",
    userLimit: "Ilimitados",
  },
];

export interface FeatureItem {
  name: string;
  basico: boolean | string;
  crescimento: boolean | string;
  empresarial: boolean | string;
  ilimitado: boolean | string;
}

export interface FeatureGroup {
  name: string;
  features: FeatureItem[];
}

export const FEATURE_GROUPS: FeatureGroup[] = [
  {
    name: "Clientes e Agenda",
    features: [
      { name: "Agenda Online Inteligente", basico: true, crescimento: true, empresarial: true, ilimitado: true },
      { name: "Lembretes Automáticos via WhatsApp", basico: true, crescimento: true, empresarial: true, ilimitado: true },
      { name: "CRM com Histórico de Clientes", basico: true, crescimento: true, empresarial: true, ilimitado: true },
    ],
  },
  {
    name: "Financeiro e Comissões",
    features: [
      { name: "Fluxo de Caixa Simplificado", basico: true, crescimento: true, empresarial: true, ilimitado: true },
      { name: "Controle de Receitas e Despesas", basico: true, crescimento: true, empresarial: true, ilimitado: true },
      { name: "Cálculo Automático de Comissões", basico: false, crescimento: true, empresarial: true, ilimitado: true },
    ],
  },
  {
    name: "Estoque e Produtos",
    features: [
      { name: "Gestão Completa de Estoque", basico: true, crescimento: true, empresarial: true, ilimitado: true },
      { name: "Controle de Produtos e Serviços", basico: true, crescimento: true, empresarial: true, ilimitado: true },
    ],
  },
  {
    name: "Equipe e Limites",
    features: [
      { name: "Gestão de Equipe e Desempenho", basico: false, crescimento: true, empresarial: true, ilimitado: true },
      { name: "Profissionais (Usuários)", basico: "1 Usuário", crescimento: "2-3 Usuários", empresarial: "4-6 Usuários", ilimitado: "Ilimitados" },
    ],
  },
  {
    name: "Relatórios e Suporte",
    features: [
      { name: "Relatórios de Desempenho", basico: true, crescimento: true, empresarial: true, ilimitado: true },
      { name: "Suporte via WhatsApp", basico: true, crescimento: true, empresarial: true, ilimitado: true },
    ],
  },
];

export const formatBRL = (value: number): string =>
  value.toFixed(2).replace(".", ",");
