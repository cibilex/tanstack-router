export default function OrderList() {
  // Simulated order data
  const orders = [
    { id: "1", product: "Widget A", quantity: 5, status: "Pending" },
    { id: "2", product: "Widget B", quantity: 3, status: "Shipped" },
    { id: "3", product: "Widget C", quantity: 10, status: "Delivered" },
  ];

  return (
    <div className="mt-4">
      <h2 className="text-lg font-semibold mb-2">Recent Orders</h2>
      <div className="space-y-2">
        {orders.map((order) => (
          <div
            key={order.id}
            className="p-3 border rounded hover:bg-gray-50 cursor-pointer"
          >
            <div className="flex justify-between">
              <span className="font-medium">{order.product}</span>
              <span className="text-sm text-gray-600">
                Qty: {order.quantity}
              </span>
            </div>
            <div className="text-sm text-gray-500 mt-1">{order.status}</div>
          </div>
        ))}
      </div>
    </div>
  );
}










