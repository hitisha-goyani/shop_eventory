import { useEffect, useState } from "react";
import api from "../services/api";

export default function Products() {
  const [products, setProducts] = useState([]);

  // form state
  const [name, setName] = useState("");
  const [stock, setStock] = useState("");
  const [purchasePrice, setPurchasePrice] = useState("");
  const [sellingPrice, setSellingPrice] = useState("");
  const [editId, setEditId] = useState(null);

  // load products
  const loadProducts = async () => {
    const res = await api.get("/products");
    setProducts(res.data);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  // ADD or UPDATE product
  const handleSubmit = async () => {
    if (!name || !stock || !sellingPrice) {
      alert("Fill all required fields");
      return;
    }

    const data = {
      name,
      stock: Number(stock),
      purchasePrice: Number(purchasePrice),
      sellingPrice: Number(sellingPrice)
    };

    if (editId) {
      // UPDATE
      await api.put(`/products/${editId}`, data);
      setEditId(null);
    } else {
      // ADD
      await api.post("/products", data);
    }

    // reset form
    setName("");
    setStock("");
    setPurchasePrice("");
    setSellingPrice("");

    loadProducts();
  };

  // EDIT click
  const handleEdit = (product) => {
    setEditId(product._id);
    setName(product.name);
    setStock(product.stock);
    setPurchasePrice(product.purchasePrice);
    setSellingPrice(product.sellingPrice);
  };

  // DELETE click
  const handleDelete = async (id) => {
    if (window.confirm("Delete this product?")) {
      await api.delete(`/products/${id}`);
      loadProducts();
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Products</h2>

      {/* ADD / UPDATE FORM */}
      <div className="bg-white p-4 rounded shadow mb-6">
        <h3 className="font-semibold mb-3">
          {editId ? "Update Product" : "Add Product"}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <input
            className="border p-2 rounded"
            placeholder="Product name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            className="border p-2 rounded"
            placeholder="Stock"
            type="number"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
          />

          <input
            className="border p-2 rounded"
            placeholder="Purchase price"
            type="number"
            value={purchasePrice}
            onChange={(e) => setPurchasePrice(e.target.value)}
          />

          <input
            className="border p-2 rounded"
            placeholder="Selling price"
            type="number"
            value={sellingPrice}
            onChange={(e) => setSellingPrice(e.target.value)}
          />
        </div>

        <button
          onClick={handleSubmit}
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
        >
          {editId ? "Update" : "Add Product"}
        </button>
      </div>

      {/* PRODUCT TABLE */}
      <div className="bg-white rounded shadow">
        <table>
          <thead className="bg-gray-200">
            <tr>
              <th>Name</th>
              <th>Stock</th>
              <th>Purchase</th>
              <th>Sell</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {products.map((p) => (
              <tr key={p._id} className="border-t">
                <td>{p.name}</td>
                <td>{p.stock}</td>
                <td>₹{p.purchasePrice}</td>
                <td>₹{p.sellingPrice}</td>
                <td className="space-x-2">
                  <button
                    onClick={() => handleEdit(p)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(p._id)}
                    className="bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
