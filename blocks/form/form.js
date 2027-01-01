
export default function decorate(block) {
    const rows = [...block.children];
  
    const form = document.createElement('form');
    form.classList.add('contact-form');
  
    rows.forEach((row) => {
      const cells = [...row.children];
  
      const name = cells[0].textContent.trim();
      const type = cells[1].textContent.trim();
      const labelText = cells[2].textContent.trim();
  
      if (type === 'button') {
        const button = document.createElement('button');
        button.type = 'submit';
        button.textContent = labelText;
        form.append(button);
        return;
      }
  
      const label = document.createElement('label');
      label.textContent = labelText;
  
      const input = type === 'textarea'
        ? document.createElement('textarea')
        : document.createElement('input');
  
      if (type !== 'textarea') {
        input.type = type;
      }
  
      input.name = name;
      input.required = true;
  
      label.append(input);
      form.append(label);
    });
  
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      console.log(data);
      alert('Form submitted successfully!');
    });
  
    block.replaceChildren(form);
  }
  