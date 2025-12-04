"use client"

interface Device {
  id: string
  name: string
  watts: number
  quantity: number
  hoursPerDay: number
}

interface DeviceListProps {
  devices: Device[]
  onRemoveDevice: (id: string) => void
}

export function DeviceList({ devices, onRemoveDevice }: DeviceListProps) {
  if (devices.length === 0) {
    return (
      <div className="bg-gradient-to-br from-muted/40 to-secondary/30 border-2 border-dashed border-primary/20 rounded-2xl p-12 text-center shadow-sm">
        <div className="text-5xl mb-4">📱</div>
        <p className="text-lg text-foreground/60 font-medium">Aún no has agregado dispositivos</p>
        <p className="text-sm text-muted-foreground mt-2">Comienza agregando uno en el formulario de la izquierda</p>
      </div>
    )
  }

  return (
    <div className="bg-white border-2 border-primary/20 rounded-2xl shadow-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gradient-to-r from-primary to-accent">
              <th className="px-6 py-5 text-left text-sm font-bold text-white">Dispositivo</th>
              <th className="px-6 py-5 text-left text-sm font-bold text-white">Potencia</th>
              <th className="px-6 py-5 text-left text-sm font-bold text-white">Cantidad</th>
              <th className="px-6 py-5 text-left text-sm font-bold text-white">Horas/día</th>
              <th className="px-6 py-5 text-left text-sm font-bold text-white">kWh/mes</th>
              <th className="px-6 py-5 text-center text-sm font-bold text-white">Acción</th>
            </tr>
          </thead>
          <tbody>
            {devices.map((device, index) => {
              const monthlyKwh = (device.watts * device.hoursPerDay * 30 * device.quantity) / 1000
              const rowBg = index % 2 === 0 ? "bg-gray-50" : "bg-white"

              return (
                <tr
                  key={device.id}
                  className={`border-b border-primary/10 ${rowBg} hover:bg-primary/5 transition-colors duration-200`}
                >
                  <td className="px-6 py-4 text-sm font-semibold text-foreground">{device.name}</td>
                  <td className="px-6 py-4 text-sm text-foreground font-medium">{device.watts} W</td>
                  <td className="px-6 py-4 text-sm text-foreground font-medium text-center">{device.quantity}</td>
                  <td className="px-6 py-4 text-sm text-foreground font-medium text-center">{device.hoursPerDay} h</td>
                  <td className="px-6 py-4 text-sm font-bold text-primary">{monthlyKwh.toFixed(2)} kWh</td>
                  <td className="px-6 py-4 text-center">
                    <button
                      onClick={() => onRemoveDevice(device.id)}
                      className="px-4 py-2 bg-red-100 text-red-700 hover:bg-red-200 font-semibold text-sm rounded-lg transition-colors duration-150"
                    >
                      ✕ Eliminar
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
