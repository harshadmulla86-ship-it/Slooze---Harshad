import React, { useEffect, useRef, useState } from "react";

/**
 * LiveTracking: connects to ws://127.0.0.1:8000/ws/orders/{orderId}
 * Receives messages like: { status: "preparing", progress: 45, lat: ..., lon: ... }
 * For demo we animate a dot along an SVG path using progress (0-100).
 */

export default function LiveTracking({ orderId, userToken }) {
  const [status, setStatus] = useState("connecting");
  const [progress, setProgress] = useState(0);
  const [timeline, setTimeline] = useState([]);
  const wsRef = useRef(null);

  useEffect(() => {
    if (!orderId) return;
    const url = `ws://127.0.0.1:8000/ws/orders/${orderId}`;
    const ws = new WebSocket(url);
    wsRef.current = ws;

    ws.onopen = () => {
      setStatus("connected");
      // optional auth header not supported in raw WebSocket; send initial auth message
      if (userToken) ws.send(JSON.stringify({ type: "auth", token: userToken }));
    };

    ws.onmessage = (e) => {
      try {
        const payload = JSON.parse(e.data);
        if (payload.status) setStatus(payload.status);
        if (typeof payload.progress === "number") setProgress(payload.progress);
        if (payload.timeline) setTimeline(payload.timeline);
      } catch (err) {
        console.error("WS parse error", err);
      }
    };

    ws.onclose = () => setStatus("closed");
    ws.onerror = () => setStatus("error");

    return () => ws.close();
  }, [orderId, userToken]);

  // compute dot position on an SVG path using progress (0..100)
  // simple interpolation across a polyline points array
  const pathPoints = [
    [30, 40],
    [170, 40],
    [300, 120],
    [430, 60],
    [560, 140],
  ];

  function getPointAtProgress(p) {
    const t = Math.max(0, Math.min(1, p / 100));
    // map t along segments proportionally
    const segCount = pathPoints.length - 1;
    const seg = Math.min(segCount - 1, Math.floor(t * segCount));
    const localT = (t * segCount) - seg;
    const [x1, y1] = pathPoints[seg];
    const [x2, y2] = pathPoints[seg + 1];
    const x = x1 + (x2 - x1) * localT;
    const y = y1 + (y2 - y1) * localT;
    return { x, y };
  }

  const dot = getPointAtProgress(progress);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h3 className="text-xl font-semibold mb-2">Live Order Tracking</h3>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Map box */}
        <div className="md:col-span-2 p-4 bg-white/5 border border-white/10 rounded-xl">
          <svg viewBox="0 0 620 200" className="w-full h-48">
            {/* polyline path */}
            <polyline
              points={pathPoints.map((p) => p.join(",")).join(" ")}
              fill="none"
              stroke="#94f0ff"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeOpacity="0.15"
            />
            {/* path glow */}
            <polyline
              points={pathPoints.map((p) => p.join(",")).join(" ")}
              fill="none"
              stroke="#06b6d4"
              strokeWidth="2"
              strokeDasharray="6 8"
              strokeOpacity="0.06"
            />
            {/* moving dot */}
            <circle cx={dot.x} cy={dot.y} r="8" fill="#06b6d4" stroke="#fff" strokeWidth="2" />
            {/* vehicle icon small */}
            <g transform={`translate(${dot.x - 10}, ${dot.y - 18}) scale(.9)`}>
              <rect width="22" height="12" rx="2" fill="#06b6d4" opacity="0.95" />
              <circle cx="6" cy="12" r="2" fill="#fff" />
              <circle cx="16" cy="12" r="2" fill="#fff" />
            </g>
            {/* start and dest */}
            <circle cx={pathPoints[0][0]} cy={pathPoints[0][1]} r="5" fill="#fff" opacity="0.12" />
            <circle cx={pathPoints[pathPoints.length - 1][0]} cy={pathPoints[pathPoints.length - 1][1]} r="6" fill="#fff" opacity="0.22" />
          </svg>

          <div className="mt-4">
            <div className="w-full bg-white/6 rounded-full h-3 overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${progress}%`,
                  background: "linear-gradient(90deg,#06b6d4,#7c3aed)",
                  transition: "width 0.6s ease",
                }}
              />
            </div>
            <div className="flex justify-between mt-2 text-sm text-gray-300">
              <div>Progress: {Math.round(progress)}%</div>
              <div>Status: <span className="text-cyan-300 font-medium">{status}</span></div>
            </div>
          </div>
        </div>

        {/* Order details / timeline */}
        <div className="p-4 bg-white/5 border border-white/10 rounded-xl">
          <h4 className="font-semibold mb-2">Order #{orderId}</h4>
          <div className="mb-4 text-sm text-gray-300">
            Live updates are delivered from the backend. Use this to demo order lifecycle.
          </div>

          <ol className="space-y-3">
            {["created","accepted","preparing","out_for_delivery","delivered"].map((step,i) => {
              const mapLabel = step.replace(/_/g," ");
              const stepProgress = (i / 4) * 100;
              const done = progress >= stepProgress;
              return (
                <li key={step} className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${done ? "bg-cyan-400" : "bg-white/6"}`} />
                  <div className="text-sm text-gray-200">{mapLabel}</div>
                </li>
              );
            })}
          </ol>

          <div className="mt-4">
            <button
              onClick={() => {
                // for testing: send control message to backend to fast-forward (works only if backend accepts ws commands)
                try {
                  wsRef?.current?.send(JSON.stringify({ type: "advance" }));
                } catch {}
              }}
              className="px-4 py-2 rounded bg-cyan-500 text-white hover:bg-cyan-400"
            >
              (Demo) Advance
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
