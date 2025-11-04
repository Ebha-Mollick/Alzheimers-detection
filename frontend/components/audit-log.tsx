"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

const auditLogs = [
  {
    id: 1,
    timestamp: "2025-01-15 14:32:45",
    user: "Dr. Sarah Johnson",
    action: "Viewed patient",
    details: "Patient ID: P-2024-001 (John Smith)",
    status: "success",
  },
  {
    id: 2,
    timestamp: "2025-01-15 14:28:12",
    user: "Dr. Sarah Johnson",
    action: "Ran prediction",
    details: "MCI prediction with 0.87 confidence",
    status: "success",
  },
  {
    id: 3,
    timestamp: "2025-01-15 14:15:33",
    user: "Dr. Michael Chen",
    action: "Updated patient",
    details: "Patient ID: P-2024-005 (Jane Doe) - MMSE score updated",
    status: "success",
  },
  {
    id: 4,
    timestamp: "2025-01-15 13:45:22",
    user: "Dr. Sarah Johnson",
    action: "Viewed analytics",
    details: "Accessed cohort statistics dashboard",
    status: "success",
  },
  {
    id: 5,
    timestamp: "2025-01-15 13:22:10",
    user: "Dr. Michael Chen",
    action: "Created patient",
    details: "New patient record: Robert Wilson",
    status: "success",
  },
  {
    id: 6,
    timestamp: "2025-01-15 12:58:44",
    user: "Admin",
    action: "System maintenance",
    details: "Database backup completed",
    status: "info",
  },
  {
    id: 7,
    timestamp: "2025-01-15 12:15:33",
    user: "Dr. Sarah Johnson",
    action: "Exported report",
    details: "Quarterly cohort analysis report",
    status: "success",
  },
  {
    id: 8,
    timestamp: "2025-01-15 11:42:21",
    user: "Dr. Michael Chen",
    action: "Login",
    details: "Successful authentication from 192.168.1.105",
    status: "success",
  },
]

export function AuditLog() {
  const [searchTerm, setSearchTerm] = useState("")

  const filtered = auditLogs.filter(
    (log) =>
      log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.details.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="space-y-6 p-8">
      <div>
        <h1 className="text-3xl font-bold">Audit Log</h1>
        <p className="text-muted-foreground">Track all user actions and system events</p>
      </div>

      <Card className="p-4">
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search logs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </Card>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted border-b border-border">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold">Timestamp</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">User</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Action</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Details</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((log) => (
                <tr key={log.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                  <td className="px-6 py-4 text-sm text-muted-foreground">{log.timestamp}</td>
                  <td className="px-6 py-4 text-sm font-medium">{log.user}</td>
                  <td className="px-6 py-4 text-sm">{log.action}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{log.details}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
                        log.status === "success"
                          ? "bg-green-100 text-green-800"
                          : log.status === "info"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-red-100 text-red-800"
                      }`}
                    >
                      {log.status.charAt(0).toUpperCase() + log.status.slice(1)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
