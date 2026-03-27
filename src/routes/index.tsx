import { Link, createFileRoute } from '@tanstack/react-router'
import products, { Product } from '@/data/products'
import { BuyButton } from '@/components/BuyButton'

export const Route = createFileRoute('/')({
  component: ProductsIndex,
})

function ProductList({ title, items }: { title: string, items: Array<Product> }) {
  return (
    <div className="mb-24">
      <h2 className="text-4xl font-bold mb-12 text-center">{title}</h2>
      <div className="max-w-7xl mx-auto">
        {items.map((product, index) => (
          <div
            key={product.id}
            className={`flex flex-col md:flex-row items-stretch gap-8 mb-16 ${
              index % 2 === 1 ? 'md:flex-row-reverse' : ''
            }`}
          >
            <div className="w-full md:w-[60%]">
              <Link
                to="/products/$productId"
                params={{
                  productId: product.id.toString(),
                }}
                className="block"
              >
                <div className="w-full aspect-[4/3]">
                  <div className="w-full h-full overflow-hidden rounded-2xl">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </Link>
            </div>

            <div className="w-full md:w-[50%] md:my-12">
              <div className="rounded-2xl p-8 border">
                <h3 className="text-2xl font-bold mb-3">{product.name}</h3>
                <p className="mb-4 leading-relaxed">
                  {product.shortDescription}
                </p>
                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold">
                    ${product.price.toLocaleString()}
                  </div>
                  <BuyButton productId={product.id} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function ProductsIndex() {
  const services = products.filter(p => p.category === 'service')
  const accessories = products.filter(p => p.category === 'accessory')

  return (
    <div className="p-5">
      <div className="text-center py-20 mb-10 bg-slate-900 text-white rounded-3xl mx-4">
        <h1 className="text-5xl font-extrabold mb-4">Shine & Ride Auto Spa</h1>
        <p className="text-xl text-slate-300 max-w-2xl mx-auto">
          Premium car washing services and top-tier car accessories to keep your vehicle looking its absolute best.
        </p>
      </div>

      <ProductList title="Car Wash & Detailing Services" items={services} />
      <ProductList title="Car Accessories Store" items={accessories} />
    </div>
  )
}
