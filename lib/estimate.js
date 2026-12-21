// Free online estimate: server-side helpers (validation of uploads, Telegram photo delivery).
export const MAX_FILES = 3;
export const MAX_FILE_BYTES = 2_500_000;
export const MAX_TOTAL_BYTES = 4_000_000;
const OK_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export const APPLIANCE_TYPES = ['Refrigerator or freezer', 'Ice machine or ice maker', 'Washer', 'Dryer', 'Dishwasher', 'Oven', 'Range or cooktop', 'Microwave', 'Other'];

// files: [{ file: File, label: 'Label photo' | 'Problem photo' }]. Returns an error string or ''.
export function checkPhotos(files) {
  if (files.length > MAX_FILES) return `Please send up to ${MAX_FILES} photos.`;
  let total = 0;
  for (const { file } of files) {
    if (!OK_TYPES.includes(file.type)) return 'Photos must be JPG, PNG or WebP.';
    if (file.size > MAX_FILE_BYTES) return 'One of the photos is too large. Please use a smaller photo.';
    total += file.size;
  }
  if (total > MAX_TOTAL_BYTES) return 'The photos are too large together. Please send smaller photos.';
  return '';
}

// Sends the customer's photos to the owner Telegram chat (one photo or an album). Never throws.
export async function sendPhotosToTelegram(token, chat, files, caption) {
  if (!token || !chat || !files.length) return false;
  try {
    const fd = new FormData();
    fd.append('chat_id', chat);
    if (files.length === 1) {
      fd.append('caption', `${caption}\n${files[0].label}`.slice(0, 1000));
      fd.append('photo', files[0].file, 'photo.jpg');
      const res = await fetch(`https://api.telegram.org/bot${token}/sendPhoto`, { method: 'POST', body: fd, signal: AbortSignal.timeout(15000) });
      return res.ok;
    }
    const media = files.map((f, i) => ({ type: 'photo', media: `attach://p${i}`, ...(i === 0 ? { caption: caption.slice(0, 900) } : {}) }));
    fd.append('media', JSON.stringify(media));
    files.forEach((f, i) => fd.append(`p${i}`, f.file, `p${i}.jpg`));
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMediaGroup`, { method: 'POST', body: fd, signal: AbortSignal.timeout(20000) });
    return res.ok;
  } catch { return false; }
}
