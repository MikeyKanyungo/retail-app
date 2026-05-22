import { useState, useEffect } from "react";

// ─── Google Fonts ─────────────────────────────────────────────────────────────
const GF = () => <link href="https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800;900&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet" />;

// ─── Helper: API calls ───────────────────────────────────────────────────────
const API_BASE = "http://localhost:5000/api";

const api = {
  async get(endpoint) {
    const res = await fetch(`${API_BASE}${endpoint}`);
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  },
  async post(endpoint, data) {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  },
  async put(endpoint, data) {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  },
  async delete(endpoint) {
    const res = await fetch(`${API_BASE}${endpoint}`, { method: "DELETE" });
    if (!res.ok) throw new Error(await res.text());
    return true;
  },
};

// ─── UI Primitives (Buttons, Badges, Modals, etc.) ───────────────────────────
const C = {
  bg: "#f0f4f8",
  surface: "#ffffff",
  navy: "#0d1b2a",
  green: "#16a34a",
  greenLight: "#f0fdf4",
  greenBorder: "#bbf7d0",
  red: "#dc2626",
  amber: "#d97706",
  blue: "#2563eb",
  muted: "#64748b",
  subtle: "#94a3b8",
  border: "#e2e8f0",
  rowHover: "#f8fafc",
};

const MONO = { fontFamily: "'DM Mono', monospace" };
const SYNE = { fontFamily: "'Syne', sans-serif" };

const inp = {
  width: "100%",
  padding: "9px 12px",
  borderRadius: 8,
  border: `1.5px solid ${C.border}`,
  fontSize: 13,
  fontFamily: "inherit",
  outline: "none",
  boxSizing: "border-box",
  background: "#f8fafc",
  color: C.navy,
};

function Btn({ children, variant = "primary", size = "md", onClick, style = {} }) {
  const base = {
    border: "none",
    cursor: "pointer",
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700,
    borderRadius: 9,
    transition: "opacity .15s",
  };
  const variants = {
    primary: { background: C.green, color: "#fff" },
    danger: { background: C.red, color: "#fff" },
    ghost: { background: "transparent", color: C.muted, border: `1.5px solid ${C.border}` },
    soft: { background: C.greenLight, color: C.green },
  };
  const sizes = { sm: { padding: "4px 11px", fontSize: 12 }, md: { padding: "9px 18px", fontSize: 13 } };
  return (
    <button onClick={onClick} style={{ ...base, ...variants[variant], ...sizes[size], ...style }}>
      {children}
    </button>
  );
}

function Badge({ children, color = "gray" }) {
  const map = {
    green: "background:#d1fae5;color:#065f46",
    red: "background:#fee2e2;color:#991b1b",
    amber: "background:#fef3c7;color:#92400e",
    blue: "background:#dbeafe;color:#1e40af",
    gray: "background:#f1f5f9;color:#374151",
  };
  const style = Object.fromEntries((map[color] || map.gray).split(";").map((s) => s.split(":")));
  return (
    <span style={{ ...style, ...MONO, padding: "2px 9px", borderRadius: 99, fontSize: 11, fontWeight: 700 }}>
      {children}
    </span>
  );
}

function Modal({ title, onClose, children, width = 460 }) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(13,27,42,.6)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 999,
        backdropFilter: "blur(4px)",
      }}
    >
      <div
        style={{
          background: C.surface,
          borderRadius: 16,
          width: `min(95vw,${width}px)`,
          maxHeight: "90vh",
          overflow: "auto",
          boxShadow: "0 30px 70px rgba(0,0,0,.3)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 24px 0" }}>
          <h3 style={{ margin: 0, fontSize: 16, fontWeight: 800, color: C.navy, ...SYNE }}>{title}</h3>
          <button
            onClick={onClose}
            style={{
              background: "#f1f5f9",
              border: "none",
              borderRadius: 8,
              width: 30,
              height: 30,
              cursor: "pointer",
              fontSize: 17,
              color: C.muted,
            }}
          >
            ×
          </button>
        </div>
        <div style={{ padding: "20px 24px 24px" }}>{children}</div>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div style={{ marginBottom: 13 }}>
      <label
        style={{
          display: "block",
          fontSize: 11,
          fontWeight: 700,
          color: C.muted,
          marginBottom: 5,
          textTransform: "uppercase",
          letterSpacing: ".07em",
          ...MONO,
        }}
      >
        {label}
      </label>
      {children}
    </div>
  );
}

function Grid2({ children }) {
  return <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>{children}</div>;
}

function Grid3({ children }) {
  return <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>{children}</div>;
}

function THead({ cols }) {
  return (
    <thead>
      <tr style={{ background: C.rowHover }}>
        {cols.map((c) => (
          <th
            key={c}
            style={{
              padding: "10px 14px",
              textAlign: "left",
              fontWeight: 700,
              color: C.muted,
              fontSize: 10,
              textTransform: "uppercase",
              letterSpacing: ".08em",
              ...MONO,
              borderBottom: `1.5px solid ${C.border}`,
              whiteSpace: "nowrap",
            }}
          >
            {c}
          </th>
        ))}
      </tr>
    </thead>
  );
}

function TD({ children, mono, bold, muted, green }) {
  return (
    <td
      style={{
        padding: "10px 14px",
        ...(mono ? MONO : {}),
        fontWeight: bold ? 700 : 400,
        color: green ? C.green : muted ? C.subtle : C.navy,
        fontSize: 13,
        borderBottom: `1px solid ${C.rowHover}`,
      }}
    >
      {children}
    </td>
  );
}

