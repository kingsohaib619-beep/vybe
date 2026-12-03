 "use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, Video, MessageCircle, Mic, MicOff, Camera, CameraOff, SkipForward, PhoneOff, ShieldAlert, Send, Globe2 } from "lucide-react";

function ChatScreen() {
  const params = useSearchParams();
  const mode = params.get("mode") || "video";
  const isText = mode === "text";

  return (
    <main className="chat-page">
      <header className="chat-topbar">
        <Link href="/" className="back-link"><ArrowLeft size={18} /> <span>Back</span></Link>
        <Link href="/" className="brand"><span className="brand-mark"><span /></span><span>vybe</span></Link>
        <div className="secure-label"><span /> Private session</div>
      </header>
      <div className="chat-shell">
        <div className="chat-title"><div><span className="eyebrow"><span className="eyebrow-dot" /> READY WHEN YOU ARE</span><h1>{isText ? "Text chat" : "Video chat"}</h1><p>Meet someone new. Keep it kind.</p></div><div className="match-status"><span /> Waiting for a connection</div></div>
        <div className={isText ? "chat-layout text-only" : "chat-layout"}>
          {!isText && <section className="video-placeholder"><div className="video-empty"><div className="pulse-icon"><Video size={27} /></div><h2>Looking for someone...</h2><p>Your next conversation could be anywhere.</p></div><div className="video-label">YOU</div></section>}
          <section className="message-panel">
            <div className="message-header"><div><MessageCircle size={17} /><b>Conversation</b></div><span>New chat</span></div>
            <div className="message-empty"><div className="message-symbol"><MessageCircle size={22} /></div><b>Your conversation starts here</b><p>Once you’re connected, say hello and break the ice.</p></div>
            <form className="message-compose" onSubmit={e => e.preventDefault()}><input aria-label="Message" placeholder="Write a message..." disabled /><button disabled aria-label="Send message"><Send size={17} /></button></form>
          </section>
        </div>
        <div className="call-controls">
          <button className="control-button" disabled title="Microphone"><Mic size={19} /></button>
          <button className="control-button" disabled title="Camera"><Camera size={19} /></button>
          <button className="next-button" disabled><SkipForward size={18} /> Next</button>
          <button className="end-button" disabled><PhoneOff size={18} /> End</button>
        </div>
        <p className="chat-disclaimer"><ShieldAlert size={14} /> Never share personal information. Report anyone who makes you uncomfortable.</p>
      </div>
    </main>
  );
}

export default function ChatPage() {
  return <Suspense fallback={<div className="loading">Loading VYBE…</div>}><ChatScreen /></Suspense>;
}
