import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

// Define enums locally to avoid import issues
enum PaymentMethod {
  MPESA = "MPESA",
  BANK_TRANSFER = "BANK_TRANSFER",
  CASH = "CASH"
}

enum PaymentStatus {
  PENDING = "PENDING",
  COMPLETED = "COMPLETED",
  FAILED = "FAILED",
  CANCELLED = "CANCELLED"
}

export async function POST(request: NextRequest) {
  try {
    const {
      feeId,
      studentId,
      amount,
      paymentMethod,
      phoneNumber,
      bankReference,
    } = await request.json();

    // Validate required fields
    if (!feeId || !studentId || !amount || !paymentMethod) {
      return NextResponse.json(
        { message: "Missing required fields" },
        { status: 400 }
      );
    }

    // Get fee details
    const fee = await (prisma as any).fee.findUnique({
      where: { id: feeId },
      include: {
        payments: {
          where: { status: "COMPLETED" },
        },
        student: {
          include: {
            parent: true,
          },
        },
      },
    });

    if (!fee) {
      return NextResponse.json(
        { message: "Fee not found" },
        { status: 404 }
      );
    }

    // Calculate remaining balance
    const paidAmount = fee.payments.reduce((sum: number, payment: any) => sum + payment.amount, 0);
    const balance = fee.amount - paidAmount;

    if (amount > balance) {
      return NextResponse.json(
        { message: "Payment amount exceeds outstanding balance" },
        { status: 400 }
      );
    }

    // Create payment record
    const payment = await (prisma as any).payment.create({
      data: {
        studentId,
        parentId: fee.student.parentId,
        feeId,
        amount: parseFloat(amount),
        paymentMethod: paymentMethod,
        transactionId: generateTransactionId(paymentMethod),
        status: paymentMethod === "MPESA" ? "PENDING" : "COMPLETED",
      },
    });

    // For M-Pesa, simulate payment processing
    if (paymentMethod === "MPESA") {
      // In a real implementation, you would integrate with M-Pesa API
      // For now, we'll simulate a successful payment
      setTimeout(async () => {
        try {
          await (prisma as any).payment.update({
            where: { id: payment.id },
            data: {
              status: "COMPLETED",
              transactionId: `MP${Date.now()}${Math.random().toString(36).substr(2, 9)}`,
            },
          });
        } catch (error) {
          console.error("Failed to update M-Pesa payment:", error);
        }
      }, 3000); // Simulate 3-second processing delay
    }

    return NextResponse.json({
      message: "Payment processed successfully",
      paymentId: payment.id,
      status: payment.status,
    });
  } catch (error) {
    console.error("Payment processing error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const studentId = searchParams.get("studentId");

    if (!studentId) {
      return NextResponse.json(
        { message: "Student ID is required" },
        { status: 400 }
      );
    }

    const payments = await (prisma as any).payment.findMany({
      where: { studentId },
      include: {
        fee: true,
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ payments });
  } catch (error) {
    console.error("Failed to fetch payments:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}

function generateTransactionId(paymentMethod: string): string {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substr(2, 9);
  
  switch (paymentMethod) {
    case "MPESA":
      return `MP${timestamp}${random}`.toUpperCase();
    case "BANK_TRANSFER":
      return `BT${timestamp}${random}`.toUpperCase();
    default:
      return `TXN${timestamp}${random}`.toUpperCase();
  }
}
