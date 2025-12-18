// 1. Selecionar os elementos de entrada (inputs)
const inputPesquisa = document.querySelector('input[placeholder="Pesquisar eventos.."]');
const selectCategoria = document.querySelector('.form-select');
const botaoPesquisar = document.querySelector('.btn-primary'); // O botão de lupa

// 2. Selecionar todos os cartões de eventos
const cards = document.querySelectorAll('.col');

// Função principal que filtra os eventos
function filtrarEventos() {
    const termoPesquisa = inputPesquisa.value.toLowerCase(); // Texto digitado (em minúsculo)
    const categoriaSelecionada = selectCategoria.value;      // Categoria escolhida

    cards.forEach(card => {
        // Pegar o título do evento dentro do card
        const titulo = card.querySelector('.card-title').innerText.toLowerCase();
        
        // Pegar a categoria (o texto dentro do badge)
        const categoriaCard = card.querySelector('.badge').innerText;

        // Lógica do Filtro:
        // Verifica se o título contém o que foi digitado
        const bateuOTitulo = titulo.includes(termoPesquisa);
        
        // Verifica se a categoria é a mesma ou se "Todas" está selecionada
        const bateuACategoria = (categoriaSelecionada === "Todas as Categorias") || (categoriaCard.includes(categoriaSelecionada));

        // Se os dois baterem, mostra o card, senão esconde
        if (bateuOTitulo && bateuACategoria) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

// 3. Adicionar "ouvidores" para reagir às mudanças em tempo real
inputPesquisa.addEventListener('keyup', filtrarEventos); // Filtra enquanto digita
selectCategoria.addEventListener('change', filtrarEventos); // Filtra ao mudar categoria
botaoPesquisar.addEventListener('click', (e) => {
    e.preventDefault(); // Impede a página de recarregar
    filtrarEventos();
});