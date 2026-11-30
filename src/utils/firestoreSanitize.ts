/** O Firestore rejeita campos com valor `undefined`, a qualquer profundidade. Esta função remove
 * esses campos em objetos simples e listas aninhados (ex: um registo de auditoria que guarda o
 * documento inteiro em `valorNovo`), mantendo `null` e valores "falsy" válidos. Objetos especiais
 * do Firestore (Timestamp, FieldValue, referências) não são objetos simples e ficam intactos. */
export function removerUndefined<T extends object>(obj: T): T {
  return limpar(obj) as T
}

function eObjetoSimples(valor: unknown): valor is Record<string, unknown> {
  if (valor === null || typeof valor !== 'object') return false
  const proto = Object.getPrototypeOf(valor)
  return proto === Object.prototype || proto === null
}

function limpar(valor: unknown): unknown {
  if (Array.isArray(valor)) {
    return valor.filter((item) => item !== undefined).map(limpar)
  }
  if (eObjetoSimples(valor)) {
    const limpo: Record<string, unknown> = {}
    for (const [chave, v] of Object.entries(valor)) {
      if (v !== undefined) limpo[chave] = limpar(v)
    }
    return limpo
  }
  return valor
}
