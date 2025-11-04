"use client"

import type React from "react"

import { useState } from "react"
import { ChevronLeft, Upload } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

interface PredictionPanelProps {
  onBack: () => void
}

export function PredictionPanel({ onBack }: PredictionPanelProps) {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [formData, setFormData] = useState({
    mriFile: null as File | null,
    abeta: "",
    phosphoTau: "",
    tau: "",
    apoeStatus: "E3/E3",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // Simulate API call
    await new Promise((r) => setTimeout(r, 1500))

    setResult({
      prediction: "Mild Cognitive Impairment",
      confidence: 0.78,
      riskScore: 0.72,
      recommendations: [
        "Recommend follow-up MRI in 6 months",
        "Monitor cognitive changes quarterly",
        "Consider neuropsychological testing",
        "Discuss preventive interventions",
      ],
    })

    setLoading(false)
  }

  return (
    <div className="space-y-6 p-8">
      <div className="flex items-center gap-4">
        <Button onClick={onBack} variant="ghost" size="icon">
          <ChevronLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold">Run Prediction</h1>
          <p className="text-muted-foreground">Upload MRI data or feature values for inference</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">MRI Image (Optional)</label>
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center cursor-pointer hover:bg-muted transition-colors">
                <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">Drag and drop or click to upload</p>
              </div>
            </div>

            <div className="pt-4 border-t">
              <h3 className="font-semibold mb-4">Biomarker Values</h3>

              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium mb-1">Amyloid-β (pg/mL)</label>
                  <Input
                    type="number"
                    placeholder="e.g., 48.5"
                    value={formData.abeta}
                    onChange={(e) => setFormData({ ...formData, abeta: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Phosphorylated Tau (pg/mL)</label>
                  <Input
                    type="number"
                    placeholder="e.g., 61.2"
                    value={formData.phosphoTau}
                    onChange={(e) => setFormData({ ...formData, phosphoTau: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Total Tau (pg/mL)</label>
                  <Input
                    type="number"
                    placeholder="e.g., 388"
                    value={formData.tau}
                    onChange={(e) => setFormData({ ...formData, tau: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">APOE Status</label>
                  <select
                    value={formData.apoeStatus}
                    onChange={(e) => setFormData({ ...formData, apoeStatus: e.target.value })}
                    className="w-full px-3 py-2 border border-input rounded-md"
                  >
                    <option>E2/E2</option>
                    <option>E2/E3</option>
                    <option>E2/E4</option>
                    <option>E3/E3</option>
                    <option>E3/E4</option>
                    <option>E4/E4</option>
                  </select>
                </div>
              </div>
            </div>

            <Button type="submit" disabled={loading} className="w-full">
              {loading ? "Running Prediction..." : "Run Prediction"}
            </Button>
          </form>
        </Card>

        {result && (
          <Card className="p-6 bg-primary/5">
            <h3 className="font-semibold mb-4">Prediction Result</h3>

            <div className="space-y-4">
              <div className="bg-card rounded-lg p-4">
                <p className="text-sm text-muted-foreground mb-1">Prediction</p>
                <p className="text-2xl font-bold text-primary">{result.prediction}</p>
              </div>

              <div className="grid gap-2">
                <div className="flex justify-between items-center p-3 bg-card rounded-lg">
                  <span className="text-sm font-medium">Model Confidence</span>
                  <span className="text-lg font-bold">{(result.confidence * 100).toFixed(1)}%</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-card rounded-lg">
                  <span className="text-sm font-medium">Risk Score</span>
                  <span className="text-lg font-bold">{(result.riskScore * 100).toFixed(1)}%</span>
                </div>
              </div>

              <div>
                <p className="font-medium text-sm mb-2">Recommendations</p>
                <ul className="space-y-2">
                  {result.recommendations.map((rec: string, i: number) => (
                    <li key={i} className="text-xs bg-card p-2 rounded text-muted-foreground">
                      • {rec}
                    </li>
                  ))}
                </ul>
              </div>

              <Button className="w-full" onClick={() => setResult(null)}>
                Clear Results
              </Button>
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}
