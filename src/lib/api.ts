const request = (path: string, options: RequestInit) =>
    fetch(path, {
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        ...options,
    });

export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
    let res = await request(path, options);

    // No (or expired) token: ask the server for a fresh one, then retry once
    if (res.status === 401) {
        const refresh = await fetch("/api/jwt", { method: "POST", credentials: "include" });
        if (refresh.ok) res = await request(path, options);
    }

    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.message || "Something went wrong");
    return data;
}