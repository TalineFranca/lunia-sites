import type { PaymentMethod, SectionCopy } from "@/types/content";

export const paymentCopy: SectionCopy = {
  index: "06",
  label: "Formas de pagamento",
  title: { start: "Pagamento", highlight: "simples", end: ", por Pix ou cartão" },
};

/** Ícones disponíveis: "pix", "card" (cartão) e "split" (50% + 50%) */
export const paymentMethods: PaymentMethod[] = [
  {
    icon: "pix",
    title: "Pix",
    description: "Rápido e direto. Os dados para pagamento vão junto com a proposta.",
  },
  {
    icon: "card",
    title: "Cartão de crédito",
    description: "No cartão, há um acréscimo de 5% referente à taxa da maquininha.",
  },
];
