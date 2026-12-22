export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname === "www.spartasite.com") {
    return Response.redirect(
      "https://spartasite.com" + url.pathname + url.search,
      301
    );
  }
  return context.next();
}
