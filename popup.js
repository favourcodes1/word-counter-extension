document.getElementById("analyzeBtn").addEventListener("click", async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: () => {
      const selection = window.getSelection().toString();
      const text = selection || document.body.innerText || "";

      const words = text.trim().split(/\s+/).filter(Boolean);
      const characters = text.replace(/\s/g, "").length;

      const readingTimeMinutes = Math.ceil(words.length / 200);

      return {
        words: words.length,
        characters,
        readingTime: `${readingTimeMinutes} min`
      };
    }
  }, (results) => {
    const data = results[0].result;
    document.getElementById("words").innerText = data.words;
    document.getElementById("chars").innerText = data.characters;
    document.getElementById("time").innerText = data.readingTime;
  });
});
