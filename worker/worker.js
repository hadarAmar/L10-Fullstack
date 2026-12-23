export default {
  async fetch(request) {
    const headers = {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Cache-Control": "no-store"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers });
    }

    if (request.method !== "GET") {
      return new Response(JSON.stringify({
        error: "Method not allowed"
      }), { status: 405, headers });
    }

    return new Response(JSON.stringify({
      status: "success",
      owner: "Hadar Amar",
      project: "AI Fashion Lab",
      message: "החיבור לשרת בענן הצליח!",
      tools: [
        "Outfit Recommendations",
        "Trend Analysis",
        "Wardrobe Management"
      ],
      timestamp: new Date().toISOString()
    }), { headers });
  }
};
