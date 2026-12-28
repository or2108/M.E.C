'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { products } from '@/data/products';

const ViewerZone = dynamic(
  () => import('@/components/stage/ViewerZone').then((mod) => mod.ViewerZone),
  { ssr: false },
);

export function ShopViewerSection() {
  const [selectedId, setSelectedId] = useState(products[0].id);
  const active = products.find((p) => p.id === selectedId) ?? products[0];

  return (
    <section className="section" aria-labelledby="shopViewerTitle">
      <div className="shell">
        <div className="section-header">
          <div>
            <p className="eyebrow">תצוגת 360° אינטראקטיבית</p>
            <h2 id="shopViewerTitle">בחינה מקרוב של האריזות.</h2>
          </div>
          <p className="section-header__note">
            בחרו תכשיר וסובבו את הבקבוק או הצנצנת ב־360 מעלות לפני המעבר לעמוד המוצר.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] items-center">
          <ViewerZone
            variant={active.form}
            productName={active.name}
            brand={active.brand}
            volume={active.vol}
          />

          <div className="flex flex-col gap-3">
            {products.map((p) => {
              const isSelected = p.id === active.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedId(p.id)}
                  className={`w-full text-right rounded-2xl border px-5 py-4 transition-all ${
                    isSelected
                      ? 'border-[#17A2A8] bg-[#F0F9FA] shadow-sh-xs'
                      : 'border-[#17A2A8]/20 bg-white hover:border-[#17A2A8]/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-medium text-charcoal">{p.name}</span>
                    <span className="text-sm font-medium text-[#17A2A8]" dir="ltr">
                      {p.price}
                    </span>
                  </div>
                  <div className="mt-1 text-xs text-slate">
                    {p.brand} · {p.vol}
                  </div>
                </button>
              );
            })}

            <Link
              href={`/product/${active.id}`}
              className="btn btn--primary btn--lg mt-2 justify-center"
            >
              <ArrowLeft size={16} className="btn__arrow" aria-hidden="true" />
              <span>לדף המוצר: {active.name}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
