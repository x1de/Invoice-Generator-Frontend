export default function InvoiceDetails() {
  return (
    <div className="bg-white rounded-2xl shadow p-6 mt-6 text-[#19154e]">
      <h2 className="font-semibold text-lg mb-4">Invoice Details</h2>
      
      {/* Row 1 */}
      <div className="grid grid-cols-3 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium mb-1">Invoice Number</label>
          <input type="text" placeholder="e.g., INV-0012" className="border border-gray-300 rounded p-2 w-full" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Issue Date</label>
          <input type="date" className="border border-gray-300 rounded p-2 w-full" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Due Date</label>
          <input type="date" className="border border-gray-300 rounded p-2 w-full" />
        </div>
      </div>

      {/* Row 2 */}
      <div className="grid grid-cols-3 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium mb-1">Currency</label>
          <select className="border border-gray-300 rounded p-2 w-full">
            <option value="INR">INR - Indian Rupee</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Vendor ID</label>
          <input type="text" placeholder="Enter Vendor ID" className="border border-gray-300 rounded p-2 w-full" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Client ID</label>
          <input type="text" placeholder="Enter Client ID" className="border border-gray-300 rounded p-2 w-full" />
        </div>
      </div>

      {/* Row 3 */}
      <div>
        <label className="block text-sm font-medium mb-1">Terms and Conditions</label>
        <textarea
          className="border border-gray-300 rounded p-2 w-full"
          placeholder="Enter payment terms, policies, etc."
        />
      </div>
    </div>
  );
}
