function escapeHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// Single-pass tokenizer so HTML tags never collide with keywords.
// All text is escaped, so the result is safe for dangerouslySetInnerHTML.
export function highlightCode(raw) {
  const tokenPattern =
    /(\/\/[^\n]*|#include\s*<[^>]+>|#[^\n]*|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`|'(?:\\.|[^'\\])*'|\b(?:const|let|var|function|async|await|return|import|from|export|default|class|def|for|if|else|auto|int|void|std|true|false|public|private|static|new|this|null|String|Long)\b|\b\d+(?:\.\d+)?\b)/g;

  let result = "";
  let lastIndex = 0;

  raw.replace(tokenPattern, (match, _g, offset) => {
    result += escapeHtml(raw.slice(lastIndex, offset));

    let cls = "tok-kw";
    if (match.startsWith("//") || (match.startsWith("#") && !match.startsWith("#include"))) {
      cls = "tok-cmt";
    } else if (/^["'`]/.test(match) || match.startsWith("#include")) {
      cls = "tok-str";
    } else if (/^\d/.test(match)) {
      cls = "tok-num";
    }
    result += `<span class="${cls}">${escapeHtml(match)}</span>`;

    lastIndex = offset + match.length;
    return match;
  });

  return result + escapeHtml(raw.slice(lastIndex));
}
