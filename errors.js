
// חלק ג - תיקון השגיאות
function add(a, b) {
  return a + b;
}
console.log("סכום:", add(2, 3)); // 5

function greeting(name) {
  return "שלום " + name;
}
console.log(greeting("דנה")); // שלום דנה

const player = { name: "דנה", points: 10 };
function addPoints(p, amount = 0) {
  p.points = p.points + amount;
}
addPoints(player, 5);
console.log(player.points); // 15

const double = x => x * 2;
console.log(double(5)); // 10

const quantity = "3";
console.log(Number(quantity) + 10); // 13