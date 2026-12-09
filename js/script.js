/*
 * DRINK HUB — CONTROLADOR PRINCIPAL DA INTERFACE
 * Coordena navegação, eventos, renderização das telas e regras operacionais.
 * As classes de domínio e o repositório são carregados antes deste arquivo.
 */

const repositorio = new RepositorioLocal();

// ==========================================
// MÁSCARAS DE DOCUMENTOS
// CPF: 000.000.000-00 | CNPJ: 00.000.000/0000-00
// O campo de cliente identifica automaticamente CPF ou CNPJ.
// ==========================================
document.addEventListener('input', (evento) => {
    const campo = evento.target;
    if (!campo || !campo.id) return;

    if (campo.id === 'm-cli-documento') {
        campo.value = FormatadorDocumento.cpfCnpj(campo.value);
        campo.maxLength = 18;
    } else if (campo.id === 'm-forn-cnpj' || campo.id === 'teste-cnpj') {
        campo.value = FormatadorDocumento.cnpj(campo.value);
        campo.maxLength = 18;
    } else if (campo.id === 'aux-cpf') {
        campo.value = FormatadorDocumento.cpf(campo.value);
        campo.maxLength = 14;
    }
});


// ==========================================
// INICIALIZAÇÃO E PERSISTÊNCIA DOS DADOS
// Carrega as coleções utilizadas pelas telas e centraliza os salvamentos.
// ==========================================
function carregarDados(chave, dadosIniciais) { return repositorio.carregar(chave.replace('drinkHub',''), dadosIniciais); }

let produtos = carregarDados('drinkHubProdutos', [
    { id:1, nome:"Cerveja Pilsen 350ml", categoria:"Cerveja", preco:3.20, estoque:420, minimo:100 },
    { id:2, nome:"Refrigerante Cola 2L", categoria:"Refrigerante", preco:7.50, estoque:85, minimo:100 },
    { id:3, nome:"Água Mineral 500ml", categoria:"Água", preco:1.80, estoque:600, minimo:150 },
    { id:4, nome:"Energético 250ml", categoria:"Energético", preco:6.90, estoque:40, minimo:80 },
    { id:5, nome:"Whisky 1L Premium", categoria:"Destilados", preco:119.90, estoque:15, minimo:10 }
]);

let historico = carregarDados('drinkHubHistorico', [
    { data:"03/09 14:10", produto:"Cerveja Pilsen 350ml", tipo:"Entrada", qtd:200, resp:"Admin" },
    { data:"03/09 11:05", produto:"Refrigerante Cola 2L", tipo:"Saída", qtd:15, resp:"Sistema (pedido)" }
]);

let pedidos = carregarDados('drinkHubPedidos', [
    { id:1024, cliente:"Bar do Zé", itens:3, valor:342.00, status:"Aguardando retirada" },
    { id:1023, cliente:"Mercadinho Silva", itens:5, valor:890.00, status:"Confirmado" }
]);

let fornecedores = carregarDados('drinkHubFornecedores', []);
let clientes = carregarDados('drinkHubClientes', []);
const servicoClientes = new ServicoClientes(clientes);

function salvarDados() {

    localStorage.setItem('drinkHubProdutos', JSON.stringify(produtos));

    localStorage.setItem('drinkHubHistorico', JSON.stringify(historico));

    localStorage.setItem('drinkHubPedidos', JSON.stringify(pedidos));
    localStorage.setItem('drinkHubFornecedores', JSON.stringify(fornecedores));
    localStorage.setItem('drinkHubClientes', JSON.stringify(clientes));

}

// ==========================================
// NAVEGAÇÃO PÚBLICA, LOGIN E TEMAS
// Controla a transição entre home, login e área administrativa.
// ==========================================
const telaHome = document.getElementById('tela-home');
const telaLogin = document.getElementById('tela-login');
const aplicacao = document.querySelector('.app');
// Alternar entre tema claro e escuro
const botaoTema = document.getElementById('btn-tema');

// ==========================================
// CONTROLE DE TEMA GLOBAL: home, login e aplicação.
const botoesTema = [
  document.getElementById('btn-tema'),
  document.getElementById('btn-tema-home'),
  document.getElementById('btn-tema-login')
].filter(Boolean);

function aplicarTema(tema) {
  const claro = tema === 'claro';
  aplicacao.classList.toggle('tema-claro', claro);
  document.body.classList.toggle('tema-claro', claro);

  // Usa a versão da logo com contraste adequado ao tema.
  document.querySelectorAll('.logo-imagem').forEach(logo => {
    logo.src = claro ? 'logo-drink-hub-claro.svg' : 'logo-drink-hub.svg';
  });

  botoesTema.forEach(botao => {
    botao.textContent = claro ? '🌙 Modo escuro' : '☀️ Modo claro';
    botao.setAttribute('aria-pressed', String(claro));
  });
}

const temaInicial = localStorage.getItem('drinkHubTema') || 'escuro';
aplicarTema(temaInicial);

botoesTema.forEach(botao => {
  botao.addEventListener('click', () => {
    const novoTema = document.body.classList.contains('tema-claro') ? 'escuro' : 'claro';
    aplicarTema(novoTema);
    localStorage.setItem('drinkHubTema', novoTema);
  });
});

function abrirLogin() {
  telaHome.classList.add('escondido');
  telaLogin.classList.remove('escondido');
  document.getElementById('login-usuario').focus();
}

function voltarParaHome() {
  telaHome.classList.remove('escondido');
  telaLogin.classList.add('escondido');
  aplicacao.classList.remove('aberto');
}

document.getElementById('abrir-login').addEventListener('click', abrirLogin);
document.getElementById('home-login').addEventListener('click', abrirLogin);
document.getElementById('home-recursos').addEventListener('click', () => {
  document.getElementById('recursos').scrollIntoView({ behavior: 'smooth' });
});
document.getElementById('voltar-home').addEventListener('click', voltarParaHome);

document.getElementById('form-login').addEventListener('submit', (e) => {
  e.preventDefault();
  const usuario = document.getElementById('login-usuario').value;
  document.getElementById('exibir-usuario').textContent = usuario || 'Admin';
  telaLogin.classList.add('escondido');
  aplicacao.classList.add('aberto');
  exibirToast('Login efetuado com sucesso!');
});

document.getElementById('btn-sair').addEventListener('click', voltarParaHome);


const botoesNavegacao = document.querySelectorAll('.navegacao button');

botoesNavegacao.forEach(botao => {
    botao.addEventListener('click', () => {
        botoesNavegacao.forEach(b => b.classList.remove('ativo'));
        botao.classList.add('ativo');

        document.querySelectorAll('.pagina').forEach(p => p.classList.remove('ativa'));

        const pagina = document.getElementById('pagina-' + botao.dataset.pagina);
        if (pagina) pagina.classList.add('ativa');
        if (window.matchMedia('(max-width: 900px)').matches) {
            document.querySelector('main')?.scrollIntoView({behavior:'smooth', block:'start'});
        }
    });
});

// ==========================================
// NAVEGAÇÃO INTERNA E MENSAGENS
// Exibe feedback e alterna as páginas do menu lateral.
// ==========================================
function exibirToast(mensagem) {
    const t = document.getElementById('toast');
    t.textContent = mensagem;
    const ehErro = /inválid|informe|preencha|erro|não foi possível/i.test(String(mensagem));
    t.classList.toggle('erro', ehErro);
    t.classList.toggle('sucesso', !ehErro);
    t.setAttribute('role', ehErro ? 'alert' : 'status');
    t.setAttribute('aria-live', ehErro ? 'assertive' : 'polite');
    t.classList.add('mostrar');

    clearTimeout(window._timerToast);
    window._timerToast = setTimeout(() => t.classList.remove('mostrar'), 4500);
}

