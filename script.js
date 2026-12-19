// CONFIGURE AQUI: número com DDI 55 + DDD + telefone, somente números.
const WHATSAPP = "5511999999999"; // substitua pelo WhatsApp da loja

// Edite esta lista com seus produtos reais. Coloque as fotos dentro da pasta imagens/.
const produtos = [
 {id:1,nome:"Conjunto Lilas G ",categoria:"Conjuntos",preco:89.90,imagem:"imagens/produto4.jpeg",destaque:true},
 {id:2,nome:"Sutiã Preto G",categoria:"Sutiãs",preco:39.90,imagem:"imagens/produto1.jpeg",destaque:true},
 {id:3,nome:"Pijama Preto M ",categoria:"pijama",preco:89.90,imagem:"imagens/Pijama1.jpeg",destaque:true},
 {id:4,nome:"Pijama Vermelho G ",categoria:"Pijamas",preco:89.90,imagem:"imagens/pijama4.jpeg",destaque:false},
 {id:5,nome:"Conjunto Vermelho M ",categoria:"Conjuntos",preco:70.00,imagem:"imagens/conjuto4.jpeg",destaque:false},
 {id:6,nome:"Sutiã Tomara que Caia Preto G",categoria:"Sutiãs",preco:39.90,imagem:"imagens/Produto 3.jpeg",destaque:false},
 {id:7,nome:"Sutiã Marrom GG",categoria:"Sutiãs",preco:59.90,imagem:"imagens/Produto 2.jpeg",destaque:false},
 {id:8,nome:"Conjunto Rosa M",categoria:"Conjuntos",preco:99.90,imagem:"imagens/conjunto2.jpeg",destaque:false},
 {id:9,nome:"Conjunto Vermelho M ",categoria:"Conjuntos",preco:115.00,imagem:"imagens/conjunto1.jpeg",destaque:false},
 {id:10,nome:"Pijama Rosa G",categoria:"Pijamas",preco:89.90,imagem:"imagens/Pijama2.jpeg",destaque:false},
 {id:11,nome:"Pijama Pink M",categoria:"Pijamas",preco:89.90,imagem:"imagens/pijama3.jpeg",destaque:false},
 {id:12,nome:"Conjunto Pink G",categoria:"Conjuntos",preco:114.90,imagem:"imagens/conjunto3.jpeg",destaque:false}
];
let carrinho=[]; let filtro="Todos";
const moeda=v=>v.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
function card(p){const photo=p.imagem?`<img src="${p.imagem}" alt="${p.nome}" onerror="this.parentElement.innerHTML='<div><span class=placeholder-icon>♡</span>Adicione a foto em imagens/</div>'">`:`<div><span class="placeholder-icon">♡</span>Adicione a foto em imagens/</div>`;return `<article class="product"><div class="product-photo">${photo}</div><div class="product-info"><span class="category-label">${p.categoria}</span><h3>${p.nome}</h3><div class="price">${p.preco>0?moeda(p.preco):"Preço a cadastrar"}</div><button class="add" onclick="adicionar(${p.id})">ADICIONAR À SACOLA</button></div></article>`}
function render(){const termo=document.getElementById("busca").value.toLowerCase();const lista=produtos.filter(p=>(filtro==="Todos"||p.categoria===filtro)&&p.nome.toLowerCase().includes(termo));document.getElementById("listaProdutos").innerHTML=lista.map(card).join("")||"<p>Nenhum produto encontrado.</p>";document.getElementById("destaquesLista").innerHTML=produtos.filter(p=>p.destaque).map(card).join("")}
function adicionar(id){const p=produtos.find(x=>x.id===id);const item=carrinho.find(x=>x.id===id);if(item)item.qtd++;else carrinho.push({id,qtd:1});renderCarrinho();abrirCarrinho()}
function alterar(id,delta){const item=carrinho.find(x=>x.id===id);if(!item)return;item.qtd+=delta;if(item.qtd<=0)carrinho=carrinho.filter(x=>x.id!==id);renderCarrinho()}
function renderCarrinho(){document.getElementById("contador").textContent=carrinho.reduce((s,x)=>s+x.qtd,0);document.getElementById("itens").innerHTML=carrinho.length?carrinho.map(x=>{const p=produtos.find(y=>y.id===x.id);return `<div class="cart-line"><div><b>${p.nome}</b><br>${p.preco>0?moeda(p.preco):"Preço a confirmar"}<br>Quantidade: ${x.qtd}</div><div><button onclick="alterar(${x.id},-1)">−</button> <button onclick="alterar(${x.id},1)">+</button></div></div>`}).join(""):'<div class="empty">Sua sacola está vazia 💗</div>';const total=carrinho.reduce((s,x)=>s+produtos.find(p=>p.id===x.id).preco*x.qtd,0);document.getElementById("total").textContent=moeda(total)}
function abrirCarrinho(){document.getElementById("drawer").classList.add("open");document.getElementById("shade").classList.add("show")}
function fecharCarrinho(){document.getElementById("drawer").classList.remove("open");document.getElementById("shade").classList.remove("show")}
function finalizarPedido(){if(!carrinho.length){alert("Sua sacola está vazia.");return}if(!/^\d{12,13}$/.test(WHATSAPP)||WHATSAPP==="5511999999999"){alert("Configure o número real da loja no início do arquivo script.js.");return}const nome=document.getElementById("nomeCliente").value.trim()||"Não informado";const obs=document.getElementById("observacoes").value.trim()||"Nenhuma";const linhas=carrinho.map(x=>{const p=produtos.find(y=>y.id===x.id);return `• ${p.nome}\n  Quantidade: ${x.qtd}\n  Valor unitário: ${p.preco>0?moeda(p.preco):"A confirmar"}\n  Subtotal: ${p.preco>0?moeda(p.preco*x.qtd):"A confirmar"}`}).join("\n\n");const total=carrinho.reduce((s,x)=>s+produtos.find(p=>p.id===x.id).preco*x.qtd,0);const msg=`Olá! Gostaria de fazer um pedido na CS Lingeries 💗\n\nNome: ${nome}\n\nMEU PEDIDO:\n${linhas}\n\nTOTAL: ${moeda(total)}\n\nObservações: ${obs}\n\nPode confirmar disponibilidade, tamanhos e entrega?`;window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`,"_blank")}
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{filtro=b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));render()}));
document.querySelectorAll(".category").forEach(a=>a.addEventListener("click",()=>{filtro=a.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x.dataset.filter===filtro));render()}));
document.getElementById("busca").addEventListener("input",render);
document.getElementById("contatoWhatsapp").href=`https://wa.me/${WHATSAPP}`;
document.getElementById("ano").textContent=new Date().getFullYear();render();renderCarrinho();
