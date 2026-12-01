// Na etapa 10, troque pelo link do seu backend na Vercel, sem barra no final.
const urlBackend = "http://localhost:3000"

const listaMusicas = document.getElementById("listaMusicas")

// Impede que os textos do banco sejam interpretados como HTML.
function escaparHTML(valor) {
    const elemento = document.createElement("span")
    elemento.textContent = valor
    return elemento.innerHTML
}

async function buscarMusicas() {
    try {
        const resposta = await fetch(urlBackend)
        const musicas = await resposta.json()

        if (!resposta.ok) {
            throw new Error(musicas.mensagem || "Erro ao listar as músicas.")
        }

        listaMusicas.innerHTML = ""

        if (musicas.length === 0) {
            listaMusicas.textContent = "Nenhuma música cadastrada."
        }

        musicas.forEach((musica) => {
            listaMusicas.innerHTML += `
                <article class="musica">
                    <h2>${escaparHTML(musica.titulo)}</h2>
                    <p class="artista">${escaparHTML(musica.artista)}</p>
                    <p class="detalhes">${escaparHTML(musica.genero)} | ${Number(musica.ano)} | ${Number(musica.duracao)} min</p>
                    <div class="acoes">
                        <a class="editar" href="editar.html?id=${Number(musica.id)}">Editar</a>
                        <button class="apagar" onclick="apagarMusica(${Number(musica.id)})">Apagar</button>
                    </div>
                </article>
            `
        })
    } catch (error) {
        console.log(error)
        listaMusicas.textContent = "Não foi possível carregar as músicas. Confira se o backend está online."
    }
}

async function apagarMusica(id) {
    const confirmou = confirm("Tem certeza que quer apagar essa música?")

    if (!confirmou) {
        return
    }

    try {
        const resposta = await fetch(`${urlBackend}/apagar/${id}`, {
            method: "DELETE"
        })

        const respostaTransformada = await resposta.json()
        alert(respostaTransformada.mensagem)

        if (resposta.ok) {
            window.location.reload()
        }
    } catch (error) {
        console.log(error)
        alert("Não foi possível apagar a música. Confira a conexão com o backend.")
    }
}

buscarMusicas()
