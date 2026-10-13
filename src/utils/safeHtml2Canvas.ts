import html2canvas, { Options } from 'html2canvas';

/**
 * Mathematical conversion of OKLab to sRGB
 */
function oklabToRgb(L: number, a: number, b: number): [number, number, number] {
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.2914855480 * b;

  const l = l_ * l_ * l_;
  const m = m_ * m_ * m_;
  const s = s_ * s_ * s_;

  const rLinear = +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
  const gLinear = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
  const bLinear = -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s;

  const toSrgb = (c: number) =>
    c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(Math.max(0, c), 1 / 2.4) - 0.055;

  const R = Math.min(255, Math.max(0, Math.round(toSrgb(rLinear) * 255)));
  const G = Math.min(255, Math.max(0, Math.round(toSrgb(gLinear) * 255)));
  const B = Math.min(255, Math.max(0, Math.round(toSrgb(bLinear) * 255)));

  return [R, G, B];
}

/**
 * Mathematical conversion of OKLCH to sRGB
 */
function oklchToRgb(L: number, C: number, H: number): [number, number, number] {
  const hRad = (H * Math.PI) / 180;
  const a = C * Math.cos(hRad);
  const b = C * Math.sin(hRad);
  return oklabToRgb(L, a, b);
}

// Reusable canvas for native browser color parsing
let testCanvas: HTMLCanvasElement | null = null;
let testCtx: CanvasRenderingContext2D | null = null;

