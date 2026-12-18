// ⚠️ PLACEHOLDER MENU — dishes and prices are illustrative only.
// Replace with the restaurant's real menu before showing it as final.

type T = { pt: string; en: string };
export type Dish = { name: T; desc?: T; price: string };
export type Category = { id: string; title: T; dishes: Dish[] };

export const menu: Category[] = [
  {
    id: 'entradas',
    title: { pt: 'Entradas', en: 'Starters' },
    dishes: [
      { name: { pt: 'Pão, manteiga e azeitonas', en: 'Bread, butter & olives' }, price: '2,50' },
      { name: { pt: 'Chouriço assado', en: 'Flame-grilled chouriço' }, price: '6,50' },
      { name: { pt: 'Queijo de Azeitão', en: 'Azeitão cheese' }, price: '7,00' },
    ],
  },
  {
    id: 'grelhados',
    title: { pt: 'Grelhados', en: 'From the grill' },
    dishes: [
      {
        name: { pt: 'Picanha na brasa', en: 'Charcoal-grilled picanha' },
        desc: { pt: 'Arroz, feijão preto e farofa', en: 'Rice, black beans and farofa' },
        price: '16,50',
      },
      {
        name: { pt: 'Secretos de porco preto', en: 'Black pork "secretos"' },
        desc: { pt: 'Batata frita caseira e salada', en: 'Homemade fries and salad' },
        price: '14,00',
      },
      {
        name: { pt: 'Entrecôte maturado', en: 'Aged entrecôte' },
        desc: { pt: 'Molho da casa e legumes salteados', en: 'House sauce and sautéed vegetables' },
        price: '19,50',
      },
      {
        name: { pt: 'Frango no churrasco', en: 'Grilled chicken' },
        desc: { pt: 'Meio frango, piri-piri opcional', en: 'Half chicken, optional piri-piri' },
        price: '9,50',
      },
    ],
  },
  {
    id: 'peixe',
    title: { pt: 'Peixe', en: 'Fish' },
    dishes: [
      {
        name: { pt: 'Bacalhau na brasa', en: 'Grilled cod' },
        desc: { pt: 'Batata a murro e grelos', en: 'Crushed potatoes and turnip greens' },
        price: '17,00',
      },
      {
        name: { pt: 'Dourada grelhada', en: 'Grilled sea bream' },
        desc: { pt: 'Legumes cozidos', en: 'Steamed vegetables' },
        price: '15,00',
      },
    ],
  },
  {
    id: 'sobremesas',
    title: { pt: 'Sobremesas', en: 'Desserts' },
    dishes: [
      { name: { pt: 'Leite-creme queimado', en: 'Portuguese crème brûlée' }, price: '4,50' },
      { name: { pt: 'Mousse de chocolate', en: 'Chocolate mousse' }, price: '4,00' },
      { name: { pt: 'Fruta da época', en: 'Seasonal fruit' }, price: '3,50' },
    ],
  },
];
