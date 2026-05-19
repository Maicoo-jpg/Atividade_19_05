// Carrega modulos necessarios:
const http = require('http');
const fs   = require('fs');

// Função para ler um arquivo e escrever no response:
function lerArquivo(response, nomeArquivo, contentType){
    fs.readFile(nomeArquivo, (erro, dados) => {
        if(erro){
            response.writeHead(500, {"Content-Type": "text/plain; charset=utf-8"})
            response.end("Erro ao abrir o arquivo: " + nomeArquivo);
            return;
        }

        response.writeHead(200, {"Content-Type": contentType});
        response.end(dados);
    });
}

//Criar servidor com a implementação de URL direto:
const servidor = http.createServer((request, response) => {
    //Trata as rotas URL (antigo parse):
    const rota = new URL(request.url, "http://localhost:3000").pathname;

    if(rota === "/"){
        lerArquivo(response, "apresentacao.html", "text/html; charset=utf-8");
    }
    else if(rota === "/quemsou"){
        lerArquivo(response, "quemsou.html", "text/html; charset=utf-8");
    }
    else if(rota === "/ofertas"){
        fs.readFile("ofertas.json", "utf-8", (erro, dados) => {

            if (erro) {
                response.end("Erro ao ler ofertas.json");
                return;
            }

            const ofertas = JSON.parse(dados);

            let cards = "";

            ofertas.forEach(oferta => {

                cards += `
                    <div style="border:1px solid #ccc; margin:10px; padding:10px; width:250px;">
                        <h2>${oferta.servico}</h2>
                        <p><strong>Detalhes:</strong> ${oferta.detalhes}</p>
                        <p><strong>Vagas:</strong> ${oferta.vagas}</p>
                    </div>
                `;
            });

            const html = `
            <html>
            <head>
                <meta charset="UTF-8">
                <title>Projeto Sus</title>
            </head>
            <body>

                <h1>Ofertas Serviços</h1>

                <div style="display:flex; flex-wrap:wrap;">
                    ${cards}
                </div>

                <a href="/">Voltar</a>

            </body>
            </html>
            `;

            response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
            response.end(html);
        });
    }
    else if(rota === "/novos"){
        fs.readFile("novos.json", "utf-8", (erro, dados) => {

            if (erro) {
                response.end("Erro ao ler novos.json");
                return;
            }

            const unidades = JSON.parse(dados);

            let htmlUnidades = "";

            unidades.forEach(unidade => {

                htmlUnidades += `
                    <div style="border:1px solid #ccc; margin:10px; padding:10px; width:300px;">

                        <img src="/imagens/${unidade.foto}" width="250">

                        <h2>${unidade.unidade}</h2>

                        <p>${unidade.descricao}</p>

                    </div>
                `;
            });

            const html = `
            <html>
            <head>
                <meta charset="UTF-8">
                <title>Projeto SUS</title>
            </head>
            <body>

                <h1> Unidades Novas </h1>

                <div style="display:flex; flex-wrap:wrap;">
                    ${htmlUnidades}
                </div>

                <a href="/">Voltar</a>

            </body>
            </html>
            `;

            response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
            response.end(html);
        });
    }
    else if(rota === "/seminovos"){
         fs.readFile("seminovos.json", "utf-8", (erro, dados) => {

            if (erro) {
                response.end("Erro ao ler seminovos.json");
                return;
            }

            const unis = JSON.parse(dados);

            let htmlUnis = "";

            unis.forEach(uni => {

                htmlUnis += `
                    <div style="border:1px solid #ccc; margin:10px; padding:10px; width:300px;">

                        <h2>${uni.unidade}</h2>

                        <p><strong>Tipo: </strong>${uni.tipo}</p>

                        <p><strong>Pontos positivos:</strong></p>
                        <ul>
                            <li>${uni.pontos_positivos}</li>
                        </ul>

                        <p><strong>Pontos negativos:</strong></p>
                        <ul>
                            <li>${uni.pontos_negativos}</li>
                        </ul>

                    </div>
                `;
            });

            const html = `
            <html>
            <head>
                <meta charset="UTF-8">
                <title>Seminovos</title>
            </head>
            <body>

                <h1>Veículos Seminovos</h1>

                <div style="display:flex; flex-wrap:wrap;">
                    ${htmlUnis}
                </div>

                <a href="/">Voltar</a>

            </body>
            </html>
            `;

            response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
            response.end(html);
        });
    }
    else if(rota === "/imagens/Uni_1.jpg"){
        lerArquivo(response, "imagens/Uni_1.jpg", "image/jpg");
    }
    else if(rota === "/imagens/Uni_2.jpg"){
        lerArquivo(response, "imagens/Uni_2.jpg", "image/jpg");
    }
    else if(rota === "/imagens/Uni_3.jpg"){
        lerArquivo(response, "imagens/Uni_3.jpg", "image/jpg");
    }
    else if(rota === "/imagens/Uni_4.jpg"){
        lerArquivo(response, "imagens/Uni_4.jpg", "image/jpg");
    }
    else if(rota === "/imagens/Uni_5.jpeg"){
        lerArquivo(response, "imagens/Uni_5.jpeg", "image/jpeg");
    }
    else if(rota === "/imagens/Uni_6.jpg"){
        lerArquivo(response, "imagens/Uni_6.jpg", "image/jpg");
    }
    else{
        response.writeHead(404, {"Content-Type": "text/plain; charset=utf-8"});
        response.end("Erro 404 - Rota não encontrada: " + rota); 
    }
})


// Cria e Configura o Servidor:
servidor.listen(6200, () =>{
    console.log("Servidor iniciado em http://localhost:6200")    
});
