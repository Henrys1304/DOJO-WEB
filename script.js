const selectMarcas = document.getElementById("marcas");
const listaModelos = document.getElementById("modelos");


async function carregarMarcas() {
  try {
    const resposta = await fetch("https://parallelum.com.br/fipe/api/v1/carros/marcas");
    const marcas = await resposta.json();

    selectMarcas.innerHTML = '<option value="">Selecione uma marca</option>';

    marcas.forEach(marca => {
      const option = document.createElement("option");
      option.value = marca.codigo;
      option.textContent = marca.nome;
      selectMarcas.appendChild(option);
    });

  } catch (erro) {
    alert("Erro ao carregar marcas!");
    console.error(erro);
  }
}


async function carregarModelos(codigoMarca) {
  try {
    const resposta = await fetch(`https://parallelum.com.br/fipe/api/v1/carros/marcas/${codigoMarca}/modelos`);
    const dados = await resposta.json();

    listaModelos.innerHTML = "";

    dados.modelos.forEach(modelo => {
      const li = document.createElement("li");
      li.textContent = modelo.nome;
      listaModelos.appendChild(li);
    });

  } catch (erro) {
    alert("Erro ao carregar modelos!");
    console.error(erro);
  }
}


selectMarcas.addEventListener("change", () => {
  const codigo = selectMarcas.value;

  if (codigo) {
    carregarModelos(codigo);
  } else {
    listaModelos.innerHTML = "";
  }
});


carregarMarcas();