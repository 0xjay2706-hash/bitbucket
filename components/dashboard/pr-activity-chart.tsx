"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

const data = [
  { name: "Mon", opened: 12, merged: 8, declined: 2 },
  { name: "Tue", opened: 19, merged: 14, declined: 1 },
  { name: "Wed", opened: 15, merged: 12, declined: 3 },
  { name: "Thu", opened: 22, merged: 18, declined: 2 },
  { name: "Fri", opened: 18, merged: 15, declined: 1 },
  { name: "Sat", opened: 6, merged: 5, declined: 0 },
  { name: "Sun", opened: 4, merged: 3, declined: 1 },
]

export function PRActivityChart() {
  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-medium">PR Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorOpened" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="oklch(0.65 0.2 250)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="oklch(0.65 0.2 250)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorMerged" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="oklch(0.65 0.2 145)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="oklch(0.65 0.2 145)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.25 0 0)" />
              <XAxis
                dataKey="name"
                stroke="oklch(0.6 0 0)"
                tick={{ fill: "oklch(0.6 0 0)", fontSize: 12 }}
                axisLine={{ stroke: "oklch(0.25 0 0)" }}
              />
              <YAxis
                stroke="oklch(0.6 0 0)"
                tick={{ fill: "oklch(0.6 0 0)", fontSize: 12 }}
                axisLine={{ stroke: "oklch(0.25 0 0)" }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "oklch(0.16 0 0)",
                  border: "1px solid oklch(0.25 0 0)",
                  borderRadius: "8px",
                  color: "oklch(0.95 0 0)",
                }}
              />
              <Area
                type="monotone"
                dataKey="opened"
                stroke="oklch(0.65 0.2 250)"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorOpened)"
                name="Opened"
              />
              <Area
                type="monotone"
                dataKey="merged"
                stroke="oklch(0.65 0.2 145)"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorMerged)"
                name="Merged"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="flex items-center justify-center gap-6 mt-4">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-primary" />
            <span className="text-xs text-muted-foreground">Opened</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-success" />
            <span className="text-xs text-muted-foreground">Merged</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
