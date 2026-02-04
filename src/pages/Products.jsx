import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getProducts, addProduct, deleteProduct } from "../api";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    const res = await getProducts();
    setProducts(res);
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    await addProduct({
      name,
      quantity: Number(quantity),
    });
    setName("");
    setQuantity("");
    loadProducts();
  };

  const handleDelete = async (id) => {
    await deleteProduct(id);
    loadProducts();
  };

  return (
    <div className="container mt-4">
      <div className="card p-4 shadow">
        <h2>📦 Products</h2>
        <p className="text-muted">Add and manage your inventory</p>

        {/* Add Product Form */}
        <form onSubmit={handleAdd} className="row g-2 mb-3">
          <div className="col-md-6">
            <input
              className="form-control"
              placeholder="Product name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="col-md-4">
            <input
              type="number"
              className="form-control"
              placeholder="Quantity"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              required
            />
          </div>

          <div className="col-md-2">
            <button className="btn btn-success w-100">
              ➕ Add
            </button>
          </div>
        </form>

        {/* Product Table */}
        {products.length === 0 ? (
          <p className="text-muted">No products added yet</p>
        ) : (
          <table className="table table-bordered">
            <thead className="table-light">
              <tr>
                <th>Name</th>
                <th>Quantity</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {products.map((p) => (
                <tr key={p.id}>
                  <td>{p.name}</td>
                  <td>{p.quantity}</td>
                  <td>
                    <button
                      onClick={() => handleDelete(p.id)}
                      className="btn btn-sm btn-danger"
                    >
                      ❌ Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <Link to="/dashboard" className="btn btn-secondary mt-3">
          ⬅ Back Dashboard
        </Link>
      </div>
    </div>
  );
}
