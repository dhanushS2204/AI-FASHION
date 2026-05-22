import { useRef, useEffect } from 'react';
import { Chart } from 'chart.js';

/**
 * Hook to initialize and manage line chart for Revenue and Orders
 */
export function useLineChart(canvasRef, lineLabels, revenueData, ordersData) {
  const instanceRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    if (instanceRef.current) {
      instanceRef.current.destroy();
      instanceRef.current = null;
    }

    instanceRef.current = new Chart(canvasRef.current, {
      type: 'line',
      data: {
        labels: lineLabels,
        datasets: [
          {
            label: 'Revenue',
            data: revenueData,
            borderColor: '#3B82F6',
            backgroundColor: 'rgba(59, 130, 246, 0.08)',
            tension: 0.4,
            fill: true,
            pointRadius: 3,
            pointBackgroundColor: '#3B82F6',
            borderWidth: 2,
            yAxisID: 'yAxis',
          },
          {
            label: 'Orders',
            data: ordersData,
            borderColor: '#8B5CF6',
            backgroundColor: 'transparent',
            tension: 0.4,
            fill: false,
            pointRadius: 3,
            pointBackgroundColor: '#8B5CF6',
            borderWidth: 2,
            yAxisID: 'yAxis',
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        layout: { padding: { top: 10, bottom: 0, left: 0, right: 0 } },
        plugins: {
          legend: {
            position: 'top',
            align: 'start',
            labels: {
              usePointStyle: true,
              pointStyle: 'circle',
              boxWidth: 6,
              boxHeight: 6,
              padding: 20,
              font: { size: 11, family: 'Inter', weight: '500' },
              color: '#64748b',
            },
          },
          tooltip: { enabled: true },
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { font: { size: 10, family: 'Inter' }, color: '#94a3b8', padding: 10 },
            border: { display: false },
          },
          yAxis: {
            type: 'linear',
            position: 'left',
            beginAtZero: true,
            max: 60000,
            ticks: {
              font: { size: 10, family: 'Inter' },
              color: '#94a3b8',
              stepSize: 20000,
              callback: (v) => (v === 0 ? '$0' : `$${v / 1000}K`),
              padding: 10,
            },
            grid: { color: '#f1f5f9', drawBorder: false },
            border: { display: false },
          },
        },
      },
    });

    return () => {
      if (instanceRef.current) {
        instanceRef.current.destroy();
        instanceRef.current = null;
      }
    };
  }, [lineLabels, revenueData, ordersData]);
}

/**
 * Hook to initialize and manage donut chart for Top Brands
 */
export function useDonutChart(canvasRef, labels, values, colors) {
  const instanceRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    if (instanceRef.current) {
      instanceRef.current.destroy();
      instanceRef.current = null;
    }

    const centerPlugin = {
      id: 'centerLabel',
      beforeDraw(chart) {
        const { ctx, chartArea } = chart;
        if (!chartArea) return;
        const total = (chart.data.datasets[0]?.data || []).reduce((s, v) => s + Number(v || 0), 0);
        const cx = (chartArea.left + chartArea.right) / 2;
        const cy = (chartArea.top + chartArea.bottom) / 2;
        ctx.save();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '700 22px Inter,sans-serif';
        ctx.fillStyle = '#0f172a';
        ctx.fillText('320', cx, cy - 8);
        ctx.font = '500 11px Inter,sans-serif';
        ctx.fillStyle = '#64748b';
        ctx.fillText('Total', cx, cy + 12);
        ctx.restore();
      },
    };

    instanceRef.current = new Chart(canvasRef.current, {
      type: 'doughnut',
      data: {
        labels,
        datasets: [
          {
            data: values,
            backgroundColor: colors,
            borderWidth: 0,
            hoverOffset: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '72%',
        plugins: {
          legend: { display: false },
          tooltip: { enabled: true },
        },
      },
      plugins: [centerPlugin],
    });

    return () => {
      if (instanceRef.current) {
        instanceRef.current.destroy();
        instanceRef.current = null;
      }
    };
  }, [labels, values, colors]);
}
