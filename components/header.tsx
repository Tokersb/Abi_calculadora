export function Header() {
  return (
    <header className="mb-12 bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-8 md:p-12 border border-primary/20">
      <div className="text-center space-y-3">
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-balance bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Cálculo Energético
        </h1>
        <h2 className="text-3xl md:text-4xl font-semibold text-primary">Casa Ximena</h2>
        <p className="text-lg text-foreground/70 max-w-2xl mx-auto pt-2">
          Monitorea el consumo de energía de tus dispositivos y calcula los costos estimados
        </p>
      </div>
    </header>
  )
}
