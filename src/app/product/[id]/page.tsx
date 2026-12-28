import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Footer } from '@/components/Footer';
import { WhatsAppIcon } from '@/components/icons';
import { getProduct, products } from '@/data/products';

const ViewerZone = dynamic(
  () => import('@/components/stage/ViewerZone').then((mod) => mod.ViewerZone),
  {
    ssr: false,
    loading: () => (
      <div className="product-specimen">
        <span className="product-specimen__mark" aria-hidden="true">✦</span>
        <span className="product-specimen__brand">טוען תצוגת 360°…</span>
      </div>
    ),
  },
);

type ProductPageProps = {
  params: { id: string };
};

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export const dynamicParams = false;

export function generateMetadata({ params }: ProductPageProps): Metadata {
  const product = getProduct(params.id);
  return {
    title: product ? `${product.name} · שירלי ימין | Sherly Yamin` : 'מוצר · שירלי ימין | Sherly Yamin',
    description: product ? `${product.brand} — ${product.vol}` : 'מוצרים פרא-רפואיים נבחרים מהקליניקה.',
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProduct(params.id);
  if (!product) notFound();

  return (
    < >
      <main id="main" className="stage-frame-main relative z-10 w-full overflow-x-hidden">
        <section className="section" aria-labelledby="productTitle">
          <div className="shell product-detail">
            <div className="product-detail__media">
              <ViewerZone
                variant={product.form}
                productName={product.name}
                brand={product.brand}
                volume={product.vol}
              />
            </div>

            <div className="product-detail__body">
              <p className="eyebrow">{product.brand}</p>
              <h1 id="productTitle" className="product-detail__name">
                {product.name}
              </h1>
              <p className="product-detail__vol">{product.vol}</p>
              <p className="product-detail__desc">{product.description}</p>
              <div className="product-detail__price">{product.price}</div>
              <div className="page-hero__actions">
                <a
                  className="btn btn--wa btn--lg"
                  href={`https://wa.me/972544410760?text=${encodeURIComponent(`היי שירלי, אשמח לשמוע על ${product.name}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon size={18} /><span>שאלה על המוצר</span>
                </a>
                <Link className="btn btn--outline btn--lg" href="/shop">
                  <span>חזרה לחנות</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </ >
  );
}