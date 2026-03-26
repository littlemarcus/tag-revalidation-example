// app/product/page.tsx
import { revalidateProductData } from '../actions';

export default async function ProductPage() {
  // We use a time API so we can visually verify if the cache was busted.

  const res = await fetch('https://worldtimeapi.org/api/timezone/Etc/UTC', {
    next: { tags: ['product-data'] },
    // Optional: force cache to ensure it doesn't default to no-store in dev
    cache: 'force-cache' 
  });
  
  const data = await res.json();

  return (
    <div className="min-h-screen p-8 font-sans">
      <div className="max-w-md p-6 border rounded-lg shadow-sm bg-white">
        <h1 className="text-2xl font-bold mb-4">Product Page</h1>
        
        <div className="mb-6 p-4 bg-slate-100 rounded">
          <p className="text-sm text-slate-500 mb-1">Data Last Fetched At:</p>
          {/* This time will remain static until the cache is busted */}
          <p className="font-mono text-lg font-semibold">{data.datetime}</p>
        </div>

        <form action={revalidateProductData}>
          <button 
            type="submit" 
            className="w-full px-4 py-2 text-white bg-blue-600 hover:bg-blue-700 rounded transition-colors"
          >
            Revalidate &quot;product-data&quot; Tag
          </button>
        </form>
      </div>
    </div>
  );
}