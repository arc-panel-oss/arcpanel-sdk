/** Streamed bytes. The caller consumes or cancels body. */
export interface Download {
  body: ReadableStream<Uint8Array>;
  size?: number;
  filename?: string;
  contentType: string;
}
export function download(response: Response): Download {
  if (!response.body) throw new Error('Download response has no body');
  const size = response.headers.get('Content-Length');
  const disposition = response.headers.get('Content-Disposition') ?? '';
  const encoded = disposition.match(/filename\*=UTF-8''([^;]+)/i)?.[1];
  const plain = disposition.match(/filename=(?:"([^"]*)"|([^;]+))/i);
  let filename = plain?.[1] ?? plain?.[2]?.trim();
  if (encoded) {
    try {
      filename = decodeURIComponent(encoded);
    } catch {
      /* Keep the fallback name for malformed headers. */
    }
  }
  return {
    body: response.body,
    contentType:
      response.headers.get('Content-Type') ?? 'application/octet-stream',
    ...(size !== null && Number.isFinite(Number(size))
      ? { size: Number(size) }
      : {}),
    ...(filename ? { filename } : {}),
  };
}
