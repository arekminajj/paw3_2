import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();

app.use(cors());

app.get("/stations", async (req, res) => {
  const r = await fetch("https://www.ncei.noaa.gov/cdo-web/api/v2/stations", {
    headers: { token: "KyhSabAqcQKhBNWVXHhMtuWqtSKlKzAk" },
  });
  const data = await r.json();

  res.json(data);
});

app.get("/locations", async (req, res) => {
  const r = await fetch("https://www.ncei.noaa.gov/cdo-web/api/v2/locations", {
    headers: { token: "KyhSabAqcQKhBNWVXHhMtuWqtSKlKzAk" },
  });
  const data = await r.json();

  res.json(data);
});

app.listen(3000);
