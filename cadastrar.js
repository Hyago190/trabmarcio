// Na etapa 10, troque pelo link do seu backend na Vercel, sem barra no final.
const urlBackend = "http://localhost:3000"

const inputTitulo = document.getElementById("titulo")
const inputArtista = document.getElementById("artista")
const inputGenero = document.getElementById("genero")
const inputAno = document.getElementById("ano")
const inputDuracao = document.getElementById("duracao")

const botaoCadastrar = document.getElementById("botaoCadastrar")

async function cadastrarMusica() {
    if (
        inputTitulo.value.trim() === "" ||
        inputArtista.value.trim() === "" ||
        inputGenero.value.trim() === "" ||
        inputAno.value === "" ||
        inputDuracao.value === ""
    ) {
        alert("Preencha todos os campos!")
        return
    }

    const musica = {
        titulo: inputTitulo.value.trim(),
        artista: inputArtista.value.trim(),
        genero: inputGenero.value.trim(),
        ano: inputAno.valueAsNumber,
        duracao: inputDuracao.valueAsNumber
    }

    if (!Number.isInteger(musica.ano) || musica.ano <= 0 ||
        !Number.isInteger(musica.duracao) || musica.duracao <= 0) {
        alert("Ano e duração devem ser números inteiros positivos!")
        return
    }

    botaoCadastrar.disabled = true

    try {
        const resposta = await fetch(`${urlBackend}/cadastrar`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(musica)
        })

        const respostaTransformada = await resposta.json()
        alert(respostaTransformada.mensagem)

        if (resposta.ok) {
            window.location.href = "index.html"
        }
    } catch (error) {
        console.log(error)
        alert("Não foi possível salvar a música. Confira a conexão com o backend.")
    } finally {
        botaoCadastrar.disabled = false
    }
}

botaoCadastrar.addEventListener("click", cadastrarMusica)
