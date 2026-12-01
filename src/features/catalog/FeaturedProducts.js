import WishlistButton from '@/features/wishlist/WishlistButton'

const PRODUCTS_API = 'https://dummyjson.com/products/category/womens-dresses?limit=4'

async function getFeaturedProducts() {
  try {
    const response = await fetch(PRODUCTS_API, { cache: 'no-store' })
    if (!response.ok) return []
    const data = await response.json()
    return Array.isArray(data.products) ? data.products : []
  } catch {
    return []
  }
}

function ArrowIcon() {
  return (
    <svg aria-hidden='true' viewBox='0 0 18 18' fill='none'>
      <path d='M4.25 13.75 13.5 4.5M5.25 4.5h8.25v8.25' stroke='currentColor' strokeWidth='1.4' />
    </svg>
  )
}

function ProductCard({ product, index }) {
  const image = product.images?.[1] || product.images?.[0] || product.thumbnail
  const price = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(product.price)

  return (
    <article className='product-card'>
      <a className='product-card__image-link' href={`/products/${product.id}`} aria-label={`View ${product.title}`}>
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className='product-card__image' src={image} alt={product.title} loading='lazy' />
        ) : (
          <span className='product-card__image product-card__image--empty' aria-hidden='true' />
        )}
        {index === 0 && <span className='product-card__tag'>THE EDIT</span>}
        <span className='product-card__quick-view'>Discover <ArrowIcon /></span>
      </a>
      <WishlistButton product={product} compact />
      <div className='product-card__details'>
        <div>
          <h3>{product.title}</h3>
          <p>New season · Ready to wear</p>
        </div>
        <span className='product-card__price'>{price}</span>
      </div>
    </article>
  )
}

function ProductGrid({ products }) {
  return (
    <div className='product-grid'>
      {products.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
    </div>
  )
}

export default async function FeaturedProducts() {
  const products = await getFeaturedProducts()

  return (
    <section className='featured section-wrap' id='featured'>
      <div className='section-heading section-heading--featured'>
        <div>
          <p className='eyebrow'>A fresh perspective</p>
          <h2>The pieces <em>we keep reaching for.</em></h2>
        </div>
        <a className='text-link' href='/shop'>View the collection <ArrowIcon /></a>
      </div>
      {products.length ? (
        <ProductGrid products={products} />
      ) : (
        <div className='products-empty'>
          <span>THE EDIT / 001</span>
          <p>Our latest pieces are on their way.</p>
          <a href='/shop'>Explore the collection <ArrowIcon /></a>
        </div>
      )}
    </section>
  )
}

export function FeaturedProductsFallback() {
  return (
    <section className='featured section-wrap' id='featured' aria-busy='true' aria-label='Loading featured products'>
      <div className='section-heading section-heading--featured'>
        <div>
          <p className='eyebrow'>A fresh perspective</p>
          <h2>The pieces <em>we keep reaching for.</em></h2>
        </div>
        <span className='text-link'>Loading the collection</span>
      </div>
      <div className='product-grid product-grid--loading'>
        {[1, 2, 3, 4].map((item) => <div className='product-card-skeleton' key={item}><span /><i /><i /></div>)}
      </div>
    </section>
  )
}
