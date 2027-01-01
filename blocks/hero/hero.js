
export default function decorate(block) {
    const content = block.querySelector(':scope > div > div');
  
    if (!content) return;
  
    const title = content.querySelector('h1');
    const description = content.querySelector('p');
  
    if (title) {
      title.classList.add('hero-title');
    }
  
    if (description) {
      description.classList.add('hero-description');
    }
  }
  