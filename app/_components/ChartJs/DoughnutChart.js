"use client";
import { Chart } from "chart.js";
import React, { useEffect, useRef } from "react";

function DoughnutChart({
  hrPercentage,
  technicalPercentage,
  strictPercentage,
  resumePercentage,
}) {
  const chartRef = useRef(null);

  useEffect(() => {
    if (chartRef.current) {
      const data = {
        datasets: [
          {
            label: "Feature usage",
            data: [
              hrPercentage,
              technicalPercentage,
              strictPercentage,
              resumePercentage,
            ],
            backgroundColor: [
              "rgb(54, 30, 180)",
              "rgb(255, 120, 0)",
              "rgb(255, 20, 12)",
              "rgb(54, 120, 235)",
            ],
            hoverOffset: 4,
          },
        ],
      };

      const myChart = new Chart(chartRef.current, {
        type: "doughnut",
        data,
      });

      return () => {
        myChart.destroy();
      };
    }
  }, []);
  return <canvas ref={chartRef}></canvas>;
}

export default DoughnutChart;
