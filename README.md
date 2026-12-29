# Roteiro Copa 2030

Site para um casal planejar a viagem da Copa do Mundo de 2030 junto com uma eurotrip: mapa da Europa, mapa de ruas de cada cidade, passeios, roteiro diário, jogos, orçamento, meta de economia e lista de tarefas.

## Abrir

HTML, CSS e JavaScript puros, sem instalação. Abra `index.html` no navegador ou publique a pasta com o GitHub Pages (Settings > Pages > Deploy from a branch > `main` > `/ (root)`).

## Privacidade

O que vocês digitam fica só no navegador de cada aparelho. Nada é enviado para este repositório. Para levar o plano a outro aparelho, usem o backup em **Mais**.

## Limites

- Preços são estimativas para planejamento, não valores oficiais. Sedes e datas podem mudar.
- Rios, mar e nomes de bairros nos mapas são aproximados.
- A sincronização entre aparelhos só funciona na versão hospedada no Claude.

## Arquivos

| Arquivo | Conteúdo |
| --- | --- |
| `dados.js` | cidades, passeios, estádios e fontes |
| `calculo.js` | roteiro, orçamento, metas e sugestões |
| `nucleo.js` | estado, desfazer e navegação |
| `telas.js`, `telas2.js` | telas |
| `mapa.js`, `ruas.js`, `mapa-*.js` | mapa da Europa e ruas das cidades |
| `exportar.js` | backup, CSV, PDF e compartilhamento |

## Créditos

- Ruas (`mapa-*.js`): © colaboradores do [OpenStreetMap](https://www.openstreetmap.org/copyright), sob a [ODbL](https://opendatacommons.org/licenses/odbl/1-0/), via [index-large-cities](https://github.com/anvaka/index-large-cities). Extração de maio de 2020, simplificada.
- Atenas: também [Athens GIS Repository](https://github.com/kmarkosgis/athens-gis-repository), CC BY 4.0, simplificado.
- Contorno da Europa: [Natural Earth](https://www.naturalearthdata.com/), domínio público.
- PDF: [jsPDF](https://github.com/parallax/jsPDF), licença MIT.
