function Criar (Baralho, FlashCard){
//
let existe_Id = false
    for (let i = 0; i< Baralho.length; i++) {
    if (Baralho[i].Id === FlashCard.Id) {
        existe_Id = true
        break;
    }}
//
    if (existe_Id) {
        Baralho.log ("erro: isso ja existe, tente novamente");
        return false;
    }
// 
if (Baralho.length > 0) { let ultimo_Id = Baralho[Baralho.length - 1]
Baralho.Id = ultimo_Id.Id + 1} else {FlashCard.Id = 1}
//
Baralho.push(FlashCard)
return
}
export default Criar