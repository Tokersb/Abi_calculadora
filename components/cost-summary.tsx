"use client"

interface CostSummaryProps {
  totalConsumption: number
  weeklyRate: number
  monthlyRate: number
  annualRate: number
  tariff: number
}

export function CostSummary({ totalConsumption, weeklyRate, monthlyRate, annualRate, tariff }: CostSummaryProps) {
  return (
    <div className="space-y-6">
      {/* Total Consumption Hero Card */}
      <div className="bg-gradient-to-r from-primary/15 to-accent/15 border-2 border-primary/30 rounded-2xl p-8 shadow-lg">
        <p className="text-sm font-bold text-primary uppercase tracking-widest mb-2">Consumo Total</p>
        <div className="flex items-end gap-3">
          <span className="text-5xl font-bold text-primary">{totalConsumption.toFixed(2)}</span>
          <span className="text-2xl font-bold text-primary/70 mb-1">kWh/mes</span>
        </div>
        <p className="text-sm text-foreground/60 mt-4">Basado en el uso mensual de tus dispositivos</p>
      </div>

      {/* Cost Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Weekly Card */}
        <div className="bg-gradient-to-br from-blue-50 to-blue-100/50 border-2 border-blue-300/40 rounded-2xl p-7 shadow-lg hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <span className="text-3xl">📅</span>
            <p className="text-xs font-bold text-blue-700 uppercase tracking-widest">Semanal</p>
          </div>
          <p className="text-3xl font-bold text-blue-900">${weeklyRate.toFixed(2)}</p>
          <p className="text-xs text-blue-700/70 mt-2">Costo promedio por semana</p>
        </div>

        {/* Monthly Card */}
        <div className="bg-gradient-to-br from-green-50 to-green-100/50 border-2 border-green-300/40 rounded-2xl p-7 shadow-lg hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <span className="text-3xl">📊</span>
            <p className="text-xs font-bold text-green-700 uppercase tracking-widest">Mensual</p>
          </div>
          <p className="text-3xl font-bold text-green-900">${monthlyRate.toFixed(2)}</p>
          <p className="text-xs text-green-700/70 mt-2">Costo por mes estimado</p>
        </div>

        {/* Annual Card */}
        <div className="bg-gradient-to-br from-amber-50 to-amber-100/50 border-2 border-amber-300/40 rounded-2xl p-7 shadow-lg hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <span className="text-3xl">📈</span>
            <p className="text-xs font-bold text-amber-700 uppercase tracking-widest">Anual</p>
          </div>
          <p className="text-3xl font-bold text-amber-900">${annualRate.toFixed(2)}</p>
          <p className="text-xs text-amber-700/70 mt-2">Costo anual estimado</p>
        </div>
      </div>

      {/* Tariff Info */}
      <div className="bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-300/40 rounded-2xl p-6">
        <p className="text-sm text-foreground/70 font-medium">
          Tarifa aplicada: <span className="font-bold text-primary text-lg">${tariff.toFixed(4)}</span>
          <span className="text-foreground/50 ml-2">por kWh</span>
        </p>
      </div>
    </div>
  )
}
