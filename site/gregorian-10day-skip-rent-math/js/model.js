export function skipMath(r, { monthlyAmt = 100 } = {}) {
  const realDays = r.cal_days - r.skipped;
  const overpayPct = ((r.cal_days / realDays) - 1) * 100;
  const fairPay = monthlyAmt * (realDays / r.cal_days);
  const disputeDiff = monthlyAmt - fairPay;
  return { ...r, realDays, overpayPct, fairPay, disputeDiff };
}
