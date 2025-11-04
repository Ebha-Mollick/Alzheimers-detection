"use client"

import { Users, Brain, BarChart3, Activity, LogOut } from "lucide-react"
import PropTypes from "prop-types"
import { Button } from "@/components/ui/button"

export function Navigation({ currentView, onNavigate }) {
  const navItems = [
    { id: "patients", label: "Patients", icon: Users },
    { id: "predict", label: "Prediction", icon: Brain },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "audit", label: "Audit Log", icon: Activity },
  ]

  return (
    <aside className="w-64 border-r border-border bg-card p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-primary">AD Detection</h1>
        <p className="text-sm text-muted-foreground">Clinical Platform</p>
      </div>

      <nav className="space-y-2">
        {navItems.map(({ id, label, icon: Icon }) => (
          <Button
            key={id}
            onClick={() => onNavigate(id)}
            variant={currentView === id ? "default" : "ghost"}
            className="w-full justify-start gap-2"
          >
            <Icon className="h-4 w-4" />
            {label}
          </Button>
        ))}
      </nav>

      <div className="absolute bottom-6 left-6 right-6">
        <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
          <LogOut className="h-4 w-4" />
          Sign Out
        </Button>
      </div>
    </aside>
  )
}

Navigation.propTypes = {
  currentView: PropTypes.string.isRequired,
  onNavigate: PropTypes.func.isRequired,
}
