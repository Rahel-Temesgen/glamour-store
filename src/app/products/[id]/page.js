import { Suspense } from 'react'
import Link from 'next/link'
import SiteHeader from '@/components/SiteHeader'
import ProductActions from '@/features/catalog/ProductActions'
import ProductGallery from '@/features/catalog/ProductGallery'

export const metadata = {
  title: 'Product details — Glamour Store',
  description:
    'Discover product details, availability, and delivery information at Glamour Store.',
}

async function getProduct(id) {
  try {
    const response = await fetch(
      `https://dummyjson.com/products/${encodeURIComponent(id)}`,
      { cache: 'no-store' },
    )
    if (!response.ok) return null
    return await response.json()
  } catch {
    return null
  }
}

function formatPrice(price) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price)
}

function categoryLabel(category = '') {
  return category
    .replaceAll('-', ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase())
}

async function ProductContent({ params }) {
  const { id } = await params
  const product = await getProduct(id)

  if (!product?.id) {
    return (
      <section className='product-unavailable'>
        <span className='eyebrow'>GLAMOUR STORE / PRODUCT</span>
        <h1>We couldn’t find this piece.</h1>
        <p>
          It may have moved, or the collection may be refreshing. Head back to
          the shop to find another favorite.
        </p>
        <Link className='button button--dark' href='/shop'>
          Back to the collection <span aria-hidden='true'>→</span>
        </Link>
      </section>
    )
  }

  return (
    <>
      <nav className='breadcrumbs' aria-label='Breadcrumb'>
        <Link href='/'>Home</Link>
        <span>/</span>
        <Link href='/shop'>Shop</Link>
        <span>/</span>
        <span aria-current='page'>{product.title}</span>
      </nav>
      <section className='product-detail'>
        <ProductGallery key={product.id} product={product} />
        <div className='product-detail__content'>
          <p className='eyebrow'>
            {categoryLabel(product.category)}
            {product.brand ? ` / ${product.brand}` : ' / THE EDIT'}
          </p>
          <h1>{product.title}</h1>
          <div className='product-detail__rating'>
            <span aria-label={`${product.rating} out of 5 stars`}>★</span>{' '}
            {Number(product.rating || 0).toFixed(1)}{' '}
            <span className='rating-divider'>·</span>{' '}
            <span>
              {product.stock > 0 ? 'Available now' : 'Currently unavailable'}
            </span>
          </div>
          <p className='product-detail__price'>{formatPrice(product.price)}</p>
          <p className='product-detail__description'>{product.description}</p>
          <ProductActions key={product.id} product={product} />
          <div className='product-detail__notes'>
            <details open>
              <summary>
                Details & care <span>+</span>
              </summary>
              <p>{product.description}</p>
              {product.warrantyInformation && (
                <p>{product.warrantyInformation}</p>
              )}
            </details>
            <details>
              <summary>
                Delivery & returns <span>+</span>
              </summary>
              <p>
                {product.shippingInformation ||
                  'Complimentary delivery on orders over $150.'}
              </p>
              <p>
                {product.returnPolicy || 'Returns accepted within 30 days.'}
              </p>
            </details>
          </div>
        </div>
      </section>
      <section className='product-backlink'>
        <div>
          <p className='eyebrow'>Find your next favorite</p>
          <h2>
            There’s more to <em>discover.</em>
          </h2>
        </div>
        <Link className='text-link' href='/shop'>
          Back to the collection <span aria-hidden='true'>↗</span>
        </Link>
      </section>
    </>
  )
}

function ProductDetailFallback() {
  return (
    <section
      className='product-detail-loading'
      aria-busy='true'
      aria-label='Loading product details'
    >
      <span className='product-detail-loading__image' />
      <div>
        <span />
        <i />
        <i />
        <i />
        <span className='product-detail-loading__button' />
      </div>
    </section>
  )
}

export default function ProductPage({ params }) {
  return (
    <main className='product-page'>
      <SiteHeader />
      <Suspense fallback={<ProductDetailFallback />}>
        <ProductContent params={params} />
      </Suspense>
      <footer className='site-footer'>
        <p>Fashion, style, you.</p>
        <span>© 2026 GLAMOUR STORE</span>
      </footer>
    </main>
  )
}
