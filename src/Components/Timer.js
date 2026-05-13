import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CheckoutTimer() {
    const TOTAL_SECONDS = 900; // 15 minutes

    const [secondsLeft, setSecondsLeft] = useState(TOTAL_SECONDS);

    const navigate = useNavigate();

    // 🔥 INIT (localStorage)
    useEffect(() => {
        const storedStart = localStorage.getItem("timerSet");

        if (!storedStart) {
            const now = Math.floor(Date.now() / 1000);
            localStorage.setItem("timerSet", now);
            setSecondsLeft(TOTAL_SECONDS);
        } else {
            const now = Math.floor(Date.now() / 1000);
            const diff = now - parseInt(storedStart);
            setSecondsLeft(Math.max(TOTAL_SECONDS - diff, 0));
        }
    }, []);

    // 🔥 TIMER LOOP
    useEffect(() => {
        const interval = setInterval(() => {
            setSecondsLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(interval);
                    navigate('/home'); // redirect
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    // 🔥 FORMAT TIME
    const minutes = Math.floor(secondsLeft / 60);
    const seconds = secondsLeft % 60;

    const formattedTime = `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;

    // 🔥 WIDTH %
    const widthPercent = (secondsLeft / TOTAL_SECONDS) * 100;

    // 🔥 COLOR
    let barClass = "bg-success";

    if (secondsLeft < 300) {
        barClass = "bg-danger";
    } else if (secondsLeft < 600) {
        barClass = "bg-warning";
    }

    return (
        <>
            <div className="progress" style={{ margin: '10px auto' }}>
                <div className={`progress-bar progress-bar-striped ${barClass}`} style={{ width: `${widthPercent}%` }} >
                    <span id="escoz">
                    Time Left: {formattedTime}{" "}
                    <i className="fas fa-sync-alt spinner-bordez" />
                    </span>
                </div>
            </div>
        </>
    );
}
