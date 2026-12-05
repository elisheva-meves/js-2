//חלק ב
let book={
price:80,
pages:650,
author:"יונה ספיר",
title:"גיבור מלחמה",

}

console.log('שם הספר:${book.title},');
inStock: true;
book.price=65;

// const book2 = {
//   title: "מבוך הבדולח",
//   author: "מיה קינן",
//   pages: 320,
//   price: 55
// };

function bookCard(b) {
  return `
    <div class="book-card">
      <h3>📘 ${b.title}</h3>
      <p>${b.author}</p>
      <p>${b.pages} עמודים</p>
      <p>💰 ${b.price} ש"ח</p>
    </div>
  `;
}

document.body.innerHTML = bookCard(book);

function createBook(title, author, pages, price = 50) {
  return {
    title,
    author,
    pages,
    price
  };
}


const book1 = createBook("מבוך הבדולח", "מיה קינן", 320, 55);
const book2 = createBook("גיבור מלחמה", "יונה ספיר", 223); // יקבל מחיר ברירת מחדל 50

document.body.innerHTML = `
  <div style="display: flex; gap: 16px; align-items: flex-start;">
    ${bookCard(book1)}
    ${bookCard(book2)}
  </div>
`;
function discount(b, percent) {
  b.price = b.price * (1 - percent / 100);
}

function addOne(n) {
  return n + 1;
}


function renderPage() {
  document.body.innerHTML = `
    <button onclick="giveDiscount()">הנחה 10% על הספר הראשון</button>
    <div style="display: flex; gap: 16px; align-items: flex-start; margin-top: 12px;">
      ${bookCard(book1)}
      ${bookCard(book2)}
    </div>
  `;
}

function giveDiscount() {
  discount(book1, 10);
  renderPage();
}

let x = 5;
console.log("לפני addOne:", x); // 5
x = addOne(x);
console.log("אחרי addOne:", x); // 6

renderPage();