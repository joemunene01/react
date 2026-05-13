import { useEffect, useRef } from "react";

export default function Clock() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let radius = canvas.height / 2;
    ctx.translate(radius, radius);

    // the black border of the clock
    radius = radius * 0.98

    const drawClock = () => {
      drawFace(ctx, radius);
      drawNumbers(ctx, radius);
      drawTime(ctx, radius);
    };

    const interval = setInterval(drawClock, 1000);

    return () => clearInterval(interval);
  }, []);

  const drawFace = (ctx, radius) => {
    let grad;

    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, 2 * Math.PI);
    ctx.fillStyle = "white";
    ctx.fill();

    grad = ctx.createRadialGradient(
      0,
      0,
      radius * 0.05,
      0,
      0,
      radius * 2.5
    );
    grad.addColorStop(0, "#121d33");
    grad.addColorStop(0.5, "rgba(0,0,0,0)");
    grad.addColorStop(1, "#121d33");

    ctx.strokeStyle = grad;
    ctx.lineWidth = radius * 0.05;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.1, 0, 2 * Math.PI);
    ctx.fillStyle = "#121d33";
    ctx.fill();
  };

  const drawNumbers = (ctx, radius) => {
    ctx.font = radius * 0.33 + "px arial";
    ctx.textBaseline = "middle";
    ctx.textAlign = "center";

    for (let num = 1; num < 13; num++) {
      const ang = (num * Math.PI) / 6;

      ctx.rotate(ang);
      ctx.translate(0, -radius * 0.85);
      ctx.rotate(-ang);

      ctx.fillText(num.toString(), 0, 0);

      ctx.rotate(ang);
      ctx.translate(0, radius * 0.85);
      ctx.rotate(-ang);
    }
  };

  const drawTime = (ctx, radius) => {
    const now = new Date();

    let hour = now.getHours();
    let minute = now.getMinutes();
    let second = now.getSeconds();

    // Hour
    hour = hour % 12;
    hour =
      (hour * Math.PI) / 6 +
      (minute * Math.PI) / (6 * 60) +
      (second * Math.PI) / (360 * 60);
    drawHand(ctx, hour, radius * 0.5, radius * 0.07);

    // Minute
    minute =
      (minute * Math.PI) / 30 +
      (second * Math.PI) / (30 * 60);
    drawHand(ctx, minute, radius * 0.8, radius * 0.05);

    // Second
    second = (second * Math.PI) / 30;
    drawHand(ctx, second, radius * 0.9, radius * 0.02);
  };

  const drawHand = (ctx, pos, length, width) => {
    ctx.beginPath();
    ctx.lineWidth = width;
    ctx.lineCap = "round";

    ctx.moveTo(0, 0);
    ctx.rotate(pos);
    ctx.lineTo(0, -length);
    ctx.stroke();
    ctx.rotate(-pos);
  };

  return (
    <canvas
      ref={canvasRef}
      width={64}
      height={64}
      id="canvas"
    />
  );
}