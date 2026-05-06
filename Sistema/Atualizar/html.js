function Atualizar(Baralho, Id, novosFlashCards) {

    const index = Baralho.findIndex(Baralho => Baralho.id === Id)

    if (index === -1) {
        console.log("erro: não encontrado, refaça novamente")
        return
    }
    if(novosDados.Id) {
        let idEmUso = false
        for (let i = 0; i < Baralho.length; i++) {
            let baralhoAtual = Baralho[i]
            if (baralhoAtual.Id === novosFlashCards.Id && baralhoAtual.id !== Id){
            idEmUso = true
            break
            }
        }
        if (idEmUso) {
            console.log("erro: esse ja esta sendo usado atualmente")
        return
    }
 }
  Baralho[index].Id = novosFlashCards.nome || Baralho[index]
  Baralho[index].texto = novosFlashCards.email || Baralho[index]
  Baralho[index].resposta = novosFlashCards.nome || Baralho[index]
  Baralho[index].logica = novosFlashCards.email || Baralho[index]
  Baralho[index].IdBaralhos = novosFlashCards.nome || Baralho[index]

    if (novosFlashCards.titulo.length > 0) 
    {
    Baralho[index].titulo = novosFlashCards.titulo
    }
   return
}
export default Atualizar