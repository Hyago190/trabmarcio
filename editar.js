// Na etapa 10, troque pelo link do seu backend na Vercel, sem barra no final.
const urlBackend = "http://localhost:3000"

const parametros = new URLSearchParams(window.location.search)
const id = parametros.get("id")

const inputTitulo = document.getElementById("titulo")
const inputArtista = document.getElementById("artista")
const inputGenero = document.getElementById("genero")
const inputAno = document.getElementById("ano")
const inputDuracao = document.getElementById("duracao")

const botaoSalvar = document.getElementById("botaoSalvar")
botaoSalvar.disabled = true

async function buscarMusica() {
    if (!id || !Number.isInteger(Number(id)) || Number(id) <= 0) {
        alert("ID da música inválido.")
        window.location.href = "index.html"
        return
    }

    try {
        const resposta = await fetch(`${urlBackend}/musica/${id}`)
        const musica = await resposta.json()

        if (!resposta.ok) {
            alert(musica.mensagem || "Música não encontrada.")
            return
        }

        inputTitulo.value = musica.titulo
        inputArtista.value = musica.artista
        inputGenero.value = musica.genero
        inputAno.value = musica.ano
        inputDuracao.value = musica.duracao
        botaoSalvar.disabled = false
    } catch (error) {
        console.log(error)
        alert("Não foi possível buscar a música. Confira a conexão com o backend.")
    }
}

async function salvarAlteracoes() {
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

    botaoSalvar.disabled = true

    try {
        const resposta = await fetch(`${urlBackend}/editar/${id}`, {
            method: "PUT",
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
        botaoSalvar.disabled = false
    }
}

botaoSalvar.addEventListener("click", salvarAlteracoes)
buscarMusica()
