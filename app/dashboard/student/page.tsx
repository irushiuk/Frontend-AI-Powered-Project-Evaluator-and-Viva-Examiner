"use client"

import { useEffect, useState } from "react"
import DashboardLayout from "@/components/dashboard/DashboardLayout"
import { Viva, vivaService } from "@/lib/vivaService"

type StudentViva = Viva & {
  status: "NotEnrolled" | "Enrolled" | "Completed"
  score?: number
}

export default function StudentDashboard() {

  const [vivas, setVivas] = useState<StudentViva[]>([])

  useEffect(() => {
    loadVivas()
  }, [])

  const loadVivas = async () => {
    const data = await vivaService.getVivas()

    const formatted: StudentViva[] = data.map((viva) => ({
      ...viva,
      status: "NotEnrolled"
    }))

    setVivas(formatted)
  }

  /* ENROLL */
  const enroll = (id: string) => {
    setVivas((prev) =>
      prev.map((v) =>
        v.id === id
          ? { ...v, status: "Enrolled" }
          : v
      )
    )
  }

  const enrolled = vivas.filter(
    (v) => v.status === "Enrolled" || v.status === "Completed"
  )

  const available = vivas.filter(
    (v) => v.status === "NotEnrolled"
  )

  const completedCount = vivas.filter(
    (v) => v.status === "Completed"
  ).length

  const enrolledCount = enrolled.length

  return (
    <DashboardLayout>

      <h1 className="text-3xl font-bold mb-6">
        Student Dashboard
      </h1>

      {/* ENROLLED VIVAS */}
      <section className="mb-10">

        <h2 className="text-xl mb-4">
          My Enrolled Vivas
        </h2>

        <div className="space-y-4">

          {enrolled.length === 0 ? (
            <div className="bg-white p-6 rounded-xl border text-gray-500">
              Not enrolled in any viva yet
            </div>
          ) : (
            enrolled.map((viva) => (
              <VivaCard
                key={viva.id}
                title={viva.module}
                status={viva.status}
                actionLabel={
                  viva.status === "Completed"
                    ? "View"
                    : "Continue"
                }
              />
            ))
          )}

        </div>
      </section>

      {/* AVAILABLE VIVAS */}
      <section className="mb-10">

        <h2 className="text-xl mb-4">
          Available Vivas
        </h2>

        <div className="space-y-4">

          {available.length === 0 ? (
            <div className="bg-white p-6 rounded-xl border text-gray-500">
              No new vivas available
            </div>
          ) : (
            available.map((viva) => (
              <VivaCard
                key={viva.id}
                title={viva.module}
                status="NotEnrolled"
                actionLabel="Enroll"
                onAction={() => enroll(viva.id)}
              />
            ))
          )}

        </div>

      </section>

      {/* STATS */}
      <div className="grid grid-cols-3 gap-6">

        <Stat title="Enrolled" value={enrolledCount} />
        <Stat title="Completed" value={completedCount} />
        <Stat title="Available" value={available.length} />

      </div>

    </DashboardLayout>
  )
}

/* COMPONENTS */

function VivaCard({
  title,
  status,
  actionLabel,
  onAction
}: any) {

  return (
    <div className="bg-white p-5 rounded-xl border flex justify-between items-center">

      <div>
        <h3 className="font-semibold">
          {title}
        </h3>

        <p className="text-sm opacity-60">
          {status}
        </p>
      </div>

      <button
        className="btn-primary"
        onClick={onAction}
      >
        {actionLabel}
      </button>

    </div>
  )
}

function Stat({
  title,
  value
}: {
  title: string
  value: string | number
}) {

  return (
    <div className="bg-white border rounded-lg p-6 shadow-sm">

      <p className="opacity-70">
        {title}
      </p>

      <h2 className="text-2xl font-bold mt-2">
        {value}
      </h2>

    </div>
  )
}