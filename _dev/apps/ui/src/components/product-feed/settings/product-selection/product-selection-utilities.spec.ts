import {searchAttributes, ATTRIBUTE_SEARCH_LIMIT} from './product-selection-utilities';

const makeList = (count: number) => Array.from({length: count}, (_, index) => ({
  id: index + 1,
  value: `Supplier attr ${index + 1}`,
}));

describe('searchAttributes', () => {
  it('returns every attribute when the list is under the limit and the search is empty', () => {
    const list = makeList(3);

    expect(searchAttributes(list, '')).toEqual({items: list, hasMore: false});
  });

  it('caps the result at the limit and reports that more exist', () => {
    const result = searchAttributes(makeList(11624), '');

    expect(ATTRIBUTE_SEARCH_LIMIT).toBe(50);
    expect(result.items).toHaveLength(50);
    expect(result.items[0].id).toBe(1);
    expect(result.hasMore).toBe(true);
  });

  it('keeps only names containing the search text, ignoring case and spaces around it', () => {
    const list = [
      {id: 1, value: 'Color'},
      {id: 2, value: 'Material'},
      {id: 3, value: 'Lens colour'},
      {id: 4, value: 'Height'},
    ];

    expect(searchAttributes(list, '  COLO ')).toEqual({
      items: [{id: 1, value: 'Color'}, {id: 3, value: 'Lens colour'}],
      hasMore: false,
    });
  });

  it('reports more results when the matches exceed the limit', () => {
    const result = searchAttributes(makeList(11624), 'attr 1');

    expect(result.items).toHaveLength(50);
    expect(result.items.every((item) => item.value.includes('attr 1'))).toBe(true);
    expect(result.hasMore).toBe(true);
  });

  it('returns nothing when no name matches', () => {
    expect(searchAttributes(makeList(10), 'zzz')).toEqual({items: [], hasMore: false});
  });

  it('accepts a custom limit', () => {
    const result = searchAttributes(makeList(5), '', 2);

    expect(result.items).toHaveLength(2);
    expect(result.hasMore).toBe(true);
  });
});
