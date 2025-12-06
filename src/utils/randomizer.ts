export function randomInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
  
export function randomArray(): number[] {
    const length = randomInt(20, 100);
    return Array.from({ length }, () => randomInt(-100, 100));
}
  