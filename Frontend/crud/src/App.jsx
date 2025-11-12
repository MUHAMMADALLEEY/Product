// src/App.jsx
import { useState, useEffect } from "react";

// set this to your backend port
// if your server listens on 3000 use http://localhost:3000
const API_URL = "http://localhost:3000/api/products";

export default function App() {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    stock: "",
    description: ""
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();

    // ensure numeric fields are numbers before sending
    const payload = {
      ...formData,
      price: Number(formData.price),
      stock: Number(formData.stock)
    };

    const method = editingId ? "PUT" : "POST";
    const url = editingId ? `${API_URL}/${editingId}` : API_URL;

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || "Request failed");
      }
      setFormData({ name: "", price: "", category: "", stock: "", description: "" });
      setEditingId(null);
      fetchProducts();
    } catch (err) {
      console.error("Error submitting form:", err);
      alert("Failed, check console for details");
    }
  }

  async function deleteProduct(id) {
    if (!window.confirm("Delete this product")) return;
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      fetchProducts();
    } catch (err) {
      console.error("Error deleting product:", err);
    }
  }

  function editProduct(p) {
    setEditingId(p._id);
    setFormData({
      name: p.name ?? "",
      price: p.price ?? "",
      category: p.category ?? "",
      stock: p.stock ?? "",
      description: p.description ?? ""
    });
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Products CRUD</h1>

      {/* Form */}
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          placeholder="Name"
          value={formData.name}
          required
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          style={styles.input}
        />
        <input
          type="number"
          placeholder="Price"
          value={formData.price}
          required
          min="0"
          step="0.01"
          onChange={(e) => setFormData({ ...formData, price: e.target.value })}
          style={styles.input}
        />
        <input
          type="text"
          placeholder="Category"
          value={formData.category}
          required
          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          style={styles.input}
        />
        <input
          type="number"
          placeholder="Stock"
          value={formData.stock}
          required
          min="0"
          step="1"
          onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
          style={styles.input}
        />
        <textarea
          placeholder="Description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          style={{ ...styles.input, height: 80, resize: "vertical" }}
        />
        <button type="submit" style={styles.button}>
          {editingId ? "Update Product" : "Add Product"}
        </button>
        {editingId && (
          <button
            type="button"
            onClick={() => {
              setEditingId(null);
              setFormData({ name: "", price: "", category: "", stock: "", description: "" });
            }}
            style={{ ...styles.button, background: "#6c757d" }}
          >
            Cancel Edit
          </button>
        )}
      </form>

      {/* List */}
      <div style={styles.listContainer}>
        {products.length ? (
          products.map((p) => (
            <div key={p._id} style={styles.card}>
              <p><strong>Name:</strong> {p.name}</p>
              <p><strong>Price:</strong> {p.price}</p>
              <p><strong>Category:</strong> {p.category}</p>
              <p><strong>Stock:</strong> {p.stock}</p>
              {p.description ? <p><strong>Description:</strong> {p.description}</p> : null}

              <div style={styles.actions}>
                <button onClick={() => editProduct(p)} style={styles.editBtn}>
                  Edit
                </button>
                <button onClick={() => deleteProduct(p._id)} style={styles.deleteBtn}>
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <p>No products found.</p>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: { maxWidth: "700px", margin: "40px auto", fontFamily: "Arial, sans-serif" },
  heading: { textAlign: "center" },
  form: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "20px" },
  input: { padding: "10px", borderRadius: "5px", border: "1px solid #ccc", gridColumn: "span 1" },
  button: { padding: "10px", border: "none", background: "#007bff", color: "white", borderRadius: "5px", cursor: "pointer" },
  listContainer: { display: "flex", flexDirection: "column", gap: "10px" },
  card: { background: "#f9f9f9", padding: "15px", borderRadius: "8px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" },
  actions: { display: "flex", gap: "10px", marginTop: "10px" },
  editBtn: { background: "#ffc107", border: "none", padding: "8px 12px", borderRadius: "5px", cursor: "pointer" },
  deleteBtn: { background: "#dc3545", border: "none", padding: "8px 12px", borderRadius: "5px", color: "white", cursor: "pointer" }
};
