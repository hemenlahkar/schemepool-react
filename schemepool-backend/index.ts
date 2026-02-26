const port = 3001;
const jsonFilePath = "./scheme.json";

Bun.serve({
  port,
  async fetch(request) {
    const url = new URL(request.url);

    if (request.method === "GET" && url.pathname === "/api/schemes") {
      try {
        const file = Bun.file(jsonFilePath);
        const exists = await file.exists();
        if (!exists) {
          return new Response("schemes.json not found", { status: 404 });
        }

        const jsonData = await file.json();

        return new Response(JSON.stringify(jsonData), {
          headers: {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*", // for resolving CROS error
            "Access-Control-Allow-Methods": "GET",
          },
        });
      } catch (error) {
        console.error(error);
        return new Response("Internal Server Error", { status: 500 });
      }
    }

    if (request.method === "OPTIONS") {
      return new Response(null, {
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET",
        },
      });
    }

    return new Response("Not Found", { status: 404 });
  },
});

console.log(`Bun API server running at http://localhost:${port}/api/schemes`);
