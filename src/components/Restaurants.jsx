import React, { useEffect, useState } from "react";
import axios from "axios";

function AddRestaurant({ onAdded }) {
  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [menu, setMenu] = useState("");

  const handleAdd = async () => {
    if (!name || !country || !menu) return alert("All fields are required");

    try {
      const menuParsed = menu.split(",").map((i) => ({
        item: i.trim(),
        price: Math.floor(Math.random() * 20) + 5,
      }));

      await axios.post("http://127.0.0.1:8000/restaurants/add", {
        name,
        country,
        menu: menuParsed,
      });

      setName("");
      setCountry("");
      setMenu("");
      onAdded();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.detail || "Failed to add restaurant");
    }
  };

  return (
    <div className="mb-6 flex flex-col md:flex-row gap-2 items-center">
      <input
        placeholder="Restaurant Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border p-2 rounded flex-1 dark:bg-gray-800 dark:text-white dark:border-gray-600"
      />
      <input
        placeholder="Country"
        value={country}
        onChange={(e) => setCountry(e.target.value)}
        className="border p-2 rounded flex-1 dark:bg-gray-800 dark:text-white dark:border-gray-600"
      />
      <input
        placeholder="Menu items, comma separated"
        value={menu}
        onChange={(e) => setMenu(e.target.value)}
        className="border p-2 rounded flex-1 dark:bg-gray-800 dark:text-white dark:border-gray-600"
      />
      <button
        onClick={handleAdd}
        className="bg-cyan-400 text-white px-4 py-2 rounded hover:bg-cyan-500 transition"
      >
        Add
      </button>
    </div>
  );
}

export default function RestaurantsPage() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchRestaurants = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://127.0.0.1:8000/restaurants/");
      setRestaurants(res.data);
    } catch (err) {
      console.error(err);
      setRestaurants([]);
    } finally {
      setLoading(false);
    }
  };

  const placeOrder = async (restaurant) => {
    try {
      const res = await axios.post("http://127.0.0.1:8000/orders/add", {
        restaurant_id: restaurant.id,
        items: restaurant.menu, // order all menu items
      });
      alert("Order placed! ID: " + res.data.order.id);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.detail || "Failed to place order");
    }
  };

  useEffect(() => {
    fetchRestaurants();
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-4 pt-8 pb-12">
      <h2 className="text-3xl font-bold mb-6 text-black dark:text-white">Restaurants</h2>
      <p className="text-gray-600 dark:text-gray-300 mb-4">
        Browse top-rated restaurants and menus. Add new restaurants below.
      </p>

      <AddRestaurant onAdded={fetchRestaurants} />

      {loading ? (
        <p className="text-gray-600 dark:text-gray-300">Loading restaurants...</p>
      ) : restaurants.length === 0 ? (
        <p className="text-gray-600 dark:text-gray-300">No restaurants found.</p>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {restaurants.map((r) => (
            <div
              key={r.id}
              className="p-6 bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-xl hover:scale-[1.02] transition-transform"
            >
              <h3 className="font-semibold text-cyan-500 dark:text-cyan-400">{r.name}</h3>
              <p className="text-gray-700 dark:text-gray-300 mt-1">{r.country}</p>
              <ul className="mt-2 text-gray-700 dark:text-gray-300">
                {r.menu.map((item, idx) => (
                  <li key={idx}>
                    {item.item} - ${item.price}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => placeOrder(r)}
                className="mt-2 bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
              >
                Place Order
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
