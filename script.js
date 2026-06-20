// Armazena o estado global do ID exibido na tela
let idAtual = 1;

// Elementos capturados do DOM para manipulação
const imgFoto = document.getElementById('foto-perfil');
const txtId = document.getElementById('txt-id');
const txtNome = document.getElementById('info-nome');
const txtCargo = document.getElementById('info-cargo');
const txtDepto = document.getElementById('info-depto');
const txtEmail = document.getElementById('info-email');

const campoBusca = document.getElementById('input-busca');
const btnAnterior = document.getElementById('btn-anterior');
const btnProximo = document.getElementById('btn-proximo');

// Função principal que orquestra a busca cruzada nas duas APIs
async function carregarPerfilCompleto(idAlvo) {
    try {
        txtNome.textContent = "Buscando dados...";
        
        // Passo 1: Buscar dados textuais e gênero do funcionário
        const respostaDados = await fetch(`https://dummyjson.com/users/${idAlvo}`);
        
        if (!respostaDados.ok) {
            throw new Error('Funcionário não localizado');
        }
        
        const funcionario = await respostaDados.json();
        
        // Extrai as variáveis necessárias do retorno da API 1
        const nomeCompleto = `${funcionario.firstName} ${funcionario.lastName}`;
        const cargo = funcionario.company?.title || 'Não Informado';
        const departamento = funcionario.company?.department || 'Geral';
        const email = funcionario.email;
        const generoOriginal = funcionario.gender; // 'male' ou 'female'

        // Passo 2: Fazer a chamada filtrada por gênero na Random User API para a foto
        const respostaFoto = await fetch(`https://randomuser.me/api/?gender=${generoOriginal}`);
        const dadosFoto = await respostaFoto.json();
        const urlFotoAltaDefinicao = dadosFoto.results[0].picture.large;

        // Passo 3: Atualizar todos os elementos visuais do Card de uma vez só
        idAtual = idAlvo; // Sincroniza o estado do ID global
        
        txtId.textContent = `ID: ${idAtual}`;
        txtNome.textContent = nomeCompleto;
        txtCargo.textContent = `Cargo: ${cargo}`;
        txtDepto.textContent = `Depto: ${departamento}`;
        txtEmail.textContent = email;
        imgFoto.src = urlFotoAltaDefinicao;
        
        // Limpa o campo de busca para a próxima consulta
        campoBusca.value = '';

    } catch (erro) {
        console.error('Falha na operação:', erro);
        alert('Erro ao buscar o ID informado. Verifique e tente novamente.');
        txtNome.textContent = "Erro ao carregar dados";
    }
}

// Configuração dos gatilhos de eventos dos botões e teclado

btnProximo.addEventListener('click', () => {
    const proximoId = idAtual + 1;
    carregarPerfilCompleto(proximoId);
});

btnAnterior.addEventListener('click', () => {
    if (idAtual > 1) {
        const idAnterior = idAtual - 1;
        carregarPerfilCompleto(idAnterior);
    } else {
        alert('O ID mínimo aceitável é o ID 1.');
    }
});

campoBusca.addEventListener('keydown', (evento) => {
    if (evento.key === 'Enter') {
        const valorDigitado = parseInt(campoBusca.value);
        
        if (valorDigitado && valorDigitado >= 1) {
            carregarPerfilCompleto(valorDigitado);
        } else {
            alert('Por favor, digite um número de ID válido (maior que zero).');
        }
    }
});

// Inicialização automática do sistema com o ID 1 assim que a página renderizar
window.addEventListener('DOMContentLoaded', () => {
    carregarPerfilCompleto(1);
});