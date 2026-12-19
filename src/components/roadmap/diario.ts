// Shape of the daily practice notes, shared by the page and the server action that saves them.

export const DIAS = [1, 2, 3, 4, 5, 6, 7] as const;
export const MOMENTOS = 3;
export const LARGO_NOTA = 600;

export function idNota(momento: number, dia: number) {
  return `${momento}-${dia}`;
}