// ==========================================
// DASHBOARD E INDICADORES
// Calcula os indicadores e atualiza os resumos da home e do painel.
// ==========================================
function renderizarDashboard() {

    // Indicadores gerais
    document.getElementById('kpi-produtos').textContent = produtos.length;

    const baixoEstoque = produtos.filter(p => p.estoque < p.minimo);
    document.getElementById('kpi-baixo').textContent = baixoEstoque.length;

    document.getElementById('kpi-pedidos').textContent = pedidos.length;

    const valorTotal = produtos.reduce(
        (soma, p) => soma + (p.preco * p.estoque), 0
    );

    document.getElementById('kpi-valor').textContent =
        "R$ " + valorTotal.toLocaleString('pt-BR', {
            minimumFractionDigits: 2
        });

    // Indicadores por situação dos pedidos
    const aguardando = pedidos.filter(p => p.status === "Aguardando retirada").length;
    const retirados = pedidos.filter(p => p.status === "Retirado").length;
    const naoRetirados = pedidos.filter(p => p.status === "Não retirado").length;
    const cancelados = pedidos.filter(p => p.status === "Cancelado").length;

    // Atualização dos indicadores da página inicial
document.getElementById('home-produtos').textContent =
    produtos.length;

document.getElementById('home-pedidos').textContent =
    aguardando;

document.getElementById('home-estoque').textContent =
    "R$ " + valorTotal.toLocaleString('pt-BR', {
        minimumFractionDigits: 2
    });

    // Atividades recentes da página inicial
const atividadesHome = document.getElementById('home-atividades');

atividadesHome.innerHTML = pedidos.slice(0, 2).map(p => {

    let situacao = '';
    let cor = '';

    switch (p.status) {
        case 'Aguardando retirada':
            situacao = 'PENDENTE';
            cor = 'var(--amarelo-ouro)';
            break;

        case 'Retirado':
            situacao = 'RETIRADO';
            cor = 'var(--cor-sucesso)';
            break;

        case 'Não retirado':
            situacao = 'NÃO RETIRADO';
            cor = 'var(--cor-erro)';
            break;

        case 'Cancelado':
            situacao = 'CANCELADO';
            cor = 'var(--cor-erro)';
            break;
    }

    return `
        <div class="preview-row">
            <span>Pedido #${p.id} · ${p.cliente}</span>
            <b style="color:${cor}">${situacao}</b>
        </div>
    `;

}).join('') || '<div class="preview-row"><span>Nenhum pedido cadastrado.</span></div>';

document.getElementById('home-alertas').textContent =
    baixoEstoque.length;

    document.getElementById('kpi-aguardando').textContent = aguardando;
    document.getElementById('kpi-retirados').textContent = retirados;
    document.getElementById('kpi-nao-retirados').textContent = naoRetirados;
    document.getElementById('kpi-cancelados').textContent = cancelados;

    // Movimentações recentes
    document.getElementById('tabela-mov-recentes').innerHTML =
        historico.slice(0, 5).map(h => `
            <tr>
                <td>${h.produto}</td>
                <td>
                    <span class="tag ${h.tipo === 'Entrada' ? 'ok' : 'alerta'}">
                        ${h.tipo}
                    </span>
                </td>
                <td>${h.qtd}</td>
                <td class="mono">${h.data}</td>
            </tr>
        `).join('');
        // Data atual da página inicial
const dataAtual = new Date();

document.getElementById('home-data').textContent =
    dataAtual.toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    }).replace('.', '').toUpperCase();

    // Alertas de estoque
    const listaAlertas = document.getElementById('lista-alertas');

    if (baixoEstoque.length === 0) {
        listaAlertas.innerHTML = '<div class="vazio">Estoque regularizado.</div>';
    } else {
        listaAlertas.innerHTML = baixoEstoque.map(p => `
            <div style="display:flex; justify-content:space-between; align-items:center; padding:10px 0; border-bottom:1px solid var(--cor-borda);">
                <div>
                    <div style="font-weight:600; font-size:13px; color:#FFF;">${p.nome}</div>
                    <div style="font-size:11px; color:var(--texto-suave);">${p.estoque} un. restantes (mín: ${p.minimo})</div>
                </div>
                <span class="tag alerta">Crítico</span>
            </div>
        `).join('');
    }
}

// ==========================================
// CADASTRO E CONSULTA DE PRODUTOS
// Renderiza, pesquisa, edita e exclui produtos.
// ==========================================
function renderizarProdutos(filtro = "") {
  const tabela = document.getElementById('tabela-produtos');
  const termo = filtro.toLowerCase();
  const lista = produtos.filter(p =>
    p.nome.toLowerCase().includes(termo) ||
    p.marca?.toLowerCase().includes(termo) ||
    p.categoria.toLowerCase().includes(termo)
);
  
  if (!lista.length) {
    tabela.innerHTML = '<tr><td colspan="8"><div class="vazio">Nenhum produto encontrado.</div></td></tr>';
    return;
  }
  
  tabela.innerHTML = lista.map(p => {
    const baixo = p.estoque < p.minimo;

    return `<tr>
      <td><b style="color:#FFF">${p.nome}</b></td>
      <td>${p.marca || '-'}</td>
      <td>${p.categoria}</td>
      <td class="mono">R$ ${p.preco.toFixed(2)}</td>
      <td class="mono">${p.estoque}</td>
      <td class="mono">${p.minimo}</td>
      <td>${baixo ? '<span class="tag alerta">Baixo</span>' : '<span class="tag ok">Normal</span>'}</td>
      <td>
        <button class="btn contorno pequeno" onclick="editarProduto(${p.id})">Editar</button>
        <button class="btn perigo pequeno" onclick="excluirProduto(${p.id})">Excluir</button>
      </td>
    </tr>`;
}).join('');
}

