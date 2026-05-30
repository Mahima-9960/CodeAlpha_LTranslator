async function translateText() {

    let inputText = document.getElementById("inputText").value.trim();

    let sourceLang = document.getElementById("sourceLang").value;

    let targetLang = document.getElementById("targetLang").value;

    let outputBox = document.getElementById("outputText");

    let translateBtn = document.querySelector(".translate-btn");

    if(inputText === "") {

        alert("Please enter text");

        return;
    }

    if(sourceLang === targetLang) {

        alert("Source and target languages must be different");

        return;
    }

    outputBox.value = "Translating...";

    translateBtn.disabled = true;

    translateBtn.style.opacity = "0.6";

    try {

        const response = await fetch(
            `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sourceLang}&tl=${targetLang}&dt=t&q=${encodeURIComponent(inputText)}`
        );

        if(!response.ok) {
            throw new Error("Network response was not ok");
        }

        const data = await response.json();

        outputBox.value = data[0][0][0];

    }

    catch(error) {

        outputBox.value = "❌ Translation failed. Please try again.";

        console.error("Translation error:", error);

    }

    finally {

        translateBtn.disabled = false;

        translateBtn.style.opacity = "1";

    }
}
function copyText() {

    let text = document.getElementById("outputText");

    if(text.value === "") {

        alert("No translated text to copy");

        return;
    }

    navigator.clipboard.writeText(text.value).then(() => {

        const copyBtn = document.querySelector(".buttons button:first-child");

        const originalText = copyBtn.textContent;

        copyBtn.textContent = "✅ Copied!";

        setTimeout(() => {

            copyBtn.textContent = originalText;

        }, 2000);

    }).catch(() => {

        alert("Failed to copy text");

    });

}

function speakText() {

    let text = document.getElementById("outputText").value;

    if(text === "") {

        alert("No translated text found");

        return;
    }

    let speech = new SpeechSynthesisUtterance();

    speech.text = text;

    let targetLang = document.getElementById("targetLang").value;

    const langMap = {
        "hi": "hi-IN",
        "mr": "mr-IN",
        "fr": "fr-FR",
        "es": "es-ES",
        "de": "de-DE",
        "en": "en-US"
    };

    speech.lang = langMap[targetLang] || "en-US";

    speech.rate = 1;

    speech.pitch = 1;

    window.speechSynthesis.speak(speech);

}

function clearText() {

    document.getElementById("inputText").value = "";

    document.getElementById("outputText").value = "";

}

function swapLanguages() {

    let sourceLang = document.getElementById("sourceLang");

    let targetLang = document.getElementById("targetLang");

    let temp = sourceLang.value;

    sourceLang.value = targetLang.value;

    targetLang.value = temp;

}