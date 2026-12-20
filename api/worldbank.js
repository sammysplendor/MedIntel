export default async function handler(req, res) {
  try {
    const { path, ...params } = req.query;

    if (!path || !path.startsWith("country")) {
      return res.status(400).json({
        error: "Invalid World Bank API path",
      });
    }

    const query = new URLSearchParams(params).toString();

    const response = await fetch(
      `https://api.worldbank.org/v2/${path}?${query}`,
    );

    const data = await response.json();

    /* 
      const url = `https://api.worldbank.org/v2/${path}?${query}`;

      console.log("WORLD BANK REQUEST URL:", url);

      const response = await fetch(url);

      console.log("WORLD BANK STATUS:", response.status);
      console.log(
        "WORLD BANK CONTENT TYPE:",
        response.headers.get("content-type"),
      );

      const responseText = await response.text();

      console.log("WORLD BANK RESPONSE:", responseText.slice(0, 500));

      const data = JSON.parse(responseText);
    */

    return res.status(response.status).json(data);
  } catch (error) {
    console.error("World Bank proxy error:", error);

    return res.status(500).json({
      error: "Unable to fetch World Bank data",
    });
  }
}
