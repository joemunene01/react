

import React, { useRef, useState, useEffect, useContext } from 'react';
import { CartContext } from '../context/CartContext';

import Chart from "chart.js/auto";


export default function Charts() {
  const { cart } = useContext(CartContext);

  const barRef = useRef(null);
  const doughnutRef = useRef(null);

  useEffect(() => {
    if (!cart || cart.length === 0) return;

    // 🎨 clean color palette
    const colors = [
      "#4F46E5",
      "#06B6D4",
      "#10B981",
      "#F59E0B",
      "#EF4444",
      "#8B5CF6",
      "#22C55E",
      "#3B82F6",
    ];

    const labels = cart.map((item) => item.bank || item.account);
    const values = cart.map((item) =>
      Number(parseFloat(item.balance.replace('$', '').replace(',', '')) || 0)
    );

    const bgColors = labels.map((_, i) => colors[i % colors.length]);

    // clean up old charts (important)
    let barChart;
    let doughnutChart;

    if (barRef.current) {
      barChart = new Chart(barRef.current, {
        type: "bar",
        data: {
          labels,
          datasets: [
            {
              label: "Cart Balances",
              data: values,
              backgroundColor: bgColors,
              borderRadius: 6,
            },
          ],
        },
        options: {
          responsive: true,
          scales: {
            y: {
              beginAtZero: true,
            },
          },
        },
      });
    }

    if (doughnutRef.current) {
      doughnutChart = new Chart(doughnutRef.current, {
        type: "doughnut",
        data: {
          labels,
          datasets: [
            {
              data: values,
              backgroundColor: bgColors,
              borderWidth: 2,
            },
          ],
        },
        options: {
          responsive: true,
        },
      });
    }

    return () => {
      if (barChart) barChart.destroy();
      if (doughnutChart) doughnutChart.destroy();
    };
  }, [cart]);

  return (
    <>
      <div className="col-md-4 mb-4 col-6">
        <div className="card p-3">
          <h5 className="text-center">Pie Chart</h5>
          <canvas ref={doughnutRef}></canvas>
        </div>
      </div>

      <div className="col-md-6 mb-4 col-6">
        <div className="card p-3">
          <h5 className="text-center">Bar View</h5>
          <canvas ref={barRef}></canvas>
        </div>
      </div>
    </>
  );
}


