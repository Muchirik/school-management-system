import prisma from "@/lib/prisma";
import Image from "next/image";
import PaymentModal from "./PaymentModal";

interface FeeWithPayments {
  id: string;
  amount: number;
  description: string;
  dueDate: Date;
  term: string;
  academicYear: string;
  payments: any[];
}

const FeeManagement = async ({ studentId }: { studentId: string }) => {
  const fees = await (prisma as any).fee.findMany({
    where: { studentId },
    include: {
      payments: {
        where: { status: "COMPLETED" },
      },
    },
    orderBy: { dueDate: "asc" },
  });

  const calculatePaidAmount = (fee: FeeWithPayments) => {
    return fee.payments.reduce((sum, payment) => sum + payment.amount, 0);
  };

  const calculateBalance = (fee: FeeWithPayments) => {
    return fee.amount - calculatePaidAmount(fee);
  };

  const totalFees = fees.reduce((sum: number, fee: any) => sum + fee.amount, 0);
  const totalPaid = fees.reduce((sum: number, fee: any) => sum + calculatePaidAmount(fee), 0);
  const totalBalance = totalFees - totalPaid;

  return (
    <div className="bg-white p-4 rounded-md">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-semibold">Fee Management</h1>
        <div className="flex gap-4 text-sm">
          <div className="text-green-600">
            Total Paid: KES {totalPaid.toLocaleString()}
          </div>
          <div className="text-red-600">
            Balance: KES {totalBalance.toLocaleString()}
          </div>
        </div>
      </div>

      {fees.length === 0 ? (
        <p className="text-gray-500 text-center py-4">No fees assigned yet.</p>
      ) : (
        <div className="space-y-4">
          {fees.map((fee: any) => {
            const paidAmount = calculatePaidAmount(fee);
            const balance = calculateBalance(fee);
            const isFullyPaid = balance <= 0;

            return (
              <div
                key={fee.id}
                className={`border rounded-lg p-4 ${
                  isFullyPaid ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <Image
                        src="/finance.png"
                        alt=""
                        width={16}
                        height={16}
                      />
                      <h3 className="font-semibold">{fee.description}</h3>
                      <span className="text-xs bg-gray-200 px-2 py-1 rounded">
                        {fee.term} - {fee.academicYear}
                      </span>
                    </div>
                    <div className="flex gap-6 mt-2 text-sm text-gray-600">
                      <span>Amount: KES {fee.amount.toLocaleString()}</span>
                      <span>Paid: KES {paidAmount.toLocaleString()}</span>
                      <span className={balance > 0 ? "text-red-600" : "text-green-600"}>
                        Balance: KES {balance.toLocaleString()}
                      </span>
                      <span>Due: {new Date(fee.dueDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {isFullyPaid ? (
                      <span className="text-green-600 font-semibold flex items-center gap-1">
                        <Image src="/check.png" alt="" width={16} height={16} />
                        Paid
                      </span>
                    ) : (
                      <PaymentModal feeId={fee.id} balance={balance} studentId={studentId} />
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default FeeManagement;
