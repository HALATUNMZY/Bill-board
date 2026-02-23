const form = document.getElementById('notice-form');
const input = document.getElementById('note-input');
const board = document.getElementById('board');

//Load saved notices from localstorage on startup
let savedNotices = JSON.parse(localStorage.getItem("notices")) || [];
savedNotices.forEach(text => createNoteElement (text));

form.addEventListener('submit',(e) => {
    e.preventDefault();
    const text = input.value;

    createNoteElement(text);
    savedNotices.push(text);
    localStorage.setItem('notices', JSON.stringify(savedNotices));

    input.value = ''; // Clear input
});

function createNoteElement(text) {
    const card = document.createElement('div');
    card.className = 'notice-card';
    card.innerHTML = `<button class = "delete-btn" onclick = "removeNote(this, '${text}')">X</button> <p>${text}</p>`;
    board.appendChild(card);
}

function removeNote (btn, text) {
    btn.parentElement.remove();
    savedNotices = savedNotices.filter(n => n !== text);
    localStorage.setItem('notices', JSON.stringify(savedNotices));
}
