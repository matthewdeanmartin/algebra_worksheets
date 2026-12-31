const levels = {
  starter: { coefficient: 4, minimum: 0, maximum: 5 },
  standard: { coefficient: 9, minimum: -10, maximum: 10 },
  challenge: { coefficient: 15, minimum: -20, maximum: 20 },
};

// FNV-1a seeds a Mulberry32 stream so a printed web seed can be reused.
function integerGenerator(seed) {
  let state = 2166136261;
  for (const character of seed) {
    state = Math.imul(state ^ character.codePointAt(0), 16777619);
  }
  return (low, high) => {
    state = (state + 0x6d2b79f5) | 0;
    let value = Math.imul(state ^ (state >>> 15), state | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    const fraction = ((value ^ (value >>> 14)) >>> 0) / 4294967296;
    return low + Math.floor(fraction * (high - low + 1));
  };
}

export function generate(count, difficulty, seed) {
  const { coefficient, minimum, maximum } = levels[difficulty];
  const integer = integerGenerator(seed);
  const signed = limit => integer(1, limit) * (integer(0, 1) ? 1 : -1);
  return Array.from({ length: count }, () => {
    const x = integer(minimum, maximum);
    const y = integer(minimum, maximum);
    let a = signed(1);
    let b = signed(coefficient);
    if (integer(0, 1)) [a, b] = [b, a];
    let c, d;
    do {
      c = signed(coefficient);
      d = signed(coefficient);
    } while (a * d === b * c);
    return { equations: [[a, b, a * x + b * y], [c, d, c * x + d * y]], solution: [x, y] };
  });
}

export function equationText([a, b, result]) {
  const magnitude = value => Math.abs(value) === 1 ? '' : String(Math.abs(value));
  return (a < 0 ? '−' : '') + magnitude(a) + 'x ' + (b < 0 ? '−' : '+') + ' ' +
    magnitude(b) + 'y = ' + String(result).replace('-', '−');
}
