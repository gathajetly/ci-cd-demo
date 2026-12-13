// Pure logic: easy to test, no browser needed.
export function calculateTip(bill, tipPercent, people = 1) {
  if (bill < 0 || tipPercent < 0 || people < 1) {
    throw new Error("Invalid input");
  }
  const tip = bill * (tipPercent / 100);
  const total = bill + tip;
  return {
    tip: round(tip),
    total: round(total),
    perPerson: round(total / people),
  };
}

function round(n) {
  return Math.round(n * 100) / 100;
}
