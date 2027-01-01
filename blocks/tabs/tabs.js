
export default function decorate(block) {
    const rows = [...block.children];
  
    const tabList = document.createElement('div');
    tabList.className = 'tabs-list';
    tabList.setAttribute('role', 'tablist');
  
    const tabContent = document.createElement('div');
    tabContent.className = 'tabs-content';
  
    rows.forEach((row, index) => {
      const cells = [...row.children];
  
      const tabName = cells[0].textContent.trim();
      const content = cells[1];
  
      const button = document.createElement('button');
      button.className = 'tab-button';
      button.textContent = tabName;
      button.setAttribute('role', 'tab');
      button.setAttribute('aria-selected', String(index === 0));
  
      const panel = document.createElement('div');
      panel.className = 'tab-panel';
      panel.setAttribute('role', 'tabpanel');
      panel.append(...content.childNodes);
  
      if (index !== 0) {
        panel.hidden = true;
      }
  
      button.addEventListener('click', () => {
        tabList.querySelectorAll('.tab-button').forEach((tab) => {
          tab.setAttribute('aria-selected', 'false');
        });
  
        tabContent.querySelectorAll('.tab-panel').forEach((item) => {
          item.hidden = true;
        });
  
        button.setAttribute('aria-selected', 'true');
        panel.hidden = false;
      });
  
      tabList.append(button);
      tabContent.append(panel);
    });
  
    block.replaceChildren(tabList, tabContent);
  }