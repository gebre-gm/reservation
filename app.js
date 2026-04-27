const form = document.getElementById('form');
const list = document.getElementById('list');

const API = '/reservations';

// load data
async function load() {
  const res = await fetch(API);
  const data = await res.json();

  list.innerHTML = '';

  data.forEach(r => {
    const li = document.createElement('li');
    li.textContent = `${r.name} - ${r.date}`;

    const btn = document.createElement('button');
    btn.textContent = 'X';
    btn.onclick = async () => {
      await fetch(`${API}/${r._id}`, { method: 'DELETE' });
      load();
    };

    li.appendChild(btn);
    list.appendChild(li);
  });
}

// submit form
form.onsubmit = async (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const date = document.getElementById('date').value;

  await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, date })
  });

  form.reset();
  load();
};

load();