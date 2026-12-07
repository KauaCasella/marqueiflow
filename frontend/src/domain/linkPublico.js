/**
 * Endereço onde o site está no ar. Por enquanto é a hospedagem da Vercel; quando houver
 * domínio próprio, troque só aqui.
 */
export const DOMINIO_DO_SITE = "marqueiflow-three.vercel.app";

/** "rafabarber" → "marqueiflow-three.vercel.app/rafabarber" (sem https, para mostrar na tela). */
export const linkDaPagina = (slug) => `${DOMINIO_DO_SITE}/${slug}`;

/** "rafabarber" → "https://marqueiflow-three.vercel.app/rafabarber" (para copiar e compartilhar). */
export const urlDaPagina = (slug) => `https://${linkDaPagina(slug)}`;