// ==========================================
// CADASTRO E CONSULTA DE CLIENTES
// Mantém os dados de clientes e seus documentos.
// ==========================================
function renderizarClientes(filtro = "") {
  const tabela = document.getElementById('tabela-clientes');
  if (!tabela) return;
  const termo = filtro.trim().toLowerCase();
  const lista = clientes.filter(c => [c.nome,c.documento,c.telefone,c.email].some(v => String(v || '').toLowerCase().includes(termo)));
  tabela.innerHTML = lista.length ? lista.map(c => `<tr><td><b>${escaparHTML(c.nome)}</b></td><td>${escaparHTML(c.documento || '-')}</td><td>${escaparHTML(c.telefone || '-')}</td><td>${escaparHTML(c.email || '-')}</td><td>${escaparHTML(c.endereco || '-')}</td><td><button class="btn contorno pequeno" onclick="editarCliente(${c.id})">Editar</button> <button class="btn perigo pequeno" onclick="excluirCliente(${c.id})">Excluir</button></td></tr>`).join('') : '<tr><td colspan="6"><div class="vazio">Nenhum cliente cadastrado.</div></td></tr>';
  const listaPedido = document.getElementById('lista-clientes-pedido');
  if (listaPedido) listaPedido.innerHTML = clientes.map(c => `<option value="${escaparHTML(c.nome)}"></option>`).join('');
}
function escaparHTML(valor) { return String(valor ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function abrirModalCliente(id = null) {
  const c = id ? clientes.find(x => x.id === id) : null;
  document.getElementById('edit-cliente-id').value = c?.id || '';
  document.getElementById('titulo-modal-cliente').textContent = c ? 'Editar Cliente' : 'Novo Cliente';
  document.getElementById('m-cli-nome').value = c?.nome || '';
  document.getElementById('m-cli-documento').value = c?.documento || '';
  document.getElementById('m-cli-telefone').value = c?.telefone || '';
  document.getElementById('m-cli-email').value = c?.email || '';
  document.getElementById('m-cli-endereco').value = c?.endereco || '';
  document.getElementById('modal-cliente').classList.add('mostrar');
}
function editarCliente(id) { abrirModalCliente(id); }
function excluirCliente(id) {
  const c = clientes.find(x => x.id === id); if (!c) return;
  if (pedidos.some(p => p.clienteId === id)) return exibirToast('Cliente vinculado a pedidos. Não é possível excluir.');
  if (confirm(`Deseja excluir o cliente "${c.nome}"?`)) { clientes = clientes.filter(x => x.id !== id); servicoClientes.lista = clientes; atualizarTodasAsTelas(); exibirToast('Cliente excluído.'); }
}
document.getElementById('btn-novo-cliente')?.addEventListener('click', () => abrirModalCliente());
document.getElementById('busca-cliente')?.addEventListener('input', e => renderizarClientes(e.target.value));
document.getElementById('btn-salvar-cliente')?.addEventListener('click', () => {
  const id = Number(document.getElementById('edit-cliente-id').value) || null;
  const dados = { nome:document.getElementById('m-cli-nome').value, documento:document.getElementById('m-cli-documento').value.trim(), telefone:document.getElementById('m-cli-telefone').value.trim(), email:document.getElementById('m-cli-email').value.trim(), endereco:document.getElementById('m-cli-endereco').value.trim() };
  if (dados.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(dados.email)) return exibirToast('Informe um e-mail válido, com @ e domínio.');
  if (dados.telefone && ![10,11].includes(dados.telefone.replace(/\D/g,'').length)) return exibirToast('Informe telefone com DDD e 10 ou 11 números.');
  try { servicoClientes.lista = clientes; const salvo = servicoClientes.salvar(dados,id); clientes = servicoClientes.lista; fecharModal('modal-cliente'); atualizarTodasAsTelas(); exibirToast(id ? 'Cliente atualizado!' : 'Cliente cadastrado!'); }
  catch (erro) { exibirToast(erro.message); }
});

// ==========================================
// CADASTRO E CONSULTA DE FORNECEDORES
// Mantém os fornecedores utilizados nas entradas de mercadorias.
// ==========================================
function renderizarFornecedores(filtro = "") {
    const tabela = document.getElementById('tabela-fornecedores');
    const termo = filtro.toLowerCase();

    const lista = fornecedores.filter(f =>
        f.nome.toLowerCase().includes(termo) ||
        (f.cnpj || '').toLowerCase().includes(termo)
    );

    if (!lista.length) {
        tabela.innerHTML = '<tr><td colspan="6"><div class="vazio">Nenhum fornecedor cadastrado.</div></td></tr>';
        return;
    }

    tabela.innerHTML = lista.map(f => {
        return `<tr>
            <td><b style="color:#FFF">${f.nome}</b></td>
            <td>${f.cnpj || '-'}</td>
            <td>${f.telefone || '-'}</td>
            <td>${f.email || '-'}</td>
            <td>${f.endereco || '-'}</td>
            <td>
                <button class="btn contorno pequeno" onclick="editarFornecedor(${f.id})">Editar</button>
                <button class="btn perigo pequeno" onclick="excluirFornecedor(${f.id})">Excluir</button>
            </td>
        </tr>`;
    }).join('');
}


// SALVAR / EDITAR FORNECEDOR
document.getElementById('btn-salvar-fornecedor')
.addEventListener('click', () => {

    const nome = document.getElementById('m-forn-nome').value.trim();
    const cnpj = document.getElementById('m-forn-cnpj').value.trim();
    const telefone = document.getElementById('m-forn-telefone').value.trim();
    const email = document.getElementById('m-forn-email').value.trim();
    const endereco = document.getElementById('m-forn-endereco').value.trim();
    const id = Number(document.getElementById('edit-fornecedor-id').value) || null;

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return exibirToast('Informe um e-mail válido, com @ e domínio.');
    if (telefone && ![10,11].includes(telefone.replace(/\D/g,'').length)) return exibirToast('Informe telefone com DDD e 10 ou 11 números.');

    if (!nome) {
        exibirToast('Informe o nome do fornecedor.');
        return;
    }

    if (id) {
        const fornecedor = fornecedores.find(f => f.id === id);

        if (!fornecedor) {
            exibirToast('Fornecedor não encontrado.');
            return;
        }

        if (cnpj && fornecedores.some(f => f.cnpj === cnpj && f.id !== id)) {
            exibirToast('Este CNPJ já está cadastrado.');
            return;
        }

        Object.assign(fornecedor, {
            nome, cnpj, telefone, email, endereco
        });

    } else {
        if (cnpj && fornecedores.some(f => f.cnpj === cnpj)) {
            exibirToast('Este CNPJ já está cadastrado.');
            return;
        }

        fornecedores.push({
            id: Date.now(),
            nome, cnpj, telefone, email, endereco
        });
    }

    localStorage.setItem('drinkHubFornecedores', JSON.stringify(fornecedores));

    fecharModal('modal-fornecedor');
    renderizarFornecedores();

    exibirToast(id ? 'Fornecedor atualizado com sucesso!' : 'Fornecedor cadastrado com sucesso!');
});


// PESQUISA DE PRODUTOS
document.getElementById('busca-produto').addEventListener('input', e => {
    renderizarProdutos(e.target.value);
});

// PESQUISA DE FORNECEDORES
document.getElementById('busca-fornecedor').addEventListener('input', e => {
    renderizarFornecedores(e.target.value);
});


function abrirModalProduto(id = null) {
  document.getElementById('edit-produto-id').value = id || '';
  document.getElementById('titulo-modal-produto').textContent = id ? 'Editar Produto' : 'Novo Produto';
  
  if (id) {
    const p = produtos.find(x => x.id === id);
    document.getElementById('m-prod-nome').value = p.nome;
    document.getElementById('m-prod-marca').value = p.marca || '';
    document.getElementById('m-prod-cat').value = p.categoria;
    document.getElementById('m-prod-preco').value = p.preco;
    document.getElementById('m-prod-estoque').value = p.estoque;
    document.getElementById('m-prod-minimo').value = p.minimo;
  } else {
    ['m-prod-nome','m-prod-marca','m-prod-preco','m-prod-estoque','m-prod-minimo'].forEach(x => document.getElementById(x).value = '');
  }
  document.getElementById('modal-produto').classList.add('mostrar');
}

function editarProduto(id) { abrirModalProduto(id); }

function excluirProduto(id) {
  if (confirm("Deseja realmente remover este produto?")) {
    produtos = produtos.filter(x => x.id !== id);
    atualizarTodasAsTelas();
    exibirToast('Produto removido!');
  }
}

document.getElementById('btn-novo-produto').addEventListener('click', () => abrirModalProduto());
document.getElementById('btn-novo-fornecedor')
    .addEventListener('click', () => {
        document.getElementById('titulo-modal-fornecedor').textContent = 'Novo Fornecedor';
        document.getElementById('edit-fornecedor-id').value = '';

        document.getElementById('m-forn-nome').value = '';
        document.getElementById('m-forn-cnpj').value = '';
        document.getElementById('m-forn-telefone').value = '';
        document.getElementById('m-forn-email').value = '';
        document.getElementById('m-forn-endereco').value = '';
        document.getElementById('modal-fornecedor').classList.add('mostrar');
    });
document.getElementById('btn-salvar-produto').addEventListener('click', () => {
  const id = Number(document.getElementById('edit-produto-id').value) || null;
  const nome = document.getElementById('m-prod-nome').value.trim();
  const marca = document.getElementById('m-prod-marca').value.trim();
  const categoria = document.getElementById('m-prod-cat').value;
  const preco = Number(document.getElementById('m-prod-preco').value);
  const estoque = Number(document.getElementById('m-prod-estoque').value);
  const minimo = Number(document.getElementById('m-prod-minimo').value);

  if (!nome || isNaN(preco) || preco < 0 || isNaN(estoque) || estoque < 0) {
    exibirToast('Preencha os campos com valores válidos.'); 
    return; 
  }

 if (id) {
    Object.assign(produtos.find(x => x.id === id), {
        nome, marca, categoria, preco, estoque, minimo
    });
} else {
    produtos.push({
        id: Date.now(), nome, marca, categoria, preco, estoque, minimo
    });
}
  
  fecharModal('modal-produto');
  atualizarTodasAsTelas();
  exibirToast('Produto salvo com sucesso!');
});

// ==========================================
// MOVIMENTAÇÕES DE ESTOQUE
// Atualiza opções de produtos/fornecedores e registra entradas e saídas.
// ==========================================
function preencherOpcoesProdutos() {
  const opcoes = produtos.map(p => `<option value="${p.id}">${p.nome} (Atual: ${p.estoque})</option>`).join('');
  const opcoesFornecedores = fornecedores.map(f =>
    `<option value="${f.id}">${f.nome}</option>`
).join('');

document.getElementById('entrada-fornecedor').innerHTML =
    '<option value="">Selecione um fornecedor</option>' + opcoesFornecedores;
  document.getElementById('entrada-produto').innerHTML = opcoes;
  document.getElementById('saida-produto').innerHTML = opcoes;
}


function registrarMovimento(tipo, idProduto, quantidade, idFornecedor = null) {
    const p = produtos.find(x => x.id == idProduto);
    quantidade = Number(quantidade);

    if (!p || !Number.isInteger(quantidade) || quantidade <= 0) {
        exibirToast('Quantidade inválida.');
        return;
    }

    if (tipo === 'Saída' && quantidade > p.estoque) {
        exibirToast('Estoque insuficiente!');
        return;
    }

    let fornecedorNome = '-';

    // Toda entrada de mercadoria exige fornecedor; saídas podem ficar sem fornecedor.
    if (tipo === 'Entrada') {
        const fornecedor = fornecedores.find(f => f.id == idFornecedor);

        if (!fornecedor) {
            exibirToast('Selecione um fornecedor.');
            return;
        }

        fornecedorNome = fornecedor.nome;
    }

    p.estoque += (tipo === 'Entrada' ? quantidade : -quantidade);

    const agora = new Date();

    const dataFormatada =
    agora.toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    }) + " " +
    agora.toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit'
    });

    historico.unshift({
        data: dataFormatada,
        produto: p.nome,
        tipo,
        qtd: quantidade,
        fornecedor: fornecedorNome,
        id_produto: p.id,
        id_fornecedor: tipo === 'Entrada' ? Number(idFornecedor) : null,
        motivo: tipo === 'Saída' ? document.getElementById('saida-motivo')?.value || '' : 'Recebimento de mercadoria',
        dataISO: agora.toISOString(),
        resp: "Admin"
    });

    atualizarTodasAsTelas();

    exibirToast(`Movimentação salva: ${tipo} (${quantidade}x)`);
}

