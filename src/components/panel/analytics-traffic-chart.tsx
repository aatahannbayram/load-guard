"use client";

import { motion } from "framer-motion";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { TrafficPoint } from "@/lib/analytics/types";
import { usePanelMotion } from "@/components/panel/panel-motion";

function formatDay(date: string) {
  return new Date(`${date}T12:00:00`).toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "short",
  });
}

export function AnalyticsTrafficChart({ data }: { data: TrafficPoint[] }) {
  const { fadeIn, reduced } = usePanelMotion();

  return (
    <motion.div
      {...fadeIn}
      className="h-64 w-full sm:h-80"
      style={reduced ? undefined : { willChange: "opacity, transform" }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
          <defs>
            <linearGradient id="analyticsSessions" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2563eb" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#2563eb" stopOpacity={0.02} />
            </linearGradient>
            <linearGradient id="analyticsUsers" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6366f1" stopOpacity={0.25} />
              <stop offset="100%" stopColor="#6366f1" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="4 6" stroke="#e2e8f0" vertical={false} />
          <XAxis
            dataKey="date"
            tickFormatter={formatDay}
            tick={{ fill: "#64748b", fontSize: 11 }}
            axisLine={{ stroke: "#e2e8f0" }}
            tickLine={false}
            minTickGap={24}
          />
          <YAxis
            allowDecimals={false}
            tick={{ fill: "#64748b", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            width={42}
          />
          <Tooltip
            labelFormatter={(value) => formatDay(String(value))}
            contentStyle={{
              borderRadius: 12,
              border: "1px solid #e2e8f0",
              background: "#ffffff",
              boxShadow: "0 8px 24px rgb(15 23 42 / 0.08)",
            }}
            formatter={(value, name) => [
              value,
              name === "sessions"
                ? "Oturum"
                : name === "users"
                  ? "Kullanıcı"
                  : "Sayfa görüntüleme",
            ]}
          />
          <Area
            type="monotone"
            dataKey="sessions"
            name="sessions"
            stroke="#2563eb"
            strokeWidth={2}
            fill="url(#analyticsSessions)"
          />
          <Area
            type="monotone"
            dataKey="users"
            name="users"
            stroke="#6366f1"
            strokeWidth={2}
            fill="url(#analyticsUsers)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
