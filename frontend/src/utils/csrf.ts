
//CSRFトークンをクッキーから取り出す
export function getCsrfToken(): string {
    const match = document.cookie.match(/(?:^|; )csrf_token=([^;]*)/);
    return match ? decodeURIComponent(match[1]) : "";
}