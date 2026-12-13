import { Check } from 'lucide-react'
import PageBanner from './PageBanner.jsx'

export default function ProductDetail({ product }) {
  const Icon = product.icon

  return (
    <>
      <PageBanner
        eyebrow={`Product ${product.number} · UKANDA solutions`}
        title={product.title}
        description={product.description}
        supporting="Scope, hardware interfaces, and software workflows are tailored to your application."
        image={product.image}
        imageAlt={product.title}
        breadcrumb={product.title}
        parentBreadcrumb={{ href: '/products', label: 'Products & Solutions' }}
        primaryAction={{ href: '#contact', label: 'Discuss your requirement' }}
        secondaryAction={{ href: '/products', label: 'All products & solutions' }}
        points={['Application-specific design', 'Tailored scope & integration']}
        scrollHref="#product-details"
        scrollLabel="View solution scope"
        captionTitle={product.title}
        captionSubtitle={product.includes}
        noteTitle="Purpose-built system"
        noteSubtitle="Configured around your process"
      />
      <section className="section product-detail-content" id="product-details">
        <div className="container product-detail-layout">
          <div>
            <span className="product-detail-icon"><Icon size={28} aria-hidden="true" /></span>
            <span className="eyebrow">What it can include</span>
            <h2>Designed around your application</h2>
            <p>
              UKANDA solutions are tailored to the requirements of your process.
              Scope and features are discussed for each application.
            </p>
          </div>
          <ul className="product-feature-list">
            {product.features.map((feature) => (
              <li key={feature}><Check size={18} aria-hidden="true" />{feature}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
