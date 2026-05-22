// MoodBackground — animated soft gradient blobs for Claymorphism.

export default function MoodBackground({ className = "" }) {
  return (
    <div aria-hidden="true" className={"pointer-events-none absolute inset-0 overflow-hidden " + className}>
      <div className="absolute -top-1/3 -left-1/4 h-[60%] w-[60%] rounded-full opacity-60"
           style={{ background: "radial-gradient(circle, #a855f766, transparent 70%)", filter: "blur(60px)", animation: "blob-1 26s ease-in-out infinite alternate" }} />
      <div className="absolute -bottom-1/3 -right-1/4 h-[70%] w-[70%] rounded-full opacity-60"
           style={{ background: "radial-gradient(circle, #ec489966, transparent 70%)", filter: "blur(60px)", animation: "blob-2 32s ease-in-out infinite alternate" }} />
      <div className="absolute top-1/3 left-1/2 h-[40%] w-[40%] rounded-full opacity-50"
           style={{ background: "radial-gradient(circle, #9333ea44, transparent 70%)", filter: "blur(60px)", animation: "blob-3 22s ease-in-out infinite alternate" }} />
      <style>{`
        @keyframes blob-1 { from { transform: translate(0,0) scale(1); } to { transform: translate(8%, 12%) scale(1.1); } }
        @keyframes blob-2 { from { transform: translate(0,0) scale(1); } to { transform: translate(-8%, -8%) scale(1.08); } }
        @keyframes blob-3 { from { transform: translate(0,0) scale(1); } to { transform: translate(-6%, 6%) scale(0.95); } }
      `}</style>
    </div>
  );
}
