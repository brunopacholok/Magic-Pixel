   // PESQUISA DE PRODUTOS
    function pesquisarProdutos() {

        const campo = document.getElementById('pesquisa-produtos');

        const termo = campo.value
            .toLocaleLowerCase('pt-BR')
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .trim();

        const produtos = document.querySelectorAll('.galeria .card');

        let encontrados = 0;

        produtos.forEach(produto => {

            const texto = (
                produto.innerText + ' ' +
                produto.querySelector('img').alt + ' ' +
                (produto.getAttribute('data-busca') || '')
            )
                .toLocaleLowerCase('pt-BR')
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, '');

            const mostrar = texto.includes(termo);

            produto.style.display = mostrar ? '' : 'none';

            if (mostrar) encontrados++;

        });

        document.getElementById('nenhum-produto').style.display =
            encontrados === 0 ? 'block' : 'none';

    }

    // CONFIGURAÇÃO DO WHATSAPP
    const WHATSAPP_NUMERO = '554299959147';

    // CARRINHO
    let carrinho = [];

    function adicionarAoCarrinho(nome, preco) {

        const itemExistente = carrinho.find(item => item.nome === nome);

        if (itemExistente) {

            itemExistente.quantidade += 1;

        } else {

            carrinho.push({
                nome,
                preco,
                quantidade: 1
            });

        }

        atualizarCarrinho();
        abrirCarrinho();

    }

    function removerDoCarrinho(nome) {

        carrinho = carrinho.filter(item => item.nome !== nome);

        atualizarCarrinho();

    }

    function limparCarrinho() {

        carrinho = [];

        atualizarCarrinho();

    }

    // ENVIAR PEDIDO PARA O WHATSAPP
    function enviarPedidoWhatsApp() {

        if (carrinho.length === 0) {

            alert('Seu carrinho está vazio!');

            return;

        }

        let mensagem = '🧡 *NOVO PEDIDO - PIXEL ARTE* 🧡\n\n';

        mensagem += '*Produtos:*\n';

        let total = 0;

        carrinho.forEach(item => {

            const subtotal = item.preco * item.quantidade;

            total += subtotal;

            mensagem += `• ${item.nome} (x${item.quantidade}) — R$ ${subtotal.toFixed(2).replace('.', ',')}\n`;

        });

        mensagem += `\n*Total:* R$ ${total.toFixed(2).replace('.', ',')}\n\n`;

        mensagem += 'Gostaria de finalizar este pedido, por favor! 😊';

        const url = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`;

        window.open(url, '_blank');

    }

    function finalizarCompra() {

        enviarPedidoWhatsApp();

    }

    // ATUALIZAR CARRINHO
    function atualizarCarrinho() {

        const lista = document.getElementById('lista-carrinho');

        const totalEl = document.getElementById('total-carrinho');

        const badge = document.getElementById('badge-carrinho');

        lista.innerHTML = '';

        const totalItens = carrinho.reduce(
            (soma, item) => soma + item.quantidade,
            0
        );

        badge.textContent = totalItens;

        if (carrinho.length === 0) {

            lista.innerHTML =
                '<li class="carrinho-vazio">Seu carrinho está vazio.</li>';

            totalEl.textContent = 'Total: R$ 0,00';

            return;

        }

        let total = 0;

        carrinho.forEach(item => {

            const subtotal = item.preco * item.quantidade;

            total += subtotal;

            const li = document.createElement('li');

            li.innerHTML = `
                <span>
                    ${item.nome} (x${item.quantidade})<br>
                    <strong>R$ ${subtotal.toFixed(2).replace('.', ',')}</strong>
                </span>

                <button class="remover" onclick="removerDoCarrinho('${item.nome}')">
                    Remover
                </button>
            `;

            lista.appendChild(li);

        });

        totalEl.textContent =
            `Total: R$ ${total.toFixed(2).replace('.', ',')}`;

    }

    // ABRIR CARRINHO
    function abrirCarrinho() {

        document.getElementById('modal-carrinho').classList.add('aberto');

        document.getElementById('overlay').classList.add('ativo');

    }

    // FECHAR CARRINHO
    function fecharCarrinho() {

        document.getElementById('modal-carrinho').classList.remove('aberto');

        document.getElementById('overlay').classList.remove('ativo');

    }

    // INICIALIZAÇÃO
    atualizarCarrinho();

