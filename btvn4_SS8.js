const players = [
    "Messi - Forward - 25",
    "Ronaldo  - Forward - 30",
    "Neymar - Forward - 18",
    "De Bruyne - Midfielder - 8",
    "Kante - Midfielder - 2",
    "Van Dijk - Defender - 5",
    "Alisson - Goalkeeper - 0",
];
function getReversedNames(array) {
    let newArray = [];
    let name;
    for (let index in array) {
        name = array[index].split(" - ");
        newArray.push(name[0]);
    }
    newArray.reverse();
    console.log(newArray);
}
getReversedNames(players);