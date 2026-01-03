function analyzeDocument() {
    const text = document.getElementById("inputText").value;
    if (text.trim() === "") {
        alert("Please enter legal document text");
        return;
    }

    document.getElementById("output").classList.remove("hidden");

    // ===== Document Stats =====
    const words = text.match(/\b\w+\b/g) || [];
    const sentences = text.match(/[^.!?]+[.!?]+/g) || [];

    document.getElementById("stats").innerText =
        `Words: ${words.length} | Sentences: ${sentences.length}`;

    // ===== IPC Section Detection =====
    const ipcMatches = text.match(/section\s\d+/gi) || [];
    const ipcBox = document.getElementById("ipc");
    ipcBox.innerHTML = "";

    [...new Set(ipcMatches)].forEach(sec => {
        ipcBox.innerHTML += `<span class="tag">${sec}</span>`;
    });

    if (ipcMatches.length === 0) {
        ipcBox.innerText = "No IPC sections detected";
    }

    // ===== Keyword Extraction =====
    const stopWords = ["the","is","in","and","of","to","a","for","on","with","by","as"];
    const freq = {};

    words.forEach(word => {
        word = word.toLowerCase();
        if (!stopWords.includes(word)) {
            freq[word] = (freq[word] || 0) + 1;
        }
    });

    const topKeywords = Object.keys(freq)
        .sort((a,b) => freq[b] - freq[a])
        .slice(0,8);

    const keyBox = document.getElementById("keywords");
    keyBox.innerHTML = "";
    topKeywords.forEach(k => {
        keyBox.innerHTML += `<span class="tag">${k}</span>`;
    });

    // ===== Summary =====
    const sentenceScores = sentences.map(s => {
        let score = 0;
        const sw = s.toLowerCase().match(/\b\w+\b/g) || [];
        sw.forEach(w => score += freq[w] || 0);
        return { s, score };
    });

    sentenceScores.sort((a,b) => b.score - a.score);

    document.getElementById("summary").innerText =
        sentenceScores.slice(0,3).map(x => x.s).join(" ");
}
