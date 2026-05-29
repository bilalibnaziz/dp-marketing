import { useEffect, useState } from 'react'
import { Upload, Trash2, ImageIcon } from 'lucide-react'
import EmptyState from '../../components/common/empty-state'
import { api } from '../../lib/api'
import { fileSizeLabel, formatDate } from '../../lib/utils'
import type { MediaAsset } from '../../../../shared/types'

export default function MediaLibraryPage() {
  const [assets, setAssets] = useState<MediaAsset[]>([])
  const [loading, setLoading] = useState(true)

  const load = () => api.media.list().then((a) => { setAssets(a); setLoading(false) })
  useEffect(() => { load() }, [])

  const handleUpload = async () => {
    // In a real Electron app, we'd open a file dialog from main process
    // For now this is a placeholder that shows the UX intent
    alert('Upload: Use Electron file dialog — wire up in main process file picker IPC')
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this file?')) return
    await api.media.delete(id)
    load()
  }

  return (
    <div className="mx-auto max-w-6xl px-8 py-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-[#1f2f2b]">Media Library</h1>
          <p className="mt-1 text-sm text-[#5f6c66]">{assets.length} files</p>
        </div>
        <button onClick={handleUpload} className="btn-primary flex items-center gap-1.5">
          <Upload className="h-4 w-4" /> Upload Files
        </button>
      </div>

      {loading ? (
        <div className="grid grid-cols-5 gap-4">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="aspect-square animate-pulse rounded-2xl bg-[#f1f4ec]" />
          ))}
        </div>
      ) : assets.length === 0 ? (
        <EmptyState
          icon={ImageIcon}
          title="No files yet"
          description="Upload images, videos, and PDFs for your client posts."
          action={<button onClick={handleUpload} className="btn-primary">Upload Files</button>}
        />
      ) : (
        <div className="grid grid-cols-5 gap-4">
          {assets.map((asset) => (
            <div key={asset.id} className="group relative rounded-2xl border border-[#d8ded2] bg-white overflow-hidden">
              <div className="aspect-square bg-[#f1f4ec] flex items-center justify-center">
                {asset.fileType === 'image' && asset.filePath ? (
                  <img
                    src={`file://${asset.filePath}`}
                    alt={asset.fileName}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-1">
                    <ImageIcon className="h-8 w-8 text-[#5f6c66]" />
                    <span className="text-xs text-[#5f6c66] uppercase">{asset.fileType}</span>
                  </div>
                )}
              </div>
              <div className="p-3">
                <p className="truncate text-xs font-medium text-[#1f2f2b]">{asset.fileName}</p>
                <p className="text-xs text-[#5f6c66]">{fileSizeLabel(asset.size)} · {formatDate(asset.createdAt)}</p>
              </div>
              <button
                onClick={() => handleDelete(asset.id)}
                className="absolute right-2 top-2 hidden rounded-lg bg-white p-1.5 shadow-sm group-hover:flex hover:text-[#d94b4b]"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
