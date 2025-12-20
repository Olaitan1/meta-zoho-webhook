const express = require("express");
const axios = require("axios");
const dotenv = require("dotenv");
dotenv.config();
const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3000;
const FORWARD_URL = process.env.FORWARD_URL;

// app.post("/webhook", async (req, res) => {
//   const payload = req.body;

//   console.log("Webhook received:", payload);

//   try {
//     await axios.post(FORWARD_URL, payload, {
//       headers: {
//         "Content-Type": "application/json",
//       },
//     });

//     return res.status(200).json({
//       status: "success",
//       received: payload?.hbd_challenge || payload?.type || payload,
//     });
//   } catch (error) {
//     console.error("Forwarding failed:", error.message);

//     return res.status(200).json({
//       status: "received_but_forward_failed",
//       received: payload?.event || payload,
//     });
//   }
// });
app.get("/webhook", (req, res) => {
  const VERIFY_TOKEN = process.env.FB_VERIFY_TOKEN;

  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode === "subscribe" && token === VERIFY_TOKEN) {
    console.log("Webhook verified successfully");
    return res.status(200).send(challenge);
  }

  return res.sendStatus(403);
});

app.listen(PORT, () => {
    console.log(`Webhook listener running on port ${PORT}`);
});
