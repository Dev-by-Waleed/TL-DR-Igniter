const inputText = document.getElementById("inputText")
const outputText = document.getElementById("outputText")
const clearBtn = document.getElementById("clearBtn")
const charCount = document.getElementById("charCount")
const copyBtn = document.getElementById("copyBtn")


// count updates with each char typed!
inputText.addEventListener("input", () => {
    charCount.textContent = inputText.value.length;
});
// clear input and count with clear btn!
clearBtn.addEventListener("click", () => {
    inputText.value = ""
})

// paragraph bullet and tweet thread!
const summaryFormat = document.getElementById("summaryFormat")

// 1 line, 2 line, 3 line!
const summaryLength = document.getElementById("summaryLength")

// temporarily saves Api key
const YOUR_GROQ_API_KEY = prompt("write your groq api key")

function generate() {
    copyBtn.addEventListener("click", () => {
        navigator.clipboard.writeText(outputText.textContent).then(() => {
            alert("Copied to clipboard!").catch(error => {
                alert("Failed to copy:", error)
            })
        })
    })
    let lengthInstruction = '';
    switch (summaryLength.value) {
        case "1": lengthInstruction = "20 words"; break;
        case "2": lengthInstruction = "70 words"; break;
        case "3": lengthInstruction = "150 words"; break;
        default: lengthInstruction = "a short summary";
    }

    console.log("Current Length Instruction:", lengthInstruction);
    console.log("Value from Dropdown:", summaryLength.value);

    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    myHeaders.append("Authorization", `Bearer ${YOUR_GROQ_API_KEY}`);
    const raw = JSON.stringify({
        "model": "llama-3.3-70b-versatile",
        "messages": [
            {
                "role": "system",
                "content": `You are a summary assistant. 
                            Format: ${summaryFormat.value}. 
                            Constraint: ${lengthInstruction} 
                            Rules: No chatty intro, no commentary, no emojis.`
            },
            {
                "role": "user",
                "content": `Summarize this text: ${inputText.value}`
            }
        ],
        "temperature": 0.5
    });

    const requestOptions = {
        method: "POST",
        headers: myHeaders,
        body: raw,
        redirect: "follow"
    };

    fetch("https://api.groq.com/openai/v1/chat/completions", requestOptions)
        .then((response) => response.json())
        .then((result) => {
            console.log(result)
            const text = result?.choices?.[0]?.message?.content ?? "No reply";
            outputText.textContent = text
        })
        .catch((error) => console.error("Error:", error));
}