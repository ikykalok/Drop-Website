"use client";

import React, { useEffect, useRef, useState } from "react";
import { Download, Mic, Square, Volume2 } from "lucide-react";
import type { ToolItem } from "@/lib/catalog-types";
import { formatBytes } from "@/lib/storage";
import { ToolDropzone, downloadBlob } from "../ToolDropzone";

function encodeWav(buffer: AudioBuffer): Blob {
  const numCh = buffer.numberOfChannels;
  const len = buffer.length * numCh * 2;
  const out = new ArrayBuffer(44 + len);
  const view = new DataView(out);
  const writeStr = (off: number, s: string) => {
    for (let i = 0; i < s.length; i++) view.setUint8(off + i, s.charCodeAt(i));
  };
  writeStr(0, "RIFF");
  view.setUint32(4, 36 + len, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numCh, true);
  view.setUint32(24, buffer.sampleRate, true);
  view.setUint32(28, buffer.sampleRate * numCh * 2, true);
  view.setUint16(32, numCh * 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, "data");
  view.setUint32(40, len, true);

  let offset = 44;
  for (let i = 0; i < buffer.length; i++) {
    for (let ch = 0; ch < numCh; ch++) {
      const sample = Math.max(-1, Math.min(1, buffer.getChannelData(ch)[i]));
      view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
      offset += 2;
    }
  }
  return new Blob([out], { type: "audio/wav" });
}

export function MediaStudioEngine({ tool }: { tool: ToolItem }) {
  const s = tool.slug;

  if (
    s === "tone-generator" ||
    s === "noise-generator" ||
    s === "frequency-sweep" ||
    s === "binaural-beats" ||
    s === "dtmf-generator" ||
    s === "metronome"
  ) {
    return <SynthWorkspace mode={s} />;
  }

  if (s === "voice-recorder" || s === "webcam-recorder" || s === "screen-recorder" || s === "webcam-photo") {
    return <RecorderWorkspace mode={s} />;
  }

  return <MediaFileWorkspace tool={tool} />;
}

function SynthWorkspace({ mode }: { mode: string }) {
  const [freq, setFreq] = useState(440);
  const [bpm, setBpm] = useState(120);
  const [playing, setPlaying] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const timerRef = useRef<number | null>(null);

  const togglePlay = () => {
    if (playing) {
      oscRef.current?.stop();
      if (timerRef.current) clearInterval(timerRef.current);
      ctxRef.current?.close();
      setPlaying(false);
      return;
    }
    const ctx = new AudioContext();
    ctxRef.current = ctx;

    if (mode === "metronome") {
      const tick = () => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.value = 880;
        gain.gain.setValueAtTime(0.3, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
        osc.connect(gain).connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.05);
      };
      tick();
      timerRef.current = window.setInterval(tick, (60 / bpm) * 1000);
      setPlaying(true);
      return;
    }

    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.value = freq;
    osc.connect(ctx.destination);
    osc.start();
    oscRef.current = osc;
    setPlaying(true);
  };

  return (
    <div className="max-w-[520px] rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-6 space-y-5">
      <div className="flex items-center gap-3">
        <Volume2 className="w-5 h-5 text-[var(--cat-accent)]" />
        <span className="font-bold text-[15px]">
          {mode === "metronome" ? `${bpm} BPM` : `${freq} Hz`}
        </span>
      </div>

      {mode === "metronome" ? (
        <input
          type="range"
          min={40}
          max={220}
          value={bpm}
          onChange={(e) => setBpm(Number(e.target.value))}
          className="w-full accent-[var(--cat)]"
        />
      ) : (
        <input
          type="range"
          min={80}
          max={2000}
          value={freq}
          onChange={(e) => {
            const v = Number(e.target.value);
            setFreq(v);
            if (oscRef.current) oscRef.current.frequency.value = v;
          }}
          className="w-full accent-[var(--cat)]"
        />
      )}

      <button
        type="button"
        onClick={togglePlay}
        className="h-10 px-5 rounded-[var(--r)] bg-[var(--cat)] text-[var(--ink)] font-bold text-[13.5px] tactile cursor-pointer"
      >
        {playing ? "Stop Audio" : "Play Audio"}
      </button>
    </div>
  );
}

