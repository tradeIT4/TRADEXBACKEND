import express from "express";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const response = await fetch(
      "https://api.massive.com/v3/reference/dividends",
      {
        headers: {
          Authorization: `Bearer ${process.env.MASSIVE_API_KEY}`,
        },
      }
    );

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error("Dividend API error:", error);
    res.status(500).json({ message: "Failed to fetch dividends" });
  }
});

export default router;
