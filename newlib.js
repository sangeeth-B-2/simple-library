const popup = document.getElementById('popup');
const openBtn = document.getElementById('openPopup');
const closeBtn = document.getElementById('closePopup');
const addBtn = document.getElementById('addNewCard');
const shelf = document.getElementById('shelf');



openBtn.onclick = () => popup.classList.add('active');
closeBtn.onclick = () => popup.classList.remove('active');


addBtn.onclick = () => {
const title = document.getElementById('title').value.trim();
const author = document.getElementById('author').value.trim();
const pages = document.getElementById('pages').value.trim();
const isRead = document.getElementById('read').checked;


if (!title || !author || !pages) return alert('Fill all fields');


const book = document.createElement('div');
book.className = 'book';
book.innerHTML = `
<h3>${title}</h3>
<h4>${author}</h4>
<p>${pages} pages</p>
<span class="status">${isRead ? '✅ Read' : '📖 Not read'}</span>
`;


shelf.appendChild(book);
function pastelColor() {
    const r = Math.floor((Math.random() * 127) + 127);
    const g = Math.floor((Math.random() * 127) + 127);
    const b = Math.floor((Math.random() * 127) + 127);
    return `rgb(${r}, ${g}, ${b})`;
  }
  book.style.backgroundColor = pastelColor();
  

popup.classList.remove('active');


document.getElementById('title').value = '';
document.getElementById('author').value = '';
document.getElementById('pages').value = '';
document.getElementById('read').checked = false;
};