"use client";

import { useState, useCallback, useMemo } from "react";
import confetti from "canvas-confetti";

function celebrate() {
  const duration = 3 * 1000;
  const end = Date.now() + duration;

  const colors = ["#ff6b9d", "#c44569", "#ffa8c5", "#f8b500", "#e84393"];

  (function frame() {
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors,
    });
    confetti({
      particleCount: 4,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors,
    });
    confetti({
      particleCount: 6,
      spread: 100,
      origin: { y: 0.6 },
      colors,
      ticks: 200,
      gravity: 1.2,
      scalar: 1.2,
      drift: 0,
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();

  // Big center burst
  confetti({
    particleCount: 100,
    spread: 70,
    origin: { y: 0.5 },
  });
}

export default function Home() {
  const [accepted, setAccepted] = useState(false);
  const [noClicks, setNoClicks] = useState(0);

  const handleYes = useCallback(() => {
    setAccepted(true);
    celebrate();
  }, []);

  const handleNo = useCallback(() => {
    setNoClicks((c) => c + 1);
  }, []);

  const yesScale = 1 + noClicks * 0.15;

  const balloons = useMemo(
    () =>
      accepted
        ? [...Array(20)].map((_, i) => ({
            id: i,
            left: Math.random() * 100,
            delay: i * 0.2,
            duration: 6 + Math.random() * 4,
            color:
              ["#ff6b9d", "#ffa8c5", "#e84393", "#f8b500", "#c44569"][i % 5],
          }))
        : [],
    [accepted]
  );

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-x-hidden overflow-y-auto bg-gradient-to-br from-rose-100 via-pink-50 to-red-100 px-4 py-8 sm:px-6 sm:py-12 font-sans">
      {/* Floating balloons background */}
      {accepted && (
        <div className="pointer-events-none fixed inset-0 z-10">
          {balloons.map((b) => (
            <div
              key={b.id}
              className="absolute"
              style={{
                left: `${b.left}%`,
                bottom: "-50px",
                animation: `float-up ${b.duration}s ease-in-out ${b.delay}s forwards`,
              }}
            >
              <div
                className="h-12 w-8 rounded-full"
                style={{
                  background: `linear-gradient(135deg, ${b.color} 40%, #fff 40%)`,
                  transform: "rotate(-20deg)",
                  boxShadow: "inset -5px -5px 10px rgba(0,0,0,0.1)",
                }}
              />
              <div
                className="absolute -bottom-2 left-1/2 h-3 w-px -translate-x-1/2 bg-rose-300"
                style={{ transform: "rotate(-20deg) translateX(-50%)" }}
              />
            </div>
          ))}
        </div>
      )}

      <main
        className={`relative z-20 flex w-full max-w-lg flex-col items-center gap-6 px-4 transition-all duration-500 sm:max-w-xl sm:gap-8 sm:px-6 md:max-w-2xl md:gap-10 ${
          accepted ? "scale-95 opacity-90" : ""
        }`}
      >
        {!accepted ? (
          <>
            <div className="text-center">
              <h1 className="mb-2 font-serif text-3xl font-bold tracking-tight text-rose-900 sm:text-4xl md:text-5xl">
                Caroline Akosua Akesi Eshun
              </h1>
              <p className="text-lg text-rose-700 sm:text-xl md:text-2xl">
                Will you be my Valentine?
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <button
                onClick={handleYes}
                className="rounded-full bg-gradient-to-r from-rose-500 to-pink-500 px-6 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:from-rose-600 hover:to-pink-600 hover:shadow-xl hover:shadow-rose-300/50 active:scale-95 sm:px-8 sm:py-4"
                style={{ transform: `scale(${yesScale})` }}
              >
                Yes! 💕
              </button>
              <button
                onClick={handleNo}
                className="rounded-full border-2 border-rose-300 bg-white/80 px-5 py-2.5 font-medium text-rose-700 backdrop-blur transition-all hover:border-rose-400 hover:bg-rose-50 active:scale-95 sm:px-6 sm:py-3"
              >
                No
              </button>
            </div>
          </>
        ) : (
          <div className="animate-celebrate-in flex w-full max-w-2xl flex-col items-center gap-6 sm:gap-8">
            <h2 className="bg-gradient-to-r from-rose-600 via-pink-500 to-red-500 bg-clip-text text-4xl font-bold text-transparent drop-shadow-lg sm:text-5xl md:text-6xl lg:text-7xl">
              I love you
            </h2>
            <p className="text-lg text-rose-700 sm:text-xl md:text-2xl">
              💕 So happy you said yes! 💕
            </p>

            {/* Opened letter */}
            <div className="relative w-full max-w-md">
              {/* Letter fold flap - creates "opened" effect */}
              <div
                className="absolute -top-1 left-0 right-0 h-8 origin-top rounded-t-lg"
                style={{
                  background: "linear-gradient(180deg, #fef7f4 0%, #fdf2ee 100%)",
                  boxShadow: "0 -2px 8px rgba(0,0,0,0.05)",
                  transform: "perspective(200px) rotateX(-15deg)",
                }}
              />
              <div
                className="relative overflow-hidden rounded-lg border-2 border-amber-200/60 bg-[#fffefb] px-5 py-7 shadow-xl sm:px-6 sm:py-8 md:px-8 md:py-10"
                style={{
                  boxShadow:
                    "0 4px 6px -1px rgba(0,0,0,0.08), 0 10px 25px -5px rgba(190,18,60,0.15)",
                }}
              >
                {/* Decorative top */}
                <div className="absolute right-3 top-3 text-2xl opacity-30 sm:right-4 sm:top-4 sm:text-4xl">
                  💌
                </div>
                <p className="mb-3 font-serif text-xs uppercase tracking-[0.2em] text-rose-400 sm:mb-4 sm:text-sm sm:tracking-[0.3em]">
                  My dearest Caroline,
                </p>
                <div className="space-y-3 font-serif text-sm leading-relaxed text-rose-800 sm:space-y-4 sm:text-base">
                  <p>
                    I know I haven&apos;t always been the boyfriend you deserve.
                    There have been times I&apos;ve been distant, times I&apos;ve
                    ignored you when you needed me most — and for that, I am truly
                    sorry.
                  </p>
                  <p>
                    But I need you to know something that will never change:{" "}
                    <span className="font-semibold text-rose-600">
                      not a single day goes by without me thinking about you.
                    </span>{" "}
                    You are the first thought when I wake and the last before I
                    sleep. Your laugh, your smile, the way you look at me — they
                    live in my head like a beautiful song I can&apos;t stop
                    humming.
                  </p>
                  <p>
                    You deserve the world, and I promise to be better — to show up
                    for you, to choose you, every single day. Thank you for
                    staying. Thank you for saying yes.
                  </p>
                  <p className="pt-4 text-right font-semibold text-rose-600">
                    Forever yours,
                    <br />
                    Gideon 💕
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

    </div>
  );
}
