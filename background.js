const MAX_HISTORY_LENGTH = 50;

chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({ clipboardHistory: [] });
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "clipboard_copy") {
    chrome.storage.local.get({ clipboardHistory: [] }, (result) => {
      let history = result.clipboardHistory;
      if (history[0] !== message.text) { // avoid consecutive dups
        history.unshift(message.text);
        if (history.length > MAX_HISTORY_LENGTH) history = history.slice(0, MAX_HISTORY_LENGTH);
        chrome.storage.local.set({ clipboardHistory: history });
      }
    });
  }
});

// Listen for the command to open the popup
chrome.commands.onCommand.addListener((command) => {
  if (command === "open-clipboard-history") {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      chrome.action.openPopup();
    });
  }
});