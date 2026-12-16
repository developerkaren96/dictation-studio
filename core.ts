export type Segment = { id: number; text: string; final: boolean };
export function mergeSegments(previous: Segment[], incoming: Segment): Segment[] {
  const index = previous.findIndex(s => s.id === incoming.id);
  if (index < 0) return [...previous, incoming];
  if (previous[index].final && !incoming.final) return previous;
  return previous.map((s, i) => i === index ? incoming : s);
}
export function transcriptText(segments: Segment[]): string {
  return segments.filter(s => s.final).map(s => s.text.trim()).filter(Boolean).join(' ');
}
export function wordCount(text: string): number {
  return text.trim() ? text.trim().split(/\s+/).length : 0;
}

