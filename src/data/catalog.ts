export const categories = [
  'Todos',
  'Geek & Colecionáveis',
  'Decoração & Vasos',
  'Organização & Utilidades',
  'Presentes Personalizados',
] as const

export type Product = {
  id: string
  name: string
  category: Exclude<(typeof categories)[number], 'Todos'>
  availability: 'Pronta entrega' | 'Sob encomenda'
  material: 'PLA' | 'PETG' | 'Resina'
  price: number
  shortDescription: string
  description: string
  size: string
  leadTime: string
  colors: string[]
  visual: string
  accent: string
}

export const catalog: Product[] = [
  {
    id: 'mini-dragao',
    name: 'Mini Dragão Guardião',
    category: 'Geek & Colecionáveis',
    availability: 'Pronta entrega',
    material: 'PLA',
    price: 89,
    shortDescription: 'Um guardião pequenino, personalidade gigante.',
    description: 'Um dragãozinho articulado que adora morar em estantes, mesas e perto de quem precisa de um pouco de magia no dia. Impresso com detalhes escamados e acabamento manual.',
    size: '12 cm de altura',
    leadTime: 'Pronta entrega',
    colors: ['Roxo galáxia', 'Verde menta', 'Laranja pôr do sol', 'Preto espacial'],
    visual: 'dragon',
    accent: 'lavender',
  },
  {
    id: 'vaso-cogumelo',
    name: 'Vaso Cogumelo Mimo',
    category: 'Decoração & Vasos',
    availability: 'Sob encomenda',
    material: 'PLA',
    price: 68,
    shortDescription: 'Um cantinho mais mágico para suas plantinhas.',
    description: 'Vaso decorativo inspirado no universo dos cogumelos, com formas orgânicas e um jeitinho divertido de trazer mais verde para sua casa. Ideal para vasinhos pequenos ou como peça decorativa.',
    size: '11 × 11 × 13 cm',
    leadTime: '5 a 7 dias úteis',
    colors: ['Lilás + creme', 'Vermelho + branco', 'Verde menta', 'Amarelo + lilás'],
    visual: 'mushroom',
    accent: 'peach',
  },
  {
    id: 'suporte-controle',
    name: 'Suporte Controle Player',
    category: 'Organização & Utilidades',
    availability: 'Pronta entrega',
    material: 'PETG',
    price: 58,
    shortDescription: 'Seu controle merece um lugar de destaque.',
    description: 'Suporte de mesa com encaixe seguro para deixar seu controle sempre à mão e sua área gamer mais organizada. Design original com curvas confortáveis e base firme.',
    size: '16 × 12 × 10 cm',
    leadTime: 'Pronta entrega',
    colors: ['Preto fosco', 'Roxo criativo', 'Branco gelo', 'Azul elétrico'],
    visual: 'controller',
    accent: 'mint',
  },
  {
    id: 'luminaria-lua',
    name: 'Luminária Fases da Lua',
    category: 'Decoração & Vasos',
    availability: 'Sob encomenda',
    material: 'PLA',
    price: 149,
    shortDescription: 'Um pedacinho do céu para iluminar seu espaço.',
    description: 'Cúpula lunar texturizada que transforma a luz em um brilho suave e aconchegante. Uma peça decorativa feita para acompanhar leituras, sonhos e noites tranquilas. Acompanha base para iluminação LED.',
    size: '15 cm de diâmetro',
    leadTime: '7 a 10 dias úteis',
    colors: ['Lua natural', 'Lilás lunar', 'Rosa aurora'],
    visual: 'moon',
    accent: 'butter',
  },
  {
    id: 'chaveiro-personalizado',
    name: 'Chaveiro Mini Eu',
    category: 'Presentes Personalizados',
    availability: 'Sob encomenda',
    material: 'Resina',
    price: 32,
    shortDescription: 'Uma mini versão sua. Sim, é tão fofo quanto parece.',
    description: 'Um chaveiro personalizado inspirado em você, no seu pet ou em alguém querido. Criamos a partir de uma foto e combinamos juntos os detalhes e o acabamento.',
    size: '4 a 6 cm',
    leadTime: '7 a 12 dias úteis',
    colors: ['Cores personalizadas'],
    visual: 'keychain',
    accent: 'peach',
  },
  {
    id: 'dados-rpg',
    name: 'Kit Dados Cristalinos',
    category: 'Geek & Colecionáveis',
    availability: 'Pronta entrega',
    material: 'Resina',
    price: 74,
    shortDescription: 'Para rolagens críticas e histórias memoráveis.',
    description: 'Kit de dados para RPG com sete peças e acabamento translúcido com brilhos internos. Cada conjunto é único e acompanha uma bolsinha para proteger seus dados entre uma aventura e outra.',
    size: '7 peças · d4 a d20',
    leadTime: 'Pronta entrega',
    colors: ['Ametista', 'Verde floresta', 'Rosa cósmico', 'Azul oceano'],
    visual: 'dice',
    accent: 'lavender',
  },
  {
    id: 'porta-trecos',
    name: 'Porta-trecos Nuvem',
    category: 'Organização & Utilidades',
    availability: 'Pronta entrega',
    material: 'PLA',
    price: 46,
    shortDescription: 'Pequenas coisas, um lugar mais feliz.',
    description: 'Bandejinha multiuso com bordas onduladas inspiradas em nuvens. Perfeita para guardar anéis, fones, chaves ou qualquer pequeno objeto que vive desaparecendo.',
    size: '14 × 10 × 3 cm',
    leadTime: 'Pronta entrega',
    colors: ['Lilás pastel', 'Verde menta', 'Rosa queimado', 'Creme'],
    visual: 'cloud',
    accent: 'mint',
  },
  {
    id: 'vaso-arco',
    name: 'Vasinho Arco-íris',
    category: 'Presentes Personalizados',
    availability: 'Sob encomenda',
    material: 'PLA',
    price: 52,
    shortDescription: 'Um presente colorido para dias mais cinzas.',
    description: 'Vasinho compacto com relevo de arco-íris, ótimo para suculentas e para presentear alguém que merece uma dose extra de cor. A gente pode combinar a paleta com você.',
    size: '9 × 9 × 10 cm',
    leadTime: '5 a 7 dias úteis',
    colors: ['Arco-íris pastel', 'Arco-íris vibrante', 'Paleta personalizada'],
    visual: 'rainbow',
    accent: 'butter',
  },
]
