/*
 * DRINK HUB — MODELO DE DOMÍNIO (POO)
 * Este arquivo reúne as classes que representam as entidades do modelo lógico
 * e os serviços responsáveis pelo armazenamento local e regras auxiliares.
 * A persistência desta versão demonstrativa é feita no navegador (localStorage).
 */

// Classe-base: concentra a atribuição dos dados e a geração de identificadores.
class Entidade {
  constructor(dados = {}) { Object.assign(this, dados); }
  static novoId() { return Date.now() + Math.floor(Math.random() * 1000); }
}

// 1. Categoria — agrupa os produtos cadastrados.
class Categoria extends Entidade {
  validar() { return Boolean(String(this.nome || '').trim()); }
}

// 2. Produto — representa os itens comercializados.
class Produto extends Entidade {
  get estoqueBaixo() { return Number(this.estoque) < Number(this.minimo); }
  podeRetirar(qtd) {
    return Number.isInteger(Number(qtd)) && Number(qtd) > 0 && Number(qtd) <= Number(this.estoque);
  }
}

// 3. Estoque — posição quantitativa de um produto.
class Estoque extends Entidade {
  get abaixoDoMinimo() { return Number(this.quantidade) < Number(this.quantidade_minima); }
  adicionar(qtd) {
    const quantidade = Number(qtd);
    if (!Number.isInteger(quantidade) || quantidade <= 0) throw new Error('Informe uma quantidade válida.');
    this.quantidade = Number(this.quantidade || 0) + quantidade;
  }
  retirar(qtd) {
    const quantidade = Number(qtd);
    if (!Number.isInteger(quantidade) || quantidade <= 0 || quantidade > Number(this.quantidade || 0)) {
      throw new Error('Quantidade inválida ou estoque insuficiente.');
    }
    this.quantidade = Number(this.quantidade || 0) - quantidade;
  }
}

// 4. Fornecedor — empresa ou pessoa que fornece mercadorias.
class Fornecedor extends Entidade {
  validar() { return Boolean(String(this.nome || '').trim()); }
}

// 5. Funcionário — usuário interno que executa operações no sistema.
class Funcionario extends Entidade {
  validar() { return Boolean(String(this.nome || '').trim() && String(this.cargo || '').trim()); }
}

// 6. Cliente — pessoa ou empresa que realiza pedidos.
class Cliente extends Entidade {
  validar() { return Boolean(String(this.nome || '').trim()); }
}

// 7. Pedido — agrupa os itens solicitados por um cliente.
class Pedido extends Entidade {
  get encerrado() { return ['Retirado', 'Não retirado', 'Cancelado'].includes(this.status); }
}

// 8. Item do Pedido — associa um produto a um pedido e registra valores e quantidade.
class ItemPedido extends Entidade {
  calcularSubtotal() { return Number(this.quantidade || 0) * Number(this.valor_unitario || 0); }
}

// 9. Movimentação de Estoque — registra entrada ou saída de produtos.
// Regra: toda entrada deve possuir fornecedor; saída pode não possuir.
class MovimentacaoEstoque extends Entidade {
  validar() {
    const tipo = String(this.tipo || '').toLowerCase();
    const quantidadeValida = Number.isInteger(Number(this.quantidade)) && Number(this.quantidade) > 0;
    return quantidadeValida && (tipo !== 'entrada' || Boolean(this.id_fornecedor));
  }
}

// 10. Solicitação de Suporte — registra pedidos de ajuda feitos no sistema.
class SolicitacaoSuporte extends Entidade {
  validar() { return Boolean(String(this.assunto || '').trim() && String(this.descricao || '').trim()); }
}

// Serviço de persistência local: padroniza leitura e gravação no localStorage.
class RepositorioLocal {
  constructor(prefixo = 'drinkHub') { this.prefixo = prefixo; }
  carregar(nome, padrao = []) {
    try {
      const bruto = localStorage.getItem(`${this.prefixo}${nome}`);
      return bruto ? JSON.parse(bruto) : padrao;
    } catch (erro) {
      console.error(`Falha ao carregar ${nome}`, erro);
      return padrao;
    }
  }
  salvar(nome, dados) {
    try {
      localStorage.setItem(`${this.prefixo}${nome}`, JSON.stringify(dados));
      return true;
    } catch (erro) {
      console.error(`Falha ao salvar ${nome}`, erro);
      alert('Não foi possível salvar. Verifique o espaço disponível no navegador.');
      return false;
    }
  }
}

// Serviço de aplicação: valida e mantém os cadastros de clientes.
class ServicoClientes {
  constructor(lista = []) { this.lista = lista; }
  salvar(dados, id = null) {
    const nome = String(dados.nome || '').trim();
    if (!nome) throw new Error('Informe o nome do cliente.');
    const documento = String(dados.documento || '').trim();
    if (documento && this.lista.some(c => c.documento === documento && c.id !== id)) {
      throw new Error('Este CPF/CNPJ já está cadastrado.');
    }
    if (id) {
      const atual = this.lista.find(c => c.id === id);
      if (!atual) throw new Error('Cliente não encontrado.');
      Object.assign(atual, { ...dados, nome });
      return atual;
    }
    const novo = new Cliente({ id: Entidade.novoId(), ...dados, nome });
    this.lista.push(novo);
    return novo;
  }
}

// Utilitário de apresentação: aplica máscaras de CPF e CNPJ durante a digitação.
class FormatadorDocumento {
  static numeros(valor = '') { return String(valor).replace(/\D/g, '').slice(0, 14); }
  static cpf(valor = '') {
    const n = this.numeros(valor).slice(0, 11);
    return n.replace(/^(\d{3})(\d)/, '$1.$2')
      .replace(/^(\d{3})\.(\d{3})(\d)/, '$1.$2.$3')
      .replace(/\.(\d{3})(\d)/, '.$1-$2');
  }
  static cnpj(valor = '') {
    const n = this.numeros(valor);
    return n.replace(/^(\d{2})(\d)/, '$1.$2')
      .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
      .replace(/\.(\d{3})(\d)/, '.$1/$2')
      .replace(/(\d{4})(\d)/, '$1-$2');
  }
  static cpfCnpj(valor = '') {
    const n = this.numeros(valor);
    return n.length <= 11 ? this.cpf(n) : this.cnpj(n);
  }
}
