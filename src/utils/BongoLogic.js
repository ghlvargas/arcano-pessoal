export const bongoTable = {
  A: 1, B: 2, C: 3, D: 4, E: 5, F: 6, G: 7, H: 8, I: 9, J: 9,
  K: 10, L: 20, M: 30, N: 40, O: 50, P: 60, Q: 70, R: 80,
  S: 90, T: 100, U: 200, V: 200, W: 200, X: 300, Y: 400, Z: 500
};

export function normalizeName(name) {
  // Remover acentos
  let normalized = name.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  // Apenas letras
  normalized = normalized.replace(/[^A-Za-z]/g, "");
  return normalized.toUpperCase();
}

export function calculateBongo(name) {
  const norm = normalizeName(name);
  let sum = 0;
  for (let i = 0; i < norm.length; i++) {
    const char = norm[i];
    if (bongoTable[char]) {
      sum += bongoTable[char];
    }
  }

  // Reduction rule
  let result = sum;
  while (result > 22) {
    const digits = String(result).split('');
    result = digits.reduce((acc, val) => acc + parseInt(val, 10), 0);
  }

  // O Baralho tradicional o Louco é 0, mas reduzindo só chegaremos de 1 a 22 (O Louco no caso 22 ou 0 dependendo da visão)
  // Como o usuário pediu até <= 22, não tocamos no zero a não ser que o nome seja vazio
  return result;
}

export function getShortName(fullName) {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length === 0 || parts[0] === '') return '';
  if (parts.length === 1) return parts[0];
  return `${parts[0]} ${parts[parts.length - 1]}`;
}
