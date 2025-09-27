let arr1 = [
  ['un', 'per', 'incatenarli.'],
  ['Anello', 'trovarli,'],
  ['ghermirli', 'e'],
  ['gondor', 'mark'],
];

let arr2 = [
  [['trovarli,']],
  ['tu,', 'sciocchi'],
  ['tu,', 'sciocchi', ['padron', 'Sauron']],
  ['nel', ['fuggite', 'gandalf']],
  [['domarli,', 'passare'], 'buio']
];


// "Un Anello per domarli, un Anello per trovarli, un Anello per ghermirli e nel buio incatenarli.“

console.log(
    arr1[0][0],
    arr1[1][0],
    arr1[0][1],
    arr2[4][0][0],
    arr1[0][0],
    arr1[1][0],
    arr1[0][1],
    arr2[0][0][0],
    arr1[0][0],
    arr1[1][0],
    arr1[0][1],
    arr1[2][0],
    arr1[2][1],
    arr2[3][0],
    arr2[4][1],
    arr1[0][2]
);
