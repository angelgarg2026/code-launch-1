const filters = document.querySelectorAll('.filter');
const projects = document.querySelectorAll('.project-card');
const copyButton = document.querySelector('#copy-email');
const toast = document.querySelector('.toast');

filters.forEach((filter) => {
  filter.addEventListener('click', () => {
    filters.forEach((item) => item.classList.remove('active'));
    filter.classList.add('active');
    const selected = filter.dataset.filter;
    projects.forEach((project) => {
      project.classList.toggle('hidden', selected !== 'all' && project.dataset.category !== selected);
    });
  });
});

copyButton.addEventListener('click', async () => {
  await navigator.clipboard.writeText('angel.garg@example.com');
  toast.classList.add('show');
  window.setTimeout(() => toast.classList.remove('show'), 2200);
});
