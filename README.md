# Roteiro Copa 2030

Site para um casal planejar a viagem da Copa do Mundo de 2030 junto com uma eurotrip: mapa da Europa, mapa de ruas de cada cidade, passeios, roteiro diário, jogos, orçamento, meta de economia e lista de tarefas.

## Abrir

HTML, CSS e JavaScript puros, sem instalação. Abra `index.html` no navegador ou publique a pasta com o GitHub Pages (Settings > Pages > Deploy from a branch > `main` > `/ (root)`).

## Privacidade

O que vocês digitam fica só no navegador de cada aparelho. Nada é enviado para este repositório. Para levar o plano a outro aparelho, usem a cópia de segurança em **Mais**.

## Limites

- Preços são estimativas para planejamento, não valores oficiais. Sedes e datas podem mudar.
- Rios, mar e nomes de bairros nos mapas são aproximados.
- A sincronização entre aparelhos só funciona na versão hospedada no Claude.

## Como está organizado

Cinco áreas: Início, Explorar, Minha viagem, Finanças e Mais.

- **Minha viagem** é o único roteiro que alimenta o início, a contagem e a meta.
- **Alternativas** são roteiros salvos, editáveis e comparáveis, sem efeito na viagem.
- **Pré-visualização** mostra um roteiro pronto sem salvar nada.

| Arquivo | Conteúdo |
| --- | --- |
| `dados.js` | 14 cidades principais, 183 atrações, estádios, roteiros prontos, fontes e `FOTOS` |
| `calculo.js` | programação dos dias, orçamento, poupança e recomendações, sem interface |
| `nucleo.js` | estado, gravação, desfazer, navegação e fotos |
| `explorar.js` | boas-vindas, roteiros, questionário, comparador, cidades, passeios e votação |
| `porque.js` | por que cada passeio cobra, como ver sem pagar e dias grátis |
| `viagem.js` | início, minha viagem, mapa da Europa e montagem em 7 passos |
| `financas.js` | tela com três respostas, cada gasto, poupança, nosso dinheiro, gastar menos e ajustes |
| `mais.js`, `exportar.js` | lista de tarefas, roteiros salvos, cópia de segurança, PDF, planilhas e partida |
| `mapa.js`, `ruas.js`, `mapa-*.js` | mapa da Europa e ruas das cidades |

Ao mudar um arquivo, aumente o `?v=` dele em `index.html`, para o navegador não usar a cópia antiga.

## Fotos

Coloque os arquivos no repositório, por exemplo em `fotos/`, e preencha `FOTOS` em `dados.js`:

```js
const FOTOS={
  lis:{src:'fotos/lis.jpg',alt:'Bonde em Alfama',autor:'Nome',licenca:'CC BY 4.0',fonte:'https://...'}
};
```

Chaves aceitas:

- cidades: `lis`, `por`, `mad`...
- atrações e estádios que são atração: o id em `BRUTO`, como `belem` ou `luz`
- demais estádios: `est` + posição na lista `ESTADIOS`, começando em 0, como `est6`
- roteiros prontos: `m-` + id, como `m-completa`
- capa do site: `capa`
- entradas da tela inicial: `e-roteiros`, `e-descobrir`, `e-zero`, `e-orcar`

Sem foto, ou se o arquivo falhar, aparece a ilustração. Fotos adicionadas pelos usuários ficam no aparelho deles e têm prioridade. Os cartões cortam em 3:2, 4:3 e quadrado: fotos horizontais de cerca de 1200 px de largura, com o assunto no centro, funcionam em todos.

## Créditos

- Ruas (`mapa-*.js`): © colaboradores do [OpenStreetMap](https://www.openstreetmap.org/copyright), sob a [ODbL](https://opendatacommons.org/licenses/odbl/1-0/), via [index-large-cities](https://github.com/anvaka/index-large-cities). Extração de maio de 2020, simplificada.
- Atenas: também [Athens GIS Repository](https://github.com/kmarkosgis/athens-gis-repository), CC BY 4.0, simplificado.
- Contorno da Europa: [Natural Earth](https://www.naturalearthdata.com/), domínio público.
- PDF: [jsPDF](https://github.com/parallax/jsPDF), licença MIT.
