import { NextResponse } from "next/server";
import pool from "../../../lib/db";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (body.website) {
  return NextResponse.json(
    {
      success: false,
      message: "Invalid submission."
    },
    { status: 400 }
  );
}

    const full_name =
      String(body.full_name ?? "").trim();
    const mobile =
      String(body.mobile ?? "").trim();
    const email =
      String(body.email ?? "").trim();
    const programme =
      String(body.programme ?? "Not decided").trim();
    const message =
      String(body.message ?? "").trim();
    const consent = body.consent;

    if (!full_name || !mobile || consent !== true) {
      return NextResponse.json(
        {
          success: false,
          message: "Please complete all required fields."
        },
        { status: 400 }
      );
    }

    if (!/^\+?[0-9\s-]{10,20}$/.test(mobile)) {
      return NextResponse.json(
        {
          success: false,
          message: "Enter a valid mobile number."
        },
        { status: 400 }
      );
    }

    if (
      email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Enter a valid email address."
        },
        { status: 400 }
      );
    }

    if (
      full_name.length > 150 ||
      mobile.length > 20 ||
      email.length > 254 ||
      programme.length > 200 ||
      message.length > 2000
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Input exceeds permitted length."
        },
        { status: 400 }
      );
    }

    await pool.execute(
      `INSERT INTO enquiries
      (full_name, mobile, email, programme,
       message, consent)
      VALUES (?, ?, ?, ?, ?, ?)`,
      [
        full_name,
        mobile,
        email || null,
        programme || "Not decided",
        message || null,
        1
      ]
    );

    return NextResponse.json(
      {
        success: true,
        message: "Your enquiry has been submitted successfully."
      },
      { status: 201 }
    );

  } catch (error) {
const dbError = error as {
  code?: string;
  errno?: number;
  sqlState?: string;
};

console.error("Enquiry submission failed", {
  code: dbError.code,
  errno: dbError.errno,
  sqlState: dbError.sqlState
});

    return NextResponse.json(
      {
        success: false,
        message: "Unable to submit enquiry. Please try again."
      },
      { status: 500 }
    );
  }
}