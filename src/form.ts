function attribute(value: string) {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

export function postForm(
  url: string,
  fields: Record<string, string | boolean | undefined>,
  fullPage = false
) {
  const inputs = [];
  for (const [key, value] of Object.entries(fields)) {
    if (value !== undefined) {
      inputs.push(
        `<input type="hidden" name="${attribute(key)}" value="${attribute(String(value))}">`
      );
    }
  }
  const form = `<form method="POST" action="${attribute(url)}">
${inputs.join("\n")}
</form>
<script>document.currentScript.previousElementSibling.submit()</script>`;
  return fullPage
    ? `<!DOCTYPE html>
<html><head><meta charset="utf-8"><meta name="robots" content="noindex, nofollow, noarchive">
<title>Перенаправление</title></head><body>${form}</body></html>`
    : form;
}
