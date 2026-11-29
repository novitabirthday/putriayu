export function initSecrets(secrets) {
  const list = document.querySelector('#envelope-list');
  const paper = document.querySelector('#secret-message');
  secrets.forEach((secret, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'envelope';
    const icon = document.createElement('span'); icon.textContent = secret.icon || '✉';
    const title = document.createElement('strong'); title.textContent = secret.title;
    button.append(icon, title);
    button.addEventListener('click', () => {
      paper.classList.remove('hidden');
      paper.textContent = secret.message;
      list.querySelectorAll('.envelope').forEach(item => item.classList.remove('opened'));
      button.classList.add('opened');
    });
    list.append(button);
  });
}
