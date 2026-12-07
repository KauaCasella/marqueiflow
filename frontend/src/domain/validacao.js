/**
 * Formatos e validações dos campos (regras puras: sem React e sem API).
 * As telas usam isto pelas regras de campo (presentation/components/ui/regrasDeCampo.js).
 */

import { DOMINIO_DO_SITE } from "./linkPublico";

export const soDigitos = (texto = "") => String(texto).replace(/\D/g, "");

// ---------------------------------------------------------------- Telefone / WhatsApp

// DDDs que existem no Brasil (Anatel).
const DDDS = new Set([
  11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 24, 27, 28, 31, 32, 33, 34, 35, 37, 38, 41, 42, 43,
  44, 45, 46, 47, 48, 49, 51, 53, 54, 55, 61, 62, 63, 64, 65, 66, 67, 68, 69, 71, 73, 74, 75, 77,
  79, 81, 82, 83, 84, 85, 86, 87, 88, 89, 91, 92, 93, 94, 95, 96, 97, 98, 99,
]);

/** Enquanto digita: "19981234567" → "(19) 9 8123-4567". Corta o que passar de 11 dígitos. */
export function formatarTelefone(texto) {
  const d = soDigitos(texto).slice(0, 11);
  if (d.length === 0) return "";
  if (d.length <= 2) return `(${d}`;
  if (d.length <= 3) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2, 3)} ${d.slice(3)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 3)} ${d.slice(3, 7)}-${d.slice(7)}`;
}

/** Celular brasileiro: DDD que existe + 9 + 8 dígitos, sem ser tudo o mesmo número. */
export function telefoneValido(texto) {
  const d = soDigitos(texto);
  if (d.length !== 11) return false;
  if (!DDDS.has(Number(d.slice(0, 2)))) return false;
  if (d[2] !== "9") return false;
  return !/^(\d)\1+$/.test(d.slice(3));
}

// ---------------------------------------------------------------- E-mail

/** nome@dominio.com: sem espaço, domínio com ponto e final de pelo menos 2 letras. */
export function emailValido(texto = "") {
  const v = texto.trim();
  if (v.length > 254 || v.includes("..")) return false;
  const m = /^([a-z0-9._%+-]+)@([a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,})$/i.exec(v);
  if (!m) return false;
  const [, local, dominio] = m;
  if (local.startsWith(".") || local.endsWith(".")) return false;
  return dominio.split(".").every((parte) => !parte.startsWith("-") && !parte.endsWith("-"));
}

// ---------------------------------------------------------------- Senha e nomes

/** Senha nova: pelo menos 8 caracteres, com letras e números. */
export function senhaForte(texto = "") {
  return texto.length >= 8 && /\p{L}/u.test(texto) && /\d/.test(texto);
}

/** Nome ou texto curto: pelo menos 2 letras (não vale só espaço, número ou símbolo). */
export function textoValido(texto = "") {
  return (texto.match(/\p{L}/gu) ?? []).length >= 2;
}

// ---------------------------------------------------------------- CPF, CNPJ e chave aleatória

/** CPF enquanto digita: "12345678909" → "123.456.789-09". */
export function formatarCpf(texto) {
  const d = soDigitos(texto).slice(0, 11);
  return d
    .replace(/^(\d{3})(\d)/, "$1.$2")
    .replace(/^(\d{3})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d{1,2})$/, ".$1-$2");
}

/** CNPJ enquanto digita: "11222333000181" → "11.222.333/0001-81". */
export function formatarCnpj(texto) {
  const d = soDigitos(texto).slice(0, 14);
  return d
    .replace(/^(\d{2})(\d)/, "$1.$2")
    .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1/$2")
    .replace(/(\d{4})(\d{1,2})$/, "$1-$2");
}

/** CPF ou CNPJ, conforme a quantidade de dígitos (até 11 é CPF). */
export function formatarCpfCnpj(texto) {
  return soDigitos(texto).length > 11 ? formatarCnpj(texto) : formatarCpf(texto);
}

function digitoVerificador(numeros, pesos) {
  const soma = numeros.reduce((acc, n, i) => acc + n * pesos[i], 0);
  const resto = soma % 11;
  return resto < 2 ? 0 : 11 - resto;
}

export function cpfValido(texto) {
  const d = soDigitos(texto);
  if (d.length !== 11 || /^(\d)\1{10}$/.test(d)) return false;
  const n = [...d].map(Number);
  return (
    n[9] === digitoVerificador(n.slice(0, 9), [10, 9, 8, 7, 6, 5, 4, 3, 2]) &&
    n[10] === digitoVerificador(n.slice(0, 10), [11, 10, 9, 8, 7, 6, 5, 4, 3, 2])
  );
}

export function cnpjValido(texto) {
  const d = soDigitos(texto);
  if (d.length !== 14 || /^(\d)\1{13}$/.test(d)) return false;
  const n = [...d].map(Number);
  return (
    n[12] === digitoVerificador(n.slice(0, 12), [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]) &&
    n[13] === digitoVerificador(n.slice(0, 13), [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2])
  );
}

/** Chave Pix aleatória (EVP): formato de UUID, ex.: 123e4567-e89b-12d3-a456-426614174000. */
export function chaveAleatoriaValida(texto = "") {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(texto.trim());
}

// ---------------------------------------------------------------- Dinheiro e números

/** Enquanto digita um valor: só números e uma vírgula com até 2 casas. "R$ 7,505" → "7,50". */
export function limparDinheiro(texto = "") {
  const [inteiro, ...resto] = texto
    .replace(/\./g, "")
    .replace(/[^\d,]/g, "")
    .split(",");
  const semZeros = inteiro.replace(/^0+(?=\d)/, "");
  if (resto.length === 0) return semZeros;
  return `${semZeros || "0"},${resto.join("").slice(0, 2)}`;
}

/** "25" → 25; "7,5" → 7.5; vazio ou inválido → null. */
export function lerDinheiro(texto = "") {
  const limpo = limparDinheiro(texto);
  if (!limpo || limpo === ",") return null;
  const valor = Number(limpo.replace(",", "."));
  return Number.isFinite(valor) ? valor : null;
}

/** Valor em reais maior que zero (e até R$ 100.000, para pegar digitação errada). */
export function dinheiroValido(texto, maximo = 100000) {
  const v = lerDinheiro(texto);
  return v !== null && v > 0 && v <= maximo;
}

/** Número inteiro entre min e max (ex.: minutos, horas). */
export function inteiroEntre(texto, min, max) {
  const d = String(texto ?? "").trim();
  if (!/^\d+$/.test(d)) return false;
  const n = Number(d);
  return n >= min && n <= max;
}

// ---------------------------------------------------------------- Datas e horários

/** Aniversário enquanto digita: "2207" → "22/07". */
export function formatarDiaMes(texto) {
  const d = soDigitos(texto).slice(0, 4);
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
}

/** Dia e mês que existem (29/02 vale: a pessoa pode ter nascido em ano bissexto). */
export function diaMesValido(texto = "") {
  const m = /^(\d{2})\/(\d{2})$/.exec(texto.trim());
  if (!m) return false;
  const dia = Number(m[1]);
  const mes = Number(m[2]);
  const diasNoMes = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return mes >= 1 && mes <= 12 && dia >= 1 && dia <= diasNoMes[mes - 1];
}

/** "09:30" → 570; inválido → NaN. */
export function paraMinutos(hora = "") {
  const m = /^(\d{2}):(\d{2})$/.exec(hora);
  if (!m) return NaN;
  const h = Number(m[1]);
  const min = Number(m[2]);
  return h <= 23 && min <= 59 ? h * 60 + min : NaN;
}

/** O horário de fim vem depois do início. Sem início ainda, não acusa nada. */
export function fimDepoisDoInicio(inicio, fim) {
  const a = paraMinutos(inicio);
  const b = paraMinutos(fim);
  if (Number.isNaN(a)) return true;
  return !Number.isNaN(b) && b > a;
}

// ---------------------------------------------------------------- Link e Instagram

const DOMINIO_LINK = `${DOMINIO_DO_SITE}/`;

/** Link da página: "marqueiflow-three.vercel.app/rafabarber" ou só "rafabarber" (3 a 30, letras minúsculas, números e hífen). */
export function linkValido(texto = "") {
  const v = texto.trim().toLowerCase();
  const slug = v.startsWith(DOMINIO_LINK) ? v.slice(DOMINIO_LINK.length) : v;
  return /^[a-z0-9](?:[a-z0-9-]{1,28}[a-z0-9])$/.test(slug);
}

/** Usuário do Instagram, com ou sem @: letras, números, ponto e _ (até 30), sem terminar em ponto. */
export function instagramValido(texto = "") {
  const v = texto.trim().replace(/^@/, "");
  return /^[a-z0-9._]{1,30}$/i.test(v) && !v.endsWith(".") && !v.includes("..");
}
