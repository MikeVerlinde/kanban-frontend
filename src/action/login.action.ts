'use server'

import { redirect } from "next/navigation";
import { api, ApiResponse } from "../utils/api.util";
import { cookies } from "next/headers";

export async function loginAction(prevState: any, formData: FormData) {

    const res: ApiResponse = await api.post('/auth/login', {
        body: Object.fromEntries(formData)
    })

    if (res.status === 401) {
        return {
            error: "Combinatie van gebruikersnaam en wachtwoord incorrect"
        }
    }

    if (!res.ok) {
        return {
            error: "Authenticatie niet gelukt"
        }
    }

    const cookieStore = await cookies()
    const cookieHeaders: string[] = res.headers.getSetCookie()

    for (const cookie of cookieHeaders) {
        const [nv, ...attrs] = cookie.split(";").map(s => s.trim());
        const eq = nv.indexOf("=");
        const name = nv.slice(0, eq);
        const value = nv.slice(eq + 1);

        const getAttr = (k: string) =>
            attrs.find(a => a.toLowerCase().startsWith(k.toLowerCase() + "="))?.split("=").slice(1).join("=");

        cookieStore.set(name, value, {
            path: getAttr("Path") ?? "/",
            domain: getAttr("Domain"),
            expires: getAttr("Expires") ? new Date(getAttr("Expires")!) : undefined,
            maxAge: getAttr("Max-Age") ? Number(getAttr("Max-Age")) : undefined,
            httpOnly: attrs.some(a => a.toLowerCase() === "httponly"),
            secure: attrs.some(a => a.toLowerCase() === "secure"),
            sameSite: (getAttr("SameSite")?.toLowerCase() as "lax" | "strict" | "none" | undefined),
        });
    }

    redirect('/')
}