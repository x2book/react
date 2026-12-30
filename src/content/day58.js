import { ledger, parts, write } from './ledger.js'

const app = (change) => ledger({ reducer: [parts.onAdd], ...change })

export default {
  day: 58,
  title: '연습: 가계부 1',
  goal: '사흘 동안 가계부를 만듭니다. 오늘은 적고 보여 주기까지입니다.',
  concepts: [
    {
      title: '오늘 만들 부분입니다',
      text: ['입력칸 세 개는 `form` 하나로(33일차), 보내기는 `form`으로(35일차), 목록은 `useReducer`로(54일차) 다룹니다.', '입력창의 값은 늘 글자입니다. `Number(form.amount)`로 숫자로 바꿔야 더하기를 할 수 있습니다.'],
      demo: app().trimEnd(),
    },
    {
      title: '사흘의 순서',
      text: ['오늘은 적기와 목록, 내일은 잔액과 거르기와 지우기, 마지막 날은 저장하기입니다. 실제로 일할 때도 이렇게 작게 나눠 만듭니다.'],
    },
  ],
  cards: [
    { id: 'to_number', ask: '입력창의 글자를 숫자로 바꾸려면?', formula: '⟦Number⟧(form.amount)', tip: '입력창의 값은 숫자처럼 보여도 글자.' },
  ],
  quiz: {
    pick: { ask: "'100' + 50의 결과는?", options: ['150', "'10050'", '오류'], answer: 1, why: "글자에 더하면 이어 붙입니다. Number('100') + 50은 150입니다." },
    word: { ask: '빈칸이거나 0 이하면 멈추세요.', code: "const price = ⟦Number⟧(form.price)\nif (form.name.⟦trim()⟧ === '' ⟦||⟧ price <= 0) ⟦return⟧", extra: ['&&'] },
    line: { ask: 'form.age를 숫자로 바꿔 age에 담는 한 줄을 써 보세요.', answer: 'const age = Number(form.age)', hint: 'const age = ______(form.___)' },
  },
  live: [
    {
      mission: '"기록"을 눌러도 목록에 나오지 않습니다. `reducer`가 `add` 주문을 받아 `action.item`을 뒤에 더하게 해 보세요.',
      hint: parts.onAdd,
      code: app({ reducer: ['// 여기에 add'] }),
      solution: app(),
      check: async (tools) => {
        await write(tools, '점심', '9000', '지출')
        await write(tools, '용돈', '50000', '수입')
        return (tools.count('li') === 2 && tools.text().includes('용돈 +50000원')) || '두 건을 적으면 두 줄이 나와야 합니다. [...list, action.item]을 돌려주세요.'
      },
    },
    {
      mission: '수입인지 지출인지 알 수 없습니다. 수입이면 금액 앞에 `+`, 지출이면 `-`가 나오게 해 보세요. "점심 -9000원" 모양입니다.',
      hint: "{item.kind === '수입' ? '+' : '-'}{item.amount}원",
      code: app({ row: '{item.title} {item.amount}원' }),
      solution: app(),
      check: async (tools) => {
        await write(tools, '점심', '9000', '지출')
        await write(tools, '용돈', '50000', '수입')
        return (tools.text().includes('점심 -9000원') && tools.text().includes('용돈 +50000원')) || `"점심 -9000원"과 "용돈 +50000원"이 나와야 합니다. 지금 화면: ${tools.root.querySelector('ul').textContent}`
      },
    },
    {
      mission: '`submit`의 검사와 주문을 직접 써 보세요. 내용이 빈칸이거나 금액이 0 이하면 멈춥니다. 주문에는 `form`의 내용, 숫자로 바꾼 `amount`, 새 id를 담습니다.',
      hint: `${parts.guard}\n${parts.send}`,
      code: app({ guard: '// 여기에 검사', send: '// 여기에 add 주문' }),
      solution: app(),
      check: async (tools) => {
        await write(tools, '점심', '9000', '지출')
        if (!tools.text().includes('점심 -9000원')) return '적은 것이 목록에 나와야 합니다. item에 ...form, amount, id를 담아 보세요.'
        await write(tools, '  ', '1000', '지출')
        await write(tools, '커피', '0', '지출')
        return tools.count('li') === 1 || '내용이 빈칸이거나 금액이 0이면 적히지 않아야 합니다.'
      },
    },
  ],
}
