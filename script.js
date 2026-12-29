// Atualiza automaticamente o ano do rodapé.
document.getElementById("year").textContent = new Date().getFullYear();

// Inicializa os ícones Lucide.
if (window.lucide) {
  window.lucide.createIcons();
}
