import { Link, Outlet, useLocation } from 'react-router-dom'
import { bulkUploadSteps } from '../../../config/navigation'

export function BulkUploadLayout() {
  const location = useLocation()
  const currentStep = location.pathname.split('/').pop() ?? 'import'

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-headline-md">Bulk Upload</h1>
        <p className="font-body-md mt-2 text-[#4c4546]">Import inventory from Excel spreadsheet</p>
      </div>

      <nav className="mb-12 flex flex-wrap gap-2 border-b border-neutral-200 pb-6">
        {bulkUploadSteps.map((step, i) => {
          const active = currentStep === step.path
          const stepIndex = bulkUploadSteps.findIndex((s) => s.path === currentStep)
          const completed = i < stepIndex
          return (
            <Link
              key={step.path}
              to={`/admin/bulk-upload/${step.path}`}
              className={`px-4 py-2 font-label-md ${
                active ? 'bg-black text-white' :
                completed ? 'bg-neutral-200 text-black' :
                'text-[#848484] hover:text-black'
              }`}
            >
              {i + 1}. {step.label}
            </Link>
          )
        })}
      </nav>

      <Outlet />
    </div>
  )
}
