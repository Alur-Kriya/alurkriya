import type { AstroComponentFactory } from 'astro/runtime/server/index.js';
import DefaultSolutionPage from './DefaultSolutionPage.astro';
import ZiswafSolutionPage from '../ziswaf/ZiswafSolutionPage.astro';

/**
 * Registry template halaman solusi.
 * Untuk menambah halaman solusi dengan desain khusus:
 * 1. Buat komponen entry (mis. `src/components/solutions/<nama>/<Nama>SolutionPage.astro`)
 * 2. Daftarkan key-nya di bawah ini
 * 3. Tambahkan `template: '<key>'` pada data solusi terkait di `solutions.mjs`
 */
export const solutionTemplates: Record<string, AstroComponentFactory> = {
  default: DefaultSolutionPage,
  'software-ziswaf-erp': ZiswafSolutionPage,
};

export function getSolutionTemplate(key?: string): AstroComponentFactory {
  if (key && Object.prototype.hasOwnProperty.call(solutionTemplates, key)) {
    return solutionTemplates[key];
  }
  return solutionTemplates.default;
}
