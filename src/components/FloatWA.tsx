'use client';

import { MessageCircle } from 'lucide-react';

export function FloatWA() {
  return (
    <a
      className="float-wa"
      href="https://wa.me/972544410760?text=היי%20שירלי,%20הגעתי%20דרך%20האתר%20ואשמח%20לייעוץ%20אישי."
      target="_blank"
      rel="noopener"
      aria-label="שיחה בוואטסאפ"
    >
      <MessageCircle size={24} aria-hidden="true" />
      <span>דברי איתי</span>
    </a>
  );
}