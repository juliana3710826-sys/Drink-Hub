/*
 * DRINK HUB — MÓDULO DE CADASTROS AUXILIARES
 * Implementa o CRUD de Categoria e Funcionário usando RepositorioLocal.
 * O nome cadastros.js substitui o antigo modelo-logico.js, que não era
 * um diagrama/modelo lógico: continha código de interface e persistência.
 */
(() => {
'use strict';
const repo = repositorio;
const categorias = repo.carregar('Categorias', []);
const funcionarios = repo.carregar('Funcionarios', [{id:1,nome:'Administrador',cpf:'',cargo:'Operador',telefone:''}]);
const cfg = {
 categorias:{titulo:'Categoria',lista:categorias,campos:[['nome','Nome','text',true],['status','Status','select',true,['Ativo','Inativo']]]},
 funcionarios:{titulo:'Funcionário',lista:funcionarios,campos:[['nome','Nome','text',true],['cpf','CPF','text',false],['cargo','Cargo','text',true],['telefone','Telefone','tel',false]]}
};
let atual={tipo:null,id:null};
// Persiste as listas de categorias e funcionários no armazenamento local.
function salvarListas(){repo.salvar('Categorias',categorias);repo.salvar('Funcionarios',funcionarios);}
// Desenha as tabelas e aplica os filtros de pesquisa de cada cadastro.
function render(){
 for(const [tipo,c] of Object.entries(cfg)){
  const tbody=document.getElementById('tabela-'+tipo); if(!tbody) continue;
  const termo=(document.getElementById('busca-'+(tipo==='categorias'?'categoria':'funcionario'))?.value||'').toLowerCase();
  const rows=c.lista.filter(x=>Object.values(x).join(' ').toLowerCase().includes(termo));
  tbody.innerHTML=rows.map(x=>{
   const vals=tipo==='categorias'?[x.nome,x.status||'Ativo']:[x.nome,x.cargo,x.cpf||'-',x.telefone||'-'];
   return `<tr>${vals.map(v=>`<td>${escaparHTML(v)}</td>`).join('')}<td><button class="btn pequeno contorno" data-aux-edit="${tipo}" data-id="${x.id}">Editar</button> <button class="btn pequeno perigo" data-aux-del="${tipo}" data-id="${x.id}">Excluir</button></td></tr>`;
  }).join('')||`<tr><td colspan="${tipo==='categorias'?3:5}"><div class="vazio">Nenhum registro encontrado.</div></td></tr>`;
 }
}
// Prepara e abre o formulário genérico para inclusão ou edição.
function abrir(tipo,id=null){
 atual={tipo,id};const c=cfg[tipo], item=c.lista.find(x=>x.id===id)||{};
 document.getElementById('titulo-modal-entidade').textContent=(id?'Editar ':'Nova ')+c.titulo;
 document.getElementById('campos-entidade').innerHTML=c.campos.map(([k,label,type,req,opts])=>`<div class="campo"><label for="aux-${k}">${label}</label>${type==='select'?`<select id="aux-${k}">${opts.map(o=>`<option ${item[k]===o?'selected':''}>${o}</option>`).join('')}</select>`:`<input id="aux-${k}" type="${type}" value="${escaparHTML(item[k]||'')}" ${req?'required':''}>`}</div>`).join('');
 document.getElementById('modal-entidade').classList.add('mostrar');
}
function fechar(){document.getElementById('modal-entidade').classList.remove('mostrar');}
document.querySelectorAll('[data-novo-cadastro]').forEach(b=>b.addEventListener('click',()=>abrir(b.dataset.novoCadastro)));
document.addEventListener('click',e=>{
 const edit=e.target.closest('[data-aux-edit]'),del=e.target.closest('[data-aux-del]');
 if(edit) abrir(edit.dataset.auxEdit,Number(edit.dataset.id));
 if(del){const c=cfg[del.dataset.auxDel],id=Number(del.dataset.id),item=c.lista.find(x=>x.id===id);if(!item)return;
  if(del.dataset.auxDel==='funcionarios'&&(id===1||pedidos.some(p=>p.funcionarioId===id)))return exibirToast('Funcionário vinculado a operações.');
  if(!confirm(`Excluir "${item.nome}"?`))return;
  c.lista.splice(c.lista.indexOf(item),1);salvarListas();render();exibirToast('Cadastro excluído.');
 }
});
document.getElementById('form-entidade').addEventListener('submit',e=>{
 e.preventDefault();const {tipo,id}=atual,c=cfg[tipo];if(!c)return;
 const dados={};for(const [k] of c.campos)dados[k]=document.getElementById('aux-'+k).value.trim();
 if(!dados.nome)return exibirToast('Informe o nome.');
 if(c.lista.some(x=>x.id!==id&&x.nome.toLowerCase()===dados.nome.toLowerCase()))return exibirToast('Nome já cadastrado.');
 if(tipo==='funcionarios'&&dados.cpf&&c.lista.some(x=>x.id!==id&&x.cpf===dados.cpf))return exibirToast('CPF já cadastrado.');
 if(id)Object.assign(c.lista.find(x=>x.id===id),dados);else c.lista.push({id:Entidade.novoId(),...dados});
 salvarListas();render();fechar();exibirToast('Cadastro salvo com sucesso!');
});
document.getElementById('fechar-modal-entidade').addEventListener('click',fechar);
document.getElementById('cancelar-modal-entidade').addEventListener('click',fechar);
document.getElementById('busca-categoria')?.addEventListener('input',render);
document.getElementById('busca-funcionario')?.addEventListener('input',render);
render();
})();