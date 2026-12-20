(() => {
  const localeRuntime = globalThis.HUMANOIT_LOCALE_RUNTIME;
  const contextType = globalThis.CanvasRenderingContext2D;
  if (!localeRuntime || !contextType) return;

  let locale = "zh-CN";
  let active = document.documentElement.getAttribute("data-humanoit-locale-owner") !== "builtin";

  for (const method of ["fillText", "strokeText"]) {
    const original = contextType.prototype[method];
    if (typeof original !== "function") continue;
    contextType.prototype[method] = function(text, ...args) {
      return original.call(this, active ? localeRuntime.translate(text, locale) : text, ...args);
    };
  }

  globalThis.addEventListener("message", event => {
    if (event.source !== globalThis || event.data?.source !== "humanoit-zh-cn-plugin" || event.data?.type !== "locale") return;
    locale = localeRuntime.normalizeLocale(event.data.locale);
    active = event.data.owner !== "builtin";
  });
})();
