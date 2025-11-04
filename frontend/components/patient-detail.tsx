"use client"

import { ChevronLeft, Edit, Brain } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { patients } from "@/lib/data"

interface PatientDetailProps {
  patientId: string
  onBack: () => void
  onEdit: () => void
  onPredict: () => void
}

export function PatientDetail({ patientId, onBack, onEdit, onPredict }: PatientDetailProps) {
  const patient = patients.find((p) => p.id === patientId)

  if (!patient) {
    return (
      <div className="p-8">
        <Button onClick={onBack} variant="ghost" className="gap-2">
          <ChevronLeft className="h-4 w-4" />
          Back
        </Button>
        <p className="mt-4 text-muted-foreground">Patient not found</p>
      </div>
    )
  }

  return (
    <div className="space-y-6 p-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button onClick={onBack} variant="ghost" size="icon">
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold">{patient.name}</h1>
            <p className="text-muted-foreground">MRN: {patient.mrn}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button onClick={onEdit} variant="outline" className="gap-2 bg-transparent">
            <Edit className="h-4 w-4" />
            Edit
          </Button>
          <Button onClick={onPredict} className="gap-2">
            <Brain className="h-4 w-4" />
            New Prediction
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="p-6">
          <h3 className="font-semibold mb-4">Demographics</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Age</span>
              <span className="font-medium">{patient.age}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Gender</span>
              <span className="font-medium">{patient.gender}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">DOB</span>
              <span className="font-medium">{patient.dob}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Contact</span>
              <span className="font-medium">{patient.contact}</span>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="font-semibold mb-4">Clinical Status</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Diagnosis</span>
              <span
                className={`font-medium px-3 py-1 rounded-full text-xs ${
                  patient.diagnosis === "Normal"
                    ? "bg-green-100 text-green-800"
                    : patient.diagnosis === "MCI"
                      ? "bg-yellow-100 text-yellow-800"
                      : "bg-red-100 text-red-800"
                }`}
              >
                {patient.diagnosis}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Last Visit</span>
              <span className="font-medium">{patient.date}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">MMSE Score</span>
              <span className="font-medium">{patient.mmse}</span>
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="font-semibold mb-4">Biomarkers</h3>
        <div className="grid gap-4 md:grid-cols-3">
          {Object.entries(patient.biomarkers).map(([key, value]) => (
            <div key={key} className="text-center p-4 bg-muted rounded-lg">
              <p className="text-xs text-muted-foreground mb-1 uppercase">{key}</p>
              <p className="text-lg font-bold text-primary">{value}</p>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="font-semibold mb-4">Clinical Notes</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{patient.notes}</p>
      </Card>
    </div>
  )
}