function RecorderWorkspace({ mode }: { mode: string }) {
  const [recording, setRecording] = useState(false);
  const [url, setUrl] = useState("");
  const urlRef = useRef("");
  const recRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  useEffect(() => {
    return () => {
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    };
  }, []);

  const start = async () => {
    try {
      const stream =
        mode === "screen-recorder"
          ? await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true })
          : mode === "webcam-recorder" || mode === "webcam-photo"
          ? await navigator.mediaDevices.getUserMedia({ video: true, audio: true })
          : await navigator.mediaDevices.getUserMedia({ audio: true });

      const rec = new MediaRecorder(stream);
      chunksRef.current = [];
      rec.ondataavailable = (e) => e.data.size && chunksRef.current.push(e.data);
      rec.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunksRef.current, {
          type: mode === "voice-recorder" ? "audio/webm" : "video/webm",
        });
        if (urlRef.current) URL.revokeObjectURL(urlRef.current);
        const nextUrl = URL.createObjectURL(blob);
        urlRef.current = nextUrl;
        setUrl(nextUrl);
      };
      rec.start();
      recRef.current = rec;
      setRecording(true);
    } catch {
      // permission denied
    }
  };

  const stop = () => {
    recRef.current?.stop();
    setRecording(false);
  };

  return (
    <div className="max-w-[580px] rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-6 space-y-4">
      <button
        type="button"
        onClick={recording ? stop : start}
        className="h-10 px-5 rounded-[var(--r)] bg-[var(--cat)] text-[var(--ink)] font-bold text-[13.5px] inline-flex items-center gap-2 tactile cursor-pointer"
      >
        {recording ? <Square className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
        {recording ? "Stop Recording" : "Start Recording"}
      </button>
      {url && (
        <div className="space-y-3 pt-2">
          {mode === "voice-recorder" ? (
            <audio src={url} controls className="w-full" />
          ) : (
            <video src={url} controls className="w-full rounded-[var(--r)]" />
          )}
          <a
            href={url}
            download={`${mode}.webm`}
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold underline"
          >
            <Download className="w-3.5 h-3.5" /> Download WebM
          </a>
        </div>
      )}
    </div>
  );
}

function MediaFileWorkspace({ tool }: { tool: ToolItem }) {
  const [file, setFile] = useState<File | null>(null);
  const [url, setUrl] = useState("");
  const urlRef = useRef("");
  const [audioInfo, setAudioInfo] = useState<{
    duration: number;
    sampleRate: number;
    channels: number;
    buffer: AudioBuffer;
  } | null>(null);
  const [frameDataUrl, setFrameDataUrl] = useState("");
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    return () => {
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    };
  }, []);

  const isVideo = file?.type.startsWith("video/") || tool.slug.startsWith("video-");

  const handleFiles = async (files: File[]) => {
    const f = files[0];
    if (!f) return;
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    const nextUrl = URL.createObjectURL(f);
    urlRef.current = nextUrl;
    setFile(f);
    setUrl(nextUrl);

    if (f.type.startsWith("audio/") || tool.slug.startsWith("audio-")) {
      try {
        const ctx = new AudioContext();
        const buf = await ctx.decodeAudioData(await f.arrayBuffer());
        setAudioInfo({
          duration: buf.duration,
          sampleRate: buf.sampleRate,
          channels: buf.numberOfChannels,
          buffer: buf,
        });
      } catch {
        // fallback to native audio element
      }
    }
  };

  const captureVideoFrame = () => {
    const v = videoRef.current;
    if (!v) return;
    const c = document.createElement("canvas");
    c.width = v.videoWidth;
    c.height = v.videoHeight;
    const ctx = c.getContext("2d");
    if (ctx) {
      ctx.drawImage(v, 0, 0);
      setFrameDataUrl(c.toDataURL("image/png"));
    }
  };

  if (!file) {
    return (
      <ToolDropzone
        category={tool.primaryCategory}
        accept="audio/*,video/*"
        title={`Drop audio or video for ${tool.name}`}
        subtitle="Inspect metadata, extract frames, or export WAV locally in your browser."
        toolSlug={tool.slug}
        onFiles={handleFiles}
      />
    );
  }

  return (
    <div className="space-y-4">
      <div className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="font-bold text-[14px]">{file.name}</div>
          <div className="text-[12px] text-[var(--ink-3)]">
            {formatBytes(file.size)} · {file.type || "media"}
            {audioInfo &&
              ` · ${audioInfo.duration.toFixed(2)}s · ${audioInfo.sampleRate} Hz · ${audioInfo.channels}ch`}
          </div>
        </div>
        {audioInfo && (
          <button
            type="button"
            onClick={() => downloadBlob(encodeWav(audioInfo.buffer), `${file.name}.wav`)}
            className="h-9 px-3.5 rounded-[var(--r-sm)] bg-[var(--ink)] text-[var(--paper)] text-[12.5px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" /> Export WAV
          </button>
        )}
      </div>

      {isVideo ? (
        <div className="space-y-3">
          <video
            ref={videoRef}
            src={url}
            controls
            className="w-full max-h-[420px] rounded-[var(--r-lg)] bg-black"
          />
          <button
            type="button"
            onClick={captureVideoFrame}
            className="h-9 px-4 rounded-[var(--r)] bg-[var(--cat)] text-[var(--ink)] font-semibold text-[13px] cursor-pointer"
          >
            Capture Current Frame (PNG)
          </button>
          {frameDataUrl && (
            <div className="space-y-2">
              <img
                src={frameDataUrl}
                alt="Captured frame"
                className="max-h-[280px] rounded-[var(--r)] border border-[var(--edge)]"
              />
              <a
                href={frameDataUrl}
                download="video-frame.png"
                className="inline-block text-[12.5px] font-semibold underline"
              >
                Download Frame PNG
              </a>
            </div>
          )}
        </div>
      ) : (
        <audio src={url} controls className="w-full" />
      )}
    </div>
  );
}
