// Stub for WebSocket upgrade (needs Node server config)
// This will later be replaced with ws or socket.io integration
export default function handler(req, res) {
  res.status(200).json({ message: "Realtime endpoint placeholder" });
}