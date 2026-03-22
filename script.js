function abrirWhatsApp() {
  const numero = "5571983622234"; // TROQUE PELO SEU
  const mensagem = encodeURIComponent("Óla gostaria de mais informações, para marcar um agendamento. ");

  window.open(`https://wa.me/${numero}?text=${mensagem}`, "_blank");
}