import { NextResponse } from "next/server";

export async function POST(request: Request) {
    try {
        const data = await request.json();

        // Simulate email sending delay
        await new Promise((resolve) => setTimeout(resolve, 1500));

        console.log("Contact form submission received:", data);

        return NextResponse.json({ success: true, message: "Message sent successfully" });
    } catch (error) {
        return NextResponse.json({ success: false, error: "Failed to process request" }, { status: 500 });
    }
}
