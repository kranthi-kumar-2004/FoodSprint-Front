import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import "../css/Home.css";

function Home() {

  const [list, setList] = useState([]);

  const [search, setSearch] = useState("");

  const [veg, setVeg] = useState(false);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const navigate = useNavigate();


  // FETCH RESTAURANTS FROM SPRING BOOT API

  useEffect(() => {

    const controller = new AbortController();

    async function fetchRestaurants() {

      try {

        setLoading(true);
        setError("");

        const response = await fetch(
          "https://foodsprint.kranthidev.space/api/restaurants/all",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Unable to fetch restaurants");
        }

        const data = await response.json();

        setList(Array.isArray(data) ? data : []);

      } catch (error) {

        if (error.name !== "AbortError") {

          console.error("Restaurant API Error:", error);

          setError("Unable to load restaurants. Please try again.");

        }

      } finally {

        if (!controller.signal.aborted) {
          setLoading(false);
        }

      }

    }

    fetchRestaurants();

    return () => controller.abort();

  }, []);


  // SEARCH AND VEG FILTER

  const filteredRestaurants = list.filter((rest) => {

    const matchSearch = rest.name
      ?.toLowerCase()
      .includes(search.toLowerCase());

    const matchVeg = !veg || rest.type === "Veg";

    return matchSearch && matchVeg;

  });


  // OPEN RESTAURANT MENU

  function openRestaurant(rest) {

    navigate("/restaurant", {

      state: {
        restaurant: rest.menuItems
      }

    });

  }


  return (

    <div className="food-app">

      <div className="main-container">


        {/* FOOD CATEGORIES */}

        <section className="categories-section">

          <div className="section-heading">

            <div>

              <h2>Explore Categories</h2>

              <p>What are you craving today?</p>

            </div>

          </div>


          <div className="category-grid">

            <div className="category-card">

              <div className="category-icon">🍛</div>

              <h3>Biryani</h3>

            </div>

            <div className="category-card">

              <div className="category-icon">🍕</div>

              <h3>Pizza</h3>

            </div>

            <div className="category-card">

              <div className="category-icon">🍔</div>

              <h3>Burgers</h3>

            </div>

            <div className="category-card">

              <div className="category-icon">🥗</div>

              <h3>Healthy</h3>

            </div>

            <div className="category-card">

              <div className="category-icon">🥞</div>

              <h3>Breakfast</h3>

            </div>

            <div className="category-card">

              <div className="category-icon">🍜</div>

              <h3>Chinese</h3>

            </div>

          </div>

        </section>



        {/* RESTAURANTS */}

        <section className="restaurants-section">

          <div className="section-heading">

            <div>

              <h2>Popular Restaurants</h2>

              <p>Discover the best restaurants near you.</p>

            </div>

            <span className="restaurant-count">

              {list.length} Restaurants

            </span>

          </div>


          <div className="restaurant-grid">


            {/* LOADING */}

            {loading && (

              <div className="empty-result">

                <h3>Loading restaurants...</h3>

              </div>

            )}


            {/* ERROR */}

            {!loading && error && (

              <div className="empty-result">

                <h3>{error}</h3>

                <button onClick={() => window.location.reload()}>

                  Try Again

                </button>

              </div>

            )}


            {/* RESTAURANT DATA FROM API */}

            {!loading && !error && filteredRestaurants.length > 0 && (

              filteredRestaurants.map((rest) => (

                <div

                  className="restaurant-card"

                  key={rest.id}

                  onClick={() => openRestaurant(rest)}

                >

                  <div className="restaurant-image">

                    <img

                      src={rest.imageUrl}

                      alt={rest.name}

                    />

                    <span className="rating">

                      ⭐ {rest.rating}

                    </span>

                    <span className="food-type">

                      {rest.type === "Veg"
                        ? "🟢 Veg"
                        : "🔴 Non-Veg"}

                    </span>

                  </div>


                  <div className="restaurant-info">

                    <h3>{rest.name}</h3>

                    <p className="delivery-time">

                      ⏱ {rest.deliveryTime}

                    </p>

                    <div className="restaurant-bottom">

                      <span>Starting from</span>

                      <strong>₹{rest.minimumOrder}</strong>

                    </div>

                  </div>

                </div>

              ))

            )}


            {/* EMPTY RESULT */}

            {!loading && !error && filteredRestaurants.length === 0 && (

              <div className="empty-result">

                <h3>No restaurants found 😕</h3>

                <p>Try searching with another name.</p>

              </div>

            )}

          </div>

        </section>

      </div>

    </div>

  );

}

export default Home;