document.getElementById('btn-entrada').addEventListener('click', () => {
    registrarMovimento(
        'Entrada',
        document.getElementById('entrada-produto').value,
        document.getElementById('entrada-qtd').value,
        document.getElementById('entrada-fornecedor').value
    );

    document.getElementById('entrada-qtd').value = '';
});

document.getElementById('btn-saida').addEventListener('click', () => {
  registrarMovimento('Saída', document.getElementById('saida-produto').value, document.getElementById('saida-qtd').value);
  document.getElementById('saida-qtd').value = '';
});

let filtroPedidos = "Todos";
let termoBuscaPedido = "";
// ==========================================
// PEDIDOS E ITENS DO PEDIDO
// Gerencia pedidos, seus itens, totais, status e atualização do estoque.
// ==========================================
const campoBuscaPedido = document.getElementById("busca-pedido");
if (campoBuscaPedido) campoBuscaPedido.addEventListener("input", () => { termoBuscaPedido = campoBuscaPedido.value.trim().toLocaleLowerCase("pt-BR"); renderizarPedidos(); });


function filtrarPedidos(status) {
    filtroPedidos = status;

    // Atualizar destaque da aba selecionada
    document.querySelectorAll('.filtro-pedido').forEach(botao => {
        botao.classList.remove('ativo');
    });

    const botaoSelecionado = Array.from(
        document.querySelectorAll('.filtro-pedido')
    ).find(botao =>
        botao.getAttribute('onclick') === `filtrarPedidos('${status}')`
    );

    if (botaoSelecionado) {
        botaoSelecionado.classList.add('ativo');
    }

    renderizarPedidos();
}

function renderizarPedidos() {
    const container = document.getElementById('lista-pedidos');

    // Aplicar filtro selecionado
    let pedidosFiltrados = pedidos;

    if (filtroPedidos !== "Todos") {
        pedidosFiltrados = pedidosFiltrados.filter(p => p.status === filtroPedidos);
    }
    if (termoBuscaPedido) {
        pedidosFiltrados = pedidosFiltrados.filter(p =>
            String(p.id).toLocaleLowerCase("pt-BR").includes(termoBuscaPedido) ||
            String(p.cliente || "").toLocaleLowerCase("pt-BR").includes(termoBuscaPedido)
        );
    }

    if (!pedidosFiltrados.length) {
        container.innerHTML =
            '<div class="painel vazio">Nenhum pedido encontrado.</div>';
        return;
    }

    container.innerHTML = pedidosFiltrados.map(p => `
        <div class="card-pedido">
            <div class="info">
                <b>Pedido #${p.id} — ${p.cliente}</b>
                <div class="meta">
                    ${p.itens} itens · Total: R$ ${p.valor.toFixed(2)}
                </div>
            </div>

            <div class="direita">
                <span class="tag ${
                    p.status === 'Retirado' ? 'ok' : 'pendente'
                }">
                    ${p.status}
                </span>

                ${p.status === 'Aguardando retirada' ? `
                    <button class="btn pequeno contorno"
                        onclick="avancarStatusPedido(${p.id})">
                        Avançar Status
                    </button>

                    <button class="btn pequeno perigo"
                        onclick="cancelarPedido(${p.id})">
                        Cancelar
                    </button>
                ` : ''}
            </div>
        </div>
    `).join('');
}

function avancarStatusPedido(id) {
    const p = pedidos.find(x => x.id === id);

    if (!p) return;

    // Impede alterações em pedidos encerrados
    if (
        p.status === "Retirado" ||
        p.status === "Não retirado" ||
        p.status === "Cancelado"
    ) {
        return;
    }

    if (p.status === "Confirmado") {
        p.status = "Aguardando retirada";
    } 
    else if (p.status === "Aguardando retirada") {
        confirmarRetiradaFinal(id);
        return;
    }

    atualizarTodasAsTelas();
}


