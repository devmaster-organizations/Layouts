function includeHTML() {
  const elements = document.querySelectorAll('[include-html]');
  elements.forEach(el => {
    const file = el.getAttribute('include-html');
    fetch(file)
      .then(response => {
        if (!response.ok) throw new Error('Erro ao carregar ' + file);
        return response.text();
      })
      .then(data => {
        el.innerHTML = data;
        el.removeAttribute('include-html');
        includeHTML();
      })
      .catch(err => {
        el.innerHTML = '<span style="color:red">' + err.message + '</span>';
      });
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', includeHTML);
} else {
  includeHTML();
}
