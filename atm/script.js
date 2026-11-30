document.querySelectorAll('.icon').forEach(icon => {
  icon.addEventListener('click', (e) => {
    e.preventDefault();
    alert(`You clicked on ${icon.title}`);
  });
});
