export const WA_NUMBER = '525541426190';

type Line = string | null | undefined | false;

/**
 * Arma un enlace de WhatsApp con mensaje pre-llenado.
 *
 * Una cadena vacía es un renglón en blanco intencional y se conserva.
 * Para omitir un renglón condicional, pasa null/false —
 * p. ej. `ciudad ? \`Ciudad: ${ciudad}\` : null`.
 */
export function waLink(lines: Line[]): string {
  const text = lines
    .filter((l): l is string => l !== null && l !== undefined && l !== false)
    .join('\n');
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}
