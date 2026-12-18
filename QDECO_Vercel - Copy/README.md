# Catálogo QDECO (base ZYP para talhos e lojas)

Página estática: lista de preços com fotos, carrinho e pedido pelo WhatsApp. Sem servidor nem base de dados.

## Ficheiros
- `index.html`: **página única de anúncio** (é o endereço do QR). Tem o botão **Encomenda**, que abre o menu.
- `menu/index.html`: a lista de preços com fotos e carrinho (endereço `/menu`).
- `config.js`: **tudo o que muda por cliente**: número de WhatsApp, mapa e lista de produtos com preços.
- `images/`: fotos em WebP (leves para dados móveis).
- `vercel.json`: cabeçalhos e cache.

## Mudar preços ou produtos
Abre `config.js` e edita `p:` (preço) ou `n:` (nome). `u:'kg'` vende ao kg (passos de 0,5 kg). `u:'saco'` vende em pacotes de 5 kg. Faz commit e o Vercel actualiza sozinho.

## Pôr no Vercel
1. Cria um repositório no GitHub e envia esta pasta (ou arrasta a pasta em vercel.com/new).
2. No Vercel: Add New > Project > escolhe o repositório. Framework: **Other**. Sem build command. Output directory: deixar vazio (raiz).
3. Deploy.
4. **QR code:** o QR aponta para a raiz do site (a página de anúncio). Gerar só depois de o domínio final estar ligado.
5. **Domínio:** o QR code tem de apontar para um endereço permanente. Em Settings > Domains liga um domínio nosso ou do cliente e só depois gera o QR. Não imprimir o QR com o endereço `.vercel.app`.

## Antes de publicar
- Confirmar o número de WhatsApp dos pedidos em `config.js`.
- Trocar `mapa` pelo ponto exacto do Google Maps.
- Confirmar o nome do cliente (título da página e logótipo no topo do `index.html`).
- Imagem de pré-visualização do link (WhatsApp): adicionar `og:image` com o endereço final.
