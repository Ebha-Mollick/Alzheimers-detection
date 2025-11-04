"use client"

import { useState } from "react"
import PropTypes from "prop-types"
import { Navigation } from "./navigation"
import { PatientList } from "./patient-list"
import { PatientDetail } from "./patient-detail"
import { PredictionPanel } from "./prediction-panel"
import { Analytics } from "./analytics"
import { AuditLog } from "./audit-log"
import { PatientForm } from "./patient-form"

export function Dashboard() {
  const [currentView, setCurrentView] = useState("patients")
  const [selectedPatientId, setSelectedPatientId] = useState(null)
  const [formMode, setFormMode] = useState("new")

  const handleSelectPatient = (id) => {
    setSelectedPatientId(id)
    setCurrentView("detail")
  }

  const handleNewPatient = () => {
    setFormMode("new")
    setSelectedPatientId(null)
    setCurrentView("form")
  }

  const handleEditPatient = (id) => {
    setFormMode("edit")
    setSelectedPatientId(id)
    setCurrentView("form")
  }

  const handleCloseForm = () => {
    setCurrentView("patients")
  }

  return (
    <div className="flex h-screen bg-background">
      <Navigation currentView={currentView} onNavigate={setCurrentView} />
      <main className="flex-1 overflow-auto">
        {currentView === "patients" && (
          <PatientList
            onSelectPatient={handleSelectPatient}
            onNewPatient={handleNewPatient}
            onEditPatient={handleEditPatient}
          />
        )}
        {currentView === "detail" && selectedPatientId && (
          <PatientDetail
            patientId={selectedPatientId}
            onBack={() => setCurrentView("patients")}
            onEdit={() => handleEditPatient(selectedPatientId)}
            onPredict={() => setCurrentView("predict")}
          />
        )}
        {currentView === "predict" && <PredictionPanel onBack={() => setCurrentView("patients")} />}
        {currentView === "analytics" && <Analytics />}
        {currentView === "audit" && <AuditLog />}
        {currentView === "form" && (
          <PatientForm mode={formMode} patientId={selectedPatientId} onClose={handleCloseForm} />
        )}
      </main>
    </div>
  )
}

Dashboard.propTypes = {
  children: PropTypes.node,
}
