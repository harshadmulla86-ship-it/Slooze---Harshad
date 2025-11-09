import React, { useEffect, useState } from "react";

export default function Restaurants() {
  const [restaurants, setRestaurants] = useState([]);
  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [menu, setMenu] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/restaurants")
      .then((res) => res.json())
      .then(setRestaurants);
  }, []);

  const addRestaurant = async () => {
    const newRestaurant = {
      id: "",
      name,
      country,
      menu: menu.split(",").map((item) => {
        const [itemName, price] = item.trim().split("-");
        return { name: itemName.trim(), price: parseFloat(price) || 0 };
      }),
    };

    await fetch("http://127.0.0.1:8000/restaurants", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newRestaurant),
    });

    setName("");
    setCountry("");
    setMenu("");
    const updated = await fetch("http://127.0.0.1:8000/restaurants").then((res) =>
      res.json()
    );
    setRestaurants(updated);
  };

  const deleteRestaurant = async (id) => {
    await fetch(`http://127.0.0.1:8000/restaurants/${id}`, {
      method: "DELETE",
    });
    setRestaurants(restaurants.filter((r) => r.id !== id));
  };

  return (
    <section className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-black dark:text-white">
        Restaurants
      </h1>
      <p className="text-gray-700 dark:text-gray-300 mb-6">
        Browse top-rated restaurants and menus. Add or delete restaurants below.
      </p>

      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <input
          placeholder="Restaurant Name"
          className="border rounded p-2"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="Country"
          className="border rounded p-2"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
        />
        <input
          placeholder="Menu items (name - price)"
          className="border rounded p-2"
          value={menu}
          onChange={(e) => setMenu(e.target.value)}
        />
        <button
          onClick={addRestaurant}
          className="bg-cyan-500 text-white px-4 py-2 rounded hover:bg-cyan-600"
        >
          Add
        </button>
      </div>

      <div className="grid gap-6">
        {restaurants.map((r) => (
          <div key={r.id} className="border rounded-xl p-4 shadow">
            <h2 className="text-xl font-semibold">{r.name}</h2>
            <p className="text-gray-600">{r.country}</p>
            <ul className="mt-2">
              {r.menu.map((m, i) => (
                <li key={i}>
                  {m.name} - ₹{m.price}
                </li>
              ))}
            </ul>
            <div className="mt-4 flex gap-2">
              <button className="bg-cyan-400 text-white px-3 py-1 rounded">
                Place Order
              </button>
              <button
                onClick={() => deleteRestaurant(r.id)}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
