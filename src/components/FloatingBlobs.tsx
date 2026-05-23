export default function FloatingBlobs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Cyan Blob left */}
      <div className="absolute top-[10%] left-[-10%] w-[45vw] h-[45vw] rounded-full bg-neon-blue/10 blur-[120px] animate-pulse-slow" />

      {/* Purple Blob right */}
      <div className="absolute top-[35%] right-[-15%] w-[50vw] h-[50vw] rounded-full bg-neon-purple/8 blur-[150px] animate-pulse-slow" style={{ animationDelay: "-3s" }} />

      {/* Pink Blob bottom key area */}
      <div className="absolute bottom-[20%] left-[15%] w-[40vw] h-[40vw] rounded-full bg-neon-pink/5 blur-[130px] animate-pulse-slow" style={{ animationDelay: "-6s" }} />

      {/* Violet/Indigo Center Top Blob */}
      <div className="absolute top-[-5%] left-[40%] w-[35vw] h-[35vw] rounded-full bg-neon-violet/12 blur-[140px] animate-pulse-slow" style={{ animationDelay: "-9s" }} />
    </div>
  );
}
