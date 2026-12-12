// The build scripts in /tools/ are for maintaining the site, not for visitors.
export const onRequest = () => new Response("Not found", { status: 404 });
