console.log("Arquivo externo!");


// TAREFA E ESTUDO DE JAVA

// Alerta antes da página - certo...

alert("Meu primeiro PERFIL"); // Abre uma janela que mostra a mensagem
prompt("Diga seu nome") // Vai perguntar o nome
confirm("Está pronto para olhar a tarefa?") // Ok ou Cancelar


// Mostrar/ocultar menu
document.getElementById("btnEditar").addEventListener("click", function() {
  const menu = document.getElementById("menuEdicao");
  menu.style.display = menu.style.display === "none" ? "block" : "none";
});

// Mudar nome
document.getElementById("btnNome").addEventListener("click", function() {
  const novoNome = document.getElementById("campoNome").value;
  if (novoNome.trim() !== "") {
    document.getElementById("nome").textContent = novoNome;
  }
});

// Mudar cor
document.getElementById("btnCor").addEventListener("click", function() {
  document.body.style.backgroundColor =
    document.body.style.backgroundColor === "lightblue" ? "lightgray" : "lightblue";
});

// Mudar descrição
document.getElementById("btnDescricao").addEventListener("click", function() {
  const novaDescricao = document.getElementById("campoDescricao").value;
  if (novaDescricao.trim() !== "") {
    document.getElementById("descricao").textContent = novaDescricao;
  }
});


/*let n1 = Number(window.prompt("digite um numero"))
let n2 = Number(window.prompt("digite o segundo numero"))
let s = n1 + n2
window.alert("A soma dos dois numeros é " + s)*/

/* Estudo de variáveis - DADOS 
-Números : 1, 2, -5, 1.56
-String: Google, JavaScript
-Boolean: True, False */