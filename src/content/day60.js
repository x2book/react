import { ledger, parts, write } from './ledger.js'

const done = {
  hooks: 'useEffect, useReducer, useState',
  reducer: [parts.onAdd, parts.onRemove, parts.onClear],
  load: parts.load, init: parts.init, save: parts.save,
  total: parts.total, shown: parts.shown, remove: parts.remove, clear: parts.clear,
}
const app = (change) => ledger({ ...done, ...change })

export default {
  day: 60,
  title: '연습: 가계부 3',
  goal: '껐다 켜도 남는 가계부를 완성합니다. 마지막 날입니다.',
  concepts: [
    {
      title: '완성된 가계부입니다',
      text: ['적고, 고르고, 지우고, 저장합니다. 몇 건 적고 페이지를 새로고침해 보세요. 그대로 남아 있습니다.'],
      demo: app().trimEnd(),
    },
    {
      title: 'useReducer의 세 번째 칸은 "처음 값을 만드는 함수"입니다',
      text: ['`useState(() => 꺼내기)`와 같은 일을 합니다. `useReducer(reducer, null, load)`라고 쓰면 처음 한 번 `load`를 실행해 그 결과로 시작합니다.'],
    },
    {
      title: '다음에는 이런 것을 배워 보세요',
      text: ['주소가 바뀌는 화면 이동은 React Router, 서버 데이터 관리는 TanStack Query, 실수를 미리 잡아 주는 TypeScript, 회사에서 많이 쓰는 Next.js가 있습니다.', '새 도구를 배우기 전에, 이 가계부에 월별 보기나 고치기를 직접 더해 보는 것을 먼저 권합니다.'],
    },
  ],
  cards: [
    { id: 'reducer_init', ask: 'useReducer의 처음 값을 load 함수로 만들려면?', formula: 'useReducer(reducer, ⟦null, load⟧)', tip: '세 번째 칸 = 처음 값을 만드는 함수.' },
  ],
  quiz: {
    pick: { ask: '새로고침해도 남게 하려면 필요한 두 가지는?', options: ['저장하기와 처음에 꺼내기', 'memo와 useCallback', 'map과 key'], answer: 0, why: '바뀔 때 넣고, 처음 뜰 때 꺼냅니다.' },
    word: { ask: '목록이 바뀔 때마다 저장하세요.', code: "⟦useEffect⟧(() => {\n  localStorage.setItem('ledger', ⟦JSON.stringify⟧(list))\n}, ⟦[list]⟧)", extra: ['[]', 'JSON.parse'] },
    line: { ask: "type이 'clear'일 때 빈 목록을 돌려주는 reducer 한 줄을 써 보세요. if로 시작합니다.", answer: parts.onClear, hint: "if (action.____ === 'clear') return __", open: true },
  },
  live: [
    {
      mission: '새로고침하면 모두 사라집니다. 꺼내는 코드는 있습니다. `list`가 바뀔 때마다 `ledger`라는 이름으로 저장해 보세요.',
      hint: parts.save.join('\n'),
      code: app({ save: ['// 여기에 저장하는 useEffect'] }),
      solution: app(),
      check: async (tools) => {
        await write(tools, '점심', '9000', '지출')
        await tools.restart()
        return tools.text().includes('점심 -9000원') || '껐다 켜도 점심이 남아야 합니다. JSON.stringify(list)를 저장해 보세요.'
      },
    },
    {
      mission: '이번에는 저장만 하고 꺼내지 않습니다. `load`가 저장된 목록을 돌려주게 하고, 비어 있으면 빈 목록을 돌려주세요.',
      hint: parts.load[1].trim(),
      code: app({ load: ['function load() {', '  return []', '}'] }),
      solution: app(),
      check: async (tools) => {
        if (tools.count('li') !== 0) return '처음에는 비어 있어야 합니다.'
        await write(tools, '용돈', '50000', '수입')
        await tools.restart()
        return tools.text().includes('잔액 50000원') || '껐다 켜도 잔액 50000원이 남아야 합니다. JSON.parse와 ?? \'[]\'를 써 보세요.'
      },
    },
    {
      mission: '마지막 미션입니다. "모두 지우기"를 만들어 보세요. 목록이 비었을 때는 누를 수 없고, 누르면 `clear` 주문을 보내 모두 비웁니다. 지운 것도 저장되어야 합니다.',
      hint: `${parts.onClear}\n\n${parts.clear}`,
      code: app({ reducer: [parts.onAdd, parts.onRemove, '// 여기에 clear'], clear: '{/* 여기에 "모두 지우기" 버튼 */}' }),
      solution: app(),
      check: async (tools) => {
        const button = () => [...tools.root.querySelectorAll('button')].find((b) => b.textContent.includes('모두 지우기'))
        if (!button()) return '"모두 지우기" 버튼을 만들어 보세요.'
        if (!button().disabled) return '비어 있을 때는 누를 수 없어야 합니다. disabled를 써 보세요.'
        await write(tools, '점심', '9000', '지출')
        await write(tools, '용돈', '50000', '수입')
        await tools.click('모두 지우기')
        if (tools.count('li') !== 0) return '누르면 모두 사라져야 합니다. reducer에서 clear를 받아 []를 돌려주세요.'
        await tools.restart()
        return tools.count('li') === 0 || '지운 것도 저장되어야 합니다.'
      },
    },
  ],
}
