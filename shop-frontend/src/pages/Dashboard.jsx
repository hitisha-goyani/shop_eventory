import { useEffect, useState } from "react";
import api from "../services/api";
import StatCard from "../components/StatCard";

export default function Dashboard() {
  const [stats, setStats] = useState({});

  useEffect(() => {
    api.get("/dashboard").then(res => setStats(res.data));
  }, []);

  return (
    <>
      <h2 className="text-2xl font-bold mb-6">Dashboard</h2>
      <div className="grid grid-cols-4 gap-4">
        <StatCard title="Products" value={stats.products} />
        <StatCard title="Low Stock" value={stats.lowStock} />
        <StatCard title="Revenue" value={`₹${stats.revenue}`} />
      </div>
    </>
  );
}
