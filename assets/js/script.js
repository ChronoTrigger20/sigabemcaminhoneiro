// ========== MENU HAMBURGER ==========
const menuToggle = document.getElementById('menuToggle');
const menuItems = document.getElementById('menuItems');

if (menuToggle && menuItems) {
  // Abrir/fechar menu
  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('ativo');
    menuItems.classList.toggle('ativo');
    document.body.style.overflow = menuItems.classList.contains('ativo') ? 'hidden' : 'auto';
  });

  // Fechar menu ao clicar em um link
  const links = menuItems.querySelectorAll('a');
  links.forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('ativo');
      menuItems.classList.remove('ativo');
      document.body.style.overflow = 'auto';
    });
  });

  // Fechar menu ao clicar fora dele
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.menu')) {
      menuToggle.classList.remove('ativo');
      menuItems.classList.remove('ativo');
      document.body.style.overflow = 'auto';
    }
  });
}

// ========== BOTÃO VOLTAR AO TOPO ==========
const botaoTopo = document.getElementById('voltarAoTopo');

if (botaoTopo) {
  // Mostrar/esconder botão ao rolar
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      botaoTopo.classList.add('ativo');
    } else {
      botaoTopo.classList.remove('ativo');
    }
  });

  // Voltar ao topo ao clicar
  botaoTopo.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// Lista de produtos (agora com 21 itens + descrições curtas)
const produtos = [
  { nome: "Amortecedor Heavy Duty", preco: 380, img: "amortecedor.jpeg", descricao: "Absorve impactos e garante estabilidade nas estradas." },
  { nome: "Óleo Lubrificante 15W40", preco: 120, img: "olio2.jpeg", descricao: "Protege o motor contra o desgaste e mantém a lubrificação ideal." },
  { nome: "Bateria Automotiva 150Ah", preco: 720, img: "bateria.png", descricao: "Fornece energia confiável para sistemas elétricos pesados." },
  { nome: "Pneu para Caminhão", preco: 950, img: "pneu.jpeg", descricao: "Alta durabilidade e excelente aderência para longas viagens." },
  { nome: "Filtro de Óleo", preco: 80, img: "olio.png", descricao: "Retém impurezas do óleo e prolonga a vida útil do motor." },
  { nome: "Farol de LED Premium", preco: 340, img: "lanterna.jpeg", descricao: "Iluminação potente e econômica, ideal para viagens noturnas." },
  { nome: "Embreagem Completa", preco: 1150, img: "embreagem.png", descricao: "Conjunto completo para engate suave e alto desempenho." },
  { nome: "Correia Dentada", preco: 180, img: "correia.jpeg", descricao: "Sincroniza os componentes do motor com precisão e segurança." },
  { nome: "Radiador Heavy Truck", preco: 890, img: "Radiador Heavy Truck.png", descricao: "Mantém o motor na temperatura ideal de funcionamento." },
  { nome: "Bico Injetor Diesel", preco: 450, img: "Bico Injetor Diesel.png", descricao: "Garante a correta pulverização do combustível, otimizando o consumo." },
  { nome: "Alternador 24V", preco: 780, img: "Alternador 24V.png", descricao: "Gera energia elétrica constante para os sistemas do caminhão." },
  { nome: "Disco de Freio", preco: 270, img: "Disco de Freio.png", descricao: "Proporciona frenagem segura e eficiente em qualquer condição." },
  { nome: "Pastilha de Freio", preco: 190, img: "Pastilha de Freio.jpeg", descricao: "Composta de material resistente, reduz o desgaste e o ruído." },
  { nome: "Cilindro Mestre", preco: 320, img: "Cilindro Mestre.jpeg", descricao: "Transmite a pressão do pedal de freio para as rodas com precisão." },
  { nome: "Eixo Traseiro", preco: 2150, img: "Eixo Traseiro.jpeg", descricao: "Responsável pela tração e estabilidade do caminhão em movimento." },
  { nome: "Turbina Diesel", preco: 1980, img: "Turbina diesel.jpeg", descricao: "Aumenta a potência do motor e melhora o desempenho geral." },
  { nome: "Sensor de Velocidade", preco: 110, img: "Sensor de Velocidade.png", descricao: "Monitora a velocidade das rodas e auxilia nos sistemas eletrônicos." },
  { nome: "Disco de Embreagem", preco: 1350, img: "disco de embrreagem.jpeg", descricao: "Essencial para a transmissão suave da força do motor." },
  { nome: "Jogo de Válvulas", preco: 240, img: "Jogo de Válvulas.png", descricao: "Controla a entrada e saída de gases no motor com precisão." },
  { nome: "Coifa de Câmbio", preco: 180, img: "Coifa de câmbio.jpeg", descricao: "Protege o sistema de transmissão contra sujeira e desgaste." },
];

const container = document.getElementById("produtos-container");
const carrinho = [];
const listaCarrinho = document.getElementById("lista-carrinho");
const totalCarrinho = document.getElementById("total-carrinho");
const contadorCarrinho = document.getElementById("contador-carrinho");

// Exibir produtos
function exibirProdutos() {
  container.innerHTML = "";
  produtos.forEach((p, index) => {
    container.innerHTML += `
      <div class="produto">
        <img src="img/${encodeURIComponent(p.img)}" alt="${p.nome}">
        <h3>${p.nome}</h3>
        <p class="descricao">${p.descricao}</p>
        <p class="preco">R$ ${p.preco.toFixed(2)}</p>
        <button class="btn-carrinho" onclick="adicionarCarrinho(${index})">Adicionar ao Carrinho</button>
      </div>
    `;
  });
}

// Adicionar ao carrinho
function adicionarCarrinho(index) {
  carrinho.push(produtos[index]);
  atualizarCarrinho();
}

// Atualizar carrinho
function atualizarCarrinho() {
  listaCarrinho.innerHTML = "";
  let total = 0;
  carrinho.forEach((item, i) => {
    total += item.preco;
    listaCarrinho.innerHTML += `
      <li>
        ${item.nome} - R$ ${item.preco.toFixed(2)}
        <button onclick="removerItem(${i})">❌</button>
      </li>
    `;
  });
  totalCarrinho.innerHTML = `<strong>Total:</strong> R$ ${total.toFixed(2)}`;
  contadorCarrinho.textContent = carrinho.length;
}

// Remover item
function removerItem(index) {
  carrinho.splice(index, 1);
  atualizarCarrinho();
}

// Mostrar / esconder carrinho
function toggleCarrinho() {
  document.getElementById("carrinho").classList.toggle("ativo");
}

// Finalizar compra
function finalizarCompra() {
  if (carrinho.length === 0) {
    alert("Seu carrinho está vazio!");
    return;
  }
  alert("Compra finalizada com sucesso! 🚚");
  carrinho.length = 0;
  atualizarCarrinho();
  toggleCarrinho();
}

// Filtro de busca
function filtrarPecas() {
  const termo = document.getElementById("busca").value.toLowerCase();
  const filtrados = produtos.filter(p => p.nome.toLowerCase().includes(termo));
  container.innerHTML = "";
  filtrados.forEach((p, index) => {
    container.innerHTML += `
      <div class="produto">
        <img src="img/${encodeURIComponent(p.img)}" alt="${p.nome}">
        <h3>${p.nome}</h3>
        <p class="descricao">${p.descricao}</p>
        <p class="preco">R$ ${p.preco.toFixed(2)}</p>
        <button class="btn-carrinho" onclick="adicionarCarrinho(${index})">Adicionar ao Carrinho</button>
      </div>
    `;
  });
}

// Inicializa a página
exibirProdutos();
