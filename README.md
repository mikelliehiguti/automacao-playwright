# Testes automatizados com Playwright

Projeto de estudo e prática de automação de testes end-to-end com [Playwright](https://playwright.dev/), em JavaScript.

## Como rodar

```bash
npm install
npx playwright install
npx playwright test
```

| comando | o que faz |
|---|---|
| `npx playwright test` | roda tudo, sem interface |
| `npx playwright test --headed` | roda com o navegador visível |
| `npx playwright test --ui` | abre o modo interativo, para investigar passo a passo |
| `npx playwright test primeiro` | roda só os arquivos cujo caminho contém `primeiro` |
| `npx playwright test -g "título"` | roda só os testes cujo nome contém `título` |
| `npx playwright show-report` | abre o relatório da última execução |

## Decisões de configuração

**Evidência de falha ligada.** O Playwright vem com print, vídeo e trace desligados por padrão. Aqui os três estão ativos:

```js
trace: 'on-first-retry',
screenshot: 'only-on-failure',
video: 'retain-on-failure',
```

O motivo é prático: quando um teste falha na esteira, de madrugada, ninguém está olhando. Sem esses anexos sobra só a mensagem de erro, e o defeito precisa ser reproduzido manualmente para virar um bug report. Com eles, a prova já está guardada no instante em que aconteceu.

**Três navegadores.** Os testes rodam em Chromium, Firefox e WebKit. Diferença de comportamento entre navegadores é uma classe de defeito que só aparece se houver alguém olhando.

## Estrutura

```
tests/                   os testes
playwright.config.js     configuração
```

## Próximos passos

- [ ] Seletores: `getByRole`, `getByLabel` e por que evitar seletor por CSS
- [ ] Testes contra uma aplicação própria, em vez do site de exemplo
- [ ] Massa de dados: o mesmo teste rodando com vários casos
- [ ] Page Object Model
- [ ] Execução automática na esteira, com os anexos publicados
