const sorting = require('../../app');

describe('Books names test suit', () => {
  test('Books names should be sorted in ascending order', () => {
    const input = ['Гарри Поттер', 'Властелин Колец', 'Волшебник изумрудного города'];

    const expected = ['Властелин Колец', 'Волшебник изумрудного города', 'Гарри Поттер'];

    const output = sorting.sortByName(input);

    expect(output).toEqual(expected);
  });
});

test('Should handle equal names (return 0 case)', () => {
  const input = ['Гарри Поттер', 'Властелин Колец', 'Гарри Поттер', 'Волшебник изумрудного города'];

  const expected = ['Властелин Колец', 'Волшебник изумрудного города', 'Гарри Поттер', 'Гарри Поттер'];

  const output = sorting.sortByName(input);

  expect(output).toEqual(expected);
});
