function checkPassword() {
    const password = document.getElementById('passwordInput').value;
    const correctPassword = 'Mahmoud Darwish';
    const imageContainer = document.getElementById('imageContainer');
    const message = document.getElementById('message');

    if (password === correctPassword) {
        imageContainer.classList.remove('hidden');
        message.textContent = '';
    } else {
        imageContainer.classList.add('hidden');
        message.textContent = 'Incorrect password. Please try again.';
    }
}