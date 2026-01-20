import { ReadonlyRequestCookies } from "next/dist/server/web/spec-extension/adapters/request-cookies"

if (!process.env.NEXT_PUBLIC_API_BASE_URL) {
    throw new Error('ENV variables incomplete.')
}

type Init = Omit<RequestInit, 'body'> & {
    params?: { [key: string]: any },
    body?: { [key: string]: string | number | boolean | null | undefined | Object },
    cookieStore?: Promise<ReadonlyRequestCookies>,
}

export type ApiResponse = {
    data: any,
    status: number,
    ok: boolean,
    headers: Headers
}

const request = async (
    method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE',
    route: string,
    init?: Init
): Promise<ApiResponse> => {

    // Extract options
    let body, params, cookieStore = undefined
    let rest = {}
    if (init)({ body, params, cookieStore, ...rest } = init)

    // URL
    let url: string = `${process.env.NEXT_PUBLIC_API_BASE_URL}${route}`

    // Add query paramters
    if (params) {
        url += '?' + new URLSearchParams(params)
    }

    // Filter body
    if (body) {
        body = Object.fromEntries(
            Object.entries(body).filter(([key, _]) => !key.startsWith('$ACTION'))
        )
    }

    // Send request
    const res: Response = await fetch(
        url,
        {
            ...rest,
            method,
            headers: {
                ...init?.headers,
                ...(body ? { 'Content-Type': 'application/json' } : undefined),
                ...(cookieStore ? {
                    cookie: (await cookieStore).getAll().map(cookie => `${cookie.name}=${cookie.value}`).join('; ')
                } : undefined)
            },
            body: body ? JSON.stringify(body) : undefined
        }
    )

    // Parse response
    let responseParsed
    try {

        const contentType: string | null = res.headers.get('content-type');
       
        if (contentType && contentType.includes('application/json')) {
            responseParsed = await res.json();
        } else {
            responseParsed = await res.text();
        }
    } catch (error) {
        throw new Error(`Failed to parse response: ${await res.text()}`);
    }

    return {
        data: responseParsed,
        status: res.status,
        ok: res.ok,
        headers: res.headers
    }
}

export const api = {
    get: (route: string, init?: Init) => request('GET', route, init),
    post: (route: string, init?: Init) => request('POST', route, init),
    put: (route: string, init?: Init) => request('PUT', route, init),
    patch: (route: string, init?: Init) => request('PATCH', route, init),
    delete: (route: string, init?: Init) => request('DELETE', route, init),
}