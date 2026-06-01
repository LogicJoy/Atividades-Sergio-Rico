//exemplo busca linear
function buscaLinear(arr, alvo) {
    for (let i = 0; i < arr.legth; i++) {
        //verefica se o elemento atual é o alvo
        if (arr[i] === alvo) {
            return i; //retorna o índice
        }
    }
    return -1; //retorna -1 se não encontrado
}

const lista = [10, 50, 30, 70, 80, 20];
console.log(buscaLinear(lista, 64)); //Saáda: 2
console.log(buscaLinear(lista, 14)); //Saída: -1