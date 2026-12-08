export const slug = (s) => s.toLowerCase().replace(/\s+/g, '-');
export const CATS = [['jee', 'IIT-JEE'], ['neet', 'NEET'], ['foundation', 'Foundation (Classes 8 to 10)'], ['boards', 'Board preparation']];
// Fee split into instalments; the last one takes the rounding difference so the total is exact.
export function schedule(plan) {
  let left = plan.fee;
  return plan.installments.map((i, k, all) => {
    const amount = k === all.length - 1 ? left : Math.round((plan.fee * i.percent) / 100);
    left -= amount;
    return { label: i.label, percent: i.percent, amount };
  });
}
