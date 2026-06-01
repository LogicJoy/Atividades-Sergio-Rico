function buscaBinaria(array, alvo) {
    let inicio = 0
    let fim = array.length - 1;
    /*(Array): É a lista ordenada de dados onde a 
    busca será realizada. No exemplo, corresponde à array de números ordenados
    */
    /*alvo-(Target): É o valor exato que você está procurando dentro
     da lista. No exemplo dado, o alvo era o número
    */
    /*O .length é uma propriedade nativa do JavaScript usada para 
    saber o tamanho de um array ou de uma string:
    - Conta os elementos: Ele retorna a quantidade total de itens dentro do array.
    - Define o limite final: No código, arr.length - 1 serve para encontrar o índice do último elemento.
    */
    while (inicio <= fim) {
        //encontra o ponto médio
        let meio = Math.floor((inicio + fim) / 2);
        /*Math.floor(): É uma função nativa do JavaScript que arredonda
        um número decimal para baixo, transformando-o em um número inteiro
        */
        if (array[meio] === alvo) {
            return meio; //alvo encontrado, retorna o índice
        } else if (array[meio] < alvo) {
            inicio = meio + 1; //alvo está na metade direita
        } else {
            fim = meio - 1; // alvo esta na metade esquerda
        }
    }
    return -1; //Alvo não encontrado
}
//exemplo uso
const numeros = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31];
console.log(buscaBinaria(numeros, 30)); //Saída 5