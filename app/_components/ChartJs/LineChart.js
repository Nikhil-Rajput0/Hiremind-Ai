"use client";
import { Chart } from "chart.js/auto";
import React, { useEffect, useRef } from "react";

function LineChart() {
  const chartRef = useRef(null);

  useEffect(() => {
    if (chartRef.current) {
      const data = {
        labels: [
          "January",
          "February",
          "March",
          "April",
          "May",
          "June",
          "July",
        ],
        datasets: [
          {
            label: "Subscriptions",
            data: [65, 59, 80, 81, 26, 55, 40],
            fill: false,
            borderColor: "rgb(75, 192, 192)",
          },
        ],
      };

      const myChart = new Chart(chartRef.current, {
        type: "line",
        data: data,
        options: {
          animations: {
            tension: {
              duration: 1000,
              easing: "linear",
              from: 1,
              to: 0,
              loop: true,
            },
          },
          scales: {
            y: {
              min: 0,
              max: 100,
            },
          },
        },
      });

      return () => {
        myChart.destroy();
      };
    }
  }, []);

  return <canvas ref={chartRef}></canvas>;
}

export default LineChart;
