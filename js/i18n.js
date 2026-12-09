/* DRINK HUB - INTERNACIONALIZACAO
 * Modulo complementar: preserva os arquivos e a logica existentes.
 * Traducoes aplicadas a nos de texto e atributos, inclusive conteudo dinamico.
 */
(() => {
  const D = {"pt": {}, "en": {"Idioma": "Language", "Português": "Portuguese", "Acessar sistema": "Access system", "Entrar no sistema": "Log in", "Ver recursos": "View features", "Gestão inteligente para bebidas": "Smart beverage management", "Mais controle.": "More control.", "Menos improviso.": "Less guesswork.", "Organize o estoque, acompanhe seus pedidos e tome decisões melhores com uma visão simples do seu negócio.": "Organize inventory, track orders, and make better decisions with a clear view of your business.", "Resumo de hoje": "Today's overview", "Produtos ativos": "Active products", "Pedidos em aberto": "Open orders", "Valor em estoque": "Inventory value", "Alertas de estoque": "Inventory alerts", "O que você encontra": "What you get", "Operação organizada em um só lugar": "Your operation, organized in one place", "Saiba o que entra e o que sai": "Track what comes in and goes out", "Registre movimentações e receba alertas antes que um produto importante acabe.": "Record stock movements and get alerts before an important product runs out.", "Acompanhe cada pedido": "Track every order", "Crie pedidos, acompanhe o status e confirme retiradas sem perder informações.": "Create orders, track their status, and confirm pickups without losing information.", "Tenha rastreabilidade": "Maintain traceability", "Consulte o histórico de entradas e saídas para entender melhor sua operação.": "Review incoming and outgoing stock history to better understand your operation.", "CONDIÇÃO ESPECIAL DE LANÇAMENTO": "SPECIAL LAUNCH OFFER", "15 dias grátis!": "15 days free!", "Oferta para as 15 primeiras empresas!": "Offer for the first 15 businesses!", "Quero experimentar →": "I want to try it →", "PRECISA DE AJUDA?": "NEED HELP?", "Conte com o suporte Drink Hub": "Count on Drink Hub support", "Entre em contato com nossa equipe pelo WhatsApp ou envie um e-mail.": "Contact our team on WhatsApp or send us an email.", "WhatsApp": "WhatsApp", "E-mail": "Email", "Usuário": "Username", "Senha": "Password", "Entrar no Sistema": "Log in", "Voltar para a home": "Back to home", "Dashboard": "Dashboard", "Funcionários": "Employees", "Pedidos": "Orders", "Clientes": "Customers", "Retire Aqui": "Pickup", "Fornecedores": "Suppliers", "Produtos": "Products", "Categoria": "Category", "Entrada / Saída": "Stock In / Out", "Histórico": "History", "Suporte": "Support", "Gestão de Suporte": "Support Management", "Sair": "Log out", "Produtos Cadastrados": "Registered products", "Estoque Baixo": "Low stock", "Total de Pedidos": "Total orders", "Aguardando Retirada": "Awaiting pickup", "Pedidos Retirados": "Picked up orders", "Não Retirados": "Uncollected orders", "Pedidos Cancelados": "Cancelled orders", "Últimas Movimentações": "Latest stock movements", "entradas e saídas recentes": "recent stock in and out", "Produto": "Product", "Tipo": "Type", "Qtd.": "Qty.", "Data": "Date", "Alertas de Estoque": "Stock alerts", "abaixo do mínimo": "below minimum", "Gerenciamento de catálogo e saldos": "Catalog and inventory management", "+ Novo Produto": "+ New product", "Marca": "Brand", "Preço": "Price", "Estoque": "Stock", "Mínimo": "Minimum", "Status": "Status", "Ações": "Actions", "Movimentação manual de mercadorias": "Manual stock movement", "Registrar Entrada": "Record stock in", "Quantidade": "Quantity", "Fornecedor": "Supplier", "Selecione um fornecedor": "Select a supplier", "Confirmar Entrada": "Confirm stock in", "Registrar Saída": "Record stock out", "Motivo": "Reason", "Venda / Balcão": "Sale / Counter", "Perda / Avaria": "Loss / Damage", "Ajuste de Inventário": "Inventory adjustment", "Confirmar Saída": "Confirm stock out", "Acompanhamento e alteração de status": "Track and update status", "Todos": "All", "Aguardando retirada": "Awaiting pickup", "Retirados": "Picked up", "Não retirados": "Uncollected", "Cancelados": "Cancelled", "Validar retirada de pedidos na loja": "Validate in-store order pickup", "Buscar Pedido": "Find order", "Código do Pedido": "Order code", "Registro completo de auditoria do estoque": "Complete inventory audit log", "Todas as movimentações": "All movements", "Apenas Entradas": "Stock in only", "Apenas Saídas": "Stock out only", "Data/Hora": "Date/Time", "Responsável": "Responsible", "Cadastro e consulta de clientes": "Customer registration and lookup", "+ Novo Cliente": "+ New customer", "Nome / Razão social": "Name / Company name", "CPF/CNPJ": "CPF/CNPJ", "Telefone": "Phone", "Endereço": "Address", "Gerenciamento de fornecedores": "Supplier management", "+ Novo Fornecedor": "+ New supplier", "CNPJ": "CNPJ", "Organização das categorias de produtos": "Product category management", "+ Nova categoria": "+ New category", "Nome": "Name", "+ Novo funcionário": "+ New employee", "Cargo": "Role", "CPF": "CPF", "Ajuda e registro de dúvidas sobre o Drink Hub": "Help and support requests for Drink Hub", "Como podemos ajudar?": "How can we help?", "Consulte as orientações rápidas ou registre sua dúvida para manter o acompanhamento dentro deste protótipo.": "Check the quick guides or submit your question to track it within this prototype.", "Escolha um canal para falar com o suporte ou registre sua solicitação para mantê-la salva neste navegador.": "Choose a support channel or submit a request to save it in this browser.", "Fale com a equipe": "Contact the team", "Escolha o canal de atendimento de sua preferência.": "Choose your preferred support channel.", "No WhatsApp, escolha o contato de atendimento após abrir o aplicativo.": "On WhatsApp, select the support contact after opening the app.", "Registrar solicitação": "Submit a request", "Telefone / WhatsApp": "Phone / WhatsApp", "Assunto": "Subject", "Selecione": "Select", "Problema no sistema": "System issue", "Financeiro": "Billing", "Dúvida sobre funcionalidade": "Feature question", "Cadastro e dados": "Registration and data", "Estoque e movimentações": "Inventory and movements", "Pedidos e retiradas": "Orders and pickups", "Outro assunto": "Other", "Prioridade": "Priority", "Normal": "Normal", "Alta": "High", "Baixa": "Low", "Descreva sua dúvida ou problema": "Describe your question or issue", "Salvar solicitação": "Save request", "Perguntas frequentes": "Frequently asked questions", "Onde ficam salvos os dados?": "Where is the data saved?", "Os dados deste protótipo são armazenados localmente no navegador utilizado.": "This prototype's data is stored locally in the browser being used.", "Como faço para localizar um registro?": "How do I find a record?", "Use o campo de busca disponível na tela correspondente e informe nome, código ou outro dado exibido.": "Use the search field on the relevant screen and enter a name, code, or other displayed detail.", "O que acontece se eu limpar os dados do navegador?": "What happens if I clear browser data?", "As informações locais do sistema poderão ser apagadas. Faça uma cópia dos dados importantes antes de limpar o navegador.": "The system's local information may be erased. Back up important data before clearing the browser.", "Minhas solicitações": "My requests", "Descrição": "Description", "Cadastro": "Registration", "Salvar": "Save", "Cancelar": "Cancel", "Editar": "Edit", "Excluir": "Delete", "Confirmar": "Confirm", "Fechar": "Close", "Buscar": "Search", "Nenhum registro encontrado.": "No records found.", "Solicitações recebidas": "Received requests", "Respondida": "Answered", "Direcionada corretamente": "Correctly routed", "Marcar respondida": "Mark as answered", "Nenhuma solicitação recebida.": "No support requests received.", "Pedido confirmado!": "Order confirmed!", "O pedido já foi confirmado e está aguardando retirada.": "The order has been confirmed and is awaiting pickup."}, "es": {"Idioma": "Idioma", "Português": "Portugués", "Acessar sistema": "Acceder al sistema", "Entrar no sistema": "Iniciar sesión", "Ver recursos": "Ver funciones", "Gestão inteligente para bebidas": "Gestión inteligente de bebidas", "Mais controle.": "Más control.", "Menos improviso.": "Menos improvisación.", "Organize o estoque, acompanhe seus pedidos e tome decisões melhores com uma visão simples do seu negócio.": "Organice el inventario, siga sus pedidos y tome mejores decisiones con una visión clara de su negocio.", "Resumo de hoje": "Resumen de hoy", "Produtos ativos": "Productos activos", "Pedidos em aberto": "Pedidos abiertos", "Valor em estoque": "Valor del inventario", "Alertas de estoque": "Alertas de inventario", "O que você encontra": "Lo que encontrará", "Operação organizada em um só lugar": "Toda la operación organizada en un solo lugar", "Saiba o que entra e o que sai": "Controle entradas y salidas", "Registre movimentações e receba alertas antes que um produto importante acabe.": "Registre movimientos y reciba alertas antes de que se agote un producto importante.", "Acompanhe cada pedido": "Siga cada pedido", "Crie pedidos, acompanhe o status e confirme retiradas sem perder informações.": "Cree pedidos, siga su estado y confirme las recogidas sin perder información.", "Tenha rastreabilidade": "Mantenga la trazabilidad", "Consulte o histórico de entradas e saídas para entender melhor sua operação.": "Consulte el historial de entradas y salidas para comprender mejor su operación.", "CONDIÇÃO ESPECIAL DE LANÇAMENTO": "OFERTA ESPECIAL DE LANZAMIENTO", "15 dias grátis!": "¡15 días gratis!", "Oferta para as 15 primeiras empresas!": "¡Oferta para las primeras 15 empresas!", "Quero experimentar →": "Quiero probarlo →", "PRECISA DE AJUDA?": "¿NECESITA AYUDA?", "Conte com o suporte Drink Hub": "Cuente con el soporte de Drink Hub", "Entre em contato com nossa equipe pelo WhatsApp ou envie um e-mail.": "Contacte con nuestro equipo por WhatsApp o envíenos un correo electrónico.", "WhatsApp": "WhatsApp", "E-mail": "Correo electrónico", "Usuário": "Usuario", "Senha": "Contraseña", "Entrar no Sistema": "Iniciar sesión", "Voltar para a home": "Volver al inicio", "Dashboard": "Panel", "Funcionários": "Empleados", "Pedidos": "Pedidos", "Clientes": "Clientes", "Retire Aqui": "Retirar aquí", "Fornecedores": "Proveedores", "Produtos": "Productos", "Categoria": "Categoría", "Entrada / Saída": "Entrada / Salida", "Histórico": "Historial", "Suporte": "Soporte", "Gestão de Suporte": "Gestión de soporte", "Sair": "Salir", "Produtos Cadastrados": "Productos registrados", "Estoque Baixo": "Inventario bajo", "Total de Pedidos": "Total de pedidos", "Aguardando Retirada": "Pendientes de recoger", "Pedidos Retirados": "Pedidos recogidos", "Não Retirados": "No recogidos", "Pedidos Cancelados": "Pedidos cancelados", "Últimas Movimentações": "Últimos movimientos", "entradas e saídas recentes": "entradas y salidas recientes", "Produto": "Producto", "Tipo": "Tipo", "Qtd.": "Cant.", "Data": "Fecha", "Alertas de Estoque": "Alertas de inventario", "abaixo do mínimo": "por debajo del mínimo", "Gerenciamento de catálogo e saldos": "Gestión de catálogo e inventario", "+ Novo Produto": "+ Nuevo producto", "Marca": "Marca", "Preço": "Precio", "Estoque": "Inventario", "Mínimo": "Mínimo", "Status": "Estado", "Ações": "Acciones", "Movimentação manual de mercadorias": "Movimiento manual de mercancías", "Registrar Entrada": "Registrar entrada", "Quantidade": "Cantidad", "Fornecedor": "Proveedor", "Selecione um fornecedor": "Seleccione un proveedor", "Confirmar Entrada": "Confirmar entrada", "Registrar Saída": "Registrar salida", "Motivo": "Motivo", "Venda / Balcão": "Venta / Mostrador", "Perda / Avaria": "Pérdida / Daño", "Ajuste de Inventário": "Ajuste de inventario", "Confirmar Saída": "Confirmar salida", "Acompanhamento e alteração de status": "Seguimiento y cambio de estado", "Todos": "Todos", "Aguardando retirada": "Pendientes de recoger", "Retirados": "Recogidos", "Não retirados": "No recogidos", "Cancelados": "Cancelados", "Validar retirada de pedidos na loja": "Validar recogida de pedidos en la tienda", "Buscar Pedido": "Buscar pedido", "Código do Pedido": "Código del pedido", "Registro completo de auditoria do estoque": "Registro completo de auditoría del inventario", "Todas as movimentações": "Todos los movimientos", "Apenas Entradas": "Solo entradas", "Apenas Saídas": "Solo salidas", "Data/Hora": "Fecha/Hora", "Responsável": "Responsable", "Cadastro e consulta de clientes": "Registro y consulta de clientes", "+ Novo Cliente": "+ Nuevo cliente", "Nome / Razão social": "Nombre / Razón social", "CPF/CNPJ": "CPF/CNPJ", "Telefone": "Teléfono", "Endereço": "Dirección", "Gerenciamento de fornecedores": "Gestión de proveedores", "+ Novo Fornecedor": "+ Nuevo proveedor", "CNPJ": "CNPJ", "Organização das categorias de produtos": "Organización de categorías de productos", "+ Nova categoria": "+ Nueva categoría", "Nome": "Nombre", "+ Novo funcionário": "+ Nuevo empleado", "Cargo": "Cargo", "CPF": "CPF", "Ajuda e registro de dúvidas sobre o Drink Hub": "Ayuda y registro de consultas sobre Drink Hub", "Como podemos ajudar?": "¿Cómo podemos ayudarle?", "Consulte as orientações rápidas ou registre sua dúvida para manter o acompanhamento dentro deste protótipo.": "Consulte las guías rápidas o registre su consulta para darle seguimiento dentro de este prototipo.", "Escolha um canal para falar com o suporte ou registre sua solicitação para mantê-la salva neste navegador.": "Elija un canal de soporte o registre su solicitud para guardarla en este navegador.", "Fale com a equipe": "Hable con el equipo", "Escolha o canal de atendimento de sua preferência.": "Elija su canal de atención preferido.", "No WhatsApp, escolha o contato de atendimento após abrir o aplicativo.": "En WhatsApp, seleccione el contacto de soporte después de abrir la aplicación.", "Registrar solicitação": "Registrar solicitud", "Telefone / WhatsApp": "Teléfono / WhatsApp", "Assunto": "Asunto", "Selecione": "Seleccione", "Problema no sistema": "Problema del sistema", "Financeiro": "Finanzas", "Dúvida sobre funcionalidade": "Consulta sobre funcionalidad", "Cadastro e dados": "Registros y datos", "Estoque e movimentações": "Inventario y movimientos", "Pedidos e retiradas": "Pedidos y recogidas", "Outro assunto": "Otro asunto", "Prioridade": "Prioridad", "Normal": "Normal", "Alta": "Alta", "Baixa": "Baja", "Descreva sua dúvida ou problema": "Describa su consulta o problema", "Salvar solicitação": "Guardar solicitud", "Perguntas frequentes": "Preguntas frecuentes", "Onde ficam salvos os dados?": "¿Dónde se guardan los datos?", "Os dados deste protótipo são armazenados localmente no navegador utilizado.": "Los datos de este prototipo se almacenan localmente en el navegador utilizado.", "Como faço para localizar um registro?": "¿Cómo puedo encontrar un registro?", "Use o campo de busca disponível na tela correspondente e informe nome, código ou outro dado exibido.": "Use el campo de búsqueda de la pantalla correspondiente e introduzca un nombre, código u otro dato mostrado.", "O que acontece se eu limpar os dados do navegador?": "¿Qué ocurre si borro los datos del navegador?", "As informações locais do sistema poderão ser apagadas. Faça uma cópia dos dados importantes antes de limpar o navegador.": "La información local del sistema puede borrarse. Haga una copia de los datos importantes antes de limpiar el navegador.", "Minhas solicitações": "Mis solicitudes", "Descrição": "Descripción", "Cadastro": "Registro", "Salvar": "Guardar", "Cancelar": "Cancelar", "Editar": "Editar", "Excluir": "Eliminar", "Confirmar": "Confirmar", "Fechar": "Cerrar", "Buscar": "Buscar", "Nenhum registro encontrado.": "No se encontraron registros.", "Solicitações recebidas": "Solicitudes recibidas", "Respondida": "Respondida", "Direcionada corretamente": "Derivada correctamente", "Marcar respondida": "Marcar como respondida", "Nenhuma solicitação recebida.": "No hay solicitudes recibidas.", "Pedido confirmado!": "¡Pedido confirmado!", "O pedido já foi confirmado e está aguardando retirada.": "El pedido ya está confirmado y está pendiente de recogida."}};
  const originalText = new WeakMap();
  const originalAttrs = new WeakMap();
  let idioma = localStorage.getItem('drinkHubIdioma') || 'pt';
  let atualizando = false;

  const norm = s => (s || '').replace(/\s+/g, ' ').trim();
  const skipTags = new Set(['SCRIPT','STYLE','NOSCRIPT','TEXTAREA','CODE']);

  function translateTextNode(node) {
    if (!node || !node.parentElement || skipTags.has(node.parentElement.tagName)) return;
    if (!originalText.has(node)) originalText.set(node, node.nodeValue);
    const original = originalText.get(node);
    const key = norm(original);
    const translated = idioma === 'pt' ? original : (D[idioma]?.[key] ?? original);
    if (node.nodeValue !== translated) node.nodeValue = translated;
  }

  const attrMap = {
    placeholder: {
      'Buscar funcionário por nome, CPF ou cargo...': {en:'Search employees by name, CPF or role...',es:'Buscar empleados por nombre, CPF o cargo...'},
      'Buscar cliente por nome ou CPF/CNPJ...': {en:'Search customers by name or CPF/CNPJ...',es:'Buscar clientes por nombre o CPF/CNPJ...'},
      'Buscar fornecedor por nome ou CNPJ...': {en:'Search suppliers by name or CNPJ...',es:'Buscar proveedores por nombre o CNPJ...'},
      'Buscar produto por nome ou marca...': {en:'Search products by name or brand...',es:'Buscar productos por nombre o marca...'},
      'Buscar pedido...': {en:'Search orders...',es:'Buscar pedidos...'},
      'Digite o código do pedido': {en:'Enter the order code',es:'Introduzca el código del pedido'},
      'Seu nome': {en:'Your name',es:'Su nombre'},
      'Descreva sua dúvida ou problema': {en:'Describe your question or issue',es:'Describa su consulta o problema'},
      'voce@email.com': {en:'you@email.com',es:'usted@email.com'}
    },
    'aria-label': {
      'Diminuir tamanho da letra': {en:'Decrease font size',es:'Disminuir tamaño de letra'},
      'Aumentar tamanho da letra': {en:'Increase font size',es:'Aumentar tamaño de letra'},
      'Restaurar tamanho padrão': {en:'Restore default size',es:'Restaurar tamaño predeterminado'},
      'Preferências de acessibilidade': {en:'Accessibility preferences',es:'Preferencias de accesibilidad'}
    },
    title: {}
  };

  function translateAttributes(el) {
    ['placeholder','aria-label','title'].forEach(attr => {
      if (!el.hasAttribute(attr)) return;
      if (!originalAttrs.has(el)) originalAttrs.set(el, {});
      const saved = originalAttrs.get(el);
      if (!(attr in saved)) saved[attr] = el.getAttribute(attr);
      const original = saved[attr];
      let value = original;
      if (idioma !== 'pt') {
        value = attrMap[attr]?.[original]?.[idioma] || D[idioma]?.[norm(original)] || original;
      }
      if (el.getAttribute(attr) !== value) el.setAttribute(attr, value);
    });
  }

  function translateElement(el) {
    if (el.nodeType === Node.TEXT_NODE) return translateTextNode(el);
    if (el.nodeType !== Node.ELEMENT_NODE || skipTags.has(el.tagName)) return;
    translateAttributes(el);
    if (el.tagName === 'OPTION') {
      if (!originalText.has(el.firstChild) && el.firstChild?.nodeType === Node.TEXT_NODE) {
        originalText.set(el.firstChild, el.firstChild.nodeValue);
      }
    }
    el.childNodes.forEach(translateElement);
  }

  function applyLanguage(lang) {
    idioma = D[lang] ? lang : 'pt';
    localStorage.setItem('drinkHubIdioma', idioma);
    document.documentElement.lang = idioma === 'pt' ? 'pt-BR' : idioma;
    atualizando = true;
    document.body?.childNodes.forEach(translateElement);
    document.querySelectorAll('#seletor-idioma').forEach(s => { s.value = idioma; });
    atualizando = false;
  }

  const originalFontSizes = new WeakMap();

  function applyFont(size) {
    const n = Math.max(80, Math.min(120, Number(size) || 90));
    const fator = n / 100;

    // Guarda o tamanho original de cada elemento apenas uma vez.
    // Assim, os aumentos/decrementos não acumulam erro nem afetam só elementos em rem.
    const elementos = document.body ? [document.body, ...document.body.querySelectorAll('*')] : [];
    elementos.forEach(el => {
      if (!originalFontSizes.has(el)) {
        const tamanhoOriginal = parseFloat(getComputedStyle(el).fontSize);
        if (Number.isFinite(tamanhoOriginal)) originalFontSizes.set(el, tamanhoOriginal);
      }
      const tamanhoBase = originalFontSizes.get(el);
      if (Number.isFinite(tamanhoBase)) {
        el.style.setProperty('font-size', (tamanhoBase * fator) + 'px', 'important');
      }
    });

    document.documentElement.style.setProperty('--drinkhub-escala-fonte', String(fator));
    localStorage.setItem('drinkHubFonte', String(n));
  }

  document.addEventListener('change', e => {
    if (e.target.matches('#seletor-idioma')) applyLanguage(e.target.value);
  });
  document.addEventListener('click', e => {
    const b = e.target.closest('#aumentar-fonte,#diminuir-fonte,#fonte-padrao');
    if (!b) return;
    let size = Number(localStorage.getItem('drinkHubFonte') || 90);
    if (b.id === 'aumentar-fonte') size += 5;
    else if (b.id === 'diminuir-fonte') size -= 5;
    else size = 90;
    applyFont(size);
  });

  const observer = new MutationObserver(records => {
    if (atualizando) return;
    atualizando = true;
    records.forEach(r => {
      r.addedNodes.forEach(node => {
        translateElement(node);
        if (node.nodeType === Node.ELEMENT_NODE) {
          const escalaAtual = localStorage.getItem('drinkHubFonte') || 100;
          const elementosNovos = [node, ...node.querySelectorAll('*')];
          elementosNovos.forEach(el => {
            if (!originalFontSizes.has(el)) {
              const tamanhoOriginal = parseFloat(getComputedStyle(el).fontSize);
              if (Number.isFinite(tamanhoOriginal)) originalFontSizes.set(el, tamanhoOriginal);
            }
            const base = originalFontSizes.get(el);
            if (Number.isFinite(base)) el.style.setProperty('font-size', (base * Number(escalaAtual) / 100) + 'px', 'important');
          });
        }
      });
      if (r.type === 'attributes') translateAttributes(r.target);
    });
    atualizando = false;
  });
  document.addEventListener('DOMContentLoaded', () => {
    applyFont(localStorage.getItem('drinkHubFonte') || 90);
    applyLanguage(idioma);
    observer.observe(document.body, {subtree:true, childList:true, attributes:true, attributeFilter:['placeholder','aria-label','title']});
  });
})();
