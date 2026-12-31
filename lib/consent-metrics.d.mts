export type ConsentMeter = {
  show(source?: 'initial' | 'settings'): void;
  hide(): void;
  choose(choice: 'granted' | 'denied'): void;
};
export function createConsentMeter(host: string, send?: (event: string) => void): ConsentMeter;
