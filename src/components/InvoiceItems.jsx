export default function InvoiceItems({ items, addItem, updateItem }) {
  return (
    <div className="bg-white rounded-2xl shadow p-6 mt-6 text-[#19154e]">
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-semibold text-lg">Invoice Items</h2>
        <button
          onClick={addItem}
          className="bg-white border border-gray-300 text-[#19154e] px-3 py-1 rounded-lg"
        >
          + Add Item
        </button>
      </div>

      {items.map((item) => (
        <div key={item.id} className="border border-gray-300 p-4 rounded mb-4">
          <h3 className="font-medium mb-2">Item {item.id}</h3>

          {/* Row 1 */}
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium mb-1">Product ID</label>
              <input type="text" placeholder="Enter Product ID" className="border border-gray-300 rounded p-2 w-full" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Product Name</label>
              <input type="text" placeholder="Enter Product Name" className="border border-gray-300 rounded p-2 w-full" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Description</label>
              <input type="text" placeholder="Enter Description" className="border border-gray-300 rounded p-2 w-full" />
            </div>
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Quantity</label>
              <input
                type="number"
                placeholder="0"
                className="border border-gray-300 rounded p-2 w-full"
                value={item.qty}
                onChange={(e) => updateItem(item.id, "qty", e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Unit Price</label>
              <input
                type="number"
                placeholder="0"
                className="border border-gray-300 rounded p-2 w-full"
                value={item.unitPrice}
                onChange={(e) => updateItem(item.id, "unitPrice", e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">GST %</label>
              <input
                type="number"
                placeholder="0"
                className="border border-gray-300 rounded p-2 w-full"
                value={item.gst}
                onChange={(e) => updateItem(item.id, "gst", e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Discount %</label>
              <input
                type="number"
                placeholder="0"
                className="border border-gray-300 rounded p-2 w-full"
                value={item.discount}
                onChange={(e) => updateItem(item.id, "discount", e.target.value)}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
