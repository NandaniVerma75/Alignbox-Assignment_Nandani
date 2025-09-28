async function fetchMessages() {
  const res = await fetch('/messages');
  const messages = await res.json();
  const chatBox = document.getElementById('chat-box');
  chatBox.innerHTML = '';
  messages.forEach(msg => {
    const div = document.createElement('div');
    div.textContent = msg.sender + ': ' + msg.message;
    chatBox.appendChild(div);
  });
}

async function sendMessage() {
  const input = document.getElementById('message');
  const message = input.value.trim();
  if (!message) return;

  await fetch('/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sender: 'Anonymous', message })
  });

  input.value = '';
  fetchMessages();
}

setInterval(fetchMessages, 2000);
window.onload = fetchMessages;