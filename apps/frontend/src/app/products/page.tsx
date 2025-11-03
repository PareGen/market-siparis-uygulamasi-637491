'use client';

import { useProducts } from '@/features/products/hooks/use-products';

export default function ProductsPage() {
  const { data: products, isLoading } = useProducts();

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6">Products</h1>
      <p className="text-muted-foreground mb-6">Page for managing products including adding, editing, and deleting products.</p>
      
      <div className="grid gap-4">
        {products?.map((product: any) => (
          <div key={product.id} className="border rounded p-4">
            <pre>{JSON.stringify(product, null, 2)}</pre>
          </div>
        ))}
      </div>
    </div>
  );
}
