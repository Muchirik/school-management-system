"use client";

import { useState } from "react";
import Image from "next/image";

const PaymentModal = ({
  feeId,
  balance,
  studentId,
}: {
  feeId: string;
  balance: number;
  studentId: string;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState<"MPESA" | "BANK_TRANSFER" | null>(null);
  const [amount, setAmount] = useState(balance);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [bankReference, setBankReference] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = async () => {
    if (!selectedMethod) return;

    setIsProcessing(true);
    try {
      const response = await fetch("/api/payments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          feeId,
          studentId,
          amount,
          paymentMethod: selectedMethod,
          phoneNumber: selectedMethod === "MPESA" ? phoneNumber : undefined,
          bankReference: selectedMethod === "BANK_TRANSFER" ? bankReference : undefined,
        }),
      });

      if (response.ok) {
        alert("Payment initiated successfully!");
        setIsOpen(false);
        window.location.reload();
      } else {
        const error = await response.json();
        alert(`Payment failed: ${error.message}`);
      }
    } catch (error) {
      alert("An error occurred during payment processing");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium"
      >
        Pay Now
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">Make Payment</h2>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <Image src="/close.png" alt="Close" width={20} height={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Payment Amount (KES)
                </label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  max={balance}
                  min={1}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Outstanding balance: KES {balance.toLocaleString()}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Payment Method
                </label>
                <div className="space-y-2">
                  <button
                    onClick={() => setSelectedMethod("MPESA")}
                    className={`w-full p-3 border rounded-md flex items-center gap-3 ${
                      selectedMethod === "MPESA"
                        ? "border-green-500 bg-green-50"
                        : "border-gray-300 hover:border-gray-400"
                    }`}
                  >
                    <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      M
                    </div>
                    <div className="text-left">
                      <div className="font-medium">M-Pesa</div>
                      <div className="text-sm text-gray-500">Pay via M-Pesa mobile money</div>
                    </div>
                  </button>

                  <button
                    onClick={() => setSelectedMethod("BANK_TRANSFER")}
                    className={`w-full p-3 border rounded-md flex items-center gap-3 ${
                      selectedMethod === "BANK_TRANSFER"
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-300 hover:border-gray-400"
                    }`}
                  >
                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      B
                    </div>
                    <div className="text-left">
                      <div className="font-medium">Bank Transfer</div>
                      <div className="text-sm text-gray-500">Pay via bank transfer</div>
                    </div>
                  </button>
                </div>
              </div>

              {selectedMethod === "MPESA" && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    M-Pesa Phone Number
                  </label>
                  <input
                    type="tel"
                    placeholder="254XXXXXXXXX"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2"
                  />
                </div>
              )}

              {selectedMethod === "BANK_TRANSFER" && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Bank Reference Number (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="Enter bank reference if available"
                    value={bankReference}
                    onChange={(e) => setBankReference(e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2"
                  />
                  <p className="text-sm text-gray-500 mt-2">
                    <strong>Bank Details:</strong><br />
                    Account: School Fee Account<br />
                    Account No: 1234567890<br />
                    Bank: Example Bank Ltd
                  </p>
                </div>
              )}

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setIsOpen(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handlePayment}
                  disabled={!selectedMethod || isProcessing || amount <= 0 || amount > balance}
                  className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                  {isProcessing ? "Processing..." : "Pay Now"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default PaymentModal;
