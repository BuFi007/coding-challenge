import { Cookies } from "@/utils/constants.ts";
import { createClient } from "@bu-challenge/supabase/server";
import { addYears } from "date-fns";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export const preferredRegion = ["sao1", "sfo1", "fra1", "iad1"];

export async function GET(req: NextRequest) {
  const cookieStore = await cookies();
  const requestUrl = new URL(req.url);
  const code = requestUrl.searchParams.get("code");
  const client = requestUrl.searchParams.get("client");
  const returnTo = requestUrl.searchParams.get("return_to");
  const provider = requestUrl.searchParams.get("provider");

  const baseUrl = "http://localhost:3000";

  if (client === "desktop") {
    return NextResponse.redirect(`${baseUrl}/verify?code=${code}`);
  }

  if (provider) {
    cookieStore.set(Cookies.PreferredSignInProvider, provider, {
      expires: addYears(new Date(), 1),
    });
  }

  if (code) {
    const supabase = await createClient();
    try {
      const { data: exchangeData, error: exchangeError } =
        await supabase.auth.exchangeCodeForSession(code);

      if (exchangeError) {
        return NextResponse.json(
          { message: "Error exchanging code" },
          { status: 500 }
        );
      }

      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();

      if (session) {
        const userId = session.user.id;

        const { data: user, error: userIdError } = await supabase
          .from("users")
          .update({ email: session.user.email })
          .eq("id", session.user.id)
          .select("id")
          .single();

        if (userIdError) {
          if (process.env.NODE_ENV === "development") {
            console.error(
              "Could not find an user with such auth_user_id",
              userIdError
            );
          }
          return NextResponse.json(
            { message: "Could not find an user with such auth_user_id" },
            { status: 500 }
          );
        }
      }
    } catch (error) {
      if (process.env.NODE_ENV === "development") {
        console.error("Auth callback error:", error);
      }
      return NextResponse.json(
        { message: "Authentication error" },
        { status: 500 }
      );
    }
  }

  if (returnTo) {
    if (process.env.NODE_ENV === "development") {
      console.log("Redirecting to return URL:", returnTo);
    }
    return NextResponse.redirect(`${requestUrl.origin}/${returnTo}`);
  }

  if (process.env.NODE_ENV === "development") {
    console.log("Redirecting to origin");
  }
  return NextResponse.redirect(requestUrl.origin);
}
