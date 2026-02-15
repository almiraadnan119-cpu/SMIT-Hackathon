// Role selector toggle
const roleButtons = document.querySelectorAll('.role-btn');

roleButtons.forEach(button => {
    button.addEventListener('click', () => {
        roleButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
    });
});

// Form submission
const form = document.querySelector('form');
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const role = document.querySelector('.role-btn.active').textContent;
    
    console.log('Login attempt:', { email, role });
    alert(`Login as ${role} with email: ${email}`);
});
