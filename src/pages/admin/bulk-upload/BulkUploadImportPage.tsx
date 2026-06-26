import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Upload } from 'lucide-react'
import { useApp } from '../../../context/AppContext'

export function BulkUploadImportPage() {
  const { showToast } = useApp()
  const [fileName, setFileName] = useState('')
  return (
    <div className="border border-neutral-200 bg-white p-12">
      <div className="mx-auto max-w-xl text-center">
        <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center border border-neutral-200">
          <Upload size={32} strokeWidth={1} />
        </div>
        <h2 className="font-headline-sm mb-4">Import Inventory File</h2>
        <p className="font-body-md mb-8 text-[#4c4546]">
          Upload your Excel inventory template with product details, weights, and diamond specifications.
        </p>
        <div className="mb-8 flex aspect-video items-center justify-center border-2 border-dashed border-neutral-200 bg-neutral-50">
          <p className="font-label-md text-[#848484]">{fileName || 'DRAG & DROP EXCEL FILE HERE'}</p>
        </div>
        <label className="mb-4 inline-block cursor-pointer border border-black px-8 py-3 font-label-lg hover:bg-neutral-50">
          BROWSE FILES
          <input type="file" className="hidden" accept=".xlsx,.csv" onChange={(e) => {
            const file = e.target.files?.[0]
            if (file) {
              setFileName(file.name)
              showToast(`Loaded ${file.name}`)
            }
          }} />
        </label>
        <p className="font-label-md text-[#848484]">Supports .xlsx, .csv formats</p>
        <Link
          to="/admin/bulk-upload/images"
          className="mt-8 inline-block bg-black px-10 py-4 font-label-lg text-white hover:bg-neutral-800"
        >
          CONTINUE
        </Link>
      </div>
    </div>
  )
}
