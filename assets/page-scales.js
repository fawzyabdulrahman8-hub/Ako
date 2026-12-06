/* PAGE CONTENT SIZES — edit only these six numbers, then refresh.
   1.00 = original size; 0.85 = 15% smaller; 1.15 = 15% larger.
   Each setting affects only its page's content, never page decorations.
*/
const PAGE_CONTENT_SCALE = {
  lock:     1.00, // PIN page
  gifts:    0.75, // Gift selection
  flowers:  0.85, // Flowers
  playlist: 0.75, // Playlist
  letter:   0.75, // Envelope and revealed letter
  secret:   1.00, // Hidden surprise
};

(() => {
  const decoration = '.corner,.gift-lace,.gift-floral,.gift-paper,.gift-petals';
  for (const page of document.querySelectorAll('.page')) {
    const content = document.createElement('div');
    content.className = 'page-content';
    for (const child of [...page.children]) {
      if (child.id !== 'letterMute' && !child.matches(decoration)) content.append(child);
    }
    page.append(content);
    const scale = PAGE_CONTENT_SCALE[page.id];
    if (!Number.isFinite(scale) || scale <= 0) {
      console.warn(`Invalid content scale for ${page.id}; using 1.00.`);
    }
    // Element-local zoom participates in layout, unlike transform:scale.
    // Auto width reflows inside the page, and height grows with its content.
    content.style.zoom = Number.isFinite(scale) && scale > 0 ? scale : 1;
  }
})();
