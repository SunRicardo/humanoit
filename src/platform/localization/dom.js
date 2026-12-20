import '../../../plugins/humanoit-zh-CN/zh-CN.js'
import '../../../plugins/humanoit-zh-CN/zh-CN-extra.js'
import '../../../plugins/humanoit-zh-CN/zh-CN-ui.js'
import '../../../plugins/humanoit-zh-CN/zh-CN-global.js'
import '../../../plugins/humanoit-zh-CN/locale-runtime.js'
import {setCanvasLocale} from './canvas.js'

const localeRuntime=globalThis.HUMANOIT_LOCALE_RUNTIME
const localeLoaders={
  "zh-TW":()=>import('../../../plugins/humanoit-zh-CN/zh-TW.js'),
  ja:()=>import('../../../plugins/humanoit-zh-CN/ja.js'),
  ko:()=>import('../../../plugins/humanoit-zh-CN/ko.js')
}

function ensureLocaleDictionary(value){
  if(value==='en'||value==='zh-CN'||globalThis.HUMANOIT_LOCALES?.[value])return Promise.resolve()
  const load=localeLoaders[value]
  return load?load():Promise.resolve()
}
const hostId = "humanoit-locale-control";
const textState = new WeakMap();
const attributeState = new WeakMap();
const observedAttributes = ["aria-label", "title", "placeholder", "alt"];
const userContentSelector = [
  ".pg-project-tab-name",
  ".pg-welcome-project-name",
  ".pg-welcome-project-path",
  ".project-name"
].join(",");
const ignoredTextTags = new Set(["CODE", "PRE", "SCRIPT", "STYLE", "TEXTAREA"]);
const initialLang = document.documentElement.lang || "en";
let locale = "zh-CN";
let mountedSelect;
let observer;

function lookup(value) {
  return localeRuntime.has(value, locale) ? localeRuntime.translate(value, locale) : undefined;
}

function translatedValue(source) {
  return localeRuntime.translate(source, locale);
}

function isInUserContent(element) {
  if (element.closest(userContentSelector)) return true;

  const presetName = element.closest(".preset-name");
  if (!presetName) return false;

  // Humanoit uses this class for built-in and saved preset cards. Translate
  // known built-in labels while leaving arbitrary user-entered names alone.
  const source = Array.from(presetName.childNodes, node => {
    if (node.nodeType === Node.TEXT_NODE) return textState.get(node)?.source ?? node.nodeValue ?? "";
    return node.textContent ?? "";
  }).join("");
  return lookup(source) === undefined;
}

function translateText(node) {
  const current = node.nodeValue || "";
  let state = textState.get(node);

  if (!state || current !== state.output) {
    state = {source: current, output: current};
    textState.set(node, state);
  }

  const next = translatedValue(state.source);
  if (current !== next) {
    state.output = next;
    node.nodeValue = next;
  } else {
    state.output = current;
  }
}

function translateAttribute(element, name) {
  if (isInUserContent(element)) return;

  const current = element.getAttribute(name);
  if (current === null) return;

  let attributes = attributeState.get(element);
  if (!attributes) {
    attributes = new Map();
    attributeState.set(element, attributes);
  }

  let state = attributes.get(name);
  if (!state || current !== state.output) {
    state = {source: current, output: current};
    attributes.set(name, state);
  }

  const next = translatedValue(state.source);
  if (current !== next) {
    state.output = next;
    element.setAttribute(name, next);
  } else {
    state.output = current;
  }
}

function processElement(element) {
  if (!(element instanceof Element) || element.id === hostId) return;

  if (!isInUserContent(element)) {
    for (const name of observedAttributes) translateAttribute(element, name);
  }

  if (ignoredTextTags.has(element.tagName) || element.isContentEditable || isInUserContent(element)) return;

  for (const child of element.childNodes) {
    if (child.nodeType === Node.TEXT_NODE) translateText(child);
    else if (child.nodeType === Node.ELEMENT_NODE) processElement(child);
  }
}

