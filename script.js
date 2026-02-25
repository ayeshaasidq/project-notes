let noteInput = document.getElementById("noteInput");
let notesContainer = document.getElementById("notesContainer");

let notes = JSON.parse(localStorage.getItem("notes")) || [];

showNotes();

function addNote() {

  let text = noteInput.value.trim();

  if (text === "") return;

  notes.push(text);

  localStorage.setItem("notes", JSON.stringify(notes));

  noteInput.value = "";

  showNotes();
}

function showNotes() {

  notesContainer.innerHTML = "";

  notes.forEach((note, index) => {

    let div = document.createElement("div");
    div.className = "note";

    div.innerHTML = `
      <span class="delete" onclick="deleteNote(${index})">✖</span>
      ${note}
    `;

    notesContainer.appendChild(div);
  });
}

function deleteNote(index) {

  notes.splice(index, 1);

  localStorage.setItem("notes", JSON.stringify(notes));

  showNotes();
}