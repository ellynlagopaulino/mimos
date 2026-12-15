# Site Mimos — Pet Care & Stay

Landing page da Mimos (Rosario, Santa Fe), feita com a identidade visual do brand book (`~/Downloads/mimos-brand`).
Site estático: HTML + CSS + JS puro, sem build. Para ver, é só abrir o `index.html` no navegador.

## Estrutura

| Arquivo | O que tem |
|---|---|
| `index.html` | Todas as seções e a copy (espanhol rioplatense, com voseo). O sprite SVG da marca (logos, ícones, ilustrações) já vem embutido no começo do `<body>`. |
| `css/tokens.css` | Tokens oficiais do design system da marca (cores, fontes, raios). Não editar à mão. |
| `css/styles.css` | Estilos do site. |
| `js/main.js` | Menu mobile, carrosséis, animações, acordeões, contadores e formulário. Tem um bloco `CONFIG` no topo. |
| `assets/` | Favicon, imagem de compartilhamento (OG) e padrões (porotitos). |
| `img/` | Pasta para as fotos reais. |

## Seções (na ordem)

1. Hero: "Cuando no estás, se quedan con mimos."
2. Faixa animada com as frases da casa
3. Nosotras + carrossel de animais
4. Por qué Mimos (fundo verde)
5. Una familia a la vez, todos los mimos
6. Servicios (carrossel; o botão "Consultar" já seleciona o serviço no formulário)
7. Cómo funciona (3 passos)
8. Equipo: Stephane e Emily (fundo verde)
9. Galería "Un día en Mimos" (só fotos, com zoom ao passar o mouse)
10. Testimonios + números (fundo verde)
11. Banner "¿Te vas de viaje?"
12. **Formulário de reserva** (conversão)
13. Preguntas frecuentes
14. Dónde estamos (Barrio Martin, mapa ilustrado)
15. Rodapé

## Fotos

As fotos ficam em `img/` (WebP, já recortadas e com um ajuste leve de luz e cor). Para trocar uma foto, substitua o arquivo mantendo o nome, ou mude o `src` no `index.html`. O enquadramento de cada uma se ajusta com `object-position` no atributo `style` da `<img>`.

| Lugar | Arquivo |
|---|---|
| Hero | `hero-collie-abrazo`, `hero-cachorro-banco`, `hero-collie-perfil` |
| Nosotras | `nosotras-golden` |
| Por qué (arco) | `porque-siesta-rosa` |
| Pocos huéspedes | `casa-abrazo-auto` + selo redondo `badge-cachorro` |
| Cómo funciona | `paso-1-besito`, `paso-2-conocernos`, `paso-3-michi` |
| Equipo | card "Las dos": `equipo-las-dos`, `equipo-salchicha`, `equipo-atigrado` · retratos `stephane`, `emily` |
| Galería | `galeria-sillon`, `galeria-michi`, `galeria-lapacho`, `galeria-otono`, `galeria-recreo` |
| Banner "¿Te vas de viaje?" | `banner-sillon` (fundo, com camada verde por cima) |

## Pendências

- [x] Fotos e bios da Stephane e da Emily.
- [x] Bairro: Barrio Martin, ao lado do Parque Urquiza (visitas a domicílio só quando estão perto da zona). O formulário não pede mais e-mail.
- [x] **E-mail de contato**: mimospetcarerosario@gmail.com (barra do topo, ao lado do formulário e rodapé).
- [ ] **Para onde vão as consultas do formulário**: configurar `CONFIG.formEndpoint` em `js/main.js` (ex.: Formspree). Sem isso, o formulário funciona em modo demonstração e não envia nada.
- [ ] **Instagram**: configurar `CONFIG.instagram` em `js/main.js` e trocar o `@mimos.petcare` do rodapé.
- [ ] **Depoimentos reais** (os atuais são exemplos).
- [ ] Confirmar **serviços** (Hospedaje, Guardería de día, Paseos, Visitas a domicilio) e se a visita de adaptação é sem custo.
