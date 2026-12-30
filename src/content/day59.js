import { ledger, parts, write } from './ledger.js'

const done = { reducer: [parts.onAdd, parts.onRemove], total: parts.total, shown: parts.shown, remove: parts.remove }
const app = (change) => ledger({ ...done, ...change })
const fill = async (tools) => {
  await write(tools, '용돈', '50000', '수입')
  await write(tools, '점심', '9000', '지출')
  await write(tools, '버스', '1500', '지출')
}

export default {
  day: 59,
  title: '연습: 가계부 2',
  goal: '잔액을 계산하고, 골라 보고, 지웁니다.',
  concepts: [
    {
      title: '오늘 만들 부분입니다',
      text: ['잔액과 골라 보기는 저장하지 않고 `list`에서 계산합니다(36일차). 몇 건 적어 보고 버튼을 눌러 보세요.'],
      demo: app().trimEnd(),
    },
    {
      title: '수입은 더하고 지출은 뺍니다',
      text: ['30일차의 `reduce`입니다. `sum`은 지금까지 모은 값입니다. 이번에는 더하기만 하지 않고, 수입이면 더하고 지출이면 뺍니다.'],
    },
  ],
  cards: [
    { id: 'reduce_balance', ask: '수입은 더하고 지출은 빼서 잔액을 구하려면?', formula: "list.reduce((sum, item) => (item.kind === '수입' ⟦? sum + item.amount : sum - item.amount⟧), ⟦0⟧)", tip: '모은 값에 더하거나 빼서 돌려주기.' },
  ],
  quiz: {
    pick: { ask: '"지출 보기"를 눌렀을 때 잔액은?', options: ['지출만 계산해 바뀐다', '그대로다', '0이 된다'], answer: 1, why: '잔액은 거른 목록이 아니라 전체 list로 계산합니다.' },
    word: { ask: '지출의 합계를 구하세요.', code: "list\n  .⟦filter⟧((item) => item.kind === '지출')\n  .⟦reduce⟧((sum, item) => ⟦sum⟧ + item.amount, ⟦0⟧)", extra: ['map', 'item'] },
    line: { ask: "list에서 kind가 '수입'인 것만 남기는 코드를 써 보세요. 하나는 item이라고 부릅니다.", answer: "list.filter((item) => item.kind === '수입')", hint: "list.______((item) => item.____ === '수입')" },
  },
  live: [
    {
      mission: '잔액이 늘 0원입니다. `total`을 `list`에서 계산해 보세요. 수입은 더하고 지출은 뺍니다.',
      hint: parts.total,
      code: app({ total: 'const total = 0' }),
      solution: app(),
      check: async (tools) => {
        await fill(tools)
        return tools.text().includes('잔액 39500원') || `수입 50000, 지출 9000과 1500이면 39500원이어야 합니다. 지금은 ${tools.root.querySelector('h2').textContent}입니다.`
      },
    },
    {
      mission: '"수입 보기"를 눌러도 모두 나옵니다. `shown`을 `tab`에 따라 계산해 보세요. 잔액은 바뀌지 않아야 합니다.',
      hint: parts.shown,
      code: app({ shown: 'const shown = list' }),
      solution: app(),
      check: async (tools) => {
        await fill(tools)
        await tools.click('지출 보기')
        if (tools.count('li') !== 2) return `"지출 보기"에서는 2줄이어야 하는데 ${tools.count('li')}줄입니다.`
        if (!tools.text().includes('잔액 39500원')) return '골라 봐도 잔액은 그대로여야 합니다. total은 list로 계산하세요.'
        await tools.click('전체 보기')
        return tools.count('li') === 3 || '"전체 보기"에서는 3줄이어야 합니다.'
      },
    },
    {
      mission: '지우기를 만들어 보세요. 줄마다 "지우기" 버튼을 넣어 `remove` 주문을 보내고, `reducer`에서 처리합니다. 잔액도 함께 바뀝니다.',
      hint: `${parts.onRemove}\n\n${parts.remove}`,
      code: app({ reducer: [parts.onAdd, '// 여기에 remove'], remove: '{/* 여기에 "지우기" 버튼 */}' }),
      solution: app(),
      check: async (tools) => {
        await fill(tools)
        await tools.click('지우기', 1)
        if (tools.count('li') !== 2 || tools.text().includes('점심')) return '두 번째 "지우기"를 누르면 점심만 사라져야 합니다.'
        return tools.text().includes('잔액 48500원') || '점심을 지우면 잔액이 48500원이어야 합니다.'
      },
    },
  ],
}
