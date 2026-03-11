const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

const CHANNEL_ACCESS_TOKEN = "/xnMtM6UNg3jphWCp4mUsBOYrRX9PrK+MTE0KgB4EtiHSQeKDu9mghad3hb2Z0ead+eUyJUEpRkENw3jDKvq8kRP8SRZNELd9iyg9/icuWbNH8uDiXxd2qpBZuja+PQa8T9KIdRDQeUrnaQrHxTVmQdB04t89/1O/w1cDnyilFU=";

app.post("/webhook", async (req, res) => {
  const events = req.body.events;

  if (!events) return res.sendStatus(200);

  const event = events[0];

  if (event.type === "message" && event.message.type === "text") {
    const text = event.message.text;

    if (text === "สั่งซื้อ") {

      const flex = {
        type: "bubble",
        body: {
          type: "box",
          layout: "vertical",
          contents: [
            {
              type: "text",
              text: "สั่งซื้อ",
              weight: "bold",
              size: "xl"
            },
            {
              type: "button",
              style: "primary",
              action: {
                type: "message",
                label: "เซ็ตเริ่มต้น 10 ซอง 590 บาท",
                text: "สั่งซื้อ 10 ซอง"
              }
            },
            {
              type: "button",
              style: "primary",
              action: {
                type: "message",
                label: "เซ็ตแนะนำ 20 ซอง 990 บาท",
                text: "สั่งซื้อ 20 ซอง"
              }
            },
            {
              type: "button",
              style: "primary",
              action: {
                type: "message",
                label: "เซ็ตคุ้มสุด 40 ซอง 1,790 บาท",
                text: "สั่งซื้อ 40 ซอง"
              }
            }
          ]
        }
      };

      await axios.post(
        "https://api.line.me/v2/bot/message/reply",
        {
          replyToken: event.replyToken,
          messages: [
            {
              type: "flex",
              altText: "เมนูสั่งซื้อ",
              contents: flex
            }
          ]
        },
        {
          headers: {
            Authorization: `Bearer ${CHANNEL_ACCESS_TOKEN}`
          }
        }
      );
    }
  }

  res.sendStatus(200);
});

app.get("/", (req, res) => {
  res.send("LINE BOT RUNNING");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running"));
