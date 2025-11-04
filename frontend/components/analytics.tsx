"use client"

import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { Card } from "@/components/ui/card"

const ageData = [
  { range: "50-55", count: 8 },
  { range: "55-60", count: 12 },
  { range: "60-65", count: 18 },
  { range: "65-70", count: 15 },
  { range: "70-75", count: 10 },
  { range: "75+", count: 7 },
]

const diagnosisData = [
  { name: "Normal", value: 35 },
  { name: "MCI", value: 30 },
  { name: "Dementia", value: 20 },
]

const predictionAccuracy = [
  { month: "Jan", accuracy: 0.88 },
  { month: "Feb", accuracy: 0.91 },
  { month: "Mar", accuracy: 0.89 },
  { month: "Apr", accuracy: 0.93 },
  { month: "May", accuracy: 0.92 },
  { month: "Jun", accuracy: 0.94 },
]

const confidenceData = [
  { month: "Jan", confidence: 0.82 },
  { month: "Feb", confidence: 0.85 },
  { month: "Mar", confidence: 0.83 },
  { month: "Apr", confidence: 0.88 },
  { month: "May", confidence: 0.87 },
  { month: "Jun", confidence: 0.91 },
]

const COLORS = ["#0ea5e9", "#06b6d4", "#14b8a6"]

export function Analytics() {
  return (
    <div className="space-y-6 p-8">
      <div>
        <h1 className="text-3xl font-bold">Analytics & Cohort Statistics</h1>
        <p className="text-muted-foreground">Overview of patient cohort and model performance metrics</p>
      </div>

      <div className="grid gap-6">
        <Card className="p-6">
          <h3 className="font-semibold mb-4">Age Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={ageData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="range" stroke="var(--color-muted-foreground)" />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--color-card)",
                  border: "1px solid var(--color-border)",
                }}
              />
              <Bar dataKey="count" fill="var(--color-chart-1)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <div className="grid gap-6 md:grid-cols-2">
          <Card className="p-6">
            <h3 className="font-semibold mb-4">Diagnosis Distribution</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={diagnosisData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {diagnosisData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--color-card)",
                    border: "1px solid var(--color-border)",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </Card>

          <Card className="p-6">
            <h3 className="font-semibold mb-4">Key Metrics</h3>
            <div className="space-y-3">
              <div className="p-4 bg-muted rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">Total Patients</p>
                <p className="text-2xl font-bold text-primary">85</p>
              </div>
              <div className="p-4 bg-muted rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">Predictions Made</p>
                <p className="text-2xl font-bold text-primary">156</p>
              </div>
              <div className="p-4 bg-muted rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">Avg. Confidence</p>
                <p className="text-2xl font-bold text-primary">91.2%</p>
              </div>
            </div>
          </Card>
        </div>

        <Card className="p-6">
          <h3 className="font-semibold mb-4">Model Accuracy Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={predictionAccuracy}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
              <YAxis domain={[0, 1]} stroke="var(--color-muted-foreground)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--color-card)",
                  border: "1px solid var(--color-border)",
                }}
                formatter={(value) => `${(value * 100).toFixed(1)}%`}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="accuracy"
                stroke="var(--color-chart-1)"
                strokeWidth={2}
                dot={{ fill: "var(--color-chart-1)", r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6">
          <h3 className="font-semibold mb-4">Prediction Confidence Over Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={confidenceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
              <YAxis domain={[0, 1]} stroke="var(--color-muted-foreground)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--color-card)",
                  border: "1px solid var(--color-border)",
                }}
                formatter={(value) => `${(value * 100).toFixed(1)}%`}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="confidence"
                stroke="var(--color-chart-2)"
                strokeWidth={2}
                dot={{ fill: "var(--color-chart-2)", r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  )
}
