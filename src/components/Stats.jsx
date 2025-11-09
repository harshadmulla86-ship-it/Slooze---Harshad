import React from "react";

const stats = [
  { label: "Active Restaurants", value: "250+" },
  { label: "Daily Orders", value: "5K+" },
  { label: "Satisfied Users", value: "20K+" },
];

const Stats = () => (
  <section className="py-16 bg-gradient-to-r from-cyan-400 to-blue-500 text-white">
    <div className="max-w-5xl mx-auto grid md:grid-cols-3 text-center gap-10">
      {stats.map((s, i) => (
        <div key={i}>
          <h3 className="text-4xl font-extrabold">{s.value}</h3>
          <p className="mt-2 text-lg">{s.label}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Stats;
