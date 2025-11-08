const myLibrary = [];

function Book(id, name, author, publishdate) {
  // the constructor...
  this.id = id;
  this.name = name;
  this.author = author;
  this.publishDate = publishdate;
  this.read = false;


}

Book.prototype.toggleRead = function () {
    this.read = !this.read;
}


//want to call it everytime a book is updated
 renderBooks= () =>{
  

    console.log("PRint")

    const tableBody = document.querySelector("#booksTable tbody")
    tableBody.innerHTML = "" //wiped everything clean


    myLibrary.forEach((item, index)=>{
        
        const row = document.createElement("tr")
         
        const idCell = document.createElement("td");
        idCell.textContent = item.id;
        row.appendChild(idCell);

        const nameCell = document.createElement("td");
        nameCell.textContent = item.name;
        row.appendChild(nameCell);

        const authorCell = document.createElement("td");
        authorCell.textContent = item.author;
        row.appendChild(authorCell);

        const publishDateCell = document.createElement("td");
        publishDateCell.textContent = item.publishDate;
        row.appendChild(publishDateCell)

        const readButton = document.createElement("button")
        readButton.textContent = item.read? "Read": "Not Read"
        const readCell = document.createElement("td");

        readButton.addEventListener("click", () => {
            item.toggleRead()
            renderBooks()
        })


        
        readCell.appendChild(readButton)
        row.appendChild(readCell)

          // Delete button cell
        const deleteCell = document.createElement("td");
        const deleteBtn = document.createElement("button");
        deleteBtn.innerHTML = "🗑️"; // Trashcan icon
        deleteBtn.title = "Delete book";
        deleteBtn.onclick = () => {
            myLibrary.splice(index, 1); // Remove the book from array
            renderBooks(); // Re-render table
        };
        deleteCell.appendChild(deleteBtn);
        row.appendChild(deleteCell);



        tableBody.appendChild(row)
    })
} 

displayForm = () =>{
    document.getElementById("form").style.visibility = "visible";
}

addBookFromForm =(event) => {

    event.preventDefault();

    console.log("I am working")
    let bookName = document.getElementById("bookname").value;
    let bookAuthor = document.getElementById("bookauthor").value;
    let bookDate = document.getElementById("publishdate").value;

    addBookToLibrary(crypto.randomUUID(), bookName, bookAuthor, bookDate, false)
    renderBooks()


    
}

//let b1 = new Book(crypto.randomUUID(), "Gone Girl", "Gilian Flynn", 2009)
function addBookToLibrary(id, name, author, publishdate, read) {
  // take params, create a book then store it in the array
  let b2 = new Book(id, name, author, publishdate, read)
  myLibrary.push(b2)

}


