const listaJogos = document.getElementById("listaJogos");

function adicionarJogo() {
  const nome = document.getElementById("nome").value;
  const genero = document.getElementById("genero").value;
  const sinopse = document.getElementById("sinopse").value;
  const plataforma = document.getElementById("plataforma").value;

  if (nome === "" || genero === "" || sinopse === "" || plataforma === "") {
    alert("Preencha todos os campos!");
    return;
  }

  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
        <h2>${nome}</h2>
        <p><strong>Gênero:</strong> ${genero}</p>
        <p><strong>Sinopse:</strong> ${sinopse}</p>
        <p><strong>Plataforma:</strong> ${plataforma}</p>
    `;

  listaJogos.appendChild(card);

  document.getElementById("nome").value = "";
  document.getElementById("genero").value = "";
  document.getElementById("sinopse").value = "";
  document.getElementById("plataforma").value = "";
}
