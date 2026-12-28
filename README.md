# SiteProLocal

Site de venda e demonstracoes para oferecer paginas profissionais a pequenos comercios locais.

O projeto inclui:

- pagina principal de oferta para pequenos negocios;
- mensagem de WhatsApp pronta para continuar o atendimento;
- demonstracao para restaurante simples/PF;
- destaque de cliente para barbearia;
- demonstracao para hamburgueria;
- demonstracao para pizzaria;
- demonstracao para acai.


## Dominio

Marca atual: SiteProLocal.

Depois de publicar no GitHub Pages, configure o dominio comprado apontando para o site publicado.

## Páginas comerciais

Edite os textos em `gerar-servicos.js` e execute `node gerar-servicos.js` na raiz. O script reaproveita o cabeçalho e o rodapé de `index.html`, atualiza o diretório de serviços da página inicial, gera as páginas estáticas e reescreve o sitemap. Publique também os HTML gerados. As demonstrações têm diretórios próprios.

Após a publicação, confira as URLs do sitemap no Search Console. Compare períodos de 28 dias por página e consulta, separando buscas por SiteProLocal das buscas pelos serviços. No GA4, compare o evento `whatsapp_click` por caminho da página. O clique não confirma uma venda.

## Pedido de referência a clientes

> Olá! Como tem sido usar o site que fizemos para sua empresa? Se puder, conte o que facilitou no atendimento e o que ainda podemos melhorar. Posso publicar seu comentário com o nome da empresa e um link para o projeto no portfólio do SiteProLocal? Se quiser mencionar nosso trabalho no seu site, o endereço é https://www.siteprolocal.com.br/.
