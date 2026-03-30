function loadUsers() {
    const users = JSON.parse(localStorage.getItem('re_users')) || [];
    const list = document.getElementById('userList');
    document.getElementById('userCount').innerText = `Regisztrált alanyok: ${users.length}`;
    
    list.innerHTML = '';

    if (users.length === 0) {
        list.innerHTML = '<tr><td colspan="4" style="text-align:center;">AZ ADATBÁZIS ÜRES.</td></tr>';
    } else {
        users.forEach((user, index) => {

            const currentRole = user.role || 'Felhasználó';
            
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>
                    <select onchange="changeRole(${index}, this.value)" class="role-select">
                        <option value="Felhasználó" ${currentRole === 'Felhasználó' ? 'selected' : ''}>Felhasználó</option>
                        <option value="Admin" ${currentRole === 'Admin' ? 'selected' : ''}>Admin</option>
                    </select>
                </td>
                <td>
                    <button onclick="deleteUser(${index})" class="del-btn">TÖRLÉS</button>
                </td>
            `;
            list.appendChild(row);
        });
    }
}


function changeRole(index, newRole) {
    let users = JSON.parse(localStorage.getItem('re_users'));
    users[index].role = newRole;
    localStorage.setItem('re_users', JSON.stringify(users));
    console.log(`Alany #${index} jogosultsága módosítva: ${newRole}`);
}


function deleteUser(index) {
    if(confirm("BIZALMAS: Biztosan megsemmisíti az alany adatait?")) {
        let users = JSON.parse(localStorage.getItem('re_users'));
        users.splice(index, 1);
        localStorage.setItem('re_users', JSON.stringify(users));
        loadUsers();
    }
}

document.addEventListener('DOMContentLoaded', loadUsers);