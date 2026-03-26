document.querySelector('form').onsubmit = e => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem('elytra_users'))?.find(u => 
        u.email === e.target.email.value && 
        u.password === e.target.password.value
    );
    if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        location.href = 'P34.HTML';
    } else {
        alert('Identifiants incorrects');
    }
};