const PAYMENT_METHODS = ["Cash", "Card", "Mobile Money", "Bank Transfer"];
const CATEGORIES = ["Grains", "Oils", "Dairy", "Bakery", "Canned", "Beverages", "Snacks", "Cleaning", "Other"];

// ─── Modals (unchanged from your original) ────────────────────────────────────
function SupplierModal({ initial, onSave, onClose }) {
  const blank = { SupplierName: "", ContactPerson: "", Phone: "", Email: "", Address: "" };
  const [f, setF] = useState(initial || blank);
  const s = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }));
  return (
    <Modal title={initial ? "Edit Supplier" : "Add Supplier"} onClose={onClose}>
      <Field label="Supplier Name *">
        <input style={inp} value={f.SupplierName} onChange={s("SupplierName")} placeholder="e.g. FreshFarm Suppliers" />
      </Field>
      <Grid2>
        <Field label="Contact Person">
          <input style={inp} value={f.ContactPerson} onChange={s("ContactPerson")} />
        </Field>
        <Field label="Phone">
          <input style={inp} value={f.Phone} onChange={s("Phone")} placeholder="09XX-XXX-XXX" />
        </Field>
      </Grid2>
      <Field label="Email (unique)">
        <input style={inp} type="email" value={f.Email} onChange={s("Email")} />
      </Field>
      <Field label="Address">
        <input style={inp} value={f.Address} onChange={s("Address")} />
      </Field>
      <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
        <Btn
          onClick={() => {
            if (!f.SupplierName) return;
            onSave(f);
            onClose();
          }}
        >
          Save Supplier
        </Btn>
        <Btn variant="ghost" onClick={onClose}>
          Cancel
        </Btn>
      </div>
    </Modal>
  );
}

function ProductModal({ initial, suppliers, onSave, onClose }) {
  const blank = { ProductName: "", Category: "Grains", UnitPrice: "", ReorderLevel: 10, SupplierID: "", _initStock: 0 };
  const [f, setF] = useState(initial ? { ...initial } : blank);
  const s = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }));
  return (
    <Modal title={initial ? "Edit Product" : "Add Product"} onClose={onClose}>
      <Field label="Product Name *">
        <input style={inp} value={f.ProductName} onChange={s("ProductName")} placeholder="e.g. Maize Meal 25kg" />
      </Field>
      <Grid2>
        <Field label="Category">
          <select style={inp} value={f.Category} onChange={s("Category")}>
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </Field>
        <Field label="Supplier">
          <select style={inp} value={f.SupplierID || ""} onChange={s("SupplierID")}>
            <option value="">— None —</option>
            {suppliers.map((s) => (
              <option key={s.SupplierID} value={s.SupplierID}>
                {s.SupplierName}
              </option>
            ))}
          </select>
        </Field>
      </Grid2>
      <Grid3>
        <Field label="Unit Price (ZMW) *">
          <input style={inp} type="number" value={f.UnitPrice} onChange={s("UnitPrice")} />
        </Field>
        <Field label="Reorder Level">
          <input style={inp} type="number" value={f.ReorderLevel} onChange={s("ReorderLevel")} />
        </Field>
        {!initial && (
          <Field label="Opening Stock">
            <input style={inp} type="number" value={f._initStock} onChange={s("_initStock")} />
          </Field>
        )}
      </Grid3>
      <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
        <Btn
          onClick={() => {
            if (!f.ProductName || !f.UnitPrice) return;
            onSave({
              ...f,
              UnitPrice: +f.UnitPrice,
              ReorderLevel: +f.ReorderLevel,
              SupplierID: f.SupplierID ? +f.SupplierID : null,
              _initStock: +f._initStock,
            });
            onClose();
          }}
        >
          Save Product
        </Btn>
        <Btn variant="ghost" onClick={onClose}>
          Cancel
        </Btn>
      </div>
    </Modal>
  );
}

function RestockModal({ stockRow, product, onSave, onClose }) {
  const [qty, setQty] = useState(stockRow.QuantityOnHand);
  return (
    <Modal title="Update Stock Quantity" onClose={onClose} width={360}>
      <p style={{ margin: "0 0 14px", fontSize: 13, color: C.muted }}>
        <b style={{ color: C.navy }}>{product.ProductName}</b> — StockID #{stockRow.StockID}
      </p>
      <Field label="Quantity on Hand">
        <input style={inp} type="number" min={0} value={qty} onChange={(e) => setQty(+e.target.value)} />
      </Field>
      <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
        <Btn
          onClick={() => {
            onSave(qty);
            onClose();
          }}
        >
          Update Stock
        </Btn>
        <Btn variant="ghost" onClick={onClose}>
          Cancel
        </Btn>
      </div>
    </Modal>
  );
}

function CustomerModal({ initial, onSave, onClose }) {
  const blank = { CustomerName: "", Phone: "", Email: "", Address: "" };
  const [f, setF] = useState(initial || blank);
  const s = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }));
  return (
    <Modal title={initial ? "Edit Customer" : "Add Customer"} onClose={onClose}>
      <Field label="Customer Name *">
        <input style={inp} value={f.CustomerName} onChange={s("CustomerName")} />
      </Field>
      <Grid2>
        <Field label="Phone">
          <input style={inp} value={f.Phone} onChange={s("Phone")} placeholder="09XX-XXX-XXX" />
        </Field>
        <Field label="Email (unique)">
          <input style={inp} type="email" value={f.Email} onChange={s("Email")} />
        </Field>
      </Grid2>
      <Field label="Address">
        <input style={inp} value={f.Address} onChange={s("Address")} />
      </Field>
      <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
        <Btn
          onClick={() => {
            if (!f.CustomerName) return;
            onSave(f);
            onClose();
          }}
        >
          Save Customer
        </Btn>
        <Btn variant="ghost" onClick={onClose}>
          Cancel
        </Btn>
      </div>
    </Modal>
  );
}