function rescan() {
  setCanvasLocale(locale);
  document.documentElement.lang = locale === "en" ? initialLang : locale;
  processElement(document.documentElement);
  updateLanguageSelector();
}

function updateLanguageSelector() {
  if (!mountedSelect) return;
  mountedSelect.value = locale;
  mountedSelect.title = "Interface language / 界面语言";
  mountedSelect.setAttribute("aria-label", "Interface language / 界面语言");
}

function saveLocale() {
  try {
    window.localStorage.setItem("humanoitLocale", locale);
  } catch {
    // The current page language still works if local storage is unavailable.
  }
}

function setLocale(value, persist) {
  locale = localeRuntime.normalizeLocale(value);
  const requested = locale;
  updateLanguageSelector();
  if (persist) saveLocale();
  ensureLocaleDictionary(requested).then(() => {
    if (locale === requested) rescan();
  }).catch(() => {
    if (locale !== requested) return;
    locale = "en";
    rescan();
  });
}

function mountLanguageSelector() {
  if (document.getElementById(hostId)) return;

  const host = document.createElement("div");
  host.id = hostId;
  const shadow = host.attachShadow({mode: "open"});
  const style = document.createElement("style");
  style.textContent = [
    ":host{all:initial;position:fixed;right:16px;bottom:16px;z-index:2147483647;width:138px}",
    ":host::after{content:'▾';position:absolute;right:12px;top:12px;color:#dfa17b;font:600 14px/1 system-ui,-apple-system,sans-serif;pointer-events:none}",
    "select{all:unset;appearance:none;box-sizing:border-box;display:block;width:100%;height:40px;padding:0 30px 0 12px;border:1px solid rgba(246,226,204,.55);border-radius:12px;background:#2b2521;color:#f3e7dc;box-shadow:0 4px 16px rgba(0,0,0,.28);font:600 13px/1 system-ui,-apple-system,sans-serif;cursor:pointer}",
    "select:hover{border-color:#dfa17b;background:#342b26}",
    "select:focus-visible{outline:2px solid #fff;outline-offset:3px}",
    "option{background:#2b2521;color:#f3e7dc}"
  ].join("");
  const select = document.createElement("select");
  select.setAttribute("aria-label", "Interface language / 界面语言");
  select.innerHTML = [
    '<option value="zh-CN">简体中文</option>',
    '<option value="zh-TW">繁體中文</option>',
    '<option value="ja">日本語</option>',
    '<option value="ko">한국어</option>',
    '<option value="en">English</option>'
  ].join("");
  select.addEventListener("change", () => setLocale(select.value, true));
  shadow.append(style, select);
  document.documentElement.append(host);
  mountedSelect = select;
  updateLanguageSelector();
}

function observeChanges() {
  observer = new MutationObserver(records => {
    for (const record of records) {
      if (record.type === "characterData") {
        translateText(record.target);
        continue;
      }
      if (record.type === "attributes") {
        translateAttribute(record.target, record.attributeName);
        continue;
      }
      for (const node of record.addedNodes) {
        if (node.nodeType === Node.TEXT_NODE) translateText(node);
        else if (node.nodeType === Node.ELEMENT_NODE) processElement(node);
      }
    }
  });

  observer.observe(document.documentElement, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: observedAttributes
  });
}

let started = false;

export async function startLocalTranslation() {
  if (started) return;
  started = true;
  const localeOwnerAttribute = "data-humanoit-locale-owner";
  if (document.documentElement.getAttribute(localeOwnerAttribute) === "extension") return;
  document.documentElement.setAttribute(localeOwnerAttribute, "builtin");
  observeChanges();
  mountLanguageSelector();

  try {
    const saved = window.localStorage.getItem("humanoitLocale") ?? window.localStorage.getItem("humanoitZhCNLocale");
    locale = localeRuntime.normalizeLocale(saved);
  } catch {
    locale = "zh-CN";
  }

  try {
    await ensureLocaleDictionary(locale);
  } catch {
    locale = "en";
  }
  rescan();
}
