import { ImageUpload } from '../components/ImageUpload'

export function ImageUploadPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">이미지 업로드</h1>
          <p className="text-gray-600">
            마크다운 포스트에 사용할 이미지를 업로드하세요
          </p>
        </div>

        <ImageUpload />

        <div className="mt-8 p-6 bg-white rounded-lg border border-gray-200">
          <h2 className="text-lg font-semibold mb-3">사용 방법</h2>
          <ol className="list-decimal list-inside space-y-2 text-sm text-gray-700">
            <li>위의 영역을 클릭하여 이미지 파일을 선택합니다</li>
            <li>이미지가 자동으로 업로드되고 URL이 생성됩니다</li>
            <li>"마크다운 복사" 버튼을 클릭하여 마크다운 형식으로 복사합니다</li>
            <li>포스트 편집기에 붙여넣기 합니다</li>
          </ol>

          <div className="mt-4 p-4 bg-gray-50 rounded border border-gray-200">
            <p className="text-sm font-medium text-gray-700 mb-2">마크다운 예시:</p>
            <code className="text-xs text-gray-600 break-all">
              ![이미지 설명](https://rockdev.co.kr/manage/public/images/1234567890_example.jpg)
            </code>
          </div>
        </div>
      </div>
    </div>
  )
}
