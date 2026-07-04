<script>
const btn = document.getElementById("btnMais");
const extras = document.querySelectorAll(".extra");

btn.addEventListener("click", () => {
  extras.forEach(card => {
    card.classList.toggle("mostrar");
  });

  // troca o texto do botão
  if (btn.textContent === "Ver mais projetos") {
    btn.textContent = "Ver menos projetos";
  } else {
    btn.textContent = "Ver mais projetos";
  }
});
</script>