
export default function decorate(block) {
    const rows = [...block.children];
  
    rows.forEach((row) => {
      const cells = [...row.children];
  
      const question = cells[0];
      const answer = cells[1];
  
      const button = document.createElement('button');
      button.className = 'accordion-button';
      button.textContent = question.textContent.trim();
      button.setAttribute('aria-expanded', 'false');
  
      const content = document.createElement('div');
      content.className = 'accordion-content';
      content.append(...answer.childNodes);
  
      button.addEventListener('click', () => {
        const isOpen = button.getAttribute('aria-expanded') === 'true';
  
        button.setAttribute('aria-expanded', String(!isOpen));
        content.hidden = isOpen;
      });
  
      row.replaceChildren(button, content);
      content.hidden = true;
    });
  }