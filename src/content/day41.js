const app = ({ size = 'const SIZE = 3', shown, last, prev, next }) => `import { useState } from 'react'

const foods = ['김밥', '라면', '떡볶이', '순대', '튀김', '어묵', '만두']
${size}

export default function App() {
  const [page, setPage] = useState(1)
  ${last}
  ${shown}

  return (
    <>
      <ul>
        {shown.map((food) => <li key={food}>{food}</li>)}
      </ul>
      ${prev}
      {page} / {lastPage}
      ${next}
    </>
  )
}
`
const done = {
  last: 'const lastPage = Math.ceil(foods.length / SIZE)',
  shown: 'const shown = foods.slice((page - 1) * SIZE, page * SIZE)',
  prev: '<button disabled={page === 1} onClick={() => setPage(page - 1)}>이전</button>',
  next: '<button disabled={page === lastPage} onClick={() => setPage(page + 1)}>다음</button>',
}
const button = (root, label) => [...root.querySelectorAll('button')].find((b) => b.textContent.includes(label))

export default {
  day: 41,
  title: '페이지 나누기',
  goal: '긴 목록을 몇 개씩 잘라서 보여 줍니다.',
  concepts: [
    {
      title: 'slice는 목록의 일부를 잘라 냅니다',
      text: ['`foods.slice(0, 3)`은 처음부터 세 개입니다. 뒤 숫자는 "여기 앞까지"라서 0, 1, 2번이 나옵니다. 번호는 0부터 셉니다.', '1쪽은 `slice(0, 3)`, 2쪽은 `slice(3, 6)`입니다. 그래서 `(page - 1) * SIZE`부터 `page * SIZE`까지입니다.'],
      demo: app(done).trimEnd(),
    },
    {
      title: '마지막 쪽은 나누고 올림합니다',
      text: ['7개를 3개씩 나누면 2.33쪽입니다. 남은 하나도 보여 줘야 하니 `Math.ceil`로 올려 3쪽이 됩니다.', '첫 쪽에서는 "이전"을, 마지막 쪽에서는 "다음"을 막습니다.'],
    },
  ],
  cards: [
    { id: 'slice', ask: '처음 3개만 잘라 내려면?', formula: 'items⟦.slice(0, 3)⟧', tip: '뒤 숫자는 "여기 앞까지".' },
    { id: 'page_slice', ask: 'page쪽에 보여 줄 것만 자르려면?', formula: 'items.slice(⟦(page - 1) * SIZE⟧, ⟦page * SIZE⟧)', tip: '앞쪽까지 건너뛰고, 이번 쪽까지.' },
    { id: 'last_page', ask: '모두 몇 쪽인지 계산하려면?', formula: '⟦Math.ceil⟧(items.length / SIZE)', tip: 'ceil = 천장. 올림.' },
  ],
  quiz: {
    pick: { ask: "['가', '나', '다', '라'].slice(1, 3)의 결과는?", options: ["['가', '나', '다']", "['나', '다']", "['나', '다', '라']"], answer: 1, why: '1번부터 3번 앞까지이므로 1번과 2번입니다.' },
    word: { ask: '10개씩 보여 줄 때 쪽 수를 구하세요.', code: 'const lastPage = Math.⟦ceil⟧(posts.⟦length⟧ ⟦/⟧ 10)', extra: ['*', 'slice'] },
    line: { ask: '첫 쪽에서는 누를 수 없는 "이전" 버튼을 써 보세요. 누르는 동작은 빼고 disabled만 붙입니다.', answer: '<button disabled={page === 1}>이전</button>', hint: '<button ________={page ___ 1}>이전</button>' },
  },
  live: [
    {
      mission: '한 쪽에 두 개씩 보여 주게 바꿔 보세요. `SIZE` 하나만 고치면 쪽 수도 함께 바뀝니다.',
      hint: 'const SIZE = 2',
      code: app(done),
      solution: app({ ...done, size: 'const SIZE = 2' }),
      check: ({ count, text }) => (count('li') === 2 && text().includes('1 / 4')) || '두 개씩, 모두 4쪽이 되어야 합니다.',
    },
    {
      mission: '"다음"을 눌러도 같은 음식이 나옵니다. `slice`의 두 숫자를 `page`로 계산해 보세요.',
      hint: done.shown,
      code: app({ ...done, shown: 'const shown = foods.slice(0, SIZE)' }),
      solution: app(done),
      check: async ({ count, text, click }) => {
        if (count('li') !== 3) return '1쪽에는 3개가 나와야 합니다.'
        await click('다음')
        if (!text().includes('순대') || text().includes('김밥')) return '2쪽은 순대부터 나와야 합니다. (page - 1) * SIZE부터 자르세요.'
        await click('다음')
        return (count('li') === 1 && text().includes('만두')) || '3쪽에는 만두 하나만 나와야 합니다.'
      },
    },
    {
      mission: '쪽 수와 버튼을 직접 완성해 보세요. `lastPage`를 계산하고, 첫 쪽과 마지막 쪽에서는 버튼을 막습니다.',
      hint: `${done.last}\n${done.prev}\n${done.next}`,
      code: app({ ...done, last: 'const lastPage = 1', prev: '<button>이전</button>', next: '<button>다음</button>' }),
      solution: app(done),
      check: async ({ root, text, click }) => {
        if (!text().includes('1 / 3')) return '"1 / 3"이 나와야 합니다. Math.ceil로 쪽 수를 구해 보세요.'
        if (!button(root, '이전').disabled) return '1쪽에서는 "이전"이 막혀 있어야 합니다.'
        await click('다음')
        await click('다음')
        if (!text().includes('3 / 3')) return '"다음"을 두 번 누르면 3쪽이어야 합니다.'
        if (!button(root, '다음').disabled) return '마지막 쪽에서는 "다음"이 막혀 있어야 합니다.'
        await click('이전')
        return text().includes('2 / 3') || '"이전"을 누르면 2쪽으로 돌아가야 합니다.'
      },
    },
  ],
}
