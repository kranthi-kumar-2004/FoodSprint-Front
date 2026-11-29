
import { useState } from "react";
import "../css/Orders.css";

function Orders() {

    const [selectedOrder, setSelectedOrder] = useState(null);

    const orders = [
        {
            id: 101,
            restaurant: "Mehfil",
            image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=300",
            date: "28 Nov 2026",
            items: ["Chicken Biryani", "Chicken 65", "Coke"],
            total: 450,
            status: "Delivered"
        },
        {
            id: 102,
            restaurant: "Paradise",
            image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=300",
            date: "25 Nov 2026",
            items: ["Mutton Biryani", "Double Ka Meetha"],
            total: 520,
            status: "Delivered"
        },
        {
            id: 103,
            restaurant: "Pista House",
            image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=300",
            date: "29 Nov 2026",
            items: ["Chicken Mandi", "Soft Drink"],
            total: 380,
            status: "Preparing"
        },
        {
            id: 104,
            restaurant: "Domino's Pizza",
            image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300",
            date: "20 Nov 2026",
            items: ["Farmhouse Pizza", "Garlic Bread"],
            total: 350,
            status: "Cancelled"
        }
    ];

    return (
        <div className="orders-page">

            <div className="orders-container">

                <div className="orders-header">
                    <div>
                        <h2>My Orders</h2>
                        <p>Track and manage your food orders</p>
                    </div>

                    <span>{orders.length} Orders</span>
                </div>

                <div className="orders-list">

                    {orders.map((order) => (

                        <div className="order-card" key={order.id}>

                            <div className="order-top">

                                <div className="restaurant-info">

                                    <img
                                        src={order.image}
                                        alt={order.restaurant}
                                    />

                                    <div>
                                        <h3>{order.restaurant}</h3>
                                        <p>Order #{order.id}</p>
                                    </div>

                                </div>

                                <span className={`order-status ${order.status.toLowerCase()}`}>
                                    {order.status}
                                </span>

                            </div>

                            <div className="order-middle">

                                <p className="order-date">
                                    Ordered on {order.date}
                                </p>

                                <p className="order-items">
                                    {order.items.join(", ")}
                                </p>

                            </div>

                            <div className="order-bottom">

                                <h3>₹{order.total}</h3>

                                <div className="order-buttons">

                                    <button
                                        className="details-btn"
                                        onClick={() => setSelectedOrder(order)}
                                    >
                                        View Details
                                    </button>

                                    {order.status === "Delivered" && (
                                        <button className="reorder-btn">
                                            Reorder
                                        </button>
                                    )}

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

                {/* Order Details Popup */}

                {selectedOrder && (

                    <div className="order-overlay">

                        <div className="order-popup">

                            <button
                                className="close-popup"
                                onClick={() => setSelectedOrder(null)}
                            >
                                ✕
                            </button>

                            <h2>Order Details</h2>

                            <h3>{selectedOrder.restaurant}</h3>

                            <p>Order ID: #{selectedOrder.id}</p>
                            <p>Date: {selectedOrder.date}</p>
                            <p>Status: {selectedOrder.status}</p>

                            <hr />

                            <h3>Ordered Items</h3>

                            {selectedOrder.items.map((item, index) => (
                                <p key={index}>• {item}</p>
                            ))}

                            <hr />

                            <h3>Total Amount: ₹{selectedOrder.total}</h3>

                        </div>

                    </div>

                )}

            </div>

        </div>
    );
}

export default Orders;
