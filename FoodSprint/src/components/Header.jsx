import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../css/Header.css";

function Header() {
  const [location, setLocation] = useState("Detecting location...");
  const [locationStatus, setLocationStatus] = useState("loading");
  const [showProfile, setShowProfile] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [veg, setVeg] = useState(false);
  const profileRef = useRef(null);
  const navigate = useNavigate();

  

  useEffect(() => {
    if (!navigator.geolocation) {
      setLocation("Location unavailable");
      setLocationStatus("error");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}&accept-language=en`
          );

          if (!response.ok) {
            throw new Error("Location lookup failed");
          }

          const data = await response.json();
          const address = data.address || {};

          const area =
            address.suburb ||
            address.neighbourhood ||
            address.residential ||
            address.city_district ||
            address.town ||
            address.city ||
            address.village ||
            "Location detected";

          const city =
            address.city ||
            address.town ||
            address.county ||
            "";

          setLocation(
            city && city.toLowerCase() !== area.toLowerCase()
              ? `${area}, ${city}`
              : area
          );

          setLocationStatus("success");

        } catch (error) {
          console.error("Location error:", error);
          setLocation("Location detected");
          setLocationStatus("error");
        }
      },

      () => {
        setLocation("Enable location permission");
        setLocationStatus("error");
      },

      {
        enableHighAccuracy: false,
        timeout: 10000,
        maximumAge: 300000,
      }
    );
  }, []);

  // =================================
  // CART COUNT
  // =================================

  useEffect(() => {
    function updateCartCount() {
      try {
        const cart = JSON.parse(
          localStorage.getItem("foodsprint-cart") || "[]"
        );

        const total = Array.isArray(cart)
          ? cart.reduce(
              (sum, item) => sum + Number(item.quantity || 0),
              0
            )
          : 0;

        setCartCount(total);

      } catch (error) {
        console.error("Cart error:", error);
        setCartCount(0);
      }
    }

    updateCartCount();

    window.addEventListener("storage", updateCartCount);
    window.addEventListener("cartUpdated", updateCartCount);

    return () => {
      window.removeEventListener("storage", updateCartCount);
      window.removeEventListener("cartUpdated", updateCartCount);
    };
  }, []);

  // =================================
  // CLOSE PROFILE DROPDOWN
  // =================================

  useEffect(() => {
    function handleOutsideClick(event) {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setShowProfile(false);
      }
    }

    function handleEscape(event) {
      if (event.key === "Escape") {
        setShowProfile(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // =================================
  // PROFILE ACTIONS
  // =================================

  function handleProfileAction(action) {
    setShowProfile(false);

    if (action === "My Profile") {
      navigate("/profile");
    } else if (action === "Past Orders") {
      navigate("/orders");
    } else if (action === "My Addresses") {
      navigate("/addresses");
    } else if (action === "Settings") {
      navigate("/settings");
    } else if (action === "Help & Support") {
      navigate("/support");
    } else if (action === "Logout") {
      alert("Connect your logout API here.");
    }
  }

  return (
    <header className="main-header">

      <nav className="navbar">

        {/* BRAND */}

        <Link to="/" className="brand-link">

          <div className="brand">

            <h2>
              FoodSprint<span className="brand-icon">🍔</span>
            </h2>

            <p>GOOD FOOD. GOOD MOOD.</p>

          </div>

        </Link>

        {/* LOCATION */}

        <div className="nav-location">

          <div className="location-icon">
            📍
          </div>

          <div className="location-text">

            <small>
              <span className={`location-status ${locationStatus}`} />
              DELIVER TO
            </small>

            <strong title={location}>
              {location}
            </strong>

          </div>

          <span className="location-arrow">⌄</span>

        </div>

        <div className="search-area">

              <div className="search-input">

                <span>🔍</span>

                <input
                  type="text"
                  placeholder="Search food or restaurants..."
                  
                />

              </div>
        </div>

        {/* RIGHT ACTIONS */}

        <div className="header-actions">

          {/* CART */}

          <div className="veg-control">

                <span>🟢 Veg Only</span>

                <button

                  className={`toggle ${veg ? "active" : ""}`}

                  onClick={() => setVeg(!veg)}

                  aria-label="Toggle veg only"

                  aria-pressed={veg}

                >

                  <span></span>

                </button>

              </div>

          {/* PROFILE */}

          <div className="profile-container" ref={profileRef}>

            <button
              type="button"
              className={`profile-button ${
                showProfile ? "profile-active" : ""
              }`}
              onClick={() => setShowProfile((prev) => !prev)}
              aria-label="Toggle profile menu"
              aria-expanded={showProfile}
            >

              <img
                src="https://i.pravatar.cc/100?img=12"
                alt="Profile"
              />

              <span className="profile-arrow">
                {showProfile ? "⌃" : "⌄"}
              </span>

            </button>

            {showProfile && (

              <div className="profile-dropdown">

                {/* USER DETAILS */}

                <div className="profile-details">

                  <img
                    src="https://i.pravatar.cc/100?img=12"
                    alt="User"
                  />

                  <div>
                    <h3>Prabhas</h3>
                    <p>prabhas@gmail.com</p>
                  </div>

                </div>

                <div className="dropdown-divider" />

                {/* MENU */}

                <button onClick={() => handleProfileAction("My Profile")}>
                  <span>👤</span>
                  My Profile
                </button>

                <button onClick={() => handleProfileAction("Past Orders")}>
                  <span>📦</span>
                  My Orders
                </button>

                <button onClick={() => handleProfileAction("My Addresses")}>
                  <span>📍</span>
                  Saved Addresses
                </button>

                <button onClick={() => handleProfileAction("Settings")}>
                  <span>⚙️</span>
                  Settings
                </button>

                <button onClick={() => handleProfileAction("Help & Support")}>
                  <span>❓</span>
                  Help & Support
                </button>

                <div className="dropdown-divider" />

                <button
                  className="logout"
                  onClick={() => handleProfileAction("Logout")}
                >
                  <span>🚪</span>
                  Logout
                </button>

              </div>

            )}

          </div>

        </div>

      </nav>

    </header>
  );
}

export default Header;