import { useEffect, useState } from "react";
import api from "../services/api";
import Loader from "../components/Loader";

export default function Sales() {
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/sales")
      .then(res => setSales(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  return (
    <>
      <h2 className="text-xl font-bold mb-4">Sales History</h2>

      <table className="w-full bg-white rounded shadow">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2">Date</th>
            <th>Total</th>
            <th>Profit</th>
          </tr>
        </thead>

        <tbody>
          {sales.map((sale) => (
            <tr key={sale._id} className="border-t">
              <td className="p-2">
                {new Date(sale.createdAt).toLocaleDateString()}
              </td>
              <td>₹{sale.totalAmount}</td>
              <td className="text-green-600">
                ₹{sale.profit}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
