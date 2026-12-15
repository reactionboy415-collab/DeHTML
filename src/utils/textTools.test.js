import { getTextStatistics } from './textTools';

describe('getTextStatistics', () => {
  test('reports zero for empty input', () => {
    const stats = getTextStatistics('');
    expect(stats).toEqual({ characters: 0, words: 0, lines: 0 });
  });

  test('counts lines in spaces-only input', () => {
    const stats = getTextStatistics('   ');
    expect(stats.characters).toBe(3);
    expect(stats.words).toBe(0);
    expect(stats.lines).toBe(1);
  });

  test('counts lines in LF-only input', () => {
    const stats = getTextStatistics('\n\n');
    expect(stats.characters).toBe(2);
    expect(stats.words).toBe(0);
    expect(stats.lines).toBe(3);
  });

  test('counts lines in CRLF-only input', () => {
    const stats = getTextStatistics('\r\n\r\n');
    expect(stats.characters).toBe(4);
    expect(stats.words).toBe(0);
    expect(stats.lines).toBe(3);
  });

  test('counts lines in ordinary multi-line text', () => {
    const stats = getTextStatistics('Line 1\nLine 2\r\nLine 3');
    expect(stats.lines).toBe(3);
    expect(stats.words).toBe(6);
    expect(stats.characters).toBe(21);
  });
});
