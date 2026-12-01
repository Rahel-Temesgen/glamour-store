import { Suspense } from 'react'
import FeaturedProducts, {
  FeaturedProductsFallback,
} from '@/features/catalog/FeaturedProducts'
import SiteHeader from '@/components/SiteHeader'

function ArrowIcon({ diagonal = false }) {
  return diagonal ? (
    <svg aria-hidden='true' viewBox='0 0 18 18' fill='none'>
      <path
        d='M4.25 13.75 13.5 4.5M5.25 4.5h8.25v8.25'
        stroke='currentColor'
        strokeWidth='1.4'
      />
    </svg>
  ) : (
    <svg aria-hidden='true' viewBox='0 0 18 18' fill='none'>
      <path
        d='M2.5 9h12m-5-5 5 5-5 5'
        stroke='currentColor'
        strokeWidth='1.4'
      />
    </svg>
  )
}

const categories = [
  {
    name: 'For her',
    number: '01',
    image:
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1000&q=85',
    className: 'category-card--women',
    href: '/shop?category=womens-dresses',
  },
  {
    name: 'For him',
    number: '02',
    image:
      'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=1000&q=85',
    className: 'category-card--men',
    href: '/shop?category=mens-shirts',
  },
  {
    name: 'The finishing touch',
    number: '03',
    image:
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=85',
    className: 'category-card--accessories',
    href: '/shop',
  },
]

export default function Home() {
  return (
    <main>
      <SiteHeader />

      <section className='hero' id='top' aria-labelledby='hero-title'>
        <div
          className='hero__image'
          role='img'
          aria-label='A quiet, sunlit fashion portrait'
        />
        <div className='hero__content'>
          <p className='eyebrow'>
            <span /> A considered wardrobe, season 01
          </p>
          <h1 id='hero-title'>
            Wear what
            <br />
            <em>stays with you.</em>
          </h1>
          <p className='hero__copy'>
            Thoughtful pieces, made for the everyday moments that become
            everything.
          </p>
          <a className='button button--dark' href='#featured'>
            Discover the collection <ArrowIcon />
          </a>
          <p className='hero__note'>
            <span>01</span> / 04 &nbsp; THE NEW UNIFORM
          </p>
        </div>
        <div className='hero__caption'>
          <span>Quiet forms. Lasting feeling.</span>
          <span>SS / 26</span>
        </div>
      </section>

      <section className='intro' id='story'>
        <p className='eyebrow'>A little less, a lot more</p>
        <p>
          We believe getting dressed should feel like coming back to yourself.{' '}
          <em>
            Considered shapes, honest materials, and room to make them your own.
          </em>
        </p>
        <a className='text-link' href='#collection'>
          Get to know us <ArrowIcon diagonal />
        </a>
      </section>

      <section className='categories section-wrap' id='collection'>
        <div className='section-heading'>
          <div>
            <p className='eyebrow'>Find your point of view</p>
            <h2>
              Made to <em>move with you.</em>
            </h2>
          </div>
          <span className='section-index'>01 — 03</span>
        </div>
        <div className='category-grid'>
          {categories.map((category) => (
            <a
              key={category.number}
              className={`category-card ${category.className}`}
              href={category.href}
              style={{ '--category-image': `url("${category.image}")` }}
            >
              <span className='category-card__number'>{category.number}</span>
              <span className='category-card__title'>
                {category.name}
                <ArrowIcon diagonal />
              </span>
            </a>
          ))}
        </div>
      </section>

      <Suspense fallback={<FeaturedProductsFallback />}>
        <FeaturedProducts />
      </Suspense>

      <section className='closing-note'>
        <p className='eyebrow'>A wardrobe with intention</p>
        <p>
          Fewer things.
          <br />
          <em>Better stories.</em>
        </p>
        <a className='button button--light' href='/shop'>
          Find your everyday <ArrowIcon />
        </a>
      </section>

      <footer className='site-footer'>
        <p>Good things, worn often.</p>
        <span>© 2026 GLAMOUR STORE</span>
      </footer>
    </main>
  )
}
