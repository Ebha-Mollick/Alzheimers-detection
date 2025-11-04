"use client"

import { useState, useMemo } from "react"
import { Plus, Search, ChevronUp, ChevronDown } from "lucide-react"
import PropTypes from "prop-types"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { patients as initialPatients } from "@/lib/data"

export function PatientList({ onSelectPatient, onNewPatient, onEditPatient }) {
  const [searchTerm, setSearchTerm] = useState("")
  const [sortField, setSortField] = useState("name")
  const [sortDir, setSortDir] = useState("asc")
  const [currentPage, setCurrentPage] = useState(1)

  const itemsPerPage = 10

  const filtered = useMemo(() => {
    return initialPatients.filter(
      (p) =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.mrn.toLowerCase().includes(searchTerm.toLowerCase()),
    )
  }, [searchTerm])

  const sorted = useMemo(() => {
    const copy = [...filtered]
    copy.sort((a, b) => {
      let aVal = a[sortField]
      let bVal = b[sortField]

      if (typeof aVal === "string") {
        aVal = aVal.toLowerCase()
        bVal = bVal.toLowerCase()
      }

      return sortDir === "asc" ? (aVal > bVal ? 1 : -1) : aVal < bVal ? 1 : -1
    })
    return copy
  }, [filtered, sortField, sortDir])

  const totalPages = Math.ceil(sorted.length / itemsPerPage)
  const paginatedItems = sorted.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)

  const toggleSort = (field) => {
    if (sortField === field) {
      setSortDir(sortDir === "asc" ? "desc" : "asc")
    } else {
      setSortField(field)
      setSortDir("asc")
    }
    setCurrentPage(1)
  }

  const SortHeader = ({ field, label }) => (
    <button
      onClick={() => toggleSort(field)}
      className="flex items-center gap-1 font-semibold text-foreground hover:text-primary"
    >
      {label}
      {sortField === field &&
        (sortDir === "asc" ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />)}
    </button>
  )

  SortHeader.propTypes = {
    field: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
  }

  return (
    <div className="p-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">Patient Records</h2>
          <p className="text-sm text-muted-foreground">{filtered.length} patients found</p>
        </div>
        <Button onClick={onNewPatient} className="gap-2">
          <Plus className="h-4 w-4" />
          New Patient
        </Button>
      </div>

      <Card className="mb-6 p-4">
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by name or MRN..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value)
              setCurrentPage(1)
            }}
            className="pl-10"
          />
        </div>
      </Card>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted border-b border-border">
              <tr>
                <th className="px-6 py-4 text-left">
                  <SortHeader field="name" label="Name" />
                </th>
                <th className="px-6 py-4 text-left">MRN</th>
                <th className="px-6 py-4 text-left">
                  <SortHeader field="age" label="Age" />
                </th>
                <th className="px-6 py-4 text-left">
                  <SortHeader field="diagnosis" label="Diagnosis" />
                </th>
                <th className="px-6 py-4 text-left">
                  <SortHeader field="date" label="Last Visit" />
                </th>
                <th className="px-6 py-4 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedItems.map((patient) => (
                <tr key={patient.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                  <td className="px-6 py-4 font-medium">{patient.name}</td>
                  <td className="px-6 py-4 text-muted-foreground">{patient.mrn}</td>
                  <td className="px-6 py-4">{patient.age}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        patient.diagnosis === "Normal"
                          ? "bg-green-100 text-green-800"
                          : patient.diagnosis === "MCI"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-red-100 text-red-800"
                      }`}
                    >
                      {patient.diagnosis}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">{patient.date}</td>
                  <td className="px-6 py-4">
                    <Button size="sm" variant="ghost" onClick={() => onSelectPatient(patient.id)} className="mr-2">
                      View
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => onEditPatient(patient.id)}>
                      Edit
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {paginatedItems.length === 0 && (
          <div className="px-6 py-12 text-center text-muted-foreground">No patients found</div>
        )}

        {totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-border px-6 py-4">
            <Button
              variant="ghost"
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
            >
              Previous
            </Button>
            <span className="text-sm text-muted-foreground">
              Page {currentPage} of {totalPages}
            </span>
            <Button
              variant="ghost"
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
            >
              Next
            </Button>
          </div>
        )}
      </Card>
    </div>
  )
}

PatientList.propTypes = {
  onSelectPatient: PropTypes.func.isRequired,
  onNewPatient: PropTypes.func.isRequired,
  onEditPatient: PropTypes.func.isRequired,
}
