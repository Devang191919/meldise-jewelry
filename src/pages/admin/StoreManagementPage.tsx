import { Link } from 'react-router-dom'
import { TrendingUp } from 'lucide-react'
import { formatPrice } from '../../config/products'
import { images } from '../../config/images'
import { useAdmin, type OrderStatus } from '../../context/AdminContext'
import { useApp } from '../../context/AppContext'

export function StoreManagementPage() {
  const { filteredOrders, orderStatusFilter, setOrderStatusFilter, updateOrderStatus } = useAdmin()
  const { showToast } = useApp()

  const inventoryHealth = [
    { name: 'LADIES RINGS', percent: 85 },
    { name: 'EARRINGS', percent: 12, alert: true },
    { name: 'NECKLACES', percent: 64 },
  ]

  const statusOptions: Array<'ALL' | OrderStatus> = ['ALL', 'PENDING', 'SHIPPED', 'DELIVERED', 'CANCELLED']

  return (
    <div>
      <div className="mb-12 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-headline-md">Store Overview</h1>
          <p className="font-body-md mt-2 text-[#4c4546]">Managing the Meldies digital atelier experience.</p>
        </div>
        <div className="flex gap-4">
          <Link to="/admin/bulk-upload/import" className="border border-black px-6 py-3 font-label-md hover:bg-neutral-50">
            BULK UPLOAD
          </Link>
          <Link to="/admin/products/new" className="bg-black px-6 py-3 font-label-md text-white hover:bg-neutral-800">
            + NEW PRODUCT
          </Link>
        </div>
      </div>

      <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-4">
        {[
          { label: 'Total Sales', value: formatPrice(142800), change: '+12% from last month' },
          { label: 'Pending Orders', value: String(filteredOrders.filter((o) => o.status === 'PENDING').length), change: 'high priority' },
          { label: 'Active Inventory', value: '842', change: 'across 12 collections' },
          { label: 'Avg. Order Value', value: formatPrice(5950), change: '+5% improvement' },
        ].map((m) => (
          <div key={m.label} className="border border-neutral-200 bg-white p-6">
            <p className="font-label-md mb-2 text-[#848484]">{m.label}</p>
            <p className="font-headline-sm mb-1">{m.value}</p>
            <p className="flex items-center gap-1 font-label-md text-[10px] text-[#117255]">
              <TrendingUp size={10} />
              {m.change}
            </p>
          </div>
        ))}
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {statusOptions.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setOrderStatusFilter(s)}
            className={`px-4 py-2 font-label-md ${orderStatusFilter === s ? 'bg-black text-white' : 'border border-neutral-200 hover:bg-neutral-50'}`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="border border-neutral-200 bg-white p-8">
            <h2 className="font-headline-sm mb-6">Recent Orders</h2>
            {filteredOrders.length === 0 ? (
              <p className="font-body-md text-neutral-500">No orders for this filter.</p>
            ) : (
              <table className="w-full">
                <thead>
                  <tr className="border-b border-neutral-100 font-label-md text-left text-[#848484]">
                    <th className="pb-4">ORDER ID</th>
                    <th className="pb-4">CUSTOMER</th>
                    <th className="pb-4">DATE</th>
                    <th className="pb-4">AMOUNT</th>
                    <th className="pb-4">STATUS</th>
                    <th className="pb-4">UPDATE</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map((order) => (
                    <tr key={order.id} className="border-b border-neutral-50 font-body-md">
                      <td className="py-4">{order.id}</td>
                      <td className="py-4">{order.customer}</td>
                      <td className="py-4 text-[#848484]">{order.date}</td>
                      <td className="py-4">{formatPrice(order.amount)}</td>
                      <td className="py-4">
                        <span className={`font-label-md px-2 py-1 text-[10px] ${
                          order.status === 'DELIVERED' ? 'bg-[#9ef4cf] text-[#117255]' :
                          order.status === 'SHIPPED' ? 'bg-neutral-100 text-neutral-600' :
                          order.status === 'CANCELLED' ? 'bg-neutral-200 text-neutral-600' :
                          'bg-red-50 text-red-600'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="py-4">
                        <select
                          value={order.status}
                          onChange={(e) => {
                            updateOrderStatus(order.id, e.target.value as OrderStatus)
                            showToast(`Order ${order.id} updated`)
                          }}
                          className="border border-neutral-200 px-2 py-1 font-label-md text-[10px]"
                        >
                          <option value="PENDING">PENDING</option>
                          <option value="SHIPPED">SHIPPED</option>
                          <option value="DELIVERED">DELIVERED</option>
                          <option value="CANCELLED">CANCELLED</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        <div className="space-y-6 lg:col-span-4">
          <div className="border border-neutral-200 bg-white p-6">
            <h2 className="font-headline-sm mb-6">Inventory Health</h2>
            <div className="space-y-6">
              {inventoryHealth.map((item) => (
                <div key={item.name}>
                  <div className="mb-2 flex justify-between font-label-md">
                    <span>{item.name}</span>
                    <span>{item.percent}% Stocked</span>
                  </div>
                  <div className="h-2 bg-neutral-100">
                    <div className={`h-full ${item.alert ? 'bg-red-500' : 'bg-black'}`} style={{ width: `${item.percent}%` }} />
                  </div>
                  {item.alert && <p className="mt-1 font-label-md text-[10px] text-red-600">LOW STOCK ALERT</p>}
                </div>
              ))}
            </div>
          </div>
          <div className="border border-neutral-200 bg-white p-6">
            <h2 className="font-headline-sm mb-4">Reports</h2>
            <button type="button" onClick={() => showToast('Report generated')} className="w-full border border-black py-3 font-label-md hover:bg-neutral-50">
              GENERATE NEW REPORT
            </button>
          </div>
        </div>
      </div>

      <section className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="relative aspect-[4/3] overflow-hidden bg-neutral-900">
          <img className="h-full w-full object-cover opacity-80" src={images.necklaces} alt="Collection" />
          <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
            <p className="font-label-md">EDITOR&apos;S CHOICE</p>
            <p className="font-headline-sm">Solstice Collection</p>
          </div>
        </div>
        <div className="aspect-[4/3] overflow-hidden">
          <img className="h-full w-full object-cover" src={images.rings} alt="Rings" />
        </div>
        <div className="flex aspect-[4/3] flex-col justify-center border border-neutral-200 bg-white p-8">
          <p className="font-headline-sm mb-2">Bespoke Design</p>
          <p className="font-label-md mb-6 text-[#848484]">CUSTOM CONSULTATIONS</p>
          <button type="button" onClick={() => showToast('Service management opened', 'info')} className="border border-black py-3 font-label-md hover:bg-neutral-50">
            MANAGE SERVICE
          </button>
        </div>
      </section>
    </div>
  )
}