function parseWithCanvas(colorStr: string): string | null {
  try {
    if (typeof document === 'undefined') return null;
    if (!testCanvas) {
      testCanvas = document.createElement('canvas');
      testCanvas.width = 1;
      testCanvas.height = 1;
      testCtx = testCanvas.getContext('2d', { willReadFrequently: true });
    }
    if (!testCtx) return null;

    testCtx.fillStyle = '#000000';
    testCtx.fillStyle = colorStr;
    const resolved = testCtx.fillStyle;
    if (resolved && !resolved.includes('oklab') && !resolved.includes('oklch')) {
      return resolved;
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Parse an oklab(...) or oklch(...) token into standard rgb(...) or rgba(...)
 */
function convertModernColorToken(match: string): string {
  // First try native browser canvas translation
  const canvasResult = parseWithCanvas(match);
  if (canvasResult && !canvasResult.includes('oklab') && !canvasResult.includes('oklch')) {
    return canvasResult;
  }

  // Fallback to pure math parser
  const oklabMatch = match.match(/oklab\(\s*([\d.]+%?)\s+([-\d.]+%?)\s+([-\d.]+%?)(?:\s*\/\s*([\d.]+%?))?\s*\)/i);
  if (oklabMatch) {
    let L = parseFloat(oklabMatch[1]);
    if (oklabMatch[1].endsWith('%')) L /= 100;
    let a = parseFloat(oklabMatch[2]);
    if (oklabMatch[2].endsWith('%')) a /= 100;
    let b = parseFloat(oklabMatch[3]);
    if (oklabMatch[3].endsWith('%')) b /= 100;

    let alpha = 1;
    if (oklabMatch[4]) {
      alpha = parseFloat(oklabMatch[4]);
      if (oklabMatch[4].endsWith('%')) alpha /= 100;
    }

    const [R, G, B] = oklabToRgb(L, a, b);
    return alpha >= 1 ? `rgb(${R}, ${G}, ${B})` : `rgba(${R}, ${G}, ${B}, ${alpha})`;
  }

  const oklchMatch = match.match(/oklch\(\s*([\d.]+%?)\s+([\d.]+%?)\s+([\d.]+(?:deg)?)(?:\s*\/\s*([\d.]+%?))?\s*\)/i);
  if (oklchMatch) {
    let L = parseFloat(oklchMatch[1]);
    if (oklchMatch[1].endsWith('%')) L /= 100;
    let C = parseFloat(oklchMatch[2]);
    if (oklchMatch[2].endsWith('%')) C /= 100;
    let H = parseFloat(oklchMatch[3]);

    let alpha = 1;
    if (oklchMatch[4]) {
      alpha = parseFloat(oklchMatch[4]);
      if (oklchMatch[4].endsWith('%')) alpha /= 100;
    }

    const [R, G, B] = oklchToRgb(L, C, H);
    return alpha >= 1 ? `rgb(${R}, ${G}, ${B})` : `rgba(${R}, ${G}, ${B}, ${alpha})`;
  }

  // Fallback for color-mix or lab
  if (match.toLowerCase().includes('white') || match.toLowerCase().includes('255')) {
    return 'rgb(255, 255, 255)';
  }
  return 'rgb(31, 41, 55)';
}

/**
 * Sanitizes any CSS string (including box-shadow, gradients, colors) by replacing
 * modern color functions (oklab, oklch, lab, color, color-mix) with standard rgb/rgba.
 */
export function sanitizeColorString(str: string): string {
  if (!str || typeof str !== 'string') return str;
  if (
    !str.includes('oklab') &&
    !str.includes('oklch') &&
    !str.includes('color-mix') &&
    !str.includes('color(') &&
    !str.includes('lab(')
  ) {
    return str;
  }

  // Matches modern CSS color functions including balanced parens
  return str.replace(/(?:oklab|oklch|lab|color-mix|color)\([^()]*(\([^()]*\)[^()]*)*\)/gi, (match) => {
    try {
      return convertModernColorToken(match);
    } catch {
      return 'rgb(31, 41, 55)';
    }
  });
}

const COLOR_PROPERTIES = [
  'color',
  'backgroundColor',
  'borderColor',
  'borderTopColor',
  'borderRightColor',
  'borderBottomColor',
  'borderLeftColor',
  'outlineColor',
  'boxShadow',
  'textDecorationColor',
  'fill',
  'stroke'
] as const;

/**
 * Wraps a CSSStyleDeclaration to safely sanitize modern color functions
 * WITHOUT using Proxy receiver on native getters (which causes "Illegal invocation" in Chromium/WebKit).
 */
function wrapCSSDeclaration(declaration: CSSStyleDeclaration): CSSStyleDeclaration {
  return new Proxy(declaration, {
    get(target: any, prop: string | symbol) {
      // Direct access on target without receiver prevents native "Illegal invocation"
      let val: any;
      try {
        val = target[prop];
      } catch {
        return undefined;
      }

      if (typeof val === 'function') {
        return function (...args: any[]) {
          try {
            const res = val.apply(target, args);
            if (typeof res === 'string' && (res.includes('oklab') || res.includes('oklch') || res.includes('color(') || res.includes('color-mix') || res.includes('lab('))) {
              return sanitizeColorString(res);
            }
            return res;
          } catch {
            return undefined;
          }
        };
      }

      if (typeof val === 'string' && (val.includes('oklab') || val.includes('oklch') || val.includes('color(') || val.includes('color-mix') || val.includes('lab('))) {
        return sanitizeColorString(val);
      }

      return val;
    }
  });
}

/**
 * Sanitizes cloned document elements so html2canvas never encounters unsupported color functions
 */
export function sanitizeClonedDocument(clonedDoc: Document): void {
  const docView = clonedDoc.defaultView || window;

  // 1. Process document root and body
  const rootElements = [clonedDoc.documentElement, clonedDoc.body].filter(Boolean);
  for (const root of rootElements) {
    if (!root) continue;
    try {
      const comp = docView.getComputedStyle(root);
      if (comp.backgroundColor && (comp.backgroundColor.includes('oklab') || comp.backgroundColor.includes('oklch'))) {
        root.style.backgroundColor = sanitizeColorString(comp.backgroundColor);
      }
      if (comp.color && (comp.color.includes('oklab') || comp.color.includes('oklch'))) {
        root.style.color = sanitizeColorString(comp.color);
      }
    } catch {
      root.style.backgroundColor = '#ffffff';
      root.style.color = '#111827';
    }
  }

  // 2. Process all elements inside clonedDoc
  const allElements = clonedDoc.querySelectorAll<HTMLElement>('*');
  allElements.forEach((el) => {
    try {
      // Inline styles check
      if (el.style && el.style.cssText && (el.style.cssText.includes('oklab') || el.style.cssText.includes('oklch'))) {
        el.style.cssText = sanitizeColorString(el.style.cssText);
      }

      const elView = el.ownerDocument?.defaultView || docView;
      const computed = elView.getComputedStyle(el);
      for (const prop of COLOR_PROPERTIES) {
        const val = (computed as any)[prop];
        if (val && typeof val === 'string' && (val.includes('oklab') || val.includes('oklch') || val.includes('color-mix') || val.includes('lab('))) {
          const safeVal = sanitizeColorString(val);
          (el.style as any)[prop] = safeVal;
        }
      }

      // Check background-image for gradients with modern colors
      if (computed.backgroundImage && (computed.backgroundImage.includes('oklab') || computed.backgroundImage.includes('oklch'))) {
        el.style.backgroundImage = sanitizeColorString(computed.backgroundImage);
      }
    } catch {
      // Ignore individual element inspection error
    }
  });

  // 3. Sanitize style tags
  const styleTags = clonedDoc.querySelectorAll('style');
  styleTags.forEach((tag) => {
    if (tag.textContent && (tag.textContent.includes('oklab') || tag.textContent.includes('oklch') || tag.textContent.includes('color-mix'))) {
      tag.textContent = sanitizeColorString(tag.textContent);
    }
  });
}

/**
 * Drop-in replacement for html2canvas that intercepts and converts all modern CSS colors
 * (such as oklab, oklch, color-mix) so that html2canvas never throws "unsupported color function" errors.
 */
export async function safeHtml2Canvas(element: HTMLElement, options: Partial<Options> = {}): Promise<HTMLCanvasElement> {
  const originalGetComputedStyle = window.getComputedStyle;

  // Intercept window.getComputedStyle calls from html2canvas
  window.getComputedStyle = function (el: Element, pseudoElt?: string | null) {
    const declaration = originalGetComputedStyle.call(window, el, pseudoElt);
    return wrapCSSDeclaration(declaration);
  };

  try {
    const userOnClone = options.onclone;
    const finalOptions: Partial<Options> = {
      ...options,
      onclone: (clonedDoc: Document, clonedEl: HTMLElement) => {
        // Also intercept getComputedStyle in the cloned document's iframe window if present
        if (clonedDoc.defaultView && clonedDoc.defaultView !== window) {
          const iframeGetComputedStyle = clonedDoc.defaultView.getComputedStyle;
          clonedDoc.defaultView.getComputedStyle = function (el: Element, pseudoElt?: string | null) {
            const dec = iframeGetComputedStyle.call(clonedDoc.defaultView, el, pseudoElt);
            return wrapCSSDeclaration(dec);
          };
        }

        sanitizeClonedDocument(clonedDoc);

        if (userOnClone) {
          userOnClone(clonedDoc, clonedEl);
        }
      }
    };

    return await html2canvas(element, finalOptions);
  } finally {
    window.getComputedStyle = originalGetComputedStyle;
  }
}
