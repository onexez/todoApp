const escapeHTML = (unsaveStr) => {
  return unsaveStr
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
};

const escapeRegExp = (unsaveStr) => {
  return unsaveStr.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

export const highlightCaseInsensitive = (text, query) => {
  const safeText = escapeHTML(text);
  const queryFormatted = query.trim().toLowerCase();

  if (queryFormatted.length === 0) {
    return safeText;
  }

  const pattern = new RegExp(escapeRegExp(queryFormatted), "ig");
  return safeText.replace(pattern, `<mark>$&</mark>`);
};
