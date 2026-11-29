
import { useState } from "react";
import "../css/Chatbot.css";

function ChatBot() {

    const [open, setOpen] = useState(false);
    const [message, setMessage] = useState("");

    const [messages, setMessages] = useState([
        {
            text: "Hello! 👋 Welcome to FoodSprint.",
            sender: "bot"
        },
        {
            text: "I'm your FoodSprint assistant. How can I help you today?",
            sender: "bot"
        }
    ]);

    const quickQuestions = [
        "How can I track my order?",
        "How long does delivery take?",
        "How can I cancel my order?",
        "What payment methods are available?"
    ];

    function getReply(question) {

        const q = question.toLowerCase();

        if (
            q.includes("hello") ||
            q.includes("hi") ||
            q.includes("hey")
        ) {
            return "Hello! 😊 Welcome to FoodSprint. What can I help you with?";
        }

        if (
            q.includes("track") ||
            q.includes("order status") ||
            q.includes("where is my order")
        ) {
            return "You can track your order by visiting My Orders page and clicking View Details. 🚚";
        }

        if (
            q.includes("delivery") ||
            q.includes("time") ||
            q.includes("how long")
        ) {
            return "Our estimated delivery time is 30-45 minutes. It may vary depending on your location and restaurant.";
        }

        if (
            q.includes("cancel") ||
            q.includes("cancellation")
        ) {
            return "You can request order cancellation from your My Orders page. Cancellation may depend on the order status.";
        }

        if (
            q.includes("payment") ||
            q.includes("pay") ||
            q.includes("cash") ||
            q.includes("upi")
        ) {
            return "FoodSprint supports payment options such as UPI, cards and Cash on Delivery, depending on availability.";
        }

        if (
            q.includes("refund") ||
            q.includes("money")
        ) {
            return "For refund-related questions, please contact FoodSprint support with your order ID.";
        }

        if (
            q.includes("address") ||
            q.includes("location")
        ) {
            return "You can manage your delivery addresses from the My Profile page under Saved Addresses. 📍";
        }

        if (
            q.includes("restaurant") ||
            q.includes("food") ||
            q.includes("menu")
        ) {
            return "You can explore restaurants and their menus on the FoodSprint home page. 🍕";
        }

        if (
            q.includes("thank")
        ) {
            return "You're welcome! ❤️ Happy ordering with FoodSprint.";
        }

        return "Sorry, I couldn't understand your question. Please ask me about orders, delivery, payments, cancellation or addresses.";
    }

    function sendMessage(text = message) {

        if (!text.trim()) return;

        const userMessage = {
            text: text,
            sender: "user"
        };

        setMessages(prev => [...prev, userMessage]);
        setMessage("");

        setTimeout(() => {

            const reply = {
                text: getReply(text),
                sender: "bot"
            };

            setMessages(prev => [...prev, reply]);

        }, 600);
    }

    function handleKeyDown(e) {
        if (e.key === "Enter") {
            sendMessage();
        }
    }

    return (
        <div className="chatbot-container">

            {/* CHAT ICON */}

            {!open && (
                <button
                    className="chatbot-icon"
                    onClick={() => setOpen(true)}
                >
                    💬
                    <span className="chat-notification"></span>
                </button>
            )}

            {/* CHAT WINDOW */}

            {open && (

                <div className="chat-window">

                    {/* HEADER */}

                    <div className="chat-header">

                        <div className="chat-header-info">

                            <div className="bot-avatar">
                                🤖
                            </div>

                            <div>
                                <h3>FoodSprint Assistant</h3>
                                <p>
                                    <span className="online-dot"></span>
                                    Online
                                </p>
                            </div>

                        </div>

                        <button
                            className="chat-close"
                            onClick={() => setOpen(false)}
                        >
                            ✕
                        </button>

                    </div>

                    {/* MESSAGES */}

                    <div className="chat-messages">

                        {messages.map((msg, index) => (

                            <div
                                key={index}
                                className={`message ${msg.sender}`}
                            >
                                {msg.text}
                            </div>

                        ))}

                        {/* QUICK QUESTIONS */}

                        {messages.length <= 2 && (

                            <div className="quick-questions">

                                <p>Quick Questions</p>

                                {quickQuestions.map((question, index) => (

                                    <button
                                        key={index}
                                        onClick={() => sendMessage(question)}
                                    >
                                        {question}
                                    </button>

                                ))}

                            </div>

                        )}

                    </div>

                    {/* INPUT */}

                    <div className="chat-input-area">

                        <input
                            type="text"
                            placeholder="Type your message..."
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            onKeyDown={handleKeyDown}
                        />

                        <button onClick={() => sendMessage()}>
                            ➤
                        </button>

                    </div>

                </div>

            )}

        </div>
    );
}

export default ChatBot;
