function filterTools(category) {
  const sections = document.querySelectorAll('.tools-section');

  sections.forEach(section => {
    if (category === 'all') {
      section.style.display = 'block';
    }
    else if (section.dataset.category === category) {
      section.style.display = 'block';
    }
    else {
      section.style.display = 'none';
    }
  });
}
