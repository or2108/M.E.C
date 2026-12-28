'use client';

import { useEffect, useState } from 'react';
import * as THREE from 'three';
import { COLORS, drawLotusEmblem } from '@/components/brandMarkGeometry';

/**
 * Procedural textures. No image files ship with the site: the bottle label,
 * the brushed-metal roughness map and the condensation pattern are all drawn
 * into offscreen canvases once per tier.
 */

function readFont(varName: string, fallback: string): string {
  if (typeof window === 'undefined') return fallback;
  const value = getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
  return value || fallback;
}

function firstFamily(fontList: string): string {
  return fontList.split(',')[0]?.trim() || fontList;
}

function paintLabel(canvas: HTMLCanvasElement, productName: string, volume: string) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const S = canvas.width;
  const script = readFont('--ff-script', 'cursive');
  const body = readFont('--ff-body', 'sans-serif');

  ctx.save();
  ctx.clearRect(0, 0, S, S);

  const bg = ctx.createLinearGradient(0, 0, 0, S);
  bg.addColorStop(0, '#FFFFFF');
  bg.addColorStop(0.6, '#FDFEFE');
  bg.addColorStop(1, '#F6FBFB');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, S, S);

  const inset = 44;
  ctx.strokeStyle = COLORS.teal;
  ctx.globalAlpha = 0.8;
  ctx.lineWidth = 3;
  ctx.strokeRect(inset, inset, S - inset * 2, S - inset * 2);
  ctx.globalAlpha = 1;

  drawLotusEmblem(ctx, S / 2, S * 0.27, S / 640);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.direction = 'ltr';
  ctx.fillStyle = COLORS.charcoal;
  ctx.font = `400 ${Math.round(S * 0.105)}px ${script}`;
  ctx.fillText('Shirley Cosmetic', S / 2, S * 0.52);

  ctx.fillStyle = COLORS.teal;
  ctx.font = `500 ${Math.round(S * 0.042)}px ${body}`;
  ctx.direction = 'rtl';
  try {
    (ctx as unknown as { letterSpacing: string }).letterSpacing = `${Math.round(S * 0.008)}px`;
  } catch {
    /* noop */
  }
  ctx.fillText('קוסמטיקה וטיפוח', S / 2 - S * 0.004, S * 0.585);
  try {
    (ctx as unknown as { letterSpacing: string }).letterSpacing = '0px';
  } catch {
    /* noop */
  }
  ctx.direction = 'ltr';

  ctx.strokeStyle = COLORS.teal;
  ctx.globalAlpha = 0.45;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(S * 0.44, S * 0.63);
  ctx.lineTo(S * 0.56, S * 0.63);
  ctx.stroke();
  ctx.globalAlpha = 1;

  // Product line — two rows, always legible at small on-screen sizes.
  const name = productName.toUpperCase();
  ctx.fillStyle = COLORS.charcoal;
  ctx.font = `500 ${Math.round(S * 0.026)}px ${body}`;
  try {
    (ctx as unknown as { letterSpacing: string }).letterSpacing = `${Math.round(S * 0.005)}px`;
  } catch {
    /* noop */
  }
  ctx.fillText(name, S / 2, S * 0.705);

  ctx.fillStyle = COLORS.slate;
  ctx.font = `400 ${Math.round(S * 0.021)}px ${body}`;
  ctx.fillText(volume, S / 2, S * 0.748);
  try {
    (ctx as unknown as { letterSpacing: string }).letterSpacing = '0px';
  } catch {
    /* noop */
  }

  ctx.fillStyle = COLORS.slate;
  ctx.font = `500 ${Math.round(S * 0.016)}px ${body}`;
  try {
    (ctx as unknown as { letterSpacing: string }).letterSpacing = `${Math.round(S * 0.005)}px`;
  } catch {
    /* noop */
  }
  ctx.fillText('MEDICAL ESTHETIC · KFAR YONA', S / 2 + S * 0.002, S * 0.91);
  try {
    (ctx as unknown as { letterSpacing: string }).letterSpacing = '0px';
  } catch {
    /* noop */
  }

  ctx.restore();
}

/** Draws the label twice (fallback fonts, then real webfonts once loaded). */
export function useLabelTexture(
  productName = 'HYALURONIC SERUM',
  volume = '30 ML',
  size = 1024,
): THREE.CanvasTexture | null {
  const [texture, setTexture] = useState<THREE.CanvasTexture | null>(null);

  useEffect(() => {
    let cancelled = false;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.generateMipmaps = true;

    const redraw = () => {
      if (cancelled) return;
      paintLabel(canvas, productName, volume);
      tex.needsUpdate = true;
    };

    redraw();
    setTexture(tex);

    const ready = async () => {
      try {
        if (document.fonts) {
          await Promise.all([
            document.fonts.load(`400 96px ${firstFamily(readFont('--ff-script', 'cursive'))}`, 'Shirley Cosmetic'),
            document.fonts.load(`500 40px ${firstFamily(readFont('--ff-body', 'sans-serif'))}`, productName),
          ]);
          await document.fonts.ready;
        }
      } catch {
        /* draw with whatever is available */
      }
      redraw();
    };
    ready();

    return () => {
      cancelled = true;
      tex.dispose();
    };
  }, [productName, volume, size]);

  return texture;
}

/** Fine horizontal streaks used as the silver roughness map. */
export function createBrushedTexture(size = 512): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const base = ctx.createLinearGradient(0, 0, 0, size);
    base.addColorStop(0, '#B9B9B9');
    base.addColorStop(0.5, '#D2D2D2');
    base.addColorStop(1, '#BFBFBF');
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, size, size);

    for (let i = 0; i < size; i += 1) {
      const y = Math.random() * size;
      const alpha = 0.03 + Math.random() * 0.09;
      const light = Math.random() > 0.5 ? 255 : 90;
      ctx.strokeStyle = `rgba(${light},${light},${light},${alpha})`;
      ctx.lineWidth = Math.random() > 0.86 ? 1.6 : 0.6;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(size, y + (Math.random() - 0.5) * 2);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 1);
  tex.anisotropy = 4;
  return tex;
}

/** Cool condensation map for the macro chapter. */
export function createCondensationTexture(size = 512): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, size, size);
    for (let i = 0; i < 900; i += 1) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      const r = 0.6 + Math.random() * 2.6;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${0.05 + Math.random() * 0.18})`;
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1.6, 1);
  return tex;
}
