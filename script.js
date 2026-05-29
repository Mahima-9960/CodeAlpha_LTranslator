async function translateText() {

    let inputText = document.getElementById("inputText").value.trim();

    let sourceLang = document.getElementById("sourceLang").value;

    let targetLang = document.getElementById("targetLang").value;

    let outputBox = document.getElementById("outputText");

    if(inputText === "") {

        alert("Please enter text");

        return;
    }

    outputBox.value = "Translating...";

    try {

        const response = await fetch(
            `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sourceLang}&tl=${targetLang}&dt=t&q=${encodeURIComponent(inputText)}`
        );

        const data = await response.json();

        outputBox.value = data[0][0][0];

    }

    catch(error) {

        outputBox.value = "Translation Failed";

        console.log(error);

    }
}
function copyText() {

    let text = document.getElementById("outputText");

    text.select();

    navigator.clipboard.writeText(text.value);

    alert("Copied!");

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

    if(targetLang === "hi") {

        speech.lang = "hi-IN";

    }

    else if(targetLang === "mr") {

        speech.lang = "mr-IN";

    }

    else if(targetLang === "fr") {

        speech.lang = "fr-FR";

    }

    else if(targetLang === "es") {

        speech.lang = "es-ES";

    }

    else {

        speech.lang = "en-US";

    }

    speech.rate = 1;

    speech.pitch = 1;

    window.speechSynthesis.speak(speech);

}

function clearText() {

    document.getElementById("inputText").value = "";

    document.getElementById("outputText").value = "";

}