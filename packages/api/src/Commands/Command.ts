export interface Command<G = void> {
  run: () => Promise<G>
}
