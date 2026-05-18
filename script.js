let menu = true;
let resposta = 0;

while(menu == true) {
    resposta = Number(prompt("(1) inserir produto\n(2) Listar produtos\n(3) Sair"));
    switch (resposta) {
        case 1:
            alert("Voce escolheu adicionar um produto.")
            resposta = 0
            breack;
        case 2:
            alert("Voce escolheu listar os produtos.")
            resposta = 0
            breack;
        case 3:
            menu = false
            breack;
        default:
            alert("Voce não escolheu uma opção válida.")
            breack; 
        
    }
}