function cancelarPedido(id) {
    const p = pedidos.find(x => x.id === id);

    // Verificar se o pedido pode ser cancelado
    if (!p || p.status !== "Aguardando retirada") return;

    // Solicitar confirmação
    if (!confirm(`Deseja cancelar o pedido #${id}?`)) return;

    // Devolver os produtos ao estoque
    if (!p.estoqueDevolvido) {

        p.itensDetalhados.forEach(item => {
            const produto = produtos.find(
                x => x.id === item.id_produto
            );

            if (produto) {
                produto.estoque += item.quantidade;

                historico.unshift({
                    data: new Date().toLocaleDateString('pt-BR') +
                        " " + new Date().toLocaleTimeString('pt-BR', {
                            hour: '2-digit',
                            minute: '2-digit'
                        }),
                    produto: produto.nome,
                    tipo: "Entrada",
                    qtd: item.quantidade,
                    resp: `Cancelamento do pedido #${p.id}`
                });
            }
        });

        p.estoqueDevolvido = true;
    }

    // Atualizar situação do pedido
    p.status = "Cancelado";

    exibirToast(`Pedido #${id} cancelado com sucesso!`);

    atualizarTodasAsTelas();
}

const modalPedido = document.getElementById('modal-pedido');
const btnNovoPedido = document.getElementById('btn-novo-pedido');
const containerItens = document.getElementById('pedido-itens');

btnNovoPedido.addEventListener('click', () => {
  document.getElementById('pedido-cliente').value = '';
  containerItens.innerHTML = '';
  adicionarLinhaItem();
  modalPedido.classList.add('mostrar');
});

function adicionarLinhaItem() {
  const div = document.createElement('div');
  div.className = 'grade-formulario item-pedido-linha';
  div.style.marginBottom = '10px';
  
  const opcoes = produtos.map(p => `<option value="${p.id}" data-preco="${p.preco}">${p.nome} (Estoque: ${p.estoque})</option>`).join('');
  
  div.innerHTML = `
    <div class="campo" style="margin:0;">
      <select class="item-select" onchange="atualizarLimiteEPreco(this); atualizarTotalPedido();">${opcoes}</select>
    </div>
    <div class="campo" style="margin:0; display:flex; gap:6px;">
      <input type="number" class="item-qtd" value="1" min="1" oninput="atualizarTotalPedido()">
      <button type="button" class="btn perigo pequeno" onclick="this.parentElement.parentElement.remove(); atualizarTotalPedido();">✕</button>
    </div>
  `;
  
  containerItens.appendChild(div);
  const selectElem = div.querySelector('.item-select');
  atualizarLimiteEPreco(selectElem);
  atualizarTotalPedido();
}

function atualizarLimiteEPreco(selectElem) {
  const idProd = Number(selectElem.value);
  const prod = produtos.find(p => p.id === idProd);
  const inputQtd = selectElem.parentElement.parentElement.querySelector('.item-qtd');
  if (prod && inputQtd) {
    inputQtd.max = prod.estoque;
  }
}

document.getElementById('btn-add-item').addEventListener('click', adicionarLinhaItem);

function atualizarTotalPedido() {
  let total = 0;
  const linhas = containerItens.querySelectorAll('.item-pedido-linha');
  
  linhas.forEach(linha => {
    const select = linha.querySelector('.item-select');
    const inputQtd = linha.querySelector('.item-qtd');
    
    if (select && inputQtd) {
      const idProd = Number(select.value);
      const prod = produtos.find(p => p.id === idProd);
      const qtd = Number(inputQtd.value) || 0;
      if (prod) total += prod.preco * qtd;
    }
  });
  
  document.getElementById('pedido-total').textContent = total.toFixed(2).replace('.', ',');
}

document.getElementById('btn-salvar-pedido').addEventListener('click', () => {

    const cliente = document.getElementById('pedido-cliente').value.trim();
    const linhas = containerItens.querySelectorAll('.item-pedido-linha');

    if (!cliente) return exibirToast('Informe o nome do cliente!');
    if (linhas.length === 0) return exibirToast('Adicione pelo menos um item ao pedido!');

    // 1. Preparar os itens do pedido
    const itensPedido = [];

    linhas.forEach(linha => {
        const idProd = Number(linha.querySelector('.item-select').value);
        const qtd = Number(linha.querySelector('.item-qtd').value);
        const prod = produtos.find(p => p.id === idProd);

        if (!prod || !Number.isInteger(qtd) || qtd <= 0) {
            return;
        }

        itensPedido.push({
            id_produto: prod.id,
            nome: prod.nome,
            marca: prod.marca || '',
            quantidade: qtd,
            preco_unitario: prod.preco,
            subtotal: prod.preco * qtd
        });
    });

    if (itensPedido.length === 0 || itensPedido.length !== linhas.length) {
        return exibirToast('Verifique os produtos e as quantidades!');
    }

    // 2. Validar o estoque total por produto
    for (const item of itensPedido) {
        const totalSolicitado = itensPedido
            .filter(i => i.id_produto === item.id_produto)
            .reduce((total, i) => total + i.quantidade, 0);

        const prod = produtos.find(p => p.id === item.id_produto);

        if (totalSolicitado > prod.estoque) {
            return exibirToast(`Estoque insuficiente para ${prod.nome}! Disponível: ${prod.estoque}`);
        }
    }

    // 3. Calcular valores
    const totalPedido = itensPedido.reduce(
        (total, item) => total + item.subtotal, 0
    );

    const totalItens = itensPedido.reduce(
        (total, item) => total + item.quantidade, 0
    );

    // 4. Criar o pedido
    const novoId = Math.max(1024, ...pedidos.map(p => Number(p.id) || 0)) + 1;

    // 5. Baixar estoque e registrar movimentação
    itensPedido.forEach(item => {
        const prod = produtos.find(p => p.id === item.id_produto);

        prod.estoque -= item.quantidade;

        historico.unshift({
            data: new Date().toLocaleDateString('pt-BR') + " " +
                new Date().toLocaleTimeString('pt-BR', {
                    hour: '2-digit',
                    minute: '2-digit'
                }),
            produto: prod.nome,
            tipo: "Saída",
            qtd: item.quantidade,
            id_produto: prod.id,
            id_pedido: novoId,
            dataISO: new Date().toISOString(),
            motivo: "Venda / pedido",
            resp: `Pedido #${novoId} - ${cliente}`
        });
    });

    let clienteCadastro = clientes.find(c => c.nome.toLowerCase() === cliente.toLowerCase());
    if (!clienteCadastro) {
        clienteCadastro = new Cliente({ id: Entidade.novoId(), nome: cliente, documento: '', telefone: '', email: '', endereco: '' });
        clientes.push(clienteCadastro);
    }

    const novoPedido = {
        id: novoId,
        clienteId: clienteCadastro.id,
        funcionarioId: 1,
        cliente: clienteCadastro.nome,
        itens: totalItens,
        itensDetalhados: itensPedido,
        valor: totalPedido,
        dataCompra: new Date().toISOString(),
        status: "Aguardando retirada",
        estoqueDevolvido: false
    };

    pedidos.unshift(novoPedido);

    // 6. Atualizar a interface
    fecharModal('modal-pedido');
    atualizarTodasAsTelas();

    exibirToast(`Pedido #${novoId} criado com sucesso!`);
});


