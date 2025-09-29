document.addEventListener('copy', async (event) => {
  let text = document.getSelection()?.toString() || '';
  if (!text) return;

  chrome.runtime.sendMessage({ type: "clipboard_copy", text });
});