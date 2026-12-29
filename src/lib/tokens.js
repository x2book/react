// 외울 부분은 ⟦ ⟧로 표시합니다. 홀수 번째 조각이 외울 부분입니다.
export const splitTokens = (formula) => formula.split(/[⟦⟧]/)
export const plainFormula = (formula) => formula.replace(/[⟦⟧]/g, '')
