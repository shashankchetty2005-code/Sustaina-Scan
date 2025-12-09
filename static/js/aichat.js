const input = document.getElementById("chatInput");
const sendBtn = document.getElementById("sendBtn");
const chatWindow = document.getElementById("chatWindow");

sendBtn.addEventListener("click", sendMessage);

// Press Enter to send
input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") sendMessage();
});

function sendMessage() {
    const text = input.value.trim();
    if (!text) return;

    addMessage(text, "user");
    input.value = "";

    // Fake AI reply (replace later with Flask API)
    setTimeout(() => {
        addMessage(getAIReply(text), "ai");
    }, 500);
}

// Add new message bubble
function addMessage(text, type) {
    const bubble = document.createElement("div");
    bubble.classList.add("chat-bubble", type);
    bubble.textContent = text;
    chatWindow.appendChild(bubble);

    // Scroll to bottom
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

// Temporary AI mock logic
function getAIReply(msg) {
    return (
        "Here's what I found about your query: \"" +
        msg +
        "\".\n" +
        "Tip: Reduce, reuse, and recycle whenever possible!"
    );
}
