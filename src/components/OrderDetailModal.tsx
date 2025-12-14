interface OrderDetailModalProps {
  orderId: string;
}

export default function OrderDetailModal({ orderId }: OrderDetailModalProps) {
  // Simulated order details
  const orderDetails = {
    id: orderId,
    product: "Widget X",
    quantity: 5,
    price: 99.99,
    status: "Pending",
    createdAt: "2024-01-15",
  };

  return (
    <div className="border rounded-lg p-4 bg-gray-50">
      <h2 className="text-lg font-semibold mb-3">Order Details</h2>
      <div className="space-y-2">
        <div className="flex justify-between">
          <span className="text-gray-600">Product:</span>
          <span className="font-medium">{orderDetails.product}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Quantity:</span>
          <span className="font-medium">{orderDetails.quantity}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Price:</span>
          <span className="font-medium">${orderDetails.price}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Status:</span>
          <span className="font-medium">{orderDetails.status}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Created:</span>
          <span className="font-medium">{orderDetails.createdAt}</span>
        </div>
      </div>
    </div>
  );
}










