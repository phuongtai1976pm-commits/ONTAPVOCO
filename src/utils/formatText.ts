import katex from 'katex';
import 'katex/dist/katex.min.css';

/**
 * Fixes broken Vietnamese diacritics, detached backticks/apostrophes, and normalizes to NFC.
 */
export function cleanVietnameseAccents(text: string): string {
  if (!text) return '';

  let str = text.normalize('NFC');

  // Replace raw backtick or apostrophe artifacts that create detached marks like "Câ`n Cố` Gă'ng"
  str = str
    .replace(/â`/gi, 'ầ')
    .replace(/Â`/gi, 'Ầ')
    .replace(/ô`/gi, 'ồ')
    .replace(/Ô`/gi, 'Ồ')
    .replace(/ê`/gi, 'ề')
    .replace(/Ê`/gi, 'Ề')
    .replace(/ă'/gi, 'ắ')
    .replace(/Ă'/gi, 'Ắ')
    .replace(/â'/gi, 'ấ')
    .replace(/Â'/gi, 'Ấ')
    .replace(/ô'/gi, 'ố')
    .replace(/Ô'/gi, 'Ố')
    .replace(/ê'/gi, 'ế')
    .replace(/Ê'/gi, 'Ế')
    .replace(/Ê`\s*/g, 'Ề')
    .replace(/Ế'\s*/g, 'Ế')
    .replace(/Ế`\s*/g, 'Ề')
    .replace(/TIẾ'\s*T/gi, 'TIẾT')
    .replace(/PHIẾ'\s*U/gi, 'PHIẾU')
    .replace(/KẾ'\s*T/gi, 'KẾT')
    .replace(/CÂ`\s*N/gi, 'CẦN')
    .replace(/CỐ`\s*/gi, 'CỐ')
    .replace(/GĂ'\s*NG/gi, 'GẮNG');

  return str.normalize('NFC');
}

/**
 * Normalizes Vietnamese text diacritics (NFC) and renders LaTeX math ($...$ and $$...$$) via KaTeX.
 */
export function formatFormattedText(text: string): string {
  if (!text) return '';

  let str = cleanVietnameseAccents(text);

  // Auto-close any unclosed single dollar sign if total count is odd
  const dollars = (str.match(/\$/g) || []).length;
  if (dollars % 2 !== 0) {
    str = str + '$';
  }

  // Fix common LaTeX syntax quirks in chemistry questions
  str = str.replace(/\\bar\b/g, '\\text{bar}');

  // Render $$ ... $$ display math
  str = str.replace(/\$\$(.*?)\$\$/gs, (_, math) => {
    try {
      return katex.renderToString(math.trim(), {
        displayMode: true,
        throwOnError: false
      });
    } catch {
      return math;
    }
  });

  // Render $ ... $ inline math
  str = str.replace(/\$(.*?)\$/g, (_, math) => {
    try {
      return katex.renderToString(math.trim(), {
        displayMode: false,
        throwOnError: false
      });
    } catch {
      return math;
    }
  });

  return str;
}
