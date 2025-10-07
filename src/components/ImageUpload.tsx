import { useState } from 'react'
import { blogApi } from '../services/api'
import { Card, CardHeader, CardTitle } from './ui/card'

export function ImageUpload() {
  const [uploading, setUploading] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [uploadedUrl, setUploadedUrl] = useState('')
  const [uploadedFilename, setUploadedFilename] = useState('')
  const [error, setError] = useState('')

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // 파일 크기 체크 (5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError('파일 크기는 5MB 이하여야 합니다.')
      return
    }

    // 이미지 파일 타입 체크
    if (!file.type.startsWith('image/')) {
      setError('이미지 파일만 업로드 가능합니다.')
      return
    }

    setUploading(true)
    setError('')
    setUploadedUrl('')

    try {
      const result = await blogApi.uploadImage(file)
      setUploadedUrl(result.url)
      setUploadedFilename(result.filename)
    } catch (err) {
      setError(err instanceof Error ? err.message : '업로드 실패')
    } finally {
      setUploading(false)
    }
  }

  const handleDelete = async () => {
    if (!uploadedFilename) return

    if (!confirm('이미지를 삭제하시겠습니까?')) {
      return
    }

    setDeleting(true)
    setError('')

    try {
      await blogApi.deleteImage(uploadedFilename)
      setUploadedUrl('')
      setUploadedFilename('')
      alert('이미지가 삭제되었습니다.')
    } catch (err) {
      setError(err instanceof Error ? err.message : '삭제 실패')
    } finally {
      setDeleting(false)
    }
  }

  const copyMarkdown = () => {
    const markdown = `![이미지](${uploadedUrl})`
    navigator.clipboard.writeText(markdown)
    alert('마크다운 형식으로 복사되었습니다!')
  }

  const copyUrl = () => {
    navigator.clipboard.writeText(uploadedUrl)
    alert('URL이 복사되었습니다!')
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>이미지 업로드</CardTitle>
      </CardHeader>

      <div className="p-6 space-y-4">
        <div>
          <label
            htmlFor="image-upload"
            className="block w-full p-8 border-2 border-dashed border-gray-300 rounded-lg text-center cursor-pointer hover:border-gray-400 transition-colors"
          >
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              stroke="currentColor"
              fill="none"
              viewBox="0 0 48 48"
              aria-hidden="true"
            >
              <path
                d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <p className="mt-2 text-sm text-gray-600">
              {uploading ? '업로드 중...' : '클릭하여 이미지 선택'}
            </p>
            <p className="text-xs text-gray-500 mt-1">PNG, JPG, GIF, WEBP (최대 5MB)</p>
          </label>
          <input
            id="image-upload"
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            disabled={uploading}
            className="hidden"
          />
        </div>

        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {uploadedUrl && (
          <div className="space-y-3">
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-start justify-between mb-2">
                <p className="text-sm text-green-600 font-medium">업로드 성공!</p>
                <button
                  onClick={handleDelete}
                  disabled={deleting}
                  className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 text-xs font-medium disabled:bg-red-300"
                >
                  {deleting ? '삭제 중...' : '삭제'}
                </button>
              </div>
              <img
                src={uploadedUrl}
                alt="Uploaded"
                className="max-w-full h-auto rounded-lg border"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={uploadedUrl}
                  readOnly
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm bg-gray-50"
                />
                <button
                  onClick={copyUrl}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium"
                >
                  URL 복사
                </button>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={`![이미지](${uploadedUrl})`}
                  readOnly
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm bg-gray-50"
                />
                <button
                  onClick={copyMarkdown}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm font-medium"
                >
                  마크다운 복사
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Card>
  )
}
