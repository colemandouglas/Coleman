import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/supabase/server";

// GET /api/hello
// An example of the pattern every API route should follow: check who is
// asking, on the server, before doing anything else.
export async function GET() {
  const user = await getCurrentUser();

  if (!user) {
    return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  }

  return NextResponse.json({
    message: `Hello, ${user.email}!`,
    userId: user.id,
  });
}
