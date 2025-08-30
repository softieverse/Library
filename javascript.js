const myLibrary = [];
const libraryDiv = document.getElementById("library");
const newBookBtn = document.getElementById("newBookBtn");
const bookFormDialog = document.getElementById("bookFormDialog");
const bookForm = document.getElementById("bookForm");
const cancelBtn = document.getElementById("cancelBtn");

// Book constructor
function Book(title, author, pages, isRead) {
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.isRead = isRead;
}

// Toggle read status method
Book.prototype.toggleRead = function () {
  this.isRead = !this.isRead;
};

// Add book to library
function addBookToLibrary(book) {
  myLibrary.push(book);
  renderLibrary();
}

// Render all books
function renderLibrary() {
  libraryDiv.innerHTML = ""; // clear before re-rendering
  myLibrary.forEach((book) => {
    const card = document.createElement("div");
    card.classList.add("book-card");
    card.setAttribute("data-id", book.id);

    card.innerHTML = `
      <h3>${book.title}</h3>
      <p><strong>Author:</strong> ${book.author}</p>
      <p><strong>Pages:</strong> ${book.pages}</p>
      <p><strong>Status:</strong> ${book.isRead ? "Read ✅" : "Not Read ❌"}</p>
      <button class="toggle-btn">Toggle Read</button>
      <button class="remove-btn">Remove</button>
    `;

    // Remove button
    card.querySelector(".remove-btn").addEventListener("click", () => {
      removeBook(book.id);
    });

    // Toggle read button
    card.querySelector(".toggle-btn").addEventListener("click", () => {
      book.toggleRead();
      renderLibrary();
    });

    libraryDiv.appendChild(card);
  });
}

// Remove book
function removeBook(id) {
  const index = myLibrary.findIndex((book) => book.id === id);
  if (index !== -1) {
    myLibrary.splice(index, 1);
    renderLibrary();
  }
}

// Event listeners
newBookBtn.addEventListener("click", () => {
  bookFormDialog.showModal();
});

cancelBtn.addEventListener("click", (e) => {
  e.preventDefault();
  bookFormDialog.close();
});

bookForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const pages = document.getElementById("pages").value;
  const isRead = document.getElementById("isRead").checked;

  const newBook = new Book(title, author, pages, isRead);
  addBookToLibrary(newBook);

  bookForm.reset();
  bookFormDialog.close();
});
