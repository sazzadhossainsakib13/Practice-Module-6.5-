let friends = ["rahim", "karim", "abdul", "sadsd", "heroAlom"];

let longestName = friends[0];

for (let i = 1; i < friends.length; i++) {
  let curr = friends[i];

  if (curr.length > longestName.length) {
    longName = curr;
  }
}

console.log(longName); 