// ==========================================
// RETIRADA DE PEDIDOS
// Localiza pedidos e confirma a retirada pelo cliente.
// ==========================================
function consultarPedidoRetirada(codigo) {
  const painelResultado = document.getElementById('resultado-retirada');
  const pedido = pedidos.find(x => String(x.id) === String(codigo).trim());

  if (!pedido) {
    painelResultado.innerHTML = '<div class="dica">Pedido não localizado.</div>';
    return;
  }

  document.getElementById('cod-retirada').value = pedido.id;
  painelResultado.innerHTML = `
    <div style="background:var(--fundo-principal); padding:16px; border-radius:8px; border:1px solid var(--cor-borda)">
      <b style="color:var(--texto-principal)">#${pedido.id} - ${pedido.cliente}</b>
      <div style="margin: 8px 0; font-size:13px">Status: <span class="tag pendente">${pedido.status}</span></div>
      ${pedido.status === 'Confirmado' ? '<div class="suporte-aviso" role="status">Pedido confirmado! Aguarde a separação e a liberação para retirada. Quando estiver disponível, o status será atualizado para “Aguardando retirada”.</div>' : pedido.status === 'Aguardando retirada' ? '<div class="suporte-aviso" role="status">Pedido liberado para retirada. Confira o código e confirme a entrega ao cliente.</div><button class="btn pequeno" style="width:100%" onclick="confirmarRetiradaFinal(${pedido.id})">Confirmar Retirada</button>' : pedido.status === 'Retirado' ? '<div class="suporte-aviso" role="status">Este pedido já foi retirado. A entrega foi concluída.</div>' : '<div class="suporte-aviso" role="status">Este pedido não está disponível para retirada. Situação atual: ' + pedido.status + '.</div>'}
    </div>
  `;
}

document.getElementById('btn-buscar-retirada').addEventListener('click', () => {
  consultarPedidoRetirada(document.getElementById('cod-retirada').value);
});

// A lupa pesquisa tanto pelo código quanto pelo nome do cliente.
const buscaRetiradaGeral = document.getElementById('busca-retirada-geral');
buscaRetiradaGeral.addEventListener('input', () => {
  const termo = buscaRetiradaGeral.value.trim().toLocaleLowerCase('pt-BR');
  const painelResultado = document.getElementById('resultado-retirada');

  if (!termo) {
    painelResultado.innerHTML = '';
    return;
  }

  const encontrados = pedidos.filter(p =>
    String(p.id).toLocaleLowerCase('pt-BR').includes(termo) ||
    String(p.cliente || '').toLocaleLowerCase('pt-BR').includes(termo)
  );

  if (!encontrados.length) {
    painelResultado.innerHTML = '<div class="dica">Nenhum pedido encontrado para essa busca.</div>';
    return;
  }

  painelResultado.innerHTML = `
    <div class="lista-resultados-retirada">
      <p style="margin:0 0 10px;font-size:13px;color:var(--texto-secundario)">
        ${encontrados.length} pedido(s) encontrado(s):
      </p>
      ${encontrados.map(p => `
        <div class="card-pedido" style="margin-bottom:8px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
          <div>
            <b>#${p.id} — ${p.cliente}</b>
            <div style="font-size:12px;margin-top:4px">Status: ${p.status}</div>
          </div>
          <button type="button" class="btn pequeno contorno" onclick="consultarPedidoRetirada(${p.id})">
            Consultar
          </button>
        </div>
      `).join('')}
    </div>
  `;
});

function confirmarRetiradaFinal(id) {
    const p = pedidos.find(x => x.id === id);

    // Permitir somente pedidos aguardando retirada
    if (!p || p.status !== "Aguardando retirada") return;

    // Atualizar situação do pedido
    p.status = "Retirado";

    exibirToast(`Pedido #${id} entregue com sucesso!`);

    document.getElementById('resultado-retirada').innerHTML = '';

    atualizarTodasAsTelas();
}

// ==========================================
// HISTÓRICO DE MOVIMENTAÇÕES
// Apresenta entradas e saídas registradas, com filtros e responsáveis.
// ==========================================
function renderizarHistorico() {
  const filtro = document.getElementById('filtro-historico').value;
  const lista = filtro === 'todos' ? historico : historico.filter(h => h.tipo === filtro);
  
  document.getElementById('tabela-historico').innerHTML = lista.map(h => `
    <tr>
      <td class="mono">${h.data}</td>
      <td style="color:#FFF;">${h.produto}</td>
      <td><span class="tag ${h.tipo === 'Entrada' ? 'ok' : 'alerta'}">${h.tipo}</span></td>
      <td class="mono">${h.qtd}</td>
<td>${h.fornecedor || '-'}</td>
<td>${h.resp}</td>
    </tr>
  `).join('');
}

document.getElementById('filtro-historico').addEventListener('change', renderizarHistorico);

function fecharModal(idModal) { document.getElementById(idModal).classList.remove('mostrar'); }

// MODAL DE EXPERIMENTAÇÃO

// ==========================================
// SOLICITAÇÃO DE TESTE E PRIVACIDADE
// Registra interesse demonstrativo e apresenta as informações de privacidade.
// ==========================================
const modalExperimentar = document.getElementById('modal-experimentar');

function abrirModalExperimentar() {
    modalExperimentar.classList.add('mostrar');
}

// Botão da oferta de lançamento
document.getElementById('btn-experimentar')
    .addEventListener('click', abrirModalExperimentar);


document.getElementById('fechar-experimentar')
    .addEventListener('click', () => {
        fecharModal('modal-experimentar');
    });

document.getElementById('cancelar-experimentar')
    .addEventListener('click', () => {
        fecharModal('modal-experimentar');
    });

// SOLICITAÇÃO DO PERÍODO DE EXPERIMENTAÇÃO

document.getElementById('btn-enviar-interesse')
    .addEventListener('click', () => {

        const empresa = document.getElementById('teste-empresa').value.trim();
        const cnpj = document.getElementById('teste-cnpj').value.replace(/\D/g, '');
        const responsavel = document.getElementById('teste-responsavel').value.trim();
        const email = document.getElementById('teste-email').value.trim();
        const whatsapp = document.getElementById('teste-whatsapp').value.trim();

        // Verificar campos obrigatórios
        if (!empresa || !cnpj || !responsavel || !email || !whatsapp) {
            alert('Preencha todos os campos para continuar.');
            return;
        }

        // Verificar CNPJ
        if (cnpj.length !== 14) {
            alert('O CNPJ deve possuir 14 números.');
            return;
        }

        // Verificar e-mail
        const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!formatoEmail.test(email)) {
            alert('Informe um endereço de e-mail válido.');
            return;
        }

        
// Recuperar solicitações já registradas
let solicitacoes = JSON.parse(
    localStorage.getItem('drinkHubSolicitacoes') || '[]'
);

// Criar novo registro
const novaSolicitacao = {
    empresa: empresa,
    cnpj: cnpj,
    responsavel: responsavel,
    email: email,
    whatsapp: whatsapp,
    data: new Date().toLocaleString('pt-BR')
};

// Adicionar à lista
solicitacoes.push(novaSolicitacao);

// Salvar no navegador
localStorage.setItem(
    'drinkHubSolicitacoes',
    JSON.stringify(solicitacoes)
);

// Confirmar registro
alert('Solicitação registrada com sucesso! Esta é uma demonstração acadêmica do Drink Hub.');

fecharModal('modal-experimentar');

    });

// ==========================================
// ATUALIZAÇÃO GERAL DAS TELAS
// ==========================================

