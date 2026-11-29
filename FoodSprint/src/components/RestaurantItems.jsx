
import { useState } from "react";
import { useLocation } from "react-router-dom";
import "./Rest.css";

function RestaurantItems() {

    const location = useLocation();

    // Get data from Home page
    const res = location.state?.restaurant;
    console.log(res);
    // Store received food items
    const [list, setList] = useState(
        Array.isArray(res) ? res : res?.items || []
    );

    const [cart, setCart] = useState({});
    const [category, setCategory] = useState("All");
    const [showSummary, setShowSummary] = useState(false);

    // Restaurant name
    const restaurantName = res?.name || "Restaurant";

    // Categories
    const categories = [
        "All",
        ...new Set(list.map(item => item.category))
    ];

    // Filter items
    const filteredItems = list.filter(item =>
        category === "All" || item.category === category
    );

    // Cart items
    const cartItems = list.filter(item => cart[item.id] > 0);

    // Total quantity
    const cartCount = cartItems.reduce(
        (sum, item) => sum + cart[item.id], 0
    );

    // Item total
    const itemTotal = cartItems.reduce(
        (sum, item) => sum + item.price * cart[item.id], 0
    );

    const deliveryFee = cartCount > 0 ? 30 : 0;
    const grandTotal = itemTotal + deliveryFee;

    // Update cart
    function updateCart(id, change) {
        setCart(previous => ({
            ...previous,
            [id]: Math.max(0, (previous[id] || 0) + change)
        }));
    }

    // Place order
    function placeOrder() {

        if (cartCount === 0) {
            alert("Please add items to your cart.");
            return;
        }

        alert("Your order has been placed successfully!");

        setCart({});
        setShowSummary(false);
    }

    if (!res) {
        return <h2>Restaurant data not found.</h2>;
    }

    // Order Summary
    if (showSummary) {
        return (
            <div className="menu-page">
                <div className="menu-container">

                    <header className="menu-navbar">
                        <h2>Food<span>Sprint</span> 🍔</h2>

                        <button
                            className="back-button"
                            onClick={() => setShowSummary(false)}
                        >
                            ← Back to Menu
                        </button>
                    </header>

                    <section className="summary-heading">
                        <h1>Order Summary</h1>
                        <p>Review your items before placing your order.</p>
                    </section>

                    <div className="restaurant-name">
                        <h3>Restaurant: {restaurantName}</h3>
                    </div>

                    {cartItems.length === 0 ? (
                        <div className="empty-cart">
                            <h2>Your cart is empty!</h2>
                            <button onClick={() => setShowSummary(false)}>
                                Explore Menu
                            </button>
                        </div>
                    ) : (
                        <>
                            <div className="summary-list">
                                {cartItems.map(item => (
                                    <div className="summary-item" key={item.id}>

                                        <div className="summary-info">
                                            <h3>{item.name}</h3>
                                            <p>₹{item.price} × {cart[item.id]}</p>
                                        </div>

                                        <div className="quantity-control">
                                            <button onClick={() => updateCart(item.id, -1)}>−</button>
                                            <span>{cart[item.id]}</span>
                                            <button onClick={() => updateCart(item.id, 1)}>+</button>
                                        </div>

                                        <strong>
                                            ₹{item.price * cart[item.id]}
                                        </strong>
                                    </div>
                                ))}
                            </div>

                            <div className="bill-details">
                                <h2>Bill Details</h2>

                                <div className="bill-row">
                                    <span>Item Total</span>
                                    <span>₹{itemTotal}</span>
                                </div>

                                <div className="bill-row">
                                    <span>Delivery Fee</span>
                                    <span>₹{deliveryFee}</span>
                                </div>

                                <div className="bill-row">
                                    <span>Total Items</span>
                                    <span>{cartCount}</span>
                                </div>

                                <hr />

                                <div className="bill-row grand-total">
                                    <strong>Grand Total</strong>
                                    <strong>₹{grandTotal}</strong>
                                </div>
                            </div>

                            <button className="place-order" onClick={placeOrder}>
                                Place Order • ₹{grandTotal}
                            </button>
                        </>
                    )}
                </div>
            </div>
        );
    }

    // Restaurant Menu
    return (
        <div className="menu-page">
            <div className="menu-container">

                <header className="menu-navbar">
                    <h2>Food<span>Sprint</span> 🍔</h2>
                </header>

                <section className="menu-heading">
                    <div>
                        <h2>{restaurantName} Menu</h2>
                        <p>Choose your favourite dishes.</p>
                    </div>

                    <span>{list.length} Items</span>
                </section>

                <div className="menu-categories">
                    {categories.map(c => (
                        <button
                            key={c}
                            className={category === c ? "selected" : ""}
                            onClick={() => setCategory(c)}
                        >
                            {c}
                        </button>
                    ))}
                </div>

                <div className="menu-items-grid">
                    {filteredItems.map(item => (
                        <div className="menu-item-card" key={item.id}>

                            <h3>{item.name}</h3>

                            <p>
                                {item.type === "Veg" ? "🟢 Veg" : "🔴 Non-Veg"}
                            </p>

                            <div className="item-bottom">
                                <strong>₹{item.price}</strong>

                                <div className="quantity-control">
                                    <button onClick={() => updateCart(item.id, -1)}>−</button>

                                    <span>{cart[item.id] || 0}</span>

                                    <button onClick={() => updateCart(item.id, 1)}>+</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {filteredItems.length === 0 && (
                    <p className="empty-menu">No items available.</p>
                )}

                {cartCount > 0 && (
                    <div className="cart-summary">
                        <div>
                            <strong>{cartCount} Items Added</strong>
                            <p>Total: ₹{itemTotal}</p>
                        </div>

                        <button onClick={() => setShowSummary(true)}>
                            View Cart →
                        </button>
                    </div>
                )}

            </div>
        </div>
    );
}

export default RestaurantItems;
