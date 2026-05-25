import { Chart, registerables } from 'chart.js';
Chart.register(...registerables);

export interface SleepLog {
  id: string;
  date: string;
  bedtime: string;
  wakeTime: string;
  quality: number; // 1-5
  duration: number; // calculated hours
}

const STORAGE_KEY = 'sleep_improvement_tracker_logs';

export function getSleepLogs(): SleepLog[] {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) return [];
  try {
    const logs = JSON.parse(data) as SleepLog[];
    // Sort by date ascending for charts, but we can display descending for table
    return logs.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  } catch (e) {
    console.error('Error parsing sleep logs', e);
    return [];
  }
}

export function saveSleepLogs(logs: SleepLog[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
}

export function calculateDuration(bedtime: string, wakeTime: string): number {
  const [bedH, bedM] = bedtime.split(':').map(Number);
  const [wakeH, wakeM] = wakeTime.split(':').map(Number);

  const bedMinutes = bedH * 60 + bedM;
  const wakeMinutes = wakeH * 60 + wakeM;

  let diffMinutes = 0;
  if (wakeMinutes < bedMinutes) {
    // Wrapped around midnight
    diffMinutes = (24 * 60 - bedMinutes) + wakeMinutes;
  } else {
    diffMinutes = wakeMinutes - bedMinutes;
  }

  // Return hours rounded to 1 decimal place
  return Math.round((diffMinutes / 60) * 10) / 10;
}

export function addSleepLog(log: Omit<SleepLog, 'id' | 'duration'>): SleepLog {
  const logs = getSleepLogs();
  const duration = calculateDuration(log.bedtime, log.wakeTime);
  const newLog: SleepLog = {
    ...log,
    id: crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 9),
    duration
  };
  
  // Replace log if same date exists, or append new one
  const existingIndex = logs.findIndex(l => l.date === log.date);
  if (existingIndex > -1) {
    logs[existingIndex] = newLog;
  } else {
    logs.push(newLog);
  }

  saveSleepLogs(logs);
  return newLog;
}

export function deleteSleepLog(id: string): void {
  let logs = getSleepLogs();
  logs = logs.filter(l => l.id !== id);
  saveSleepLogs(logs);
}

// Chart instance reference to prevent double rendering
let sleepChartInstance: Chart | null = null;

export function updateSleepChart(canvasId: string): void {
  const canvas = document.getElementById(canvasId) as HTMLCanvasElement | null;
  if (!canvas) return;

  const logs = getSleepLogs();
  // Get last 7 logs for the chart
  const last7Logs = logs.slice(-7);

  const labels = last7Logs.map(l => {
    const d = new Date(l.date);
    // Return formatted date like 'May 25'
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', timeZone: 'UTC' });
  });
  const dataDurations = last7Logs.map(l => l.duration);
  const dataQualities = last7Logs.map(l => l.quality);

  if (sleepChartInstance) {
    sleepChartInstance.destroy();
  }

  const isDark = document.documentElement.classList.contains('light-theme') === false;

  const gridColor = isDark ? 'rgba(232, 232, 240, 0.1)' : 'rgba(15, 12, 41, 0.1)';
  const textColor = isDark ? '#e8e8f0' : '#0f0c29';

  sleepChartInstance = new Chart(canvas, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [
        {
          label: 'Hours Slept',
          data: dataDurations,
          backgroundColor: 'rgba(245, 197, 24, 0.7)', // Warm Gold
          borderColor: '#f5c518',
          borderWidth: 2,
          borderRadius: 6,
          yAxisID: 'y'
        },
        {
          label: 'Sleep Quality (1-5)',
          data: dataQualities,
          type: 'line',
          borderColor: '#a855f7', // Purple
          backgroundColor: 'rgba(168, 85, 247, 0.2)',
          borderWidth: 3,
          tension: 0.3,
          fill: false,
          yAxisID: 'y1'
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: {
            color: textColor,
            font: {
              family: 'Poppins',
              size: 12
            }
          }
        },
        tooltip: {
          callbacks: {
            afterBody: (context) => {
              const idx = context[0].dataIndex;
              const log = last7Logs[idx];
              if (log) {
                return `Times: ${log.bedtime} - ${log.wakeTime}`;
              }
              return '';
            }
          }
        }
      },
      scales: {
        x: {
          grid: {
            color: gridColor
          },
          ticks: {
            color: textColor,
            font: {
              family: 'Poppins'
            }
          }
        },
        y: {
          type: 'linear',
          position: 'left',
          title: {
            display: true,
            text: 'Hours Slept',
            color: textColor,
            font: {
              family: 'Poppins',
              weight: 'bold'
            }
          },
          grid: {
            color: gridColor
          },
          ticks: {
            color: textColor
          },
          min: 0,
          max: 12
        },
        y1: {
          type: 'linear',
          position: 'right',
          title: {
            display: true,
            text: 'Quality Rating',
            color: textColor,
            font: {
              family: 'Poppins',
              weight: 'bold'
            }
          },
          grid: {
            drawOnChartArea: false // only want grid lines for sleep hours
          },
          ticks: {
            color: textColor,
            stepSize: 1
          },
          min: 0,
          max: 5
        }
      }
    }
  });
}
