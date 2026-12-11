
const formulario = document.getElementById("loginForm");
const mensagem = document.getElementById("mensagem");
const status = document.getElementById("status");
const log = document.getElementById("log");

function registrar(evento) {
  const horario = new Date().toLocaleTimeString("pt-BR");
  log.textContent += `\n[${horario}] ${evento}`;
}

formulario.addEventListener("submit", function(event) {
  event.preventDefault();

  const usuario = document.getElementById("usuario").value.trim();
  const senha = document.getElementById("senha").value;

  if (!usuario || !senha) {
    mensagem.textContent = "Preencha os campos.";
    return;
  }

  mensagem.textContent = "Demonstração concluída! Nenhum dado foi enviado.";
  status.textContent = "Interação executada com sucesso.";

  registrar("Formulário de teste enviado localmente.");
  registrar("Nenhuma credencial foi armazenada ou transmitida.");

  formulario.reset();
});

document.getElementById("diagnostico")
  .addEventListener("click", function() {
    status.textContent = "Diagnóstico concluído.";
    registrar("Botão de diagnóstico acionado.");
    registrar("HTML, CSS e JavaScript carregados.");
  });
