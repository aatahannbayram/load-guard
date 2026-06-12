"use client";

import { motion } from "framer-motion";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { DailyRequestCount } from "@/lib/panel/dashboard";
import { usePanelMotion } from "@/components/panel/panel-motion";

function formatDay(date: string) {
  return new Date(`${date}T12:00:00`).toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "short",
  });
}

export function RequestsChart({ data }: { data: DailyRequestCount[] }) {
  const { fadeIn, reduced } = usePanelMotion();

  return (
    <motion.div
      {...fadeIn}
      className="h-64 w-full sm:h-72"
      style={reduced ? undefined : { willChange: "opacity, transform" }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 4, left: -20, bottom: 0 }} barGap={4}>
          <defs>
            <linearGradient id="barAppointments" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity={1} />
              <stop offset="100%" stopColor="#93c5fd" stopOpacity={0.85} />
            </linearGradient>
            <linearGradient id="barHealth" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6366f1" stopOpacity={1} />
              <stop offset="100%" stopColor="#a5b4fc" stopOpacity={0.85} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="4 6" stroke="#e2e8f0" vertical={false} />
          <XAxis
            dataKey="date"
            tickFormatter={formatDay}
            tick={{ fill: "#64748b", fontSize: 11 }}
            axisLine={{ stroke: "#e2e8f0" }}
            tickLine={false}
          />
          <YAxis
            allowDecimals={false}
            tick={{ fill: "#64748b", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            cursor={{ fill: "rgba(59, 130, 246, 0.06)" }}
            labelFormatter={(value) => formatDay(String(value))}
            contentStyle={{
              borderRadius: 12,
              border: "1px solid #e2e8f0",
              background: "#ffffff",
              boxShadow: "0 8px 24px rgb(15 23 42 / 0.08)",
            }}
          />
          <Legend
            wrapperStyle={{ fontSize: 12, paddingTop: 12 }}
            formatter={(value) =>
              value === "appointments" ? "Randevular" : "Sağlık turizmi"
            }
          />
          <Bar
            dataKey="appointments"
            name="appointments"
            fill="url(#barAppointments)"
            radius={[6, 6, 0, 0]}
            maxBarSize={36}
          />
          <Bar
            dataKey="healthTourism"
            name="healthTourism"
            fill="url(#barHealth)"
            radius={[6, 6, 0, 0]}
            maxBarSize={36}
          />
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
