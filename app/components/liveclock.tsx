"use client";

import { useState, useEffect } from "react";

export default function LiveClock({ layout }) {
  const [time, setTime] = useState<Date | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => {
      clearInterval(timer);
    };
  }, []);

  if (!time) {
    return (
      <div>
        <span className="font-ubuntu relative h-8 w-12 flex items-center justify-center rotate-90 text-xs">
          ENG
        </span>
        <div className="relative h-18 w-12 flex items-center justify-center" />
      </div>
    );
  }
  const currentTime = time.toLocaleTimeString("en-US", {
    timeStyle: "medium",
  });
  const currentDate = time.toLocaleDateString("en-US", {
    year: "numeric",
    month: "numeric",
    day: "numeric",
  });
  return (
    <div>
      {layout === "vertical" ? (
        <div>
          <span className="font-ubuntu relative h-8 w-12 flex items-center justify-center rotate-90 text-xs">
            ENG
          </span>
          <div className="relative h-18 w-12 flex items-center justify-center">
            <div
              className="absolute flex flex-col items-center
                      whitespace-nowrap font-ubuntu text-xs
                      rotate-90"
            >
              <span>{currentTime}</span>
              <span>{currentDate}</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex gap-4">
          <span className="font-ubuntu flex items-center justify-center text-xs">
            ENG
          </span>
          <div className="flex">
            <div
              className="flex flex-col items-center
                      whitespace-nowrap font-ubuntu text-xs"
            >
              <span>{currentTime}</span>
              <span>{currentDate}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
