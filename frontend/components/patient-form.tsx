"use client"

import type React from "react"

import { useState } from "react"
import { ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { patients } from "@/lib/data"

interface PatientFormProps {
  mode: "new" | "edit"
  patientId: string | null
  onClose: () => void
}

export function PatientForm({ mode, patientId, onClose }: PatientFormProps) {
  const existingPatient = patientId ? patients.find((p) => p.id === patientId) : null

  const [formData, setFormData] = useState({
    name: existingPatient?.name || "",
    mrn: existingPatient?.mrn || "",
    age: existingPatient?.age || "",
    gender: existingPatient?.gender || "Male",
    dob: existingPatient?.dob || "",
    contact: existingPatient?.contact || "",
    mmse: existingPatient?.mmse || "",
    diagnosis: existingPatient?.diagnosis || "Normal",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In production, this would call an API
    onClose()
  }

  return (
    <div className="space-y-6 p-8">
      <div className="flex items-center gap-4">
        <Button onClick={onClose} variant="ghost" size="icon">
          <ChevronLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-3xl font-bold">{mode === "new" ? "New Patient" : "Edit Patient"}</h1>
      </div>

      <Card className="max-w-2xl p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium mb-2">Full Name *</label>
              <Input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">MRN *</label>
              <Input
                type="text"
                value={formData.mrn}
                onChange={(e) => setFormData({ ...formData, mrn: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Date of Birth *</label>
              <Input
                type="date"
                value={formData.dob}
                onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Age *</label>
              <Input
                type="number"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Gender</label>
              <select
                value={formData.gender}
                onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                className="w-full px-3 py-2 border border-input rounded-md"
              >
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Contact *</label>
              <Input
                type="tel"
                value={formData.contact}
                onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">MMSE Score</label>
              <Input
                type="number"
                min="0"
                max="30"
                value={formData.mmse}
                onChange={(e) => setFormData({ ...formData, mmse: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Clinical Diagnosis</label>
              <select
                value={formData.diagnosis}
                onChange={(e) => setFormData({ ...formData, diagnosis: e.target.value })}
                className="w-full px-3 py-2 border border-input rounded-md"
              >
                <option>Normal</option>
                <option>MCI</option>
                <option>Dementia</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">{mode === "new" ? "Create Patient" : "Save Changes"}</Button>
          </div>
        </form>
      </Card>
    </div>
  )
}
