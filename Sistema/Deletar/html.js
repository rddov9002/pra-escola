function Deletar (FlashCard, Id) { 
    const index = FlashCard.findIndex(FlashCard => FlashCard.id === Id)

if (index!== -1) {
    FlashCard.splice(index, 1)
}
}
export default Deletar