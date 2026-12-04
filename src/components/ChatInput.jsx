import { useState } from 'react'
import { Chatbot } from 'supersimpledev';
import './ChatInput.css';

export function ChatInput({ chatMessages, setChatMessages }) {
  const [inputText, setInputText] = useState('')
  const [loading, setLoading] = useState(false)

  function saveInputText(event) {
    setInputText(event.target.value);
  }

  async function sendMessage() {
    if (loading || inputText === '') {
      return
    }

    setLoading(true)
    setInputText('');

    const newChatMessages = [
      ...chatMessages,
      {
        message: inputText,
        sender: 'user',
        id: crypto.randomUUID()
      }
    ];

    setChatMessages([...newChatMessages, {
      message: 'Loading...',
      sender: 'robot',
      id: crypto.randomUUID()
    }])

    const response = await Chatbot.getResponseAsync(inputText);
    setChatMessages([
      ...newChatMessages,
      {
        message: response,
        sender: 'robot',
        id: crypto.randomUUID()
      }
    ]);

    setLoading(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter'){
      sendMessage()
    }
    if (e.key === 'Escape'){
      setInputText('')
    }
  }
 
  return (
    <div className="chat-input-container">
      <input
        placeholder="Send a message to Chatbot"
        size="30"
        onChange={saveInputText}
        onKeyDown={handleKeyDown}
        value={inputText}
        className="chat-input"
      />
      <button
        onClick={sendMessage}
        className="send-button"
      >Send</button>
    </div>
  );
}