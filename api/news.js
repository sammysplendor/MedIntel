export default async function handler(req, res) {
  try {
    // Only allow GET requests
    if (req.method !== "GET") {
      return res.status(405).json({
        error: "Method not allowed",
      });
    }

    // Get the endpoint and query parameters
    const { endpoint, ...params } = req.query;

    // Allow only supported GNews endpoints
    const allowedEndpoints = ["top-headlines", "search"];

    if (!allowedEndpoints.includes(endpoint)) {
      return res.status(400).json({
        error: "Invalid GNews endpoint",
      });
    }

    // Get the API key from Vercel's environment variables
    const apiKey = globalThis.process?.env?.GNEWS_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        error: "GNews API key is not configured",
      });
    }

    // Build the request URL
    const query = new URLSearchParams({
      ...params,
      apikey: apiKey,
    }).toString();

    const response = await fetch(
      `https://gnews.io/api/v4/${endpoint}?${query}`,
    );

    // Get the response from GNews
    const data = await response.json();

    // Return the response to the frontend
    return res.status(response.status).json(data);
  } catch (error) {
    console.error("GNews proxy error:", error);

    return res.status(500).json({
      error: "Unable to fetch GNews data",
    });
  }
}
