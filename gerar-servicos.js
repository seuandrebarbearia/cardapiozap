// Execute com node gerar-servicos.js após editar o conteúdo ou o cabeçalho.
const fs = require('node:fs');
const pages = [
  [
    "criacao-de-sites",
    "Sites para pequenos negócios",
    "Criação de sites para pequenos negócios",
    "Site profissional por R$ 599,99 em até 6x. Apresente seus serviços, fotos e formas de contato pelo WhatsApp em uma página feita para celular e computador.",
    "barbearia",
    "O que colocar no primeiro site?",
    "Comece pela pergunta que mais chega ao seu WhatsApp. Se o cliente quer saber o preço, mostre as opções e explique o que muda entre elas. Se o valor depende do projeto, indique o que enviar para receber um orçamento.",
    "Como funciona a criação?",
    "Envie fotos, serviços e cidades atendidas. Preparamos o visual e os textos para sua revisão. Depois da aprovação, publicamos a página. Consulte domínio e hospedagem na proposta."
  ],
  [
    "site-para-barbearia",
    "Sites para barbearias",
    "Criação de site para barbearia com WhatsApp",
    "Mostre cortes, preços e horários. Veja como o cliente escolhe um serviço e pede um agendamento pelo WhatsApp na Seu André Barbearia.",
    "barbearia",
    "Do corte ao pedido de horário",
    "Quem quer fazer cabelo e barba no sábado pode consultar os serviços e horários antes de chamar a equipe. O barbeiro confirma a disponibilidade na conversa. Para reservas automáticas, avaliamos a integração com a sua agenda.",
    "O que enviar para montar a página?",
    "Separe fotos autorizadas dos cortes, preços individuais e de combos, endereço e horários de cada dia. Informe se a barbearia trabalha com hora marcada ou por ordem de chegada."
  ],
  [
    "catalogo-digital",
    "Catálogos para lojas",
    "Catálogo digital para lojas com WhatsApp",
    "Conheça a vitrine da Boutique de Aromas Floripa. O cliente pode buscar por fragrância, montar o carrinho e enviar a lista de produtos pelo WhatsApp.",
    "boutique",
    "Como adaptar a vitrine à sua loja?",
    "Para cosméticos, separe fragrância, volume e preço por versão. Para roupas, indique tamanho e cor de cada peça. Três produtos com essas variações ajudam a definir os filtros do catálogo.",
    "O catálogo controla o estoque?",
    "Enviar uma lista pelo WhatsApp não dá baixa no estoque. Se você precisa sincronizar as vendas, informe qual sistema usa para avaliarmos a conexão."
  ],
  [
    "cardapio-digital",
    "Cardápios para WhatsApp",
    "Cardápio digital para pedidos pelo WhatsApp",
    "Compare modelos para pizzaria, hamburgueria, restaurante, açaí e bebidas. Confira como o cliente monta o pedido e quanto custa manter o cardápio.",
    "pizzaria",
    "Como funciona o pedido?",
    "O cliente abre o link no celular, escolhe os produtos, personaliza os itens e confere o total. Depois, envia o resumo pelo WhatsApp. A equipe confirma o pedido e combina a entrega ou a retirada.",
    "Qual modelo escolher?",
    "Se o preço depende de dois sabores, experimente a pizzaria. Para limitar complementos por tamanho, confira o açaí. Para pratos com guarnições, veja o restaurante. Envie uma foto do seu cardápio para pedir uma proposta."
  ],
  [
    "cardapio-digital-para-pizzaria",
    "Pizzarias",
    "Cardápio digital para pizzaria",
    "Ofereça pizzas de dois sabores pelo WhatsApp. Experimente escolher tamanho, sabores e borda e confira o valor no carrinho antes de enviar o pedido.",
    "pizzaria",
    "Quanto cobrar pela pizza meio a meio?",
    "Se os sabores custam R$ 50 e R$ 60, cobrar pela média resulta em R$ 55. Pela regra do sabor mais caro, o total fica em R$ 60. Informe qual cálculo sua pizzaria usa para definirmos a configuração.",
    "Como organizar as bordas?",
    "Envie os recheios disponíveis e seus preços por tamanho. Indique também quais tamanhos aceitam dois sabores e se a cozinha permite combinar pizzas doces e salgadas."
  ],
  [
    "cardapio-digital-para-acai",
    "Açaí",
    "Cardápio digital para açaí",
    "Organize tamanhos de copo, frutas, coberturas e adicionais pagos. Monte um açaí no celular e confira o pedido antes de enviar pelo WhatsApp.",
    "acai",
    "Quantos complementos cabem no copo?",
    "Imagine um copo de 300 ml com três complementos incluídos e um de 500 ml com cinco. Informe os limites de cada tamanho e o valor de cada porção extra.",
    "Como apresentar os ingredientes especiais?",
    "Separe os cremes e coberturas que sempre têm custo extra. Diga se o cliente pode repetir uma porção e quais opções dependem do tamanho escolhido."
  ],
  [
    "cardapio-digital-para-restaurante",
    "Restaurantes",
    "Cardápio digital para restaurante e marmitas",
    "Apresente pratos do dia e acompanhamentos para pedidos de marmitas pelo WhatsApp. Conheça o modelo para almoço, entrega e retirada.",
    "restaurante",
    "Como organizar o almoço?",
    "Se arroz e feijão já vêm na marmita, deixe isso na descrição e destaque as escolhas de proteína e guarnição. Teste dois pratos com acompanhamentos diferentes e confira o resumo de cada um.",
    "E se o prato mudar todos os dias?",
    "Envie a programação semanal e diga com que frequência os itens se esgotam. Assim podemos combinar como e quando atualizar os pratos e os horários de pedido."
  ],
  [
    "cardapio-digital-para-hamburgueria",
    "Hamburguerias",
    "Cardápio digital para hamburgueria",
    "Mostre lanches, combos e adicionais no celular. Teste a personalização do hambúrguer e confira o pedido antes de enviar pelo WhatsApp.",
    "hamburgueria",
    "Lanche avulso ou combo?",
    "Mostre quais itens fazem parte do preço do combo e quanto custa trocar a porção ou acrescentar queijo. Assim o cliente pode comparar o combo com o lanche avulso.",
    "O que a cozinha precisa saber?",
    "Separe os ingredientes que podem ser retirados dos adicionais pagos. Para o orçamento, envie um combo completo, as bebidas disponíveis e as regras de substituição."
  ],
  [
    "catalogo-para-distribuidora-de-bebidas",
    "Distribuidoras de bebidas",
    "Catálogo para distribuidora de bebidas",
    "Organize bebidas por categoria, embalagem e quantidade. Veja um modelo de catálogo para receber pedidos de entrega ou retirada pelo WhatsApp.",
    "distribuidora-bebidas",
    "Uma unidade ou uma caixa?",
    "Uma lata de 350 ml e um pacote com 12 latas precisam de descrições e preços próprios. No exemplo, selecione uma bebida, altere a quantidade e confira o subtotal no carrinho.",
    "Como definir as condições de entrega?",
    "Envie o pedido mínimo, os bairros atendidos e as taxas. Informe se há descontos por quantidade ou cobrança de casco em embalagens retornáveis."
  ],
  [
    "integracao-api",
    "Integrações por API",
    "Sites com integração por API",
    "Solicite uma avaliação para conectar seu site a serviços de pagamento, entrega ou banco de dados. Veja o que informar para receber uma proposta.",
    "boutique",
    "Quando integrar o catálogo?",
    "Na Boutique de Aromas Floripa, o carrinho pode ser enviado pelo WhatsApp. Para registrar o pedido automaticamente em outro sistema, precisamos verificar como ele recebe os dados e confirma o cadastro.",
    "Como pedir uma avaliação?",
    "Descreva as etapas que deseja automatizar, como calcular o frete, gerar a cobrança e avisar a loja após o pagamento. Envie os nomes dos sistemas e a documentação pública, sem senhas ou dados de clientes."
  ]
];
const origin = 'https://www.siteprolocal.com.br/';
const home = fs.readFileSync('index.html','utf8');
const schema = JSON.parse(home.match(/<script type="application\/ld\+json">([\s\S]+?)<\/script>/)[1]);
const [company, , professional] = schema['@graph'];
const directory = (prefix, current) => `<section class="wrap block directory" id="servicos">
      <p class="label">Atendimento em todo o Brasil</p>
      <h2>${current ? 'Outros serviços' : 'Escolha o projeto para o seu negócio'}</h2>
      <div>${pages.filter(([slug]) => slug !== current).map(([slug, name]) =>
        `<a href="${prefix}${slug}/">${name} <span aria-hidden="true">→</span></a>`).join('\n        ')}</div>
    </section>`;
