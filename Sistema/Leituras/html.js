function Leitorar (FlashCard) {
    if (Criar.FlashCard === 0) {console.log("nada criado")
return}

 FlashCard.forEach (FlashCard => {

    console.log('\n Id: ${FlashCard.id}'),
    console.log('${FlashCard.texto}'),
    console.log('${FlashCard.pergunta}'),
    console.log('${FlashCard.resposta}'),
    console.log('${FlashCard.logica')
    console.log('\n IdBaralhos: ${FlashCard.idBaralhos')
 })
}
export default Leitorar