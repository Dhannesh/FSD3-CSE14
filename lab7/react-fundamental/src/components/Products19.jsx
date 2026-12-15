import { Suspense, use } from "react";
import { ErrorBoundary } from "react-error-boundary";

const loadProducts = async () => {
  const res = await fetch("https://dummyjson.com/products");
  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }
  const data = await res.json();
  return data.products;
};

const productPromise = loadProducts();

const ProductList = () => {
  const products = use(productPromise);
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="mb-6 text-center text-2xl font-bold tracking-tight text-gray-900">
        Total {products.length} Products found
      </h1>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((item) => (
          <div
            key={item.id ?? item.title}
            className="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md"
          >
            <img
              src={item.thumbnail}
              alt={item.title}
              className="h-48 w-full object-cover bg-gray-100"
            />

            <div className="flex flex-1 flex-col p-4">
              <div className="mb-2 flex items-start justify-between gap-2">
                <h2 className="line-clamp-1 text-base font-semibold text-gray-900">
                  {item.title}
                </h2>
                <span className="shrink-0 rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700">
                  ★ {item.rating}
                </span>
              </div>

              <p className="mb-4 line-clamp-2 text-sm text-gray-600">
                {item.description}
              </p>

              <div className="mt-auto flex items-center justify-between pt-2">
                <span className="text-lg font-bold text-gray-900">
                  ${item.price}
                </span>

                <button
                  type="button"
                  className="rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-medium text-white transition hover:bg-blue-700 active:scale-[0.99]"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Products19 = () => {
  return (
    <ErrorBoundary fallback={<p>Something went wrong</p>}>
      <Suspense
        fallback={
          <h2 className="mb-6 text-center text-2xl font-bold tracking-tight text-gray-900">
            Loading products
          </h2>
        }
      >
        <ProductList />
      </Suspense>
    </ErrorBoundary>
  );
};
export default Products19;
