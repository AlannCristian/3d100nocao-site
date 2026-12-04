<div align="center">

# Studio 3D 100 Noção

### Ideias fora da caixa. Dentro da impressora.

Vitrine digital para um estúdio independente de impressão 3D: encontre uma peça, personalize os detalhes ou transforme uma ideia em encomenda.

[![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

**Se você imagina, a gente imprime em 3D.**

</div>

---

## Sobre o projeto

O Studio 3D 100 Noção é um site responsivo de apresentação e catálogo para peças artesanais impressas em 3D. A experiência combina uma identidade visual pop e colorida com caminhos simples para conhecer produtos, pedir uma peça sob encomenda e solicitar um orçamento.

> **Não é uma loja com carrinho.** Os produtos são exemplos de catálogo; o pedido é preparado como mensagem e encaminhado ao WhatsApp para conversa e confirmação com o estúdio.

## O que você encontra

- **Identidade própria:** marca vetorial em SVG, cores vibrantes e tipografia Outfit e Plus Jakarta Sans.
- **Vitrine de produtos:** catálogo organizado por categoria, com material, preço, disponibilidade e ilustrações demonstrativas.
- **Filtros interativos:** Geek & Colecionáveis, Decoração & Vasos, Organização & Utilidades e Presentes Personalizados.
- **Detalhes da peça:** descrição, tamanho aproximado, prazo de produção e opções de cor ou acabamento.
- **Contato pelo WhatsApp:** mensagens prontas com os dados do produto, da personalização ou do pedido de orçamento.
- **Solicitação de reserva:** formulário para informar nome, WhatsApp, cor, quantidade e observações; ao concluir, os dados ficam preparados para envio pelo WhatsApp.
- **Orçamentos personalizados:** formulário para descrever uma ideia, compartilhar um link de referência ou informar que já tem um arquivo STL.
- **Depoimentos e informações do estúdio:** seções para apresentar a experiência e facilitar a navegação.
- **Layout responsivo e acessível:** navegação adaptada para celular, estados de foco e respeito à preferência por movimento reduzido.

## Tecnologias

| Tecnologia | Uso |
| --- | --- |
| React 19 | Interface e componentes |
| TypeScript 7 | Tipagem estática |
| Vite 8 | Servidor de desenvolvimento e build |
| Tailwind CSS 4 | Base e integração de estilos |
| CSS | Identidade visual, layouts e responsividade |
| Lucide React | Ícones da interface |

## Comece a desenvolver

### Requisitos

- Node.js compatível com a versão instalada do Vite.
- npm.

### Instalação

```bash
git clone https://github.com/AlannCristian/3d100nocao-site.git
cd 3d100nocao-site
npm install
```

### Servidor local

```bash
npm run dev
```

Abra no navegador o endereço local exibido pelo Vite.

### Verificações e build

```bash
npm run lint
npm run build
npm run preview
```

`npm run build` executa a verificação de tipos TypeScript e gera a versão de produção em `dist/`. `npm run preview` serve localmente essa versão compilada.

## Estrutura do projeto

```text
.
├── public/
│   └── favicon.svg                 # Ícone do estúdio
├── src/
│   ├── components/
│   │   ├── BrandLogo.tsx           # Marca em SVG
│   │   └── ProductVisual.tsx       # Ilustrações demonstrativas dos produtos
│   ├── data/
│   │   └── catalog.ts              # Categorias e produtos de exemplo
│   ├── App.tsx                     # Páginas, navegação e interações
│   ├── App.css                     # Componentes e estilos responsivos
│   ├── index.css                   # Fontes, Tailwind e estilos globais
│   └── main.tsx                    # Inicialização do React
├── index.html
├── package.json
└── vite.config.ts
```

## Atualizar o catálogo

Os dados de demonstração ficam em [`src/data/catalog.ts`](src/data/catalog.ts). Cada produto inclui categoria, disponibilidade, material, preço, descrições, dimensões, prazo, opções de acabamento e a ilustração utilizada. As categorias exibidas nos filtros também estão definidas nesse arquivo.

As ilustrações atuais são visuais demonstrativos feitos com ícones, não fotografias dos produtos. Atualize os dados e as ilustrações para refletir o catálogo real do estúdio.

## WhatsApp e formulários

Os formulários validam os campos no navegador e preparam uma mensagem com as informações preenchidas. O cliente pode revisar e enviar essa mensagem pelo WhatsApp. Como o estúdio ainda não tem um número configurado no projeto, os links usam o formato `wa.me` sem destinatário específico, deixando a escolha do contato para quem está usando o site.

Não há backend, banco de dados ou envio automático: os formulários não armazenam nem transmitem informações antes de a pessoa abrir o WhatsApp e enviar a mensagem.

## Personalização

- **Produtos e categorias:** `src/data/catalog.ts`.
- **Logo:** componente SVG em `src/components/BrandLogo.tsx`.
- **Cores, tipografia e componentes:** `src/index.css` e `src/App.css`.
- **Metadados e idioma da página:** `index.html`.
- **Número de WhatsApp:** adicione o número comercial, com código do país e DDD, aos links `wa.me` para direcionar as mensagens ao estúdio.
- **Redes sociais e contato:** substitua os links de exemplo no rodapé pelos canais oficiais antes de publicar para clientes.

## Licença

Este repositório ainda não declara uma licença de uso. Consulte o responsável pelo projeto antes de reutilizar ou distribuir o código.

<div align="center">

Feito com carinho, criatividade e muitos layers.

</div>
