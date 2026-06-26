import { Link } from 'react-router-dom'

export function BulkUploadProcessingPage() {
  const steps = [
    { label: 'Parsing Excel file', done: true },
    { label: 'Validating product data', done: true },
    { label: 'Uploading images', done: true },
    { label: 'Creating product entries', done: false, active: true },
    { label: 'Indexing collections', done: false },
  ]

  return (
    <div className="border border-neutral-200 bg-white p-12">
      <div className="mx-auto max-w-lg text-center">
        <h2 className="font-headline-sm mb-4">Processing Import</h2>
        <p className="font-body-md mb-12 text-[#4c4546]">Please wait while we import your inventory...</p>

        <div className="mb-8 h-2 bg-neutral-100">
          <div className="h-full w-3/4 bg-black transition-all" />
        </div>
        <p className="font-label-lg mb-12">75% COMPLETE</p>

        <div className="space-y-4 text-left">
          {steps.map((step) => (
            <div key={step.label} className="flex items-center gap-4">
              <div className={`h-3 w-3 ${step.done ? 'bg-[#117255]' : step.active ? 'animate-pulse bg-black' : 'bg-neutral-200'}`} />
              <span className={`font-body-md ${step.done ? 'text-[#117255]' : step.active ? 'text-black' : 'text-[#848484]'}`}>
                {step.label}
              </span>
            </div>
          ))}
        </div>

        <Link
          to="/admin/bulk-upload/history"
          className="mt-12 inline-block bg-black px-10 py-4 font-label-lg text-white hover:bg-neutral-800"
        >
          VIEW RESULTS
        </Link>
      </div>
    </div>
  )
}
