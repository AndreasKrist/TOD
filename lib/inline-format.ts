const allowedTags = /<(\/)?(strong|b|em|i|s|strike|br)(\s[^>]*)?>/gi;

export function sanitizeInlineHtml(value: string) {
  const protectedTags: string[] = [];
  const protectedValue = value.replace(allowedTags, (tag) => {
    const normalized = tag.match(/^<\s*br/i) ? "<br>" : tag.replace(/\s[^>]*>/, ">").toLowerCase();
    protectedTags.push(normalized);
    return `@@TODTAG${protectedTags.length - 1}@@`;
  });
  const stripped = protectedValue.replace(/<[^>]*>/g, "");
  return stripped.replace(/@@TODTAG(\d+)@@/g, (_, index) => protectedTags[Number(index)] || "");
}

export function inlineText(value: string) {
  return sanitizeInlineHtml(value).replace(/<br>/gi, " ").replace(/<\/?(strong|b|em|i|s|strike)>/gi, "").replace(/\s+/g, " ").trim();
}
