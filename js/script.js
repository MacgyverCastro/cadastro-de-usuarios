const form = document.getElementById('cadastroForm');
const lista = document.getElementById('lista');
const listarBtn = document.getElementById('listarBtn');

// Recupera cadastros do localStorage
let cadastros = JSON.parse(localStorage.getItem('cadastros')) || [];

// Função para exibir os cadastros
function mostrarCadastros() {
  lista.innerHTML = "";
  if (cadastros.length === 0) {
    lista.innerHTML = "<p>Nenhum Cadastro Encontrado</p>";
    return;
  }
   /*método forEach serve para iterar sobre cada elemento do array
   Ele é útil para realizar ações como exibir, modificar ou processar*/
  cadastros.forEach((pessoa, index) => {
    const div = document.createElement('div');
    div.className = "card";
    div.innerHTML = `
      <strong>${pessoa.nome}</strong><br>  
      Endereço: ${pessoa.endereco}, ${pessoa.numero}<br>
      Bairro: ${pessoa.bairro}<br>
      Cidade: ${pessoa.cidade}, Estado: ${pessoa.estado}<br>
      Contado: ${pessoa.contato}<br>
      <center><button onclick="removerCadastro(${index})">Remover</button>
    `;
    lista.appendChild(div);
  });
}

// Submete formulário
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const pessoa = {
    nome: document.getElementById('nome').value,
    endereco: document.getElementById('endereco').value,
    numero: document.getElementById('numero').value,
    bairro: document.getElementById('bairro').value,
    cidade: document.getElementById('cidade').value,
    estado: document.getElementById('estado').value,
    contato: document.getElementById('contato').value
  };

  cadastros.push(pessoa);
  localStorage.setItem('cadastros', JSON.stringify(cadastros));
  form.reset();
  mostrarCadastros(); // Exibe ao cadastrar
});

// Botão de listar cadastros manualmente
listarBtn.addEventListener('click', () => {
  // Atualiza do storage em tempo real
  cadastros = JSON.parse(localStorage.getItem('cadastros')) || [];
  mostrarCadastros();  //getItem para recuperar 
});


// Função para remover cadastro
function removerCadastro(index) {
  cadastros.splice(index, 1);
  localStorage.setItem('cadastros', JSON.stringify(cadastros));
  mostrarCadastros(); //setItem para guardar. 
}

 //Remova essa linha se quiser listar só manualmente:
//mostrarCadastros();
