"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"

interface DeviceFormProps {
  onAddDevice: (device: {
    name: string
    watts: number
    quantity: number
    hoursPerDay: number
  }) => void
}

export function DeviceForm({ onAddDevice }: DeviceFormProps) {
  const [name, setName] = useState("")
  const [watts, setWatts] = useState("")
  const [quantity, setQuantity] = useState("1")
  const [hoursPerDay, setHoursPerDay] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!name || !watts || !hoursPerDay) {
      alert("Por favor completa todos los campos")
      return
    }

    onAddDevice({
      name,
      watts: Number.parseFloat(watts),
      quantity: Number.parseInt(quantity) || 1,
      hoursPerDay: Number.parseFloat(hoursPerDay),
    })

    setName("")
    setWatts("")
    setQuantity("1")
    setHoursPerDay("")
  }

  return (
    <div className="bg-gradient-to-br from-primary/5 to-accent/5 border-2 border-primary/20 rounded-2xl p-7 shadow-lg hover:shadow-xl transition-shadow">
      <h2 className="text-2xl font-bold mb-6 text-primary flex items-center gap-2">
        <span className="text-2xl">⚡</span>
        Agregar Dispositivo
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-bold mb-2 text-foreground uppercase tracking-wide">Nombre</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ej: Refrigerador"
            className="w-full bg-white border-2 border-primary/30 rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-bold mb-2 text-foreground uppercase tracking-wide">Potencia (W)</label>
          <input
            type="number"
            value={watts}
            onChange={(e) => setWatts(e.target.value)}
            placeholder="Ej: 500"
            className="w-full bg-white border-2 border-primary/30 rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-bold mb-2 text-foreground uppercase tracking-wide">Cantidad</label>
          <input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            min="1"
            className="w-full bg-white border-2 border-primary/30 rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-bold mb-2 text-foreground uppercase tracking-wide">Horas/día</label>
          <input
            type="number"
            value={hoursPerDay}
            onChange={(e) => setHoursPerDay(e.target.value)}
            placeholder="Ej: 8"
            step="0.5"
            className="w-full bg-white border-2 border-primary/30 rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>

        <Button
          type="submit"
          className="w-full bg-gradient-to-r from-primary to-accent text-white hover:from-primary/90 hover:to-accent/90 font-bold py-3 rounded-xl transition-all shadow-lg hover:shadow-xl uppercase tracking-wide"
        >
          + Agregar Dispositivo
        </Button>
      </form>
    </div>
  )
}