// ==========================================
// ATUALIZAÇÃO CENTRAL DAS TELAS
// Sincroniza as visualizações após alterações nos dados.
// ==========================================
function atualizarTodasAsTelas() {

    renderizarDashboard();
    renderizarProdutos();
    preencherOpcoesProdutos();
    renderizarPedidos();
    renderizarHistorico();
    renderizarFornecedores();
    renderizarClientes();

    salvarDados();

}

function editarFornecedor(id) {
    const f = fornecedores.find(x => x.id === id);

    if (!f) {
        exibirToast('Fornecedor não encontrado.');
        return;
    }

    document.getElementById('edit-fornecedor-id').value = f.id;
    document.getElementById('titulo-modal-fornecedor').textContent = 'Editar Fornecedor';

    document.getElementById('m-forn-nome').value = f.nome;
    document.getElementById('m-forn-cnpj').value = f.cnpj || '';
    document.getElementById('m-forn-telefone').value = f.telefone || '';
    document.getElementById('m-forn-email').value = f.email || '';
    document.getElementById('m-forn-endereco').value = f.endereco || '';

    document.getElementById('modal-fornecedor').classList.add('mostrar');
}


function excluirFornecedor(id) {
    const fornecedor = fornecedores.find(f => f.id === id);

    if (!fornecedor) {
        exibirToast('Fornecedor não encontrado.');
        return;
    }

    if (confirm(`Deseja realmente excluir o fornecedor "${fornecedor.nome}"?`)) {

        fornecedores = fornecedores.filter(f => f.id !== id);

        localStorage.setItem(
            'drinkHubFornecedores',
            JSON.stringify(fornecedores)
        );

        renderizarFornecedores();

        exibirToast('Fornecedor excluído com sucesso!');
    }
}

// ==========================================
// CONTROLE DE PEDIDOS NÃO RETIRADOS
// PRAZO: 24 HORAS
// ==========================================

// ==========================================
// REGRAS DE EXPIRAÇÃO E DEVOLUÇÃO DE ESTOQUE
// Devolve os itens de pedidos não retirados dentro das regras do protótipo.
// ==========================================
function processarPedidosExpirados() {

    const agora = new Date();
    const prazoRetirada = 24 * 60 * 60 * 1000;
    let houveAlteracao = false;

    pedidos.forEach(pedido => {

        // Verificar se o pedido pode ser processado
        if (
            pedido.status !== "Aguardando retirada" ||
            !pedido.dataCompra ||
            !Array.isArray(pedido.itensDetalhados) ||
            pedido.estoqueDevolvido
        ) {
            return;
        }

        const dataCompra = new Date(pedido.dataCompra);
        const tempoDecorrido = agora - dataCompra;

        // Verificar se completou 24 horas
        if (tempoDecorrido >= prazoRetirada) {

            pedido.itensDetalhados.forEach(item => {

                const produto = produtos.find(
                    p => p.id === item.id_produto
                );

                if (produto) {

                    // Devolver quantidade ao estoque
                    produto.estoque += item.quantidade;

                    // Registrar devolução no histórico
                    historico.unshift({
                        data: agora.toLocaleDateString('pt-BR') +
                            " " + agora.toLocaleTimeString('pt-BR', {
                                hour: '2-digit',
                                minute: '2-digit'
                            }),
                        produto: item.nome,
                        tipo: "Entrada",
                        qtd: item.quantidade,
                        resp: `Devolução automática - pedido #${pedido.id}`
                    });

                }

            });

            // Atualizar situação do pedido
            pedido.status = "Não retirado";
            pedido.estoqueDevolvido = true;

            houveAlteracao = true;
        }

    });

    // Salvar alterações
    if (houveAlteracao) {
        salvarDados();
    }

    return houveAlteracao;

}

// ==========================================
// VERIFICAR PEDIDOS EXPIRADOS
// ==========================================

function verificarPedidosExpirados() {

    const alterou = processarPedidosExpirados();

    if (alterou) {
        atualizarTodasAsTelas();
    }

}

// ==========================================
// INICIALIZAÇÃO DO SISTEMA
// ==========================================

// Exibir data atual
document.getElementById('data-hoje').textContent =
    new Date().toLocaleDateString('pt-BR', {
        weekday: 'long',
        day: '2-digit',
        month: 'long',
        year: 'numeric'
    });

// Verificar pedidos vencidos ao abrir
verificarPedidosExpirados();

// Carregar todas as telas
atualizarTodasAsTelas();

// Verificar novamente a cada minuto
setInterval(verificarPedidosExpirados, 60000);
// AVISO DE PRIVACIDADE
// ==========================================
// AVISO DE PRIVACIDADE E INICIALIZAÇÃO FINAL
// Controla o aviso demonstrativo de armazenamento local.
// ==========================================
const avisoPrivacidade = document.getElementById('aviso-privacidade');
const botaoAceitarPrivacidade = document.getElementById('btn-aceitar-privacidade');

// Verifica se o usuário já aceitou o aviso
if (localStorage.getItem('drinkHubPrivacidadeAceita') === 'sim') {
    avisoPrivacidade.style.display = 'none';
}

// Ao clicar em "Entendi e aceito"
botaoAceitarPrivacidade.addEventListener('click', () => {
    localStorage.setItem('drinkHubPrivacidadeAceita', 'sim');
    avisoPrivacidade.style.display = 'none';
});

// Botão Saiba mais - Aviso de Privacidade
const botaoSaibaMais = document.getElementById('btn-saiba-mais');
const detalhesPrivacidade = document.getElementById('detalhes-privacidade');

botaoSaibaMais.addEventListener('click', () => {
    const estaOculto = detalhesPrivacidade.hidden;

    detalhesPrivacidade.hidden = !estaOculto;

    botaoSaibaMais.textContent = estaOculto
        ? 'Mostrar menos'
        : 'Saiba mais';
});

/* Busca padronizada por tela: filtra registros visíveis sem alterar os dados salvos. */
document.addEventListener('DOMContentLoaded', () => {
  const buscas = {
    'busca-funcionario':'#pagina-funcionarios tbody tr',
    'busca-pedido':'#lista-pedidos .pedido-card, #lista-pedidos .pedido-item, #lista-pedidos > div',
    'busca-retirada-geral':'#pagina-retirada .painel',
    'busca-fornecedor':'#pagina-fornecedores tbody tr',
    'busca-produto':'#pagina-produtos tbody tr',
    'busca-cliente':'#pagina-clientes tbody tr',
    'busca-categoria':'#pagina-categorias tbody tr',
    'busca-estoque':'#pagina-estoque .painel',
    'busca-historico':'#pagina-historico tbody tr'
  };
  Object.entries(buscas).forEach(([id,seletor])=>{
    const campo=document.getElementById(id); if(!campo)return;
    campo.addEventListener('input',()=>{
      const termo=campo.value.trim().toLocaleLowerCase('pt-BR');
      document.querySelectorAll(seletor).forEach(el=>{
        el.hidden=!!termo&&!el.textContent.toLocaleLowerCase('pt-BR').includes(termo);
      });
    });
  });
});


