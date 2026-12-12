const viewer = document.querySelector('#zoom');
const viewport = document.querySelector('#zoomBody');
for (const button of document.querySelectorAll('.plate-open')) {
  button.addEventListener('click', () => {
    const svg = button.querySelector('svg');
    viewer.setAttribute('aria-label', svg.getAttribute('aria-label'));
    viewport.replaceChildren(svg.cloneNode(true));
    viewer.showModal();
    viewport.scrollTo(0,0);
  });
}
viewer.querySelector('button').onclick = () => viewer.close();
viewer.onclose = () => viewport.replaceChildren();
viewer.onclick = e => { if (e.target === viewer) viewer.close(); };
