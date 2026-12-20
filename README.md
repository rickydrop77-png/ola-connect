# Desafio Férias Sem Tela

Página de vendas em português brasileiro, mobile-first, desenvolvida em HTML, CSS e JavaScript com Vite.

## Executar localmente ou na Lovable

```sh
npm install
npm run dev
npm run build
```

O servidor de desenvolvimento escuta em `0.0.0.0:8080`. A versão de produção é gerada em `dist/`.

## Checkout

Todos os botões de compra levam ao checkout da Cakto, definido na constante `CHECKOUT_URL` em `src/main.js`: https://pay.cakto.com.br/r79dpd9_1509421

A página apresenta uma única oferta: Férias Sem Tela por R$ 9,90, exibido uma única vez, na seção da oferta. Os kits opcionais são configurados na Cakto: Kit Sílabas e Primeiras Palavras (R$ 14,90) e Kit Rotina e Recompensas (R$ 12,90). Pagamento, garantia e entrega do PDF por e-mail (sem área de membros) são feitos pela Cakto; este projeto não coleta dados.

A página apresenta os três bônus que já fazem parte do PDF original, sem custo extra. Os relatos dramatizados e as fotos são identificados como fictícios, sem apresentá-los como avaliações reais.

## Conteúdo visual

As capas e amostras das folhas são extraídas dos materiais originais. As fotos representam exemplos de uso e não clientes reais. Os PDFs comerciais completos não estão incluídos nesta página.

As fontes Nunito e Caveat são distribuídas sob a SIL Open Font License, com licenças em `public/assets/`.

## Verificação

```sh
npm test
```