const updated = home.replace(/<!-- serviços -->[\s\S]*?<!-- \/serviços -->/,
  `<!-- serviços -->\n    ${directory('')}\n    <!-- /serviços -->`);
if (updated !== home) fs.writeFileSync('index.html', updated);

for (const [slug, name, title, description, demo, question, answer, second, detail] of pages) {
  const url = origin + slug + '/';
  const image = 'images/modelo-' + demo + '.jpg';
  const example = demo === 'boutique' ? 'https://www.boutiquedearomasfloripa.com.br/' : '../' + demo + '/';
  const caption = demo === 'boutique' ? 'Visitar a Boutique de Aromas Floripa' :
    demo === 'barbearia' ? 'Conhecer a Seu André Barbearia' :
    demo === 'distribuidora-bebidas' ? 'Experimentar o catálogo de bebidas' :
    'Experimentar o cardápio de ' + (demo === 'acai' ? 'açaí' : demo);
  const site = demo === 'barbearia';
  const menu = !site && demo !== 'boutique';
  const price = site ? 'Site Profissional por R$ 599,99 em até 6x' :
    menu ? 'Manutenção de R$ 100 por mês' : 'Projeto sob orçamento';
  const conditions = site ? 'O preço inclui a criação do site com botão de WhatsApp. Consulte domínio e hospedagem na proposta. Carrinho e integrações são orçados à parte.' :
    menu ? 'A criação do cardápio é cobrada à parte. O orçamento depende das opções de montagem, carrinho e entrega. Pagamento integrado exige avaliação.' :
    'Avaliamos os recursos, custos e prazo antes da contratação. Carrinho, banco de dados e integrações ficam fora do pacote de site Profissional de R$ 599,99.';
  const contact = 'https://wa.me/5548996495663?text=' + encodeURIComponent('Olá! Vi a página “' + title + '” no SiteProLocal. Gostaria de pedir um orçamento.');
  const service = {'@type':'Service', name:title, description, url, areaServed:company.areaServed, provider:professional.provider};
  if (site) service.offers = {...professional.offers, url};
  const graph = {'@context':schema['@context'], '@graph':[company, service, {
    '@type':'BreadcrumbList', itemListElement:[{'@type':'ListItem', position:1, name:'Início', item:origin},
      {'@type':'ListItem', position:2, name, item:url}]
  }]};
  const header = home.slice(home.indexOf('<body'),home.indexOf('<main>'))
    .replaceAll('href="#','href="../#').replaceAll('../#wa','#wa')
    .replace('../#oferta','#preco').replace('src="marca.svg"','src="../marca.svg"').replace(/https:\/\/wa.me\/[^"]+/,contact);
  const footer = home.slice(home.indexOf('<footer>')).replace('src="marca.svg"','src="../marca.svg"').replace('href="#inicio"','href="../"');
  const action = `<a class="btn" href="${contact}" target="_blank" rel="noopener"><svg aria-hidden="true" viewBox="0 0 24 24"><use href="#wa"/></svg>Pedir orçamento</a>`;
  const html = `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}${slug === 'criacao-de-sites' ? ' por R$ 599,99' : ''} | SiteProLocal</title>
  <meta name="description" content="${description}">
  <link rel="canonical" href="${url}">
  <link rel="icon" href="../marca.svg">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="pt_BR">
  <meta property="og:title" content="${title} | SiteProLocal">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${origin + image}">
  <link rel="stylesheet" href="../styles.css?v=pro7">
  <script defer src="../analytics.js?v=1"></script>
  <script type="application/ld+json">${JSON.stringify(graph,null,2)}</script>
</head>
${header}<main>
    <section class="hero" id="${slug}"><div class="wrap split">
      <div class="copy">
        <p class="label">Atendimento online em todo o Brasil</p>
        <h1>${title}</h1>
        <p>${description}</p>
        <div class="actions">${action}<a class="more" href="#preco">Ver valores ↓</a></div>
      </div>
      <a href="${example}" target="_blank" rel="noopener" class="example">
        <img src="../${image}" width="1080" height="675" alt="" fetchpriority="high">
        <span>${caption} ↗</span>
      </a>
    </div></section>
    <section class="wrap block split guide">
      <div><h2>${question}</h2><p>${answer}</p></div>
      <div><h2>${second}</h2><p>${detail}</p></div>
    </section>
    <section id="preco"><div class="wrap block split">
      <div><p class="label">Investimento</p><h2>${price}</h2></div>
      <div><p>${conditions}</p><div class="actions">${action}</div></div>
    </div></section>
    ${directory('../',slug)}
  </main>
  ${footer}`;
  fs.mkdirSync(slug,{recursive:true});
  fs.writeFileSync(slug + '/index.html',html);
}
const urls = [origin,...pages.map(([slug]) => origin + slug + '/')];
fs.writeFileSync('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => '  <url><loc>' + url + '</loc></url>').join('\n')}
</urlset>
`);
