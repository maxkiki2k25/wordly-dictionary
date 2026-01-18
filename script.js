// Get elements
const form = document.getElementById("search-form");
const input = document.getElementById("word-input");
const results = document.getElementById("results");

// Handle form submit
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const word = input.value.trim();

  if (word === "") {
    results.innerHTML =
      `<div class="error">⚠️ Please enter a word.</div>`;
    return;
  }

  searchWord(word);
});

// Fetch word from API
function searchWord(word) {
  results.innerHTML = "<p>Searching...</p>";

  fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
    .then((response) => {
      if (!response.ok) {
        throw new Error();
      }
      return response.json();
    })
    .then((data) => showResult(data[0]))
    .catch(() => {
      results.innerHTML =
        `<div class="error">⚠️ Word not found, try another.</div>`;
    });
}

// Display result
function showResult(data) {
  const meaning = data.meanings[0];
  const definition = meaning.definitions[0];

  const audio =
    data.phonetics &&
    data.phonetics.find(p => p.audio)?.audio;

  results.innerHTML = `
    <div class="result-card">
      <h2>${data.word}</h2>
      <p><strong>Part of Speech:</strong> ${meaning.partOfSpeech}</p>
      <p><strong>Definition:</strong> ${definition.definition}</p>
      <p><strong>Synonyms:</strong> ${
        definition.synonyms && definition.synonyms.length > 0
          ? definition.synonyms.join(", ")
          : "None"
      }</p>
      ${
        audio
          ? `<audio controls>
               <source src="${audio}" type="audio/mpeg">
             </audio>`
          : ""
      }
    </div>
  `;
}
