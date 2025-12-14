import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense, useState } from "react";
import CreateOrderModal from "../../components/CreateOrderModal";

// Lazy load heavy components
// const CreateOrderModal = lazy(
//   () => import("../../components/CreateOrderModal")
// );
const OrderList = lazy(() => import("../../components/OrderList"));

export const Route = createFileRoute("/orders/")({
  component: RouteComponent,
  loader: async () => {
    console.log("orders index loader");
    return "hi world";
  },
});

function RouteComponent() {
  const [showCreateModal, setShowCreateModal] = useState(false);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Orders</h1>
      <button
        onClick={() => setShowCreateModal(true)}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Create Order
      </button>

      <Suspense fallback={<div className="mt-4">Loading orders...</div>}>
        <OrderList />
      </Suspense>

      {showCreateModal && (
        <Suspense fallback={<div>Loading modal...</div>}>
          <CreateOrderModal onClose={() => setShowCreateModal(false)} />
        </Suspense>
      )}
    </div>
  );
}
