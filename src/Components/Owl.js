import { useEffect } from "react";
import Chart from "chart.js/auto";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { Navigation, Pagination, Autoplay, FreeMode } from "swiper/modules";

export default function ChartCarousel() {
    useEffect(() => {
    // 🔵 LINE CHART (chart2 in your HTML)
    const chartLine = {
        type: "line",
        data: {
        labels: [
            "B.O.A.",
            "Chase",
            "Chime",
            "Citi",
            "Huntington",
            "N.F.C.U.",
            "Truist",
            "R.B.C.",
            "Wells Fargo",
            "Woodforest",
        ],
        datasets: [
            {
            label: "Bank Logs",
            data: [12, 14, 16, 14, 12, 11, 11, 12, 12, 10],
            borderColor: "rgba(255, 255, 255, 0.56)",
            backgroundColor: "rgba(255, 255, 255, 0.1)",
            },
        ],
        },
        options: {},
    };

    // 🟠 BAR CHART (chart1 in your HTML)
    const chartBar = {
        type: "bar",
        data: {
        labels: [
            "B.O.A.",
            "Chase",
            "Chime",
            "Citi",
            "Huntington",
            "N.F.C.U.",
            "Truist",
            "R.B.C.",
            "Wells Fargo",
            "Woodforest",
        ],
        datasets: [
            {
            label: "Logs Available",
            data: [10, 10, 10, 10, 10, 9, 9, 9, 10, 9],
            fill: false,
            backgroundColor: [
                "rgb(3,169,245)",
                "rgb(245,222,179)",
                "rgb(71,88,143)",
                "rgb(250,183,2)",
                "rgb(208,173,85)",
                "rgb(73,192,208)",
                "rgb(3,192,208)",
                "rgb(22,160,134)",
                "rgb(134,188,66)",
                "rgb(100,242,72)",
            ],
            borderColor: [
                "rgba(255,255,255,0.7)",
                "rgba(255,255,255,0.7)",
                "rgba(255,255,255,0.7)",
                "rgba(255,255,255,0.7)",
                "rgba(255,255,255,0.7)",
                "rgba(255,255,255,0.7)",
                "rgba(255,255,255,0.7)",
                "rgba(255,255,255,0.7)",
                "rgba(255,255,255,0.7)",
                "rgba(255,255,255,0.7)",
            ],
            borderWidth: 1,
            },
        ],
        },
        options: {
            scales: {
                y: {
                beginAtZero: true,
                },
            },
        },
    };

    // Create charts
    const chart1 = new Chart(document.getElementById("chart1"), chartBar);
    const chart2 = new Chart(document.getElementById("chart2"), chartLine);

    // cleanup (important in React)
    return () => {
        chart1.destroy();
        chart2.destroy();
    };
    }, []);

    return (
        <div className="col-lg-4 col-md-7 col-sm-13 center-col sm-display-none" style={{ marginTop: "4px", marginBottom: "-20px" }}>

            <Swiper
                modules={[Autoplay, FreeMode, Pagination, Navigation]}
                slidesPerView={1}
                loop={false}
                freeMode={true}
                speed={30000}
                spaceBetween={0}
                navigation={false}
                pagination={{ clickable: true }}
                autoplay={{
                    delay: 2000,       
                    disableOnInteraction: true,
                }}
                autoplay={false}>

                <SwiperSlide> <canvas id="chart1"></canvas> </SwiperSlide>

                <SwiperSlide> <canvas id="chart2"></canvas> </SwiperSlide>

            </Swiper>
  
        </div>
    );
}