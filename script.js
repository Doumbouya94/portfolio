// Année auto (sécurisé si l'élément n'existe pas)
const y = document.getElementById('y');
if (y) y.textContent = new Date().getFullYear();

// Basculer le thème (toggle 'dark' sur <html>)
const themeToggle = document.getElementById('themeToggle');
if (themeToggle){
  themeToggle.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
  });
}

// Formulaire mailto (sans backend)
function handleMailto(e){
  e.preventDefault();
  const name = document.getElementById('name')?.value.trim() || '';
  const email = document.getElementById('email')?.value.trim() || '';
  const message = document.getElementById('message')?.value.trim() || '';

  const subject = encodeURIComponent(`Contact portfolio — ${name}`);
  const body = encodeURIComponent(`De: ${name} <${email}>\n\n${message}`);

  // email de réception ici
  const to = 'sidiki940917@gmail.com';

  window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  return false;
}
