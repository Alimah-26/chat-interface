// Select elements (DOM selection)
const form = document.querySelector("#chatForm");
const input = document.querySelector("#messageInput");
const chatHistory = document.querySelector("#chatHistory");

// Listen for submit on the FORM (so Enter works too)
form.addEventListener("submit", (event) => {
  // Prevent page reload
  event.preventDefault();

    // Get the message text and validate
  const messageText = input.value.trim();
  if (messageText === "") return;

  // Create the bubble (a new div)
  const bubble = document.createElement("div");
  bubble.classList.add("message", "user-message");
  bubble.textContent = messageText;

  // Append to chat history
  chatHistory.appendChild(bubble);

  // Clear the input for next message
  input.value = "";
  input.focus();

  // Auto-scroll to the bottom
  chatHistory.scrollTop = chatHistory.scrollHeight;
});
