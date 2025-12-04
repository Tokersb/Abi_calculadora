"use client"

import { useState } from "react"

interface TariffControlProps {
  tariff: number
  onTariffChange: (tariff: number) => void
}

export function TariffControl({ tariff, onTariffChange }: TariffControlProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [inputValue, setInputValue] = useState(tariff.toFixed(4))

  const handleSave = () => {
    const newTariff = Number.parseFloat(inputValue)
    if (!isNaN(newTariff) && newTariff > 0) {
      onTariffChange(newTariff)
      setIsEditing(false)
    }
  }

  const handleCancel = () => {
    setInputValue(tariff.toFixed(4))
    setIsEditing(false)
  }

  return (
    <div className="bg-gradient-to-r from-primary/10 via-accent/5 to-primary/10 border-2 border-primary/30 rounded-2xl p-8 shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-primary flex items-center gap-2">
          <span className="text-2xl">💲</span>
          Tarifa Eléctrica
        </h2>
        <div className="text-4xl font-bold text-accent">${tariff.toFixed(4)}</div>
      </div>

      {!isEditing ? (
        <div>
          <p className="text-sm text-foreground/70 mb-6 font-medium">por kilowatt-hora (kWh)</p>
          <button
            onClick={() => setIsEditing(true)}
            className="w-full bg-gradient-to-r from-accent to-primary text-white hover:from-accent/90 hover:to-primary/90 font-bold py-3 rounded-xl transition-all shadow-lg hover:shadow-xl uppercase tracking-wide"
          >
            Editar Tarifa
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-bold mb-2 text-foreground uppercase tracking-wide">
              Nueva Tarifa ($/kWh)
            </label>
            <input
              type="number"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              step="0.0001"
              min="0"
              className="w-full bg-white border-2 border-primary/30 rounded-xl px-4 py-3 text-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
            />
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleSave}
              className="flex-1 bg-primary text-white hover:bg-primary/90 font-bold py-2.5 rounded-xl transition-all shadow-lg hover:shadow-xl uppercase tracking-wide text-sm"
            >
              Guardar
            </button>
            <button
              onClick={handleCancel}
              className="flex-1 bg-muted text-foreground hover:bg-muted/80 font-bold py-2.5 rounded-xl transition-all shadow-lg hover:shadow-xl uppercase tracking-wide text-sm"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
