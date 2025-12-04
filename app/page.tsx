"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { DeviceForm } from "@/components/device-form"
import { DeviceList } from "@/components/device-list"
import { CostSummary } from "@/components/cost-summary"
import { TariffControl } from "@/components/tariff-control"

export default function Home() {
  const [devices, setDevices] = useState<
    Array<{
      id: string
      name: string
      watts: number
      quantity: number
      hoursPerDay: number
    }>
  >([])
  const [tariff, setTariff] = useState<number>(0.15)

  const addDevice = (device: Omit<(typeof devices)[0], "id">) => {
    setDevices([
      ...devices,
      {
        ...device,
        id: Date.now().toString(),
      },
    ])
  }

  const removeDevice = (id: string) => {
    setDevices(devices.filter((device) => device.id !== id))
  }

  const calculateTotalConsumption = (): number => {
    return devices.reduce((total, device) => {
      const monthlyKwh = (device.watts * device.hoursPerDay * 30 * device.quantity) / 1000
      return total + monthlyKwh
    }, 0)
  }

  const calculateTotalCost = (period: "weekly" | "monthly" | "annual") => {
    const totalKwh = calculateTotalConsumption()
    const baseWeeklyCost = (totalKwh * tariff) / 4.33

    if (period === "weekly") return baseWeeklyCost
    if (period === "monthly") return totalKwh * tariff
    return totalKwh * tariff * 12
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <div className="max-w-6xl mx-auto px-4 py-8 md:px-6 md:py-12 lg:px-8">
        <Header />

        <div className="grid grid-cols-1 gap-8">
          {/* Tariff Control at top */}
          <div className="bg-gradient-to-r from-accent/5 to-primary/5 border border-accent/20 rounded-xl p-6">
            <TariffControl tariff={tariff} onTariffChange={setTariff} />
          </div>

          {/* Main content with form and results */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Form in sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-4">
                <DeviceForm onAddDevice={addDevice} />
              </div>
            </div>

            {/* Results with table view */}
            <div className="lg:col-span-4 space-y-8">
              <DeviceList devices={devices} onRemoveDevice={removeDevice} />
              <CostSummary
                totalConsumption={calculateTotalConsumption()}
                weeklyRate={calculateTotalCost("weekly")}
                monthlyRate={calculateTotalCost("monthly")}
                annualRate={calculateTotalCost("annual")}
                tariff={tariff}
              />
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
