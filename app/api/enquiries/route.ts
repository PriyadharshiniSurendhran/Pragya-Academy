
import { NextResponse } from "next/server";
import pool from "../../../lib/db";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Honeypot spam protection
    if (body.website) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid submission."
        },
        { status: 400 }
      );
    }

    // Extract enquiry details
    const full_name = String(body.full_name ?? "").trim();
    const mobile = String(body.mobile ?? "").trim();
    const email = String(body.email ?? "").trim();
    const programme = String(
      body.programme ?? "Not decided"
    ).trim();
    const message = String(body.message ?? "").trim();
    const consent = body.consent;

    // Validate required fields
    if (!full_name || !mobile || consent !== true) {
      return NextResponse.json(
        {
          success: false,
          message: "Please complete all required fields."
        },
        { status: 400 }
      );
    }

    // Validate mobile number
    const mobileDigits = mobile.replace(/[\s-]/g, "");

    if (!/^\+?[0-9]{10,15}$/.test(mobileDigits)) {
      return NextResponse.json(
        {
          success: false,
          message: "Enter a valid mobile number."
        },
        { status: 400 }
      );
    }

    // Validate optional email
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

    // Validate input lengths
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

    // Verify database environment variables
    const requiredVariables = [
      "DB_HOST",
      "DB_PORT",
      "DB_NAME",
      "DB_USER",
      "DB_PASSWORD"
    ];

    const missingVariables = requiredVariables.filter(
      key => !process.env[key]
    );

    if (missingVariables.length > 0) {
      console.error(
        "Missing database environment variables:",
        missingVariables.join(", ")
      );

      return NextResponse.json(
        {
          success: false,
          message: "Unable to submit enquiry. Please try again."
        },
        { status: 500 }
      );
    }

    // Save enquiry to MySQL
    await pool.execute(
      `INSERT INTO enquiries
      (
        full_name,
        mobile,
        email,
        programme,
        message,
        consent
      )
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

    console.log("Enquiry successfully saved to database.");

    // Return success response
    return NextResponse.json(
      {
        success: true,
        message: "Your enquiry has been submitted successfully."
      },
      { status: 201 }
    );

  } catch (error) {

    // Detailed error logging for Hostinger
    const dbError = error as {
      code?: string;
      errno?: number;
      sqlState?: string;
    };

    console.error(
      "Database error: " +
      JSON.stringify({
        code: dbError.code ?? "UNKNOWN",
        errno: dbError.errno ?? null,
        sqlState: dbError.sqlState ?? null
      })
    );

    // Do not expose database errors to visitors
    return NextResponse.json(
      {
        success: false,
        message: "Unable to submit enquiry. Please try again."
      },
      { status: 500 }
    );
  }
}
