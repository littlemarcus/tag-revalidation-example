// app/product/ApiRevalidateButton.tsx
'use client'

import { useState } from 'react'

export function ApiRevalidateButton() {
  const [status, setStatus] = useState<string>('')

  const handleRevalidate = async () => {
    setStatus('Triggering webhook...')
    
    try {
      const res = await fetch('/api/revalidate?tag=product-data', {
        method: 'POST',
      })
      
      if (res.ok) {
        setStatus('Success! Hard refresh the page to see the new time.')
      } else {
        setStatus('Failed to trigger API.')
      }
    } catch (error) {
      setStatus('Error occurred.')
    }
  }

  return (
    <div className="mt-4 pt-4 border-t border-slate-200">
      <p className="text-sm text-slate-500 mb-2">Alternatively, test the API Route (Webhook):</p>
      <button 
        onClick={handleRevalidate}
        className="w-full px-4 py-2 text-blue-600 bg-blue-50 border border-blue-200 hover:bg-blue-100 rounded transition-colors"
      >
        Hit API Route (/api/revalidate)
      </button>
      {status && <p className="text-xs text-slate-600 mt-2 font-mono">{status}</p>}
    </div>
  )
}