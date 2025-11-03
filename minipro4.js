const noteInput = document.getElementById("noteInput");
const addBtn = document.getElementById("addBtn");
const notesContainer = document.getElementById("notesContainer");

document.addEventListener("DOMContentLoaded", loadNotes);

addBtn.addEventListener("click", () => {
    const noteText = noteInput.value.trim();
    if (noteText !== "") {
        addNoteToDOM(noteText);
        saveNoteToLocalStorage(noteText);
        noteInput.value = ""; 
    }
});

function addNoteToDOM(noteText) {
    const noteDiv = document.createElement("div");
    noteDiv.classList.add("note");
    noteDiv.innerHTML = `
        <span>${noteText}</span>
        <button class="deleteBtn">Delete</button>
    `;

    noteDiv.querySelector(".deleteBtn").addEventListener("click", () => {
        deleteNoteFromLocalStorage(noteText);
        noteDiv.remove();
    });

    notesContainer.appendChild(noteDiv);
}

function saveNoteToLocalStorage(noteText) {
    let notes = JSON.parse(localStorage.getItem("notes")) || [];
    notes.push(noteText);
    localStorage.setItem("notes", JSON.stringify(notes));
}

function loadNotes() {
    const notes = JSON.parse(localStorage.getItem("notes")) || [];
    notes.forEach(note => addNoteToDOM(note));
}

function deleteNoteFromLocalStorage(noteText) {
    let notes = JSON.parse(localStorage.getItem("notes")) || [];
    notes = notes.filter(note => note !== noteText);
    localStorage.setItem("notes", JSON.stringify(notes));
}
