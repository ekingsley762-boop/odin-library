
const myLibrary = [];

function Book(title, author, pages, read, url) {
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
  this.url = url;

Book.prototype.toggleRead = function () {
  this.read = !this.read;
};

}

function addBookToLibrary(title, author, pages, read, url) {
  const book = new Book(title, author, pages, read, url);
  myLibrary.push(book);
}

function displayBooks() {
  const bookList = document.querySelector("#book-list");
  bookList.innerHTML = "";

  for (const book of myLibrary) {
    const card = document.createElement("div");
    card.classList.add("book-card");

    const title = document.createElement("h2");
    title.textContent = book.title;
    card.appendChild(title);

    const author = document.createElement("p");
    author.textContent = `Author: ${book.author}`;
    card.appendChild(author);

    const pages = document.createElement("p");
    pages.textContent = `Pages: ${book.pages}`;
    card.appendChild(pages);

    const status = document.createElement("p");
    status.textContent = book.read ? "Read" : "Not read yet";
    card.appendChild(status);

const toggleButton = document.createElement("button");
toggleButton.textContent = "Toggle Read";
toggleButton.type = "button";

toggleButton.addEventListener("click", function () {
  book.toggleRead();
  displayBooks();
});

card.appendChild(toggleButton);


    // Create one container for both buttons
    const buttonRow = document.createElement("div");
    buttonRow.classList.add("button-row");

    // Open Book button
    const openButton = document.createElement("button");
    openButton.textContent = "Open Book";
    openButton.type = "button";

    openButton.addEventListener("click", function () {
      window.open(book.url, "_blank", "noopener,noreferrer");
    });

    // Remove Book button
    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove Book";
    removeButton.type = "button";

    removeButton.addEventListener("click", function () {
      const bookIndex = myLibrary.findIndex(function (item) {
        return item.id === book.id;
      });

      if (bookIndex !== -1) {
        myLibrary.splice(bookIndex, 1);
      }

      displayBooks();
    });

    // Put BOTH buttons inside the same row
    buttonRow.appendChild(openButton);
    buttonRow.appendChild(removeButton);

    // Put the button row inside the card
    card.appendChild(buttonRow);

    // Put the card on the webpage
    bookList.appendChild(card);
  }
}

// Sample books
addBookToLibrary(
  "Things Fall Apart",
  "Chinua Achebe",
  209,
  true,
  "https://www.penguinrandomhouse.com/books/565351/things-fall-apart-by-chinua-achebe/"
);

addBookToLibrary(
  "Half of a Yellow Sun",
  "Chimamanda Ngozi Adichie",
  433,
  false,
  "https://www.penguinrandomhouse.com/books/879/half-of-a-yellow-sun-by-chinua-ngozi-adichie/9780307485779/"
);

// Display the sample books
displayBooks();

// New Book form
const newBookButton = document.querySelector("#new-book-btn");
const bookForm = document.querySelector("#book-form");


newBookButton.addEventListener("click", function (event) {
  event.stopPropagation();
  bookForm.hidden = !bookForm.hidden;
});

bookForm.addEventListener("click", function (event) {
  event.stopPropagation();
});

document.addEventListener("click", function () {
  bookForm.hidden = true;
});


bookForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const title = document.querySelector("#title").value.trim();
  const author = document.querySelector("#author").value.trim();
  const pages = Number(document.querySelector("#pages").value);
  const read = document.querySelector("#read").checked;
  const url = document.querySelector("#url").value.trim();

  addBookToLibrary(title, author, pages, read, url);

  displayBooks();

  bookForm.reset();
  bookForm.hidden = true;
});
