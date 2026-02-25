const players = [
    "Messi - Forward",
    "Ronaldo  - Forward",
    "Neymar - Forward",
    "De Bruyne - Midfielder",
    "Kante - Midfielder",
    "Van Dijk - Defender",
    "Alisson - Goalkeeper",
];
function filterPlayersByPosition(position,players){
    return players.filter(function(element){
        return element.includes(position);
    });
}
const result = filterPlayersByPosition("Midfielder",players);
console.log(result);
