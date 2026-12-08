# Template de Landing Page para Barbearia

Template de landing page em Português de Angola para apresentar uma barbearia, os seus serviços, preços, equipa, testemunhos, horário e localização. É uma solução de página única preparada para ser reutilizada por diferentes clientes: para criar um novo site, normalmente basta alterar os dados do ficheiro de configuração e, quando necessário, os textos ou tokens visuais.

O projeto foi criado com [Lovable](https://lovable.dev) e usa TanStack Start, React, TypeScript, Tailwind CSS e Vite.

## Funcionalidades

- Página única com navegação por âncoras.
- Hero com nome, slogan e chamadas para ação.
- Lista de serviços com descrição, preço e contacto direto por WhatsApp.
- Galeria com suporte a fotografias reais e placeholders até às imagens serem fornecidas.
- Apresentação da equipa e dos barbeiros.
- Secção de testemunhos de clientes.
- Horário de funcionamento e endereço.
- Links para Google Maps, Instagram e Facebook.
- Botão flutuante do WhatsApp.
- Título, descrição e metadados básicos de SEO configuráveis.
- Estados de página não encontrada e erro de carregamento.
- Layout responsivo, navegação por teclado e suporte a movimento reduzido.

## Requisitos

- Node.js 20 ou superior.
- Um gestor de pacotes compatível com Node.js. O projeto inclui `bun.lock`; use Bun ou npm conforme a preferência da equipa.
- Conta e projeto Lovable quando for feita publicação ou gestão pela plataforma Lovable.

## Instalação e execução

Usando npm:

```sh
npm install
npm run dev
```

Usando Bun:

```sh
bun install
bun run dev
```

O servidor de desenvolvimento é iniciado pelo Vite. A porta indicada no terminal pode ser aberta no browser.

## Comandos disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento. |
| `npm run build` | Gera a versão de produção. |
| `npm run build:dev` | Gera a versão de desenvolvimento. |
| `npm run preview` | Serve localmente o resultado da compilação. |
| `npm run lint` | Executa o ESLint em todo o projeto. |
| `npm run format` | Formata os ficheiros com Prettier. |
| `npm run test` | Executa os testes uma vez com Vitest. |
| `npm run test:watch` | Executa os testes em modo observação. |

Os mesmos scripts podem ser executados com Bun, por exemplo `bun run build`.

## Personalização para um novo cliente

Siga esta sequência para reaproveitar o template:

1. Confirme o nome, a cidade, o slogan e a descrição da barbearia.
2. Atualize o número de WhatsApp e as mensagens automáticas.
3. Substitua serviços, preços, equipa, testemunhos e horário.
4. Adicione o endereço real e o URL do Google Maps.
5. Informe os URLs oficiais das redes sociais.
6. Adicione fotografias a `public/` e configure os respetivos campos `src`.
7. Atualize nome, título e descrição de SEO.
8. Ajuste as cores e tipografia apenas se o cliente tiver uma identidade visual diferente.
9. Revise o texto do crédito do freelancer e remova o crédito se não fizer parte do contrato.
10. Teste todos os links em telemóveis e computadores.

Todo o conteúdo específico do cliente deve ficar em [`src/config.ts`](src/config.ts). Os componentes devem continuar a ler esse ficheiro em vez de receber dados textuais diretamente no código.

### Exemplo de configuração

```ts
export const config = {
  name: "Barbearia Exemplo",
  slogan: "Corte cuidado em cada detalhe.",
  description: "Atendimento de qualidade no centro da cidade.",
  city: "Benguela",
  whatsapp: "244923000000",
  // ...
};
```

### Campos disponíveis

| Campo | Uso |
| --- | --- |
| `name`, `slogan`, `description`, `city` | Identidade e conteúdo principal do hero. |
| `whatsapp` | Número internacional apenas com dígitos. Para Angola, começa com `244`. |
| `whatsappDefaultMessage` | Mensagem usada pelo botão principal e pelo botão flutuante. |
| `whatsappServiceMessage` | Função que gera a mensagem usada em cada serviço. |
| `address`, `mapsUrl` | Endereço mostrado no website e ligação para o mapa. |
| `hours` | Dias e horários apresentados na secção de contacto. |
| `social.instagram`, `social.facebook` | Links das redes sociais. |
| `currency` | Símbolo usado na formatação dos preços. |
| `services` | Nome, descrição e preço de cada serviço. |
| `team` | Nome, função e breve biografia de cada membro. |
| `testimonials` | Citação e autor dos testemunhos. |
| `photos` | Fotografias da galeria; `alt` é obrigatório por acessibilidade. |
| `freelancer` | Nome e URL apresentados no rodapé. |
| `ui` | Textos dos títulos, navegação e chamadas para ação. |
| `seo` | Título e descrição usados pelos motores de busca e redes sociais. |

### WhatsApp

O número deve ser escrito sem `+`, espaços, parênteses ou traços:

```ts
whatsapp: "244923000000",
```

Os links são centralizados em [`src/lib/whatsapp.ts`](src/lib/whatsapp.ts). Essa função usa `encodeURIComponent`, por isso mensagens com acentos, pontuação e nomes de serviços são codificadas corretamente.

Exemplo de chamada gerada:

```text
https://wa.me/244923000000?text=Ol%C3%A1!%20Gostaria%20de%20marcar...
```

### Fotografias

As fotografias são configuradas no array `photos`:

```ts
{
  alt: "Barbeiro a fazer um corte",
  caption: "Corte clássico",
  src: "/barbeiro-corte.jpg",
}
```

- Coloque os ficheiros locais em `public/`.
- Use caminhos absolutos começados por `/`, por exemplo `/imagens/corte.jpg`.
- Também é possível usar uma URL externa diretamente em `src`.
- Quando `src` não existe, o componente mostra automaticamente um placeholder.
- Use nomes de ficheiro em minúsculas, sem espaços ou caracteres especiais.
- Forneça textos alternativos que descrevam a fotografia, não apenas o nome do serviço.
- Prefira imagens WebP ou formatos leves para melhorar o carregamento.

### Preços

Os preços são números em `config.services` e são formatados por `formatPrice()`:

```ts
formatPrice(3000) // "3.000 Kz"
```

Não inclua o símbolo da moeda no valor numérico. Configure apenas `currency: "Kz"` no ficheiro de configuração.

## Identidade visual

As cores, os tokens de Tailwind, as famílias tipográficas e a animação do poste de barbeiro estão em [`src/styles.css`](src/styles.css).

- As cores principais usam o formato OKLCH.
- O tema atual combina fundo castanho escuro, latão e tons neutros.
- `--font-display` usa “Alfa Slab One”.
- `--font-sans` usa “Work Sans”.
- O site suporta `prefers-reduced-motion`.
- As classes Tailwind semânticas apontam para os mesmos tokens CSS do tema.

Para alterar a identidade visual de um cliente, ajuste primeiro as variáveis em `:root` e depois confirme o contraste de texto, botões e estados de foco.

O projeto também inclui componentes shadcn/Radix em `src/components/ui/`. Na landing page atual esses componentes não são necessários para a implementação principal, mas podem servir de base para futuras funcionalidades.

## Estrutura do projeto

```text
public/
  favicon.ico
  robots.txt
src/
  components/
    ui/                 # Biblioteca de componentes reutilizáveis
  hooks/                # Hooks React
  lib/
    whatsapp.ts         # Geração de links e formatação de preços
    ...                 # Tratamento de erros e utilitários
  routes/
    __root.tsx          # Shell global, metadados, fontes e layout
    index.tsx           # Landing page principal
  test/
    app-routing.test.tsx
    whatsapp.test.ts
  config.ts             # Conteúdo e dados específicos do cliente
  router.tsx            # Configuração do TanStack Router
  server.ts             # Entrada de servidor e tratamento de erros SSR
  start.ts              # Middlewares do TanStack Start
  styles.css            # Tema visual e estilos globais
```

As rotas são baseadas em ficheiros. A pasta [`src/routes/`](src/routes/) contém a convenção usada pelo TanStack Router:

- `src/routes/index.tsx` corresponde a `/`.
- `src/routes/__root.tsx` envolve todas as rotas.
- `src/routeTree.gen.ts` é gerado automaticamente e não deve ser editado manualmente.

Mais detalhes estão em [`src/routes/README.md`](src/routes/README.md).

## SEO e desempenho

Os metadados principais são definidos em [`src/config.ts`](src/config.ts) e consumidos tanto pelo layout raiz como pela rota principal.

- Atualize `config.seo.title` com o nome da barbearia e a cidade.
- Atualize `config.seo.description` com uma descrição curta e natural.
- Configure `og:url` e outros metadados específicos antes de publicar em produção, caso sejam necessários.
- Verifique `public/robots.txt` e adicione o domínio ou sitemap quando existir.
- Use URLs reais para redes sociais e Google Maps.
- Adicione uma imagem de pré-visualização Open Graph ao projeto antes de pedir pré-visualizações em redes sociais.
- Mantenha fotografias pequenas e leves, preferencialmente em WebP.
- Preserve os atributos `alt`, `aria-label`, `aria-labelledby` e o link para conteúdo principal.

## Testes

Há testes Vitest para:

- Geração do link do WhatsApp.
- Inclusão da mensagem codificada no link.
- Formatação de preços em kwanzas.
- Correspondência da rota principal `/`.

Execute todos antes de entregar ao cliente:

```sh
npm run test
npm run lint
npm run build
```

Ao adicionar novas secções ou comportamentos, acrescente testes próximos de `src/test/` em vez de apenas testar conteúdo no browser.

## Checklist antes da entrega

- [ ] Conteúdo real substituiu os dados de demonstração.
- [ ] Número do WhatsApp foi testado em telemóvel e desktop.
- [ ] Todos os serviços têm nomes e preços finais.
- [ ] Todas as fotografias usam ficheiros reais ou foram removidos dos dados.
- [ ] Links do Instagram, Facebook e Google Maps apontam para o cliente correto.
- [ ] Horário e endereço foram confirmados pelo cliente.
- [ ] Nome e URL do freelancer estão corretos ou foram removidos.
- [ ] Título e descrição de SEO foram revisados.
- [ ] Favicon e outros ativos públicos foram adequados.
- [ ] O site foi testado em 360 px, tablet e desktop.
- [ ] Não existem textos placeholders visíveis.
- [ ] Testes, lint e build passam sem erros.
- [ ] O domínio final e o certificado HTTPS estão ativos.

## Publicação com Lovable

Este projeto pode ser aberto no editor Lovable para continuar a edição visual. Alterações feitas no Lovable podem ser sincronizadas com o repositório Git conectado.

- Use o editor Lovable para publicação, banco de dados e integrações geridas pela plataforma.
- Não adicione segredos do Lovable diretamente ao código do browser.
- Não edite migrações de Supabase ou ficheiros gerados automaticamente fora do fluxo da plataforma.
- Não force push nem rebase/amend/squash commits já publicados na branch conectada.
- Faça pushes na branch conectada apenas com alterações testadas.

Consulte a documentação oficial do Lovable para configurar domínio personalizado e publicação:

https://docs.lovable.dev

## Solução de problemas

### O número não abre no WhatsApp

Confirme que `whatsapp` contém apenas dígitos no formato internacional. Para Angola, use o indicativo `244` seguido do número.

### Uma fotografia não aparece

Verifique se o ficheiro está em `public/` e se `src` começa por `/`. Confirme também o nome e a extensão exatos do ficheiro.

### A formatação do preço está incorreta

`services` deve usar números, por exemplo `3000`, e não strings como `"3000 Kz"`. A moeda é configurada separadamente em `currency`.

### Erros do TanStack Router

Não edite [`src/routeTree.gen.ts`](src/routeTree.gen.ts) manualmente. As rotas devem ser criadas como ficheiros dentro de `src/routes/`.

### Dependências ou scripts indisponíveis

Reinstale as dependências a partir do ficheiro de manifesto:

```sh
npm install
```

## Tecnologias principais

- React 19
- TanStack Start e TanStack Router
- TanStack Query
- TypeScript
- Tailwind CSS 4
- Vite 8
- shadcn/ui e Radix UI
- Vitest e Testing Library
- ESLint e Prettier