function SaleModal({ products, customers, stock, onSave, onClose }) {
  const [f, setF] = useState({
    CustomerID: customers[0]?.CustomerID || "",
    ProductID: products[0]?.ProductID || "",
    Quantity: 1,
    PaymentMethod: "Cash",
  });
  const s = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }));
  const prod = products.find((p) => p.ProductID === +f.ProductID);
  const stockRow = stock.find((s) => s.ProductID === +f.ProductID);
  const available = stockRow?.QuantityOnHand || 0;
  const total = prod ? (prod.UnitPrice * +f.Quantity).toFixed(2) : "0.00";
  return (
    <Modal title="Record New Sale" onClose={onClose}>
      <Field label="Customer">
        <select style={inp} value={f.CustomerID} onChange={s("CustomerID")}>
          {customers.map((c) => (
            <option key={c.CustomerID} value={c.CustomerID}>
              {c.CustomerName}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Product">
        <select style={inp} value={f.ProductID} onChange={s("ProductID")}>
          {products.map((p) => {
            const st = stock.find((x) => x.ProductID === p.ProductID);
            return (
              <option key={p.ProductID} value={p.ProductID}>
                {p.ProductName} — ZMW {p.UnitPrice} (stock: {st?.QuantityOnHand ?? 0})
              </option>
            );
          })}
        </select>
      </Field>
      <Grid3>
        <Field label="Quantity *">
          <input
            style={{ ...inp, borderColor: +f.Quantity > available ? C.red : C.border }}
            type="number"
            min={1}
            value={f.Quantity}
            onChange={s("Quantity")}
          />
        </Field>
        <Field label="Payment Method">
          <select style={inp} value={f.PaymentMethod} onChange={s("PaymentMethod")}>
            {PAYMENT_METHODS.map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
        </Field>
        <Field label="Total Amount">
          <div style={{ ...inp, background: "#f0fdf4", borderColor: C.greenBorder, fontWeight: 700, color: C.green, ...MONO }}>
            ZMW {total}
          </div>
        </Field>
      </Grid3>
      {+f.Quantity > available && (
        <p style={{ color: C.red, fontSize: 12, margin: "0 0 12px", ...MONO }}>⚠ Exceeds available stock ({available} units)</p>
      )}
      <div style={{ display: "flex", gap: 10 }}>
        <Btn
          onClick={() => {
            if (!prod || +f.Quantity < 1 || +f.Quantity > available) return;
            onSave({ ...f, Quantity: +f.Quantity, ProductID: +f.ProductID, CustomerID: +f.CustomerID });
            onClose();
          }}
        >
          Record Sale
        </Btn>
        <Btn variant="ghost" onClick={onClose}>
          Cancel
        </Btn>
      </div>
    </Modal>
  );
}

// ─── Dashboard Section (unchanged) ────────────────────────────────────────────
function Dashboard({ state }) {
  const { products, sales, customers, suppliers, stock } = state;
  const totalRevenue = sales.reduce((a, s) => a + s.TotalAmount, 0);
  const lowStock = products.filter((p) => {
    const st = stock.find((s) => s.ProductID === p.ProductID);
    return st && st.QuantityOnHand <= p.ReorderLevel;
  });

  const salesByProduct = products
    .map((p) => ({
      ...p,
      sold: sales.filter((s) => s.ProductID === p.ProductID).reduce((a, s) => a + s.Quantity, 0),
      revenue: sales.filter((s) => s.ProductID === p.ProductID).reduce((a, s) => a + s.TotalAmount, 0),
    }))
    .sort((a, b) => b.sold - a.sold)
    .slice(0, 5);

  const byMethod = PAYMENT_METHODS.map((m) => ({
    method: m,
    count: sales.filter((s) => s.PaymentMethod === m).length,
    amount: sales.filter((s) => s.PaymentMethod === m).reduce((a, s) => a + s.TotalAmount, 0),
  }));

  const KCard = ({ label, value, accent, sub }) => (
    <div
      style={{
        background: C.surface,
        borderRadius: 14,
        padding: "18px 20px",
        boxShadow: "0 2px 12px rgba(0,0,0,.06)",
        borderLeft: `4px solid ${accent}`,
      }}
    >
      <div style={{ fontSize: 10, color: C.muted, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".1em", ...MONO, marginBottom: 6 }}>
        {label}
      </div>
      <div style={{ fontSize: 24, fontWeight: 900, color: C.navy, ...SYNE }}>{value}</div>
      {sub && <div style={{ fontSize: 11, color: C.subtle, marginTop: 3, ...MONO }}>{sub}</div>}
    </div>
  );

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(175px,1fr))", gap: 14, marginBottom: 24 }}>
        <KCard label="Total Revenue" value={`ZMW ${totalRevenue.toLocaleString()}`} accent={C.green} sub={`${sales.length} sales`} />
        <KCard label="Products" value={products.length} accent={C.blue} sub={`${lowStock.length} below reorder level`} />
        <KCard label="Customers" value={customers.length} accent="#7c3aed" sub="registered" />
        <KCard label="Suppliers" value={suppliers.length} accent={C.amber} sub="active" />
      </div>

      {lowStock.length > 0 && (
        <div style={{ background: "#fff7ed", border: `1.5px solid #fed7aa`, borderRadius: 12, padding: "14px 18px", marginBottom: 20 }}>
          <div style={{ fontWeight: 800, color: "#c2410c", fontSize: 13, marginBottom: 8, ...SYNE }}>
            ⚠ Low Stock / Reorder Alert — {lowStock.length} item{lowStock.length > 1 ? "s" : ""}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {lowStock.map((p) => {
              const st = stock.find((s) => s.ProductID === p.ProductID);
              return (
                <span
                  key={p.ProductID}
                  style={{ background: "#fee2e2", color: "#991b1b", borderRadius: 8, padding: "3px 11px", fontSize: 11, fontWeight: 700, ...MONO }}
                >
                  {p.ProductName}: {st?.QuantityOnHand} / {p.ReorderLevel}
                </span>
              );
            })}
          </div>
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 18 }}>
        <div style={{ background: C.surface, borderRadius: 14, padding: 20, boxShadow: "0 2px 12px rgba(0,0,0,.06)" }}>
          <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 16, ...SYNE, color: C.navy }}>📊 Top-Selling Products Report</div>
          {salesByProduct.map((p, i) => (
            <div key={p.ProductID} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 13 }}>
              <span
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: 6,
                  background: C.greenLight,
                  color: C.green,
                  fontWeight: 900,
                  fontSize: 11,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  ...MONO,
                }}
              >
                {i + 1}
              </span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: C.navy }}>{p.ProductName}</div>
                <div style={{ height: 5, background: C.border, borderRadius: 99, marginTop: 4 }}>
                  <div
                    style={{
                      height: 5,
                      borderRadius: 99,
                      background: C.green,
                      width: `${Math.max(4, (p.sold / (salesByProduct[0]?.sold || 1)) * 100)}%`,
                      transition: "width .6s",
                    }}
                  />
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: C.green, ...MONO }}>{p.sold} sold</div>
                <div style={{ fontSize: 10, color: C.subtle, ...MONO }}>ZMW {p.revenue}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ background: C.surface, borderRadius: 14, padding: 20, boxShadow: "0 2px 12px rgba(0,0,0,.06)" }}>
            <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 12, ...SYNE, color: C.navy }}>💳 Sales by Payment Method</div>
            {byMethod
              .filter((m) => m.count > 0)
              .map((m) => (
                <div key={m.method} style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 13 }}>
                  <span style={{ color: C.muted }}>{m.method}</span>
                  <span style={{ ...MONO, fontWeight: 700, color: C.navy }}>
                    {m.count}× — ZMW {m.amount.toFixed(2)}
                  </span>
                </div>
              ))}
          </div>
          <div style={{ background: C.surface, borderRadius: 14, padding: 20, boxShadow: "0 2px 12px rgba(0,0,0,.06)", flex: 1 }}>
            <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 12, ...SYNE, color: C.navy }}>🕐 Recent Transactions</div>
            {[...sales]
              .slice(-4)
              .reverse()
              .map((s) => {
                const p = products.find((x) => x.ProductID === s.ProductID);
                const c = customers.find((x) => x.CustomerID === s.CustomerID);
                return (
                  <div
                    key={s.SaleID}
                    style={{ display: "flex", justifyContent: "space-between", marginBottom: 9, paddingBottom: 9, borderBottom: `1px solid ${C.border}` }}
                  >
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 700, color: C.navy }}>{p?.ProductName || "—"}</div>
                      <div style={{ fontSize: 10, color: C.subtle, ...MONO }}>
                        {c?.CustomerName || "—"} · {s.SaleDate?.slice(0, 10)}
                      </div>
                    </div>
                    <span style={{ fontWeight: 900, color: C.green, fontSize: 13, ...MONO }}>ZMW {s.TotalAmount}</span>
                  </div>
                );
              })}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Products Section (unchanged) ─────────────────────────────────────────────
