"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  PiggyBank,
  CircleDollarSign,
  ArrowUpCircle,
  ArrowDownCircle,
  RefreshCw
} from "lucide-react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts'
import { getDolarBlue } from "@/lib/utils"

export default function Home() {
  const [dolar, setDolar] = useState<{ value: number, last_update: string } | null>(null)

  useEffect(() => {
    getDolarBlue().then(setDolar)
  }, [])

  const mockData = [
    { name: 'Ene', gastos: 450000 },
    { name: 'Feb', gastos: 520000 },
    { name: 'Mar', gastos: 480000 },
    { name: 'Abr', gastos: 610000 },
    { name: 'May', gastos: 550000 },
  ]

  return (
    <main className="min-h-screen p-4 md:p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold gradient-text">MyM Economía</h1>
          <p className="text-muted-foreground">Gestión financiera familiar</p>
        </div>

        <div className="glass p-4 rounded-2xl flex items-center gap-4">
          <div className="flex flex-col">
            <span className="text-xs text-muted-foreground uppercase tracking-wider">Dólar Blue</span>
            <span className="text-xl font-mono font-bold text-emerald-400">
              {dolar ? `$${dolar.value.toLocaleString()}` : 'Cargando...'}
            </span>
          </div>
          <button onClick={() => getDolarBlue().then(setDolar)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <RefreshCw className="w-4 h-4 text-primary" />
          </button>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Balance Total" amount={1250000} icon={<Wallet className="text-blue-400" />} />
        <StatCard title="Ingresos Mes" amount={850000} icon={<TrendingUp className="text-emerald-400" />} />
        <StatCard title="Gastos Mes" amount={550000} icon={<TrendingDown className="text-rose-400" />} />
        <StatCard title="Ahorro" amount={300000} icon={<PiggyBank className="text-purple-400" />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Charts Section */}
        <div className="lg:col-span-2 glass p-6 rounded-3xl space-y-4">
          <h2 className="text-xl font-semibold">Histórico de Gastos</h2>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" tickFormatter={(value) => `$${value / 1000}k`} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px', color: '#f8fafc' }}
                  itemStyle={{ color: '#60a5fa' }}
                />
                <Bar dataKey="gastos" radius={[6, 6, 0, 0]}>
                  {mockData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === mockData.length - 1 ? '#3b82f6' : '#334155'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Action Panel */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Acciones Rápidas</h2>
          <button className="w-full glass p-6 rounded-2xl flex items-center justify-between group hover:bg-white/5 transition-all">
            <div className="flex items-center gap-4">
              <div className="bg-emerald-500/20 p-3 rounded-xl group-hover:scale-110 transition-transform">
                <ArrowUpCircle className="text-emerald-400 w-6 h-6" />
              </div>
              <div className="text-left">
                <span className="block font-medium">Registrar Ingreso</span>
                <span className="text-xs text-muted-foreground">Repartir en porcentajes</span>
              </div>
            </div>
          </button>

          <button className="w-full glass p-6 rounded-2xl flex items-center justify-between group hover:bg-white/5 transition-all">
            <div className="flex items-center gap-4">
              <div className="bg-rose-500/20 p-3 rounded-xl group-hover:scale-110 transition-transform">
                <ArrowDownCircle className="text-rose-400 w-6 h-6" />
              </div>
              <div className="text-left">
                <span className="block font-medium">Cargar Gasto</span>
                <span className="text-xs text-muted-foreground">Categorías personalizadas</span>
              </div>
            </div>
          </button>
        </div>
      </div>
    </main>
  )
}

function StatCard({ title, amount, icon }: { title: string, amount: number, icon: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass p-6 rounded-3xl"
    >
      <div className="flex justify-between items-center mb-4">
        <span className="text-sm font-medium text-muted-foreground">{title}</span>
        {icon}
      </div>
      <div className="space-y-1">
        <h3 className="text-2xl font-bold">${amount.toLocaleString()}</h3>
        <p className="text-xs text-muted-foreground">ARS ~ ${(amount / 1100).toFixed(0)} USD</p>
      </div>
    </motion.div>
  )
}