/* Módulo de suporte: valida, salva no navegador e atualiza a lista. */
(() => {
  function iniciarSuporte() {
    const form = document.getElementById('form-suporte');
    const tbody = document.getElementById('tabela-suporte');
    const botao = document.getElementById('btn-salvar-suporte');
    const feedback = document.getElementById('feedback-suporte');
    if (!form || !tbody || !botao || !feedback) return;

    const chave = 'drinkHubSolicitacoesSuporte';
    const campoAssunto = document.getElementById('suporte-assunto');
    const campoPrioridade = document.getElementById('suporte-prioridade');
    const campoDescricao = document.getElementById('suporte-descricao');
    const campoNome = document.getElementById('suporte-nome');
    const campoTelefone = document.getElementById('suporte-telefone');
    const campoEmail = document.getElementById('suporte-email');

    const escapar = valor => String(valor ?? '').replace(/[&<>"']/g, caractere => ({
      '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
    }[caractere]));

    const carregar = () => {
      try {
        const dados = JSON.parse(localStorage.getItem(chave) || '[]');
        return Array.isArray(dados) ? dados : [];
      } catch (erro) {
        console.error('Não foi possível ler as solicitações de suporte:', erro);
        return [];
      }
    };

    const renderizar = () => {
      const itens = carregar();
      tbody.innerHTML = itens.length
        ? itens.slice().reverse().map(item => `
          <tr>
            <td>${escapar(item.data)}</td>
            <td>${escapar(item.assunto)}</td>
            <td>${escapar(item.prioridade)}</td>
            <td>${escapar(item.descricao)}</td>
            <td><span class="status-suporte">${escapar(item.status || 'Registrada')}</span></td>
          </tr>`).join('')
        : '<tr><td colspan="5">Nenhuma solicitação registrada.</td></tr>';
    };

    form.addEventListener('submit', event => {
      event.preventDefault();
      feedback.textContent = '';
      feedback.className = 'feedback-suporte';

      const assunto = campoAssunto.value.trim();
      const prioridade = campoPrioridade.value;
      const descricao = campoDescricao.value.trim();
      const nome = campoNome.value.trim();
      const telefone = campoTelefone.value.trim();
      const email = campoEmail.value.trim();
      const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
      if (!nome || !assunto || !descricao || !telefone || !emailValido) {
        feedback.textContent = !emailValido ? 'Informe um e-mail válido, com @ e domínio (ex.: nome@email.com).' : 'Preencha nome, telefone, assunto e descrição antes de salvar.';
        feedback.classList.add('erro');
        if (!nome) campoNome.focus();
        else if (!telefone) campoTelefone.focus();
        else if (!emailValido) campoEmail.focus();
        else if (!assunto) campoAssunto.focus();
        else campoDescricao.focus();
        return;
      }

      const item = {
        id: `SUP-${Date.now()}`,
        data: new Date().toLocaleString('pt-BR'),
        nome, telefone, email,
        assunto,
        prioridade,
        descricao,
        status: 'Registrada',
        resposta: ''
      };

      botao.disabled = true;
      botao.textContent = 'Salvando...';

      try {
        const itens = carregar();
        itens.push(item);
        localStorage.setItem(chave, JSON.stringify(itens));

        // Confirma a gravação antes de informar sucesso.
        const confirmacao = JSON.parse(localStorage.getItem(chave) || '[]');
        if (!confirmacao.some(registro => registro.id === item.id)) {
          throw new Error('A solicitação não foi confirmada no armazenamento local.');
        }

        form.reset();
        renderizar();
        feedback.textContent = 'Solicitação salva com sucesso! Ela já aparece em “Minhas solicitações”.';
        feedback.classList.add('sucesso');
      } catch (erro) {
        console.error('Erro ao salvar solicitação de suporte:', erro);
        feedback.textContent = 'Não foi possível salvar. Verifique se o navegador permite armazenamento local e tente novamente.';
        feedback.classList.add('erro');
      } finally {
        botao.disabled = false;
        botao.textContent = 'Salvar solicitação';
      }
    });

    renderizar();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciarSuporte, { once: true });
  } else {
    iniciarSuporte();
  }
})();


/* Gestão local dos chamados pela distribuidora. */
(() => {
 const key='drinkHubSolicitacoesSuporte';
 const body=document.getElementById('tabela-gestao-suporte'); if(!body)return;
 const safe=v=>String(v??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
 const read=()=>{try{return JSON.parse(localStorage.getItem(key)||'[]')}catch{return []}};
 const draw=()=>{const rows=read();body.innerHTML=rows.length?rows.slice().reverse().map(x=>`<tr><td>${safe(x.data)}</td><td>${safe(x.nome||'—')}</td><td>${safe(x.telefone||'—')}<br>${safe(x.email||'—')}</td><td>${safe(x.assunto)}</td><td>${safe(x.descricao)}</td><td><span class="status-suporte">${safe(x.status||'Registrada')}</span>${x.resposta?`<br><small>${safe(x.resposta)}</small>`:''}</td><td><div class="acoes-chamado"><button class="btn pequeno" data-chamado="respondida" data-id="${safe(x.id)}">Marcar respondida</button><button class="btn pequeno contorno" data-chamado="direcionada" data-id="${safe(x.id)}">Direcionada corretamente</button></div></td></tr>`).join(''):'<tr><td colspan="7">Nenhuma solicitação recebida.</td></tr>'};
 body.addEventListener('click',e=>{const b=e.target.closest('[data-chamado]');if(!b)return;const rows=read(),item=rows.find(x=>x.id===b.dataset.id);if(!item)return;if(b.dataset.chamado==='respondida')item.status='Respondida';else item.status='Direcionada corretamente';localStorage.setItem(key,JSON.stringify(rows));draw();if(typeof exibirToast==='function')exibirToast('Status do chamado atualizado.');});
 draw();window.addEventListener('storage',draw);
})();

/* Máscara e limite de dígitos para todos os campos de telefone/WhatsApp. */
(() => {
 const format=v=>{let d=v.replace(/\D/g,'').slice(0,11);if(d.length<=2)return d?`(${d}`:d;if(d.length<=6)return `(${d.slice(0,2)}) ${d.slice(2)}`;if(d.length<=10)return `(${d.slice(0,2)}) ${d.slice(2,6)}-${d.slice(6)}`;return `(${d.slice(0,2)}) ${d.slice(2,7)}-${d.slice(7)}`};
 document.addEventListener('input',e=>{const el=e.target;if(el.matches('input[type="tel"]')){el.value=format(el.value);el.setAttribute('maxlength','15');}});
 document.addEventListener('blur',e=>{const el=e.target;if(el.matches('input[type="tel"]')&&el.value){const n=el.value.replace(/\D/g,'').length;el.setCustomValidity(n===10||n===11?'':'Informe telefone com DDD e 10 ou 11 números.');}},true);
 document.addEventListener('input',e=>{if(e.target.matches('input[type="tel"]'))e.target.setCustomValidity('')});
})();

/* Validação padronizada de e-mail em todos os campos type=email.
   Exibe mensagem quando o endereço informado não contém @ ou domínio válido. */
(() => {
 const regex=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
 const mensagem='E-mail inválido. Informe um endereço contendo @ e domínio (ex.: nome@email.com).';
 const validar=el=>{
   if(!el || !el.matches('input[type="email"]')) return true;
   const valor=el.value.trim();
   const invalido=valor!=='' && !regex.test(valor);
   el.setCustomValidity(invalido?mensagem:'');
   return !invalido;
 };
 document.addEventListener('input',e=>validar(e.target));
 document.addEventListener('change',e=>validar(e.target));
 document.addEventListener('blur',e=>validar(e.target),true);
 // Captura também formulários que possuem seus próprios eventos de envio.
 document.addEventListener('submit',e=>{
   const campos=[...e.target.querySelectorAll('input[type="email"]')];
   const primeiroInvalido=campos.find(el=>!validar(el));
   if(primeiroInvalido){
     e.preventDefault();
     e.stopImmediatePropagation();
     primeiroInvalido.reportValidity();
     primeiroInvalido.focus();
   }
 },true);
})();
