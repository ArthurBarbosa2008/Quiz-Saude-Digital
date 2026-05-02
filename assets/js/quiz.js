//variáveis mutáveis
let indicador = 0
let pontuacao = 0

//elementos da página
const jogo = document.getElementById('jogo');
const ordem = document.getElementById('ordem')
const pergunta = document.getElementById('pergunta')
const opcoes = document.querySelectorAll('.opção')
const correcao = document.getElementById('correção')
const cain = document.getElementById('cain')
const progresso = document.getElementById('progresso')
const botao_prosseguir = document.getElementById('botao-prosseguir')

const resultado = document.getElementById('resultado')
const pontuacao_final = document.getElementById('pontuação-final')
const avaliacao = document.getElementById('avaliação')
//lista de perguntas e respostas
const lista = [
    {
        ordem: "Pergunta 1",

        pergunta: "O que é a saúde digital?",

        opcoes: [   "A) É o estado de preservação dos nossos aparelhos eletrônicos", 
                    "B) É o uso da tecnologia para ajudar na saúde e bem-estar do povo", 
                    "C) É a nossa saúde física", 
                    "D) É a nossa saúde mental"
                ],

        correta: 1
    },
    {
        ordem: "Pergunta 2",

        pergunta: "Qual o tempo de tela médio no brasil?",

        opcoes: [   "A) 3 horas", 
                    "B) 5 horas", 
                    "C) 7 horas", 
                    "D) 9 horas"],

        correta: 3
    },
    {
        ordem: "Pergunta 3",

        pergunta: "O que ocorre quando ficamos muito tempo olhando para telas?",

        opcoes: [   "A) Alta disposição", 
                    "B) Visão cansada", 
                    "C) Câncer nos olhos", 
                    "D) Mais alegria"],

        correta: 1
    },
    {
        ordem: "Pergunta 4",

        pergunta: "Qual dessas consequência pode vir do excesso de uso de redes sociais?",

        opcoes: [   "A) Ansiedade", 
                    "B) Câncer", 
                    "C) Visão avançada", 
                    "D) Surdez"],

        correta: 0
    },
    {
        ordem: "Pergunta 5",

        pergunta: "O que devemos evitar ao usar celular e computador, para evitar dores na coluna?",

        opcoes: [   "A) Estar flutuando", 
                    "B) Estar em pé", 
                    "C) Estar com postura ruim", 
                    "D) Estar com fones de ouvido"],

        correta: 2
    },
    {
        ordem: "Pergunta 6",

        pergunta: "Como a tecnologia pode ajudar no nosso cuidado com a saúde?",

        opcoes: [   "A) Substituindo a função dos médicos formados", 
                    "B) Permitindo consultas a distância com médicos", 
                    "C) Imprimindo documentos", 
                    "D) Substituindo nossas relações sociais"],

        correta: 1
    },
    {
        ordem: "Pergunta 7",

        pergunta: "Diga em quais desses casos, a tecnologia está presente no nosso cuidado com a saúde?",

        opcoes: [   "A) Em lembretes para tomar água e remédios do cotidiano", 
                    "B) Em notificações de jogos para lazer no celular", 
                    "C) Em baterias de celulares e computadores", 
                    "D) Em caixas de som"],

        correta: 0
    },
    {
        ordem: "Pergunta 8",

        pergunta: "Como a internet pode contribuir para a saúde digital?",

        opcoes: [   "A) Veiculando vídeos de gatinhos", 
                    "B) Expondo nossos dados para o mundo", 
                    "C) Divulgando campanhas médicas", 
                    "D) Não tem como ela contribuir em nada"],

        correta: 2
    },
    {
        ordem: "Pergunta 9",

        pergunta: "Em qual dos seguintes casos a tecnologia auxilia pessoas com deficiência?",

        opcoes: [   "A) Facilitando a criação de carros para idosos", 
                    "B) Criando artes com IA", 
                    "C) Produzindo caixas de som para surdos", 
                    "D) Com leitores de tela para cegos"],

        correta: 3
    },
    {
        ordem: "Pergunta 10",

        pergunta: "O que é possível concluir sobre a tecnologia e a saúde após esse quiz?",

        opcoes: [   "A) O uso sábio da tecnologia é benéfico para a saúde mundial", 
                    "B) Não tem como ambas se relacionarem", 
                    "C) A tecnologia pode substituir todos os métodos de saúde tradicionais", 
                    "D) A saúde não precisa do apoio de ferramentas tecnológicas"],

        correta: 0
    },
]

//definindo o estado inicial dos elementos
ordem.textContent = lista[0].ordem
pergunta.textContent = lista[0].pergunta
progresso.textContent = "1/10"
botao_prosseguir.style.display = "none"
correcao.textContent = ""

opcoes.forEach(function(item, i){
    item.textContent = lista[0].opcoes[i];
    status = "inativo"
    //evento para verificar a alternativa marcada
    item.addEventListener('click', (evento) => {
        ordem.textContent = ""
        if (status === "marcado"){
            evento.preventDefault()
        } else{
            if (i == lista[indicador].correta){
                item.classList.add('correta')
                cain.src = "assets/images/cain-acerto.png"
                botao_prosseguir.style.display = "flex"
                status = "marcado"
                pontuacao++
            } else {
                item.classList.add('incorreta')
                cain.src = "assets/images/cain-erro.png"
                correcao.textContent = `Resposta: ${lista[indicador].opcoes[parseFloat(lista[indicador].correta)]}`
                botao_prosseguir.style.display = "flex"
                status = "marcado"
            }
        }
    })
})

//função para passar pergunta
function prosseguir(){
    if (indicador == 9){
        indicador++
        
        jogo.style.display = "none"
        resultado.style.display = "flex"

        pontuacao_final.textContent = `PONTUAÇÃO: ${pontuacao}/10`
        if (pontuacao > 7){
            avaliacao.textContent = "Pontuação perfeita, Parabéns!"
            avaliacao.style.backgroundColor = "green"
        } else if (pontuacao < 8 && pontuacao >= 4){
            avaliacao.textContent = "Pontuação mediana, Parabéns!"
            avaliacao.style.backgroundColor = "yellow"
        } else {
            avaliacao.textContent = "Pontuação baixa, não desista!"
            avaliacao.style.backgroundColor = "red"
        }
    } else{
        indicador++

        ordem.textContent = lista[indicador].ordem

        cain.src = "assets/images/cain-idle.png"

        pergunta.textContent = lista[indicador].pergunta

        opcoes.forEach(function(item, i){
            status = "inativo"
            item.textContent = lista[indicador].opcoes[i]
            item.classList.remove('correta', 'incorreta')
        })

        correcao.textContent = ""

        progresso.textContent = `${indicador + 1}/10`

        botao_prosseguir.style.display = "none"
    }
}
