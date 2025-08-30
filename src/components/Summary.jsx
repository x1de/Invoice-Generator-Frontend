export default function Summary({ subtotal, discount, gst, finalTotal }) {
  return (
    <div className="bg-white rounded-2xl shadow p-6 mt-6 text-[#19154e]">
      <h2 className="font-semibold text-lg mb-4">Invoice Summary</h2>
      <div className="space-y-2">
        <div className="flex justify-between">
          <span>Subtotal:</span>
          <span>INR {subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between ">
          <span>Total Discount:</span>
          <span className="text-green-600">-INR {discount.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span>Total GST:</span>
          <span>INR {gst.toFixed(2)}</span>
        </div>
        <div className="flex justify-between font-bold text-purple-700 text-lg">
          <span>Final Total:</span>
          <span>INR {finalTotal.toFixed(2)}</span>
        </div>
      </div>
      <button className="mt-4 w-full bg-purple-700 text-white py-2 rounded-lg">
        Create Invoice
      </button>
    </div>
  );
}
