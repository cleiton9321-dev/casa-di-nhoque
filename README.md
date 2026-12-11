# Casa Di Nhoque — demonstração de site

Projeto demonstrativo feito com HTML, CSS e JavaScript puro.

## Como abrir
1. Extraia a pasta `casa-di-nhoque-site`.
2. Abra a pasta no Visual Studio Code.
3. Abra `index.html` com a extensão Live Server ou abra o arquivo diretamente no navegador.

## Onde personalizar

### Cores
Edite as variáveis no início de `css/style.css`, dentro de `:root`.

### Produtos
Edite a lista `products` no início de `js/script.js`.
Cada produto possui:
- `id`
- `name`
- `category`
- `label`
- `description`
- `image`

Categorias aceitas: `tradicional`, `recheado`, `doce`, `especial`.

### WhatsApp e cardápio externo
No início de `js/script.js`, edite o objeto `CONFIG`:
- `whatsapp`: número no formato internacional, apenas dígitos.
- `externalMenuUrl`: endereço confirmado do cardápio externo. Enquanto estiver vazio, o botão informa como configurá-lo.

## Observações
- O projeto é uma demonstração, não um site oficial.
- Preços, ingredientes, disponibilidade, história e informações comerciais precisam ser confirmados pelo estabelecimento.
- As imagens de comida são carregadas de URLs externas do Unsplash e precisam de internet.
- O carrinho monta uma mensagem e abre o WhatsApp; não processa pagamentos nem confirma pedidos automaticamente.