function ProductsSection({ state, dispatch }) {
  const [modal, setModal] = useState(null);
  const [restock, setRestock] = useState(null);
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("All");
  const filtered = state.products.filter(
    (p) => (cat === "All" || p.Category === cat) && p.ProductName.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div>
      <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
        <input style={{ ...inp, flex: 1, minWidth: 180 }} placeholder="Search products…" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select style={{ ...inp, width: "auto" }} value={cat} onChange={(e) => setCat(e.target.value)}>
          <option>All</option>
          {CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <Btn onClick={() => setModal("add")}>+ Add Product</Btn>
      </div>
      <div style={{ background: C.surface, borderRadius: 14, boxShadow: "0 2px 12px rgba(0,0,0,.06)", overflow: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <THead cols={["ProductID", "Product Name", "Category", "Supplier", "Unit Price", "Stock (QoH)", "Reorder Lvl", "Status", "Actions"]} />
          <tbody>
            {filtered.map((p) => {
              const sup = state.suppliers.find((s) => s.SupplierID === +p.SupplierID);
              const st = state.stock.find((s) => s.ProductID === p.ProductID);
              const qoh = st?.QuantityOnHand ?? 0;
              const isLow = qoh <= p.ReorderLevel;
              return (
                <tr key={p.ProductID} style={{ borderBottom: `1px solid ${C.border}` }}>
                  <TD mono muted>
                    #{p.ProductID}
                  </TD>
                  <TD bold>{p.ProductName}</TD>
                  <td style={{ padding: "10px 14px" }}>
                    <Badge color="blue">{p.Category}</Badge>
                  </td>
                  <TD muted>{sup?.SupplierName || <span style={{ color: C.subtle }}>NULL</span>}</TD>
                  <TD mono bold>
                    ZMW {p.UnitPrice.toFixed(2)}
                  </TD>
                  <td style={{ padding: "10px 14px" }}>
                    <span style={{ ...MONO, fontWeight: 700, color: isLow ? C.red : C.green }}>{qoh}</span>
                    <span style={{ color: C.subtle, fontSize: 11, ...MONO }}> ({st?.LastUpdated?.slice(0, 10) || "—"})</span>
                  </td>
                  <TD mono muted>
                    {p.ReorderLevel}
                  </TD>
                  <td style={{ padding: "10px 14px" }}>
                    <Badge color={isLow ? "red" : "green"}>{isLow ? "⚠ Reorder" : "In Stock"}</Badge>
                  </td>
                  <td style={{ padding: "10px 14px" }}>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                      <Btn size="sm" variant="soft" onClick={() => setRestock({ stockRow: st, product: p })}>
                        Stock
                      </Btn>
                      <Btn size="sm" variant="ghost" onClick={() => setModal(p)}>
                        Edit
                      </Btn>
                      <Btn size="sm" variant="danger" onClick={() => dispatch({ type: "DELETE_PRODUCT", payload: p.ProductID })}>
                        Del
                      </Btn>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {modal && (
        <ProductModal
          initial={modal !== "add" ? modal : null}
          suppliers={state.suppliers}
          onSave={(d) =>
            dispatch({
              type: modal === "add" ? "ADD_PRODUCT" : "UPDATE_PRODUCT",
              payload: modal === "add" ? d : { ...d, ProductID: modal.ProductID },
            })
          }
          onClose={() => setModal(null)}
        />
      )}
      {restock && (
        <RestockModal
          stockRow={restock.stockRow}
          product={restock.product}
          onSave={(qty) => dispatch({ type: "UPDATE_STOCK", payload: { ProductID: restock.product.ProductID, qty } })}
          onClose={() => setRestock(null)}
        />
      )}
    </div>
  );
}

// ─── Sales Section (unchanged) ────────────────────────────────────────────────
function SalesSection({ state, dispatch }) {
  const [modal, setModal] = useState(false);
  const [search, setSearch] = useState("");
  const [filterMethod, setFilterMethod] = useState("All");
  const filtered = [...state.sales].reverse().filter((s) => {
    const p = state.products.find((x) => x.ProductID === s.ProductID);
    const c = state.customers.find((x) => x.CustomerID === s.CustomerID);
    const matchSearch =
      (p?.ProductName || "").toLowerCase().includes(search.toLowerCase()) ||
      (c?.CustomerName || "").toLowerCase().includes(search.toLowerCase());
    return matchSearch && (filterMethod === "All" || s.PaymentMethod === filterMethod);
  });
  const totalShown = filtered.reduce((a, s) => a + s.TotalAmount, 0);
  return (
    <div>
      <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
        <input
          style={{ ...inp, flex: 1, minWidth: 180 }}
          placeholder="Search by product or customer…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select style={{ ...inp, width: "auto" }} value={filterMethod} onChange={(e) => setFilterMethod(e.target.value)}>
          <option>All</option>
          {PAYMENT_METHODS.map((m) => (
            <option key={m}>{m}</option>
          ))}
        </select>
        <Btn onClick={() => setModal(true)}>+ Record Sale</Btn>
      </div>
      <div
        style={{
          background: C.greenLight,
          border: `1.5px solid ${C.greenBorder}`,
          borderRadius: 12,
          padding: "12px 18px",
          marginBottom: 14,
          display: "flex",
          gap: 20,
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        <div>
          <span style={{ fontSize: 10, color: "#15803d", fontWeight: 700, ...MONO, textTransform: "uppercase" }}>Revenue (filtered)</span>
          <br />
          <span style={{ fontSize: 21, fontWeight: 900, color: "#15803d", ...SYNE }}>ZMW {totalShown.toLocaleString()}</span>
        </div>
        <div style={{ borderLeft: `1px solid ${C.greenBorder}`, paddingLeft: 20 }}>
          <span style={{ fontSize: 10, color: "#15803d", fontWeight: 700, ...MONO }}>Transactions</span>
          <br />
          <span style={{ fontSize: 21, fontWeight: 900, color: "#15803d", ...SYNE }}>{filtered.length}</span>
        </div>
      </div>
      <div style={{ background: C.surface, borderRadius: 14, boxShadow: "0 2px 12px rgba(0,0,0,.06)", overflow: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <THead cols={["SaleID", "Sale Date", "Customer (CustomerID)", "Product (ProductID)", "Qty", "Payment", "Total", "Action"]} />
          <tbody>
            {filtered.map((s) => {
              const p = state.products.find((x) => x.ProductID === s.ProductID);
              const c = state.customers.find((x) => x.CustomerID === s.CustomerID);
              return (
                <tr key={s.SaleID}>
                  <TD mono muted>
                    #{s.SaleID}
                  </TD>
                  <TD mono muted>
                    {s.SaleDate?.slice(0, 16) || "—"}
                  </TD>
                  <td style={{ padding: "10px 14px" }}>
                    <div style={{ fontWeight: 700, color: C.navy, fontSize: 13 }}>
                      {c?.CustomerName || <span style={{ color: C.subtle, fontSize: 11 }}>NULL (SET NULL)</span>}
                    </div>
                    <div style={{ fontSize: 10, color: C.subtle, ...MONO }}>ID: {s.CustomerID || "NULL"}</div>
                  </td>
                  <td style={{ padding: "10px 14px" }}>
                    <div style={{ fontWeight: 700, color: C.navy, fontSize: 13 }}>
                      {p?.ProductName || <span style={{ color: C.subtle, fontSize: 11 }}>NULL (SET NULL)</span>}
                    </div>
                    <div style={{ fontSize: 10, color: C.subtle, ...MONO }}>ID: {s.ProductID || "NULL"}</div>
                  </td>
                  <TD mono>{s.Quantity}</TD>
                  <td style={{ padding: "10px 14px" }}>
                    <Badge color={s.PaymentMethod === "Cash" ? "gray" : s.PaymentMethod === "Card" ? "blue" : "green"}>{s.PaymentMethod}</Badge>
                  </td>
                  <TD mono bold green>
                    ZMW {s.TotalAmount.toFixed(2)}
                  </TD>
                  <td style={{ padding: "10px 14px" }}>
                    <Btn size="sm" variant="danger" onClick={() => dispatch({ type: "DELETE_SALE", payload: s.SaleID })}>
                      Del
                    </Btn>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {modal && (
        <SaleModal
          products={state.products}
          customers={state.customers}
          stock={state.stock}
          onSave={(d) => dispatch({ type: "ADD_SALE", payload: d })}
          onClose={() => setModal(false)}
        />
      )}
    </div>
  );
}

// ─── Customers Section (unchanged) ────────────────────────────────────────────
function CustomersSection({ state, dispatch }) {
  const [modal, setModal] = useState(null);
  const [search, setSearch] = useState("");
  const filtered = state.customers.filter(
    (c) => c.CustomerName.toLowerCase().includes(search.toLowerCase()) || c.Email?.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div>
      <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
        <input style={{ ...inp, flex: 1 }} placeholder="Search by name or email…" value={search} onChange={(e) => setSearch(e.target.value)} />
        <Btn onClick={() => setModal("add")}>+ Add Customer</Btn>
      </div>
      <div style={{ background: C.surface, borderRadius: 14, boxShadow: "0 2px 12px rgba(0,0,0,.06)", overflow: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <THead cols={["CustomerID", "Name", "Phone", "Email (UNIQUE)", "Address", "Total Spend", "Actions"]} />
          <tbody>
            {filtered.map((c) => {
              const spend = state.sales.filter((s) => s.CustomerID === c.CustomerID).reduce((a, s) => a + s.TotalAmount, 0);
              return (
                <tr key={c.CustomerID}>
                  <TD mono muted>
                    #{c.CustomerID}
                  </TD>
                  <TD bold>{c.CustomerName}</TD>
                  <TD mono>{c.Phone || "—"}</TD>
                  <TD mono muted>
                    {c.Email || "—"}
                  </TD>
                  <TD muted>{c.Address || "—"}</TD>
                  <TD mono green bold>
                    ZMW {spend.toFixed(2)}
                  </TD>
                  <td style={{ padding: "10px 14px" }}>
                    <div style={{ display: "flex", gap: 6 }}>
                      <Btn size="sm" variant="ghost" onClick={() => setModal(c)}>
                        Edit
                      </Btn>
                      <Btn size="sm" variant="danger" onClick={() => dispatch({ type: "DELETE_CUSTOMER", payload: c.CustomerID })}>
                        Del
                      </Btn>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {modal && (
        <CustomerModal
          initial={modal !== "add" ? modal : null}
          onSave={(d) =>
            dispatch({
              type: modal === "add" ? "ADD_CUSTOMER" : "UPDATE_CUSTOMER",
              payload: modal === "add" ? d : { ...d, CustomerID: modal.CustomerID },
            })
          }
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}

// ─── Suppliers Section (unchanged) ────────────────────────────────────────────
function SuppliersSection({ state, dispatch }) {
  const [modal, setModal] = useState(null);
  const [search, setSearch] = useState("");
  const filtered = state.suppliers.filter((s) => s.SupplierName.toLowerCase().includes(search.toLowerCase()));
  return (
    <div>
      <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
        <input style={{ ...inp, flex: 1 }} placeholder="Search suppliers…" value={search} onChange={(e) => setSearch(e.target.value)} />
        <Btn onClick={() => setModal("add")}>+ Add Supplier</Btn>
      </div>
      <div style={{ background: C.surface, borderRadius: 14, boxShadow: "0 2px 12px rgba(0,0,0,.06)", overflow: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <THead cols={["SupplierID", "Supplier Name", "Contact Person", "Phone", "Email (UNIQUE)", "Address", "Products", "Actions"]} />
          <tbody>
            {filtered.map((s) => {
              const count = state.products.filter((p) => +p.SupplierID === s.SupplierID).length;
              return (
                <tr key={s.SupplierID}>
                  <TD mono muted>
                    #{s.SupplierID}
                  </TD>
                  <TD bold>{s.SupplierName}</TD>
                  <TD>{s.ContactPerson || "—"}</TD>
                  <TD mono>{s.Phone || "—"}</TD>
                  <TD mono muted>
                    {s.Email || "—"}
                  </TD>
                  <TD muted>{s.Address || "—"}</TD>
                  <td style={{ padding: "10px 14px" }}>
                    <Badge color="blue">{count}</Badge>
                  </td>
                  <td style={{ padding: "10px 14px" }}>
                    <div style={{ display: "flex", gap: 6 }}>
                      <Btn size="sm" variant="ghost" onClick={() => setModal(s)}>
                        Edit
                      </Btn>
                      <Btn size="sm" variant="danger" onClick={() => dispatch({ type: "DELETE_SUPPLIER", payload: s.SupplierID })}>
                        Del
                      </Btn>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {modal && (
        <SupplierModal
          initial={modal !== "add" ? modal : null}
          onSave={(d) =>
            dispatch({
              type: modal === "add" ? "ADD_SUPPLIER" : "UPDATE_SUPPLIER",
              payload: modal === "add" ? d : { ...d, SupplierID: modal.SupplierID },
            })
          }
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}

// ─── Stock Section (unchanged) ────────────────────────────────────────────────
function StockSection({ state, dispatch }) {
  const [restock, setRestock] = useState(null);
  return (
    <div>
      <p style={{ fontSize: 13, color: C.muted, margin: "0 0 16px" }}>
        The <code style={{ background: C.border, padding: "1px 6px", borderRadius: 4, ...MONO }}>Stock</code> table has a 1-to-1 relationship with{" "}
        <code style={{ background: C.border, padding: "1px 6px", borderRadius: 4, ...MONO }}>Product</code> (ProductID is UNIQUE). Each product has
        exactly one stock row. Deleting a product cascades here.
      </p>
      <div style={{ background: C.surface, borderRadius: 14, boxShadow: "0 2px 12px rgba(0,0,0,.06)", overflow: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <THead cols={["StockID", "ProductID → Product Name", "Qty on Hand", "Reorder Level", "Status", "Last Updated", "Actions"]} />
          <tbody>
            {state.stock.map((s) => {
              const p = state.products.find((x) => x.ProductID === s.ProductID);
              const isLow = p && s.QuantityOnHand <= p.ReorderLevel;
              return (
                <tr key={s.StockID}>
                  <TD mono muted>
                    #{s.StockID}
                  </TD>
                  <td style={{ padding: "10px 14px" }}>
                    <div style={{ fontWeight: 700, color: C.navy }}>{p?.ProductName || "—"}</div>
                    <div style={{ fontSize: 10, color: C.subtle, ...MONO }}>ProductID: {s.ProductID}</div>
                  </td>
                  <td style={{ padding: "10px 14px" }}>
                    <span style={{ fontWeight: 900, color: isLow ? C.red : C.green, fontSize: 16, ...MONO }}>{s.QuantityOnHand}</span>
                  </td>
                  <TD mono muted>
                    {p?.ReorderLevel ?? "—"}
                  </TD>
                  <td style={{ padding: "10px 14px" }}>
                    <Badge color={isLow ? "red" : "green"}>{isLow ? "⚠ Reorder" : "OK"}</Badge>
                  </td>
                  <TD mono muted>
                    {s.LastUpdated?.slice(0, 16) || "—"}
                  </TD>
                  <td style={{ padding: "10px 14px" }}>
                    <Btn size="sm" variant="soft" onClick={() => setRestock({ stockRow: s, product: p })}>
                      Update Qty
                    </Btn>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {restock && (
        <RestockModal
          stockRow={restock.stockRow}
          product={restock.product}
          onSave={(qty) => dispatch({ type: "UPDATE_STOCK", payload: { ProductID: restock.product.ProductID, qty } })}
          onClose={() => setRestock(null)}
        />
      )}
    </div>
  );
}

// ─── Main App Component (API‑driven) ──────────────────────────────────────────
const TABS = [
  { key: "Dashboard", icon: "◈", sub: "Overview & Reports" },
  { key: "Products", icon: "⊞", sub: "Product table" },
  { key: "Stock", icon: "⬡", sub: "Stock table" },
  { key: "Sales", icon: "⟳", sub: "Sale table" },
  { key: "Customers", icon: "◎", sub: "Customer table" },
  { key: "Suppliers", icon: "◉", sub: "Supplier table" },
];

export default function App() {
  const [state, setState] = useState({
    suppliers: [],
    products: [],
    stock: [],
    customers: [],
    sales: [],
    loading: true,
    error: null,
  });
  const [tab, setTab] = useState("Dashboard");

  // Fetch all data from backend
  const fetchAll = async () => {
    try {
      const [suppliers, products, customers, sales] = await Promise.all([
        api.get("/suppliers"),
        api.get("/products"),
        api.get("/customers"),
        api.get("/sales"),
      ]);
      // Build stock array from products (each product includes QuantityOnHand and LastUpdated)
      const stock = products.map((p) => ({
        StockID: p.ProductID, // use ProductID as synthetic StockID for display
        ProductID: p.ProductID,
        QuantityOnHand: p.QuantityOnHand ?? 0,
        LastUpdated: p.LastUpdated,
      }));
      setState({ suppliers, products, stock, customers, sales, loading: false, error: null });
    } catch (err) {
      setState((prev) => ({ ...prev, loading: false, error: err.message }));
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  // Dispatch function that calls the API and refreshes data
  const dispatch = async (action) => {
    try {
      switch (action.type) {
        case "ADD_SUPPLIER":
          await api.post("/suppliers", action.payload);
          break;
        case "UPDATE_SUPPLIER":
          await api.put(`/suppliers/${action.payload.SupplierID}`, action.payload);
          break;
        case "DELETE_SUPPLIER":
          await api.delete(`/suppliers/${action.payload}`);
          break;
        case "ADD_PRODUCT":
          await api.post("/products", action.payload);
          break;
        case "UPDATE_PRODUCT":
          await api.put(`/products/${action.payload.ProductID}`, action.payload);
          break;
        case "DELETE_PRODUCT":
          await api.delete(`/products/${action.payload}`);
          break;
        case "UPDATE_STOCK":
          await api.put(`/stock/${action.payload.ProductID}`, { QuantityOnHand: action.payload.qty });
          break;
        case "ADD_CUSTOMER":
          await api.post("/customers", action.payload);
          break;
        case "UPDATE_CUSTOMER":
          await api.put(`/customers/${action.payload.CustomerID}`, action.payload);
          break;
        case "DELETE_CUSTOMER":
          await api.delete(`/customers/${action.payload}`);
          break;
        case "ADD_SALE":
          await api.post("/sales", action.payload);
          break;
        case "DELETE_SALE":
          await api.delete(`/sales/${action.payload}`);
          break;
        default:
          return;
      }
      // Refresh all data after any mutation
      await fetchAll();
    } catch (err) {
      alert(`Error: ${err.message}`);
    }
  };

  if (state.loading) return <div style={{ padding: 40 }}>Loading inventory data…</div>;
  if (state.error) return <div style={{ padding: 40, color: "red" }}>Error: {state.error}</div>;

  const lowCount = state.products.filter((p) => {
    const s = state.stock.find((x) => x.ProductID === p.ProductID);
    return s && s.QuantityOnHand <= p.ReorderLevel;
  }).length;
  const cur = TABS.find((t) => t.key === tab);

  return (
    <div style={{ minHeight: "100vh", background: C.bg, ...SYNE }}>
      <GF />
      {/* Sidebar */}
      <div
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          bottom: 0,
          width: 210,
          background: C.navy,
          display: "flex",
          flexDirection: "column",
          zIndex: 100,
        }}
      >
        <div style={{ padding: "22px 18px 16px" }}>
          <div style={{ fontWeight: 900, fontSize: 18, color: "#fff" }}>RetailPro</div>
          <div style={{ fontSize: 10, color: C.green, ...MONO, marginTop: 2 }}>Inventory & Sales System</div>
          <div style={{ fontSize: 9, color: "#334155", ...MONO, marginTop: 1 }}>IT212 · Project 3 · Part D</div>
        </div>
        <nav style={{ flex: 1, padding: "0 8px" }}>
          {TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              style={{
                width: "100%",
                textAlign: "left",
                padding: "9px 12px",
                borderRadius: 9,
                border: "none",
                cursor: "pointer",
                marginBottom: 2,
                background: tab === t.key ? C.green : "transparent",
                color: tab === t.key ? "#fff" : "#94a3b8",
                fontWeight: 700,
                fontSize: 13,
                display: "flex",
                alignItems: "center",
                gap: 9,
                ...SYNE,
                transition: "all .15s",
              }}
            >
              <span style={{ fontSize: 15, width: 18, textAlign: "center" }}>{t.icon}</span>
              <div>
                <div>{t.key}</div>
                <div style={{ fontSize: 9, opacity: 0.7, ...MONO }}>{t.sub}</div>
              </div>
              {t.key === "Stock" && lowCount > 0 && (
                <span
                  style={{
                    marginLeft: "auto",
                    background: C.red,
                    color: "#fff",
                    borderRadius: 99,
                    fontSize: 9,
                    padding: "1px 6px",
                    fontWeight: 900,
                    ...MONO,
                  }}
                >
                  {lowCount}
                </span>
              )}
            </button>
          ))}
        </nav>
        <div
          style={{
            padding: "14px 18px",
            borderTop: "1px solid #1e293b",
            fontSize: 9,
            color: "#475569",
            ...MONO,
            lineHeight: 1.6,
          }}
        >
          Tables: Supplier · Product
          <br />
          Stock · Customer · Sale
          <br />
          FK constraints preserved
        </div>
      </div>

      {/* Main Content */}
      <div style={{ marginLeft: 210, padding: "24px 26px 40px" }}>
        <div style={{ marginBottom: 22 }}>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 900, color: C.navy }}>
            {cur?.icon} {tab}
          </h1>
          <div style={{ fontSize: 12, color: C.subtle, marginTop: 2, ...MONO }}>
            {tab === "Dashboard" &&
              `${state.sales.length} sales · ZMW ${state.sales.reduce((a, s) => a + s.TotalAmount, 0).toLocaleString()} revenue · ${lowCount} low-stock alerts`}
            {tab === "Products" && `${state.products.length} rows in Product table · FK → Supplier (ON DELETE SET NULL)`}
            {tab === "Stock" && `${state.stock.length} rows in Stock table · ProductID UNIQUE · FK → Product (ON DELETE CASCADE)`}
            {tab === "Sales" && `${state.sales.length} rows in Sale table · FK → Customer, Product (ON DELETE SET NULL)`}
            {tab === "Customers" && `${state.customers.length} rows in Customer table · Email UNIQUE`}
            {tab === "Suppliers" && `${state.suppliers.length} rows in Supplier table · Email UNIQUE`}
          </div>
        </div>
        {tab === "Dashboard" && <Dashboard state={state} />}
        {tab === "Products" && <ProductsSection state={state} dispatch={dispatch} />}
        {tab === "Stock" && <StockSection state={state} dispatch={dispatch} />}
        {tab === "Sales" && <SalesSection state={state} dispatch={dispatch} />}
        {tab === "Customers" && <CustomersSection state={state} dispatch={dispatch} />}
        {tab === "Suppliers" && <SuppliersSection state={state} dispatch={dispatch} />}
      </div>
    </div>
  );
}