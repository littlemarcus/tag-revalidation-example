// app/product/page.tsx
import { revalidateProductData } from '../actions';
import { ApiRevalidateButton } from './ApiRevalidateButton';

export default async function ProductPage() {
  // Using catfact.ninja to bypass build-time rate limits
  const res = await fetch('https://catfact.ninja/fact', {
    next: { tags: ['product-data'] },
    cache: 'force-cache' 
  });
  
  const data = await res.json();

  return (
    <div className="min-h-screen p-8 font-sans">
      <div className="max-w-md p-6 border rounded-lg shadow-sm bg-white">
        <h1 className="text-2xl font-bold mb-4">Product Page</h1>
        
        <div className="mb-6 p-4 bg-slate-100 rounded">
          <p className="text-sm text-slate-500 mb-1">Cat Fact:</p>
          <p className="font-mono text-md font-semibold">{data.fact}</p>
        </div>

        {/* 1. The Server Action Method */}
        <form action={revalidateProductData}>
          <button 
            type="submit" 
            className="w-full px-4 py-2 text-white bg-blue-600 hover:bg-blue-700 rounded transition-colors"
          >
            Revalidate via Server Action
          </button>
        </form>

        {/* 2. The API Route Method */}
        <ApiRevalidateButton />
      </div>
    </div>
  );
}