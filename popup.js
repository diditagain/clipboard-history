document.addEventListener('DOMContentLoaded', () => {
  chrome.storage.local.get({ clipboardHistory: [] }, (result) => {
    const ul = document.getElementById('history');
    result.clipboardHistory.forEach((item, idx) => {
      const li = document.createElement('li');
      li.textContent = item;
      li.style.cursor = 'pointer';
      li.onclick = () => {
        navigator.clipboard.writeText(item);
      };
      ul.appendChild(li);
    });
  });
});