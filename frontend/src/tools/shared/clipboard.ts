/**
 * Copy plain text in both secure (HTTPS/localhost) and LAN HTTP contexts.
 * `navigator.clipboard` is unavailable or throws outside a secure context.
 */
export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof window === 'undefined') return false;
  const value = text.trim();
  if (!value) return false;

  try {
    if (window.isSecureContext && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value);
      return true;
    }
  } catch {
    // Fall through to execCommand fallback.
  }

  try {
    const area = document.createElement('textarea');
    area.value = value;
    area.setAttribute('readonly', '');
    area.setAttribute('aria-hidden', 'true');
    // Keep off-screen but selectable — tiny/transparent nodes fail on some browsers.
    area.style.position = 'fixed';
    area.style.top = '0';
    area.style.left = '0';
    area.style.width = '2em';
    area.style.height = '2em';
    area.style.padding = '0';
    area.style.margin = '0';
    area.style.border = 'none';
    area.style.outline = 'none';
    area.style.boxShadow = 'none';
    area.style.background = 'transparent';
    area.style.opacity = '0.01';
    area.style.zIndex = '-1';
    document.body.appendChild(area);

    const selection = window.getSelection();
    const priorRange =
      selection && selection.rangeCount > 0 ? selection.getRangeAt(0) : null;

    area.focus();
    area.select();
    area.setSelectionRange(0, area.value.length);

    let ok = false;
    try {
      ok = document.execCommand('copy');
    } finally {
      area.remove();
      if (selection) {
        selection.removeAllRanges();
        if (priorRange) selection.addRange(priorRange);
      }
    }
    return ok;
  } catch {
    return false;
  }
}
