'use server'

import { updateTag } from 'next/cache'

export async function revalidateProductData() {
  // 2. Call updateTag. It immediately expires the cached data for this tag.
  // The very next page render will wait for fresh data.
  updateTag('product-data')
  
  console.log('Immediate revalidation triggered via updateTag for: product-data')
}