export function remainingTime(now: number, target: number) {
  const total = Math.max(0, Math.floor((target-now)/1000));
  return { values: [Math.floor(total/86400), Math.floor(total/3600)%24, Math.floor(total/60)%60, total%60], expired: now>=target };
}
