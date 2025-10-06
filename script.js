  document.getElementById("orcamentoForm").addEventListener("submit", function(e){
    e.preventDefault();

    // Coloque aqui o seu número de WhatsApp (55 + DDD + número, sem espaços ou traços)
    let numero = "5583999999999";

    // Captura os valores
    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let telefone = document.getElementById("telefone").value;
    let servico = document.getElementById("servico").value;
    let metragem = document.getElementById("metragem").value;
    let detalhes = document.getElementById("detalhes").value;
    let prazo = document.getElementById("prazo").value;

    // Ambientes selecionados
    let ambientesSelecionados = [];
    document.querySelectorAll("input[name='ambientes']:checked").forEach((el) => {
      ambientesSelecionados.push(el.value);
    });

    // Monta a mensagem
    let mensagem = `*Solicitação de Orçamento*%0A
*Nome:* ${nome}%0A
*E-mail:* ${email}%0A
*Telefone:* ${telefone}%0A
*Serviço:* ${servico}%0A
*Metragem:* ${metragem} m²%0A
*Ambientes:* ${ambientesSelecionados.join(", ")}%0A
*Detalhes:* ${detalhes}%0A
*Prazo:* ${prazo}`;

    // Abre o WhatsApp com a mensagem
    let url = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
    window.open(url, "_blank");

    // Fecha o formulário automaticamente
    document.getElementById("form-orcamento").style.display = "none";

    // Opcional: limpa os campos depois de enviar
    document.getElementById("orcamentoForm").reset();
  });
