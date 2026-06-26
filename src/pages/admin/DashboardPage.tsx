import { Link } from 'react-router-dom'
import { ArrowRight, TrendingUp } from 'lucide-react'
import { recentActivity, formatPrice } from '../../config/products'
import { useAdmin } from '../../context/AdminContext'
import { useApp } from '../../context/AppContext'

export function DashboardPage() {
  const { chartPeriod, setChartPeriod } = useAdmin()
  const { showToast } = useApp()

  const metrics = [
    { label: 'Total Revenue', value: formatPrice(142850), change: '+12.4% vs last month' },
    { label: 'Total Orders', value: '1,284', change: '+8.1% vs last month' },
    { label: 'Active Products', value: '48', change: 'Across 4 Collections' },
  ]

  const weekDays = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']
  const weekHeights = [40, 55, 45, 90, 60, 35, 50]
  const monthHeights = [70, 55, 80, 65, 85, 50, 75]
  const barHeights = chartPeriod === 'weekly' ? weekHeights : monthHeights

  return (
    <div>
      <div className="mb-12 flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-headline-md">Performance Dashboard</h1>
        <div className="flex gap-4">
          <button type="button" onClick={() => showToast('Report exported successfully')} className="border border-black px-6 py-3 font-label-md hover:bg-neutral-50">
            EXPORT REPORT
          </button>
          <Link to="/" className="bg-black px-6 py-3 font-label-md text-white hover:bg-neutral-800">
            VIEW LIVE STORE
          </Link>
        </div>
      </div>

      <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {metrics.map((m) => (
          <div key={m.label} className="border border-neutral-200 bg-white p-8">
            <p className="font-label-md mb-4 text-[#848484]">{m.label}</p>
            <p className="font-headline-sm mb-2">{m.value}</p>
            <p className="flex items-center gap-1 font-label-md text-[#117255]">
              <TrendingUp size={12} />
              {m.change}
            </p>
          </div>
        ))}
      </div>

      <div className="mb-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="border border-neutral-200 bg-white p-8 lg:col-span-8">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="font-headline-sm">Sales Analytics</h2>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setChartPeriod('weekly')}
                className={`px-4 py-2 font-label-md ${chartPeriod === 'weekly' ? 'bg-black text-white' : 'text-[#848484] hover:text-black'}`}
              >
                WEEKLY
              </button>
              <button
                type="button"
                onClick={() => setChartPeriod('monthly')}
                className={`px-4 py-2 font-label-md ${chartPeriod === 'monthly' ? 'bg-black text-white' : 'text-[#848484] hover:text-black'}`}
              >
                MONTHLY
              </button>
            </div>
          </div>
          <div className="flex h-48 items-end justify-between gap-4">
            {weekDays.map((day, i) => (
              <div key={day} className="flex flex-1 flex-col items-center gap-2">
                <div
                  className={`w-full transition-all duration-500 ${i === 3 ? 'bg-black' : 'bg-neutral-200'}`}
                  style={{ height: `${barHeights[i]}%` }}
                />
                <span className="font-label-md text-[10px] text-[#848484]">{day}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6 lg:col-span-4">
          <div className="bg-black p-8 text-white">
            <h2 className="font-headline-sm mb-6">Quick Actions</h2>
            <div className="space-y-4">
              {[
                { label: 'ADD NEW PRODUCT', to: '/admin/products/new' },
                { label: 'UPDATE INVENTORY', to: '/admin/products' },
                { label: 'BULK UPLOAD', to: '/admin/bulk-upload/import' },
              ].map((action) => (
                <Link key={action.label} to={action.to} className="flex items-center justify-between font-label-md hover:opacity-80">
                  {action.label}
                  <ArrowRight size={14} />
                </Link>
              ))}
            </div>
          </div>
          <div className="border border-neutral-200 bg-white p-8">
            <h2 className="font-headline-sm mb-4">Exclusive Insights</h2>
            <p className="font-body-md text-[#4c4546]">
              Engagement with &apos;Lunar Collection&apos; is up 45% this week.
            </p>
            <button type="button" onClick={() => showToast('Full report loaded', 'info')} className="mt-4 font-label-md underline">
              READ FULL REPORT
            </button>
          </div>
        </div>
      </div>

      <div className="border border-neutral-200 bg-white p-8">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="font-headline-sm">Recent Activity</h2>
          <button type="button" onClick={() => showToast('Activity log opened', 'info')} className="font-label-md text-[#848484] hover:text-black">
            VIEW ALL ACTIVITY
          </button>
        </div>
        <div className="space-y-4">
          {recentActivity.map((item) => (
            <div key={item.text} className="flex items-center justify-between border-b border-neutral-100 py-4 last:border-0">
              <div>
                <p className="font-body-md">{item.text}</p>
                <p className="font-label-md text-[#848484]">{item.time}</p>
              </div>
              <span className={`font-label-md px-3 py-1 ${
                item.status === 'PROCESSING' ? 'bg-[#9ef4cf] text-[#117255]' :
                item.status === 'LIVE' ? 'bg-black text-white' : 'bg-neutral-100 text-neutral-600'
              }`}>
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
