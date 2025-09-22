// Rolagem suave ao clicar nos links do menu
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    target.scrollIntoView({ behavior: "smooth" });
  });
});

// Exemplo de alerta ao clicar em "Detalhes"
document.querySelectorAll(".card button").forEach(btn => {
  btn.addEventListener("click", () => {
    alert("Mais detalhes em breve!");
  });
});
