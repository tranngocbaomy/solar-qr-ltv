require("dotenv").config();
const express = require("express");
const path = require("path");

const app = express();
app.use(express.json({ limit: "2mb" }));
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/tts", async (req, res) => {
  try {
    const { text, language } = req.body || {};
    if (!text || !["vi", "en"].includes(language)) {
      return res.status(400).json({ error: "Thiếu nội dung hoặc ngôn ngữ không hợp lệ." });
    }
    const apiKey = process.env.ELEVENLABS_API_KEY;
    const voiceId = language === "vi"
      ? process.env.ELEVENLABS_VOICE_ID_VI
      : process.env.ELEVENLABS_VOICE_ID_EN;

    if (!apiKey || !voiceId) {
      return res.status(503).json({
        error: "Chưa cấu hình ElevenLabs. Bạn có thể dùng giọng đọc có sẵn của trình duyệt trong lúc thiết lập."
      });
    }

    const response = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}/with-timestamps`,
      {
        method: "POST",
        headers: {
          "xi-api-key": apiKey,
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          text,
          model_id: process.env.ELEVENLABS_MODEL_ID || "eleven_multilingual_v2",
          voice_settings: { stability: 0.72, similarity_boost: 0.78, style: 0.12, use_speaker_boost: true }
        })
      }
    );

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const message = data.detail?.message || data.detail?.status || data.message || "ElevenLabs không thể tạo giọng đọc.";
      return res.status(response.status).json({ error: message });
    }
    res.json({
      audio_base64: data.audio_base64,
      alignment: data.normalized_alignment || data.alignment || null
    });
  } catch (error) {
    res.status(500).json({ error: "Không thể kết nối dịch vụ giọng đọc. Vui lòng thử lại." });
  }
});

// Tự động chuyển sang cổng kế tiếp nếu cổng 3000 đang được website khác sử dụng.
const preferredPort = Number(process.env.PORT) || 3000;
const server = app.listen(preferredPort, () => {
  const actualPort = server.address().port;
  console.log(`Solar QR đang chạy tại http://localhost:${actualPort}`);
});
server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    const nextPort = preferredPort + 1;
    console.log(`Cổng ${preferredPort} đang được sử dụng. Đang thử cổng ${nextPort}...`);
    const fallbackServer = app.listen(nextPort, () => {
      console.log(`Solar QR đang chạy tại http://localhost:${fallbackServer.address().port}`);
    });
    fallbackServer.on("error", (fallbackError) => {
      console.error("Không thể khởi động Solar QR:", fallbackError.message);
      process.exit(1);
    });
  } else {
    console.error("Không thể khởi động Solar QR:", error.message);
    process.exit(1);
  }
});
