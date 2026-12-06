export function assembleDeltas(chunks) {
  return chunks.map(c => c?.delta?.content ?? '').join('');
}
