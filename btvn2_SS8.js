const playerNames = [
    "Messi",
    "Ronaldo",
    "Neymar",
    "De Bruyne",
    "Kante",
    "Van Dijk",
    "Alisson",
];
function getUpperNames(array){
    const newNames = array.map(element => element.toUpperCase());
        return newNames;
}
getUpperNames(playerNames);