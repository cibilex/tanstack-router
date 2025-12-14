import { useState } from "react";

interface PurchaseWorkflowProps {
  orderId: string;
  onClose: () => void;
}

export default function PurchaseWorkflow({
  orderId,
  onClose,
}: PurchaseWorkflowProps) {
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState("");

  const handleComplete = () => {
    console.log("Purchase completed for order:", orderId);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full">
        <h2 className="text-xl font-bold mb-4">Purchase Workflow</h2>

        {step === 1 && (
          <div>
            <p className="mb-4">Step 1: Select Payment Method</p>
            <div className="space-y-2 mb-4">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="payment"
                  value="credit"
                  checked={paymentMethod === "credit"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="mr-2"
                />
                Credit Card
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="payment"
                  value="paypal"
                  checked={paymentMethod === "paypal"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="mr-2"
                />
                PayPal
              </label>
            </div>
            <button
              onClick={() => setStep(2)}
              disabled={!paymentMethod}
              className="w-full px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:bg-gray-300"
            >
              Next
            </button>
          </div>
        )}

        {step === 2 && (
          <div>
            <p className="mb-4">Step 2: Review Order #{orderId}</p>
            <p className="mb-4 text-sm text-gray-600">
              Payment Method: {paymentMethod}
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setStep(1)}
                className="flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400"
              >
                Back
              </button>
              <button
                onClick={handleComplete}
                className="flex-1 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
              >
                Complete Purchase
              </button>
            </div>
          </div>
        )}

        <button
          onClick={onClose}
          className="mt-4 w-full px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}










