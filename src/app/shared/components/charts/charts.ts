import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

interface BarData {
  label: string;
  value: number;
}

interface DonutSegment {
  label: string;
  value: number;
  color: string;
  percentage: number;
  offset: number;
}

@Component({
  selector: 'app-chart',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="w-full">
      <!-- 1. LINE CHART -->
      @if (type === 'line') {
        <div class="relative w-full">
          <svg viewBox="0 0 500 200" class="w-full h-full overflow-visible">
            <!-- Grid Lines -->
            <line x1="40" y1="20" x2="480" y2="20" stroke="#e2e8f0" stroke-dasharray="4" class="dark:stroke-slate-800" />
            <line x1="40" y1="80" x2="480" y2="80" stroke="#e2e8f0" stroke-dasharray="4" class="dark:stroke-slate-800" />
            <line x1="40" y1="140" x2="480" y2="140" stroke="#e2e8f0" stroke-dasharray="4" class="dark:stroke-slate-800" />
            <line x1="40" y1="170" x2="480" y2="170" stroke="#cbd5e1" class="dark:stroke-slate-700" />

            <!-- Y Axis Labels -->
            <text x="15" y="25" fill="#94a3b8" font-size="10" font-weight="bold">150</text>
            <text x="15" y="85" fill="#94a3b8" font-size="10" font-weight="bold">100</text>
            <text x="15" y="145" fill="#94a3b8" font-size="10" font-weight="bold">50</text>

            <!-- Line Path -->
            <path [attr.d]="getLinePath()"
                  fill="none"
                  stroke="url(#line-grad)"
                  stroke-width="3"
                  stroke-linecap="round" />

            <!-- Fill Area -->
            <path [attr.d]="getLineAreaPath()"
                  fill="url(#line-area-grad)"
                  opacity="0.15" />

            <!-- Data Dots -->
            @for (pt of linePoints; track pt.x; let idx = $index) {
              <g class="group cursor-pointer">
                <circle [attr.cx]="pt.x" [attr.cy]="pt.y" r="5" fill="#0ea5e9" stroke="#ffffff" stroke-width="2" class="dark:stroke-slate-900 transition-all group-hover:r-7" />
                <circle [attr.cx]="pt.x" [attr.cy]="pt.y" r="10" fill="#0ea5e9" opacity="0" class="group-hover:opacity-20 transition-all" />
                <!-- Tooltip -->
                <text [attr.x]="pt.x" [attr.y]="pt.y - 12" text-anchor="middle" fill="#0f172a" class="dark:fill-white text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  {{ lineRawValues[idx] }}
                </text>
              </g>
            }

            <!-- X Axis Labels -->
            @for (label of labels; track label; let idx = $index) {
              <text [attr.x]="getXCoord(idx)" y="190" text-anchor="middle" fill="#94a3b8" font-size="10" font-weight="bold">
                {{ label }}
              </text>
            }

            <!-- Gradients -->
            <defs>
              <linearGradient id="line-grad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stop-color="#0ea5e9" />
                <stop offset="100%" stop-color="#14b8a6" />
              </linearGradient>
              <linearGradient id="line-area-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#0ea5e9" />
                <stop offset="100%" stop-color="#0ea5e9" stop-opacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      }

      <!-- 2. BAR CHART -->
      @if (type === 'bar') {
        <div class="relative w-full">
          <svg viewBox="0 0 500 200" class="w-full h-full overflow-visible">
            <!-- Grid Lines -->
            <line x1="40" y1="20" x2="480" y2="20" stroke="#e2e8f0" stroke-dasharray="4" class="dark:stroke-slate-800" />
            <line x1="40" y1="95" x2="480" y2="95" stroke="#e2e8f0" stroke-dasharray="4" class="dark:stroke-slate-800" />
            <line x1="40" y1="170" x2="480" y2="170" stroke="#cbd5e1" class="dark:stroke-slate-700" />

            <!-- Y Axis Labels -->
            <text x="15" y="25" fill="#94a3b8" font-size="10" font-weight="bold">100</text>
            <text x="15" y="100" fill="#94a3b8" font-size="10" font-weight="bold">50</text>
            <text x="15" y="175" fill="#94a3b8" font-size="10" font-weight="bold">0</text>

            <!-- Bars -->
            @for (bar of barData; track bar.label; let idx = $index) {
              <g class="group cursor-pointer">
                <!-- Hover highlight -->
                <rect [attr.x]="getBarX(idx) - 4"
                      y="15"
                      [attr.width]="barWidth + 8"
                      height="155"
                      fill="#f1f5f9"
                      class="dark:fill-slate-800/40 opacity-0 group-hover:opacity-100 transition-opacity rounded" />

                <!-- Bar Rect -->
                <rect [attr.x]="getBarX(idx)"
                      [attr.y]="getBarY(bar.value)"
                      [attr.width]="barWidth"
                      [attr.height]="getBarHeight(bar.value)"
                      fill="url(#bar-grad)"
                      rx="4"
                      class="transition-all duration-300" />

                <!-- Tooltip Value -->
                <text [attr.x]="getBarX(idx) + (barWidth/2)"
                      [attr.y]="getBarY(bar.value) - 8"
                      text-anchor="middle"
                      fill="#0f172a"
                      class="dark:fill-white text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  {{ bar.value }}
                </text>

                <!-- X Label -->
                <text [attr.x]="getBarX(idx) + (barWidth/2)"
                      y="190"
                      text-anchor="middle"
                      fill="#94a3b8"
                      font-size="10"
                      font-weight="bold">
                  {{ bar.label }}
                </text>
              </g>
            }

            <defs>
              <linearGradient id="bar-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#14b8a6" />
                <stop offset="100%" stop-color="#0ea5e9" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      }

      <!-- 3. DONUT CHART -->
      @if (type === 'donut') {
        <div class="flex flex-col sm:flex-row items-center justify-center gap-6 py-2">
          <!-- SVG Circle -->
          <div class="relative w-40 h-40 flex-shrink-0">
            <svg viewBox="0 0 100 100" class="w-full h-full -rotate-90">
              <!-- Background Circle -->
              <circle cx="50" cy="50" r="40" fill="transparent" stroke="#f1f5f9" stroke-width="12" class="dark:stroke-slate-800" />

              <!-- Segments -->
              @for (seg of donutSegments; track seg.label) {
                <circle cx="50"
                        cy="50"
                        r="40"
                        fill="transparent"
                        [attr.stroke]="seg.color"
                        stroke-width="12"
                        [attr.stroke-dasharray]="getStrokeDashArray(seg.percentage)"
                        [attr.stroke-dashoffset]="getStrokeDashOffset(seg.offset)"
                        stroke-linecap="round"
                        class="transition-all duration-500 hover:stroke-[14px] cursor-pointer" />
              }
            </svg>
            <div class="absolute inset-0 flex flex-col items-center justify-center">
              <span class="text-2xl font-black text-slate-800 dark:text-white leading-none">
                {{ donutTotal }}
              </span>
              <span class="text-[9px] uppercase font-bold text-slate-400 tracking-widest mt-1">Cases</span>
            </div>
          </div>

          <!-- Legend -->
          <div class="space-y-2.5">
            @for (seg of donutSegments; track seg.label) {
              <div class="flex items-center gap-3 text-xs font-semibold text-slate-700 dark:text-slate-300">
                <span class="w-3 h-3 rounded-full flex-shrink-0" [style.background-color]="seg.color"></span>
                <span class="min-w-[70px]">{{ seg.label }}:</span>
                <span class="font-bold text-slate-900 dark:text-white">{{ seg.value }}</span>
                <span class="text-slate-400">({{ seg.percentage | number:'1.0-0' }}%)</span>
              </div>
            }
          </div>
        </div>
      }
    </div>
  `
})
export class ChartComponent implements OnInit {
  @Input() type: 'line' | 'bar' | 'donut' = 'line';
  @Input() data: number[] = [];
  @Input() labels: string[] = [];
  @Input() colors: string[] = [];

  // Line Chart Calculations
  linePoints: { x: number; y: number }[] = [];
  lineRawValues: number[] = [];

  // Bar Chart Calculations
  barData: BarData[] = [];
  barWidth = 32;

  // Donut Chart Calculations
  donutSegments: DonutSegment[] = [];
  donutTotal = 0;

  ngOnInit() {
    this.calculateChart();
  }

  calculateChart() {
    if (this.type === 'line') {
      const maxVal = Math.max(...this.data, 100);
      const minVal = 0;
      const range = maxVal - minVal;
      this.lineRawValues = [...this.data];

      // Map values to coordinates
      this.linePoints = this.data.map((val, idx) => {
        const x = 40 + (idx * (440 / (this.data.length - 1)));
        const y = 170 - ((val - minVal) / range) * 150;
        return { x, y };
      });
    } else if (this.type === 'bar') {
      this.barData = this.labels.map((label, idx) => ({
        label,
        value: this.data[idx] || 0
      }));
    } else if (this.type === 'donut') {
      this.donutTotal = this.data.reduce((a, b) => a + b, 0);
      let cumulativeOffset = 0;

      const segColors = this.colors.length ? this.colors : ['#ef4444', '#f97316', '#eab308', '#10b981'];

      this.donutSegments = this.labels.map((label, idx) => {
        const value = this.data[idx] || 0;
        const percentage = this.donutTotal > 0 ? (value / this.donutTotal) * 100 : 0;
        const segment = {
          label,
          value,
          color: segColors[idx] || '#cbd5e1',
          percentage,
          offset: cumulativeOffset
        };
        cumulativeOffset += percentage;
        return segment;
      });
    }
  }

  // Line Helpers
  getXCoord(idx: number): number {
    return 40 + (idx * (440 / (this.labels.length - 1)));
  }

  getLinePath(): string {
    if (this.linePoints.length === 0) return '';
    return this.linePoints.reduce((path, pt, idx) => {
      return idx === 0 ? `M ${pt.x} ${pt.y}` : `${path} L ${pt.x} ${pt.y}`;
    }, '');
  }

  getLineAreaPath(): string {
    if (this.linePoints.length === 0) return '';
    const linePath = this.getLinePath();
    const first = this.linePoints[0];
    const last = this.linePoints[this.linePoints.length - 1];
    return `${linePath} L ${last.x} 170 L ${first.x} 170 Z`;
  }

  // Bar Helpers
  getBarX(idx: number): number {
    const space = 440 / this.labels.length;
    return 40 + (idx * space) + (space - this.barWidth) / 2;
  }

  getBarY(value: number): number {
    const max = 100;
    const height = (value / max) * 150;
    return 170 - height;
  }

  getBarHeight(value: number): number {
    const max = 100;
    return (value / max) * 150;
  }

  // Donut Helpers
  getStrokeDashArray(percentage: number): string {
    const circumference = 2 * Math.PI * 40; // 251.2
    const fill = (percentage / 100) * circumference;
    const empty = circumference - fill;
    return `${fill} ${empty}`;
  }

  getStrokeDashOffset(offset: number): number {
    const circumference = 2 * Math.PI * 40; // 251.2
    return -((offset / 100) * circumference);
  }
}
