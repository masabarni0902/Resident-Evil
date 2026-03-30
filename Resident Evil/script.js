function openModal(type) { document.getElementById(type + 'Modal').style.display = 'flex'; }
function closeModal(type) { document.getElementById(type + 'Modal').style.display = 'none'; }
function switchModal(from, to) { closeModal(from); openModal(to); }


document.getElementById('regForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const user = {
    name: document.getElementById('reg-name').value, 
    email: document.getElementById('reg-email').value,
    password: document.getElementById('reg-password').value,
    role: 'Felhasználó'
  };
  
  let users = JSON.parse(localStorage.getItem('re_users')) || [];
  users.push(user);
  localStorage.setItem('re_users', JSON.stringify(users));
  
  alert('Sikeres regisztráció! Most már bejelentkezhetsz a neveddel.');
  closeModal('register');
  this.reset();
});


document.getElementById('loginForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const inputName = document.getElementById('login-username').value;
  const inputPass = document.getElementById('login-password').value;
  
  // 1. Admin ellenőrzése
  if(inputName === "admin" && inputPass === "admin") {
    localStorage.setItem('currentUser', JSON.stringify({ name: 'Admin', role: 'Admin' }));
    window.location.href = "admin.html";
    return;
  }

  // 2. Felhasználók ellenőrzése
  const users = JSON.parse(localStorage.getItem('re_users')) || [];
  const foundUser = users.find(u => u.name === inputName && u.password === inputPass);

  if(foundUser) {
    // Elmentjük, ki van belépve
    localStorage.setItem('currentUser', JSON.stringify(foundUser));
    window.location.href = "user.html"; 
  } else {
    alert('Helytelen felhasználónév vagy jelszó!');
  }
});

window.onclick = e => { if(e.target.classList.contains('modal')) e.target.style.display = 'none'; };