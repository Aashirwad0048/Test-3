import { useState, useRef, useEffect } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [focusCount, setFocusCount] = useState(0);

  const inputRef = useRef(null);          
  const previousMessage = useRef("");    
  const focusTracker = useRef(0);         

  useEffect(() => {
    previousMessage.current = message;
  }, [message]);

  const handleFocus = () => {
    focusTracker.current += 1;
    setFocusCount(focusTracker.current);
  };

  const handleSubmit = () => {
    if (message.trim() === "") return;

    setMessages((prev) => [...prev, message]);
    setMessage("");
  };

  const focusInput = () => {
    inputRef.current.focus();
  };

  return (
    <>
      <h1>Focus Tracker & Message History</h1>

      <div>
        <input
          ref={inputRef}
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onFocus={handleFocus}
          placeholder="Type a message..."
        />

        <button onClick={handleSubmit}>Submit</button>
        <button onClick={focusInput}>Focus Input</button>
      </div>

      <h3>Focus Count: {focusCount}</h3>

      <h3>Message: {previousMessage.current}</h3>

      <h3>history of messages:</h3>
      {messages.map((msg, index) => (
        <p key={index}>{msg}</p>
      ))}
    </>
  );
}

export default App;
