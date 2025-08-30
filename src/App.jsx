import { useState } from "react";
import Header from "./components/Header";
import InvoiceDetails from "./components/InvoiceDetails";
import InvoiceItems from "./components/InvoiceItems";
import Summary from "./components/Summary";

export default function App() {
  const [items, setItems] = useState([
    { id: 1, qty: "", unitPrice: "", gst: "", discount: "" }
  ]);

  const addItem = () => {
    setItems([
      ...items,
      { id: items.length + 1, qty: "", unitPrice: "", gst: "", discount: "" }
    ]);
  };

  const updateItem = (id, field, value) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const subtotal = items.reduce(
    (sum, item) => sum + (parseFloat(item.qty || 0) * parseFloat(item.unitPrice || 0)),
    0
  );

  const discount = items.reduce(
    (sum, item) =>
      sum +
      ((parseFloat(item.qty || 0) * parseFloat(item.unitPrice || 0)) *
        (parseFloat(item.discount || 0) / 100)),
    0
  );

  const gst = items.reduce(
    (sum, item) =>
      sum +
      (((parseFloat(item.qty || 0) * parseFloat(item.unitPrice || 0) -
        ((parseFloat(item.qty || 0) * parseFloat(item.unitPrice || 0)) *
          (parseFloat(item.discount || 0) / 100))) *
        (parseFloat(item.gst || 0) / 100))),
    0
  );

  const finalTotal = subtotal - discount + gst;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-4xl mx-auto p-6">
        <InvoiceDetails />
        <InvoiceItems items={items} addItem={addItem} updateItem={updateItem} />
        <Summary
          subtotal={subtotal}
          discount={discount}
          gst={gst}
          finalTotal={finalTotal}
        />
      </main>
    </div>
  );
}
