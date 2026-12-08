const KEY = "ugc_session_id";

function sessionId(): string {
  try {
    let id = sessionStorage.getItem(KEY);
    if (!id) {
      id = crypto.randomUUID();
      sessionStorage.setItem(KEY, id);
    }
    return id;
  } catch {
    return "anonymous";
  }
}

/** Ölçüm olayı gönderir; hata kullanıcı akışını asla etkilemez. brief_matched ve
 *  request_submitted sunucuda kaydedilir, burada gönderilmez. */
export function track(
  name: "brief_started" | "creator_apply_opened",
  props?: Record<string, unknown>
): void {
  try {
    void fetch("/api/events", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name, sessionId: sessionId(), props }),
      keepalive: true,
    }).catch(() => {});
  } catch {
    // yok say
  }
}
