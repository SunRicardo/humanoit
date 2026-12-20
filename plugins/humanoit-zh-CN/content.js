(() => {
  const dictionary = {
    ...(globalThis.HUMANOIT_ZH_CN || {}),
    ...(globalThis.HUMANOIT_ZH_CN_EXTRA || {}),
    ...(globalThis.HUMANOIT_ZH_CN_UI || {}),
    ...(globalThis.HUMANOIT_ZH_CN_GLOBAL || {})
  };
  const hostId = "humanoit-zh-cn-plugin";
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
  const dynamicPrefixes = [
    ["Could not update ", "无法更新"],
    ["Could not restore ", "无法恢复"],
    ["Could not read ", "无法读取"],
    ["Could not open ", "无法打开"],
    ["Could not load ", "无法加载"],
    ["Saved as ", "已保存为"],
    ["Preparing ", "正在准备"],
    ["Applying ", "正在应用"],
    ["Generating ", "正在生成"],
    ["Installing ", "正在安装"],
    ["Checking ", "正在检查"],
    ["Reading ", "正在读取"],
    ["Loading ", "正在加载"],
    ["Opening ", "正在打开"],
    ["Saving ", "正在保存"],
    ["Fitting ", "正在拟合"],
    ["Growing ", "正在生成"],
    ["Baking ", "正在烘焙"],
    ["Settling ", "正在稳定"],
    ["Removing ", "正在移除"],
    ["Replacing ", "正在替换"],
    ["Switch to ", "切换到"],
    ["Turn off ", "关闭"],
    ["Turn on ", "开启"],
    ["Copy to ", "复制到"],
    ["Set up ", "设置"],
    ["Choose ", "选择"],
    ["Review ", "检查"],
    ["Replace ", "替换"],
    ["Connect ", "连接"],
    ["Restore ", "恢复"],
    ["Select ", "选择"],
    ["Remove ", "移除"],
    ["Focus ", "聚焦"],
    ["Frame ", "取景"],
    ["Reset ", "重置"],
    ["Close ", "关闭"],
    ["Pick ", "选择"],
    ["Copy ", "复制"],
    ["Save ", "保存"],
    ["Apply ", "应用"],
    ["Show ", "显示"],
    ["Open ", "打开"],
    ["Add ", "添加"],
    ["Edit ", "编辑"],
    ["Use ", "使用"],
    ["Check ", "检查"],
    ["Run ", "运行"],
    ["Start ", "开始"],
    ["Keep ", "保留"],
    ["Lower ", "降低"],
    ["Lift ", "抬高"],
    ["Clear ", "清除"],
    ["Aim ", "瞄准"],
    ["Hold ", "按住"]
  ].sort((left, right) => right[0].length - left[0].length);
  const countedUnits = {
    guide: "个引导点", guides: "个引导点",
    strand: "根发丝", strands: "根发丝",
    fiber: "根纤维", fibers: "根纤维",
    lock: "个发束", locks: "个发束",
    point: "个点位", points: "个点位",
    contour: "条轮廓", contours: "条轮廓",
    pass: "轮", passes: "轮",
    slider: "个滑块", sliders: "个滑块",
    structure: "个结构", structures: "个结构",
    sample: "个样本", samples: "个样本",
    frame: "帧", frames: "帧",
    file: "个文件", files: "个文件",
    project: "个项目", projects: "个项目",
    reference: "张参考图", references: "张参考图",
    map: "张贴图", maps: "张贴图",
    value: "个值", values: "个值"
  };
  const initialLang = document.documentElement.lang || "en";
  let locale = "zh-CN";
  let mountedButton;
  let observer;

  function normalized(value) {
    return value.trim().replace(/\s+/gu, " ");
  }

  function translateKnownFragment(value) {
    if (Object.prototype.hasOwnProperty.call(dictionary, value)) return dictionary[value];
    const titleCase = value ? value[0].toUpperCase() + value.slice(1) : value;
    if (Object.prototype.hasOwnProperty.call(dictionary, titleCase)) return dictionary[titleCase];
    const lowerCase = value.toLowerCase();
    if (Object.prototype.hasOwnProperty.call(dictionary, lowerCase)) return dictionary[lowerCase];
    return value;
  }

  function translateCountedUnits(value) {
    return value.replace(/\b(\d[\d,]*(?:\.\d+)?)\s+(guides?|strands?|fibers?|locks?|points?|contours?|passes?|sliders?|structures?|samples?|frames?|files?|projects?|references?|maps?|values?)\b/giu, (text, count, unit) => count + " " + countedUnits[unit.toLowerCase()]);
  }

  function lookup(value) {
    const key = normalized(value);
    if (Object.prototype.hasOwnProperty.call(dictionary, key)) return dictionary[key];

    let match = key.match(/^(\d+(?:\.\d+)?) MB installer \+ up to (\d+(?:\.\d+)?) MB of editor files after approval$/u);
    if (match) return match[1] + " MB 安装程序 + 最多 " + match[2] + " MB 的编辑器文件（确认后下载）";

    match = key.match(/^Save project \((.+)\)$/u);
    if (match) return "保存项目（" + match[1] + "）";

    match = key.match(/^Open project \((.+)\)$/u);
    if (match) return "打开项目（" + match[1] + "）";

    match = key.match(/^Reset to last save · (.+)$/u);
    if (match) return "重置到上次保存 · " + match[1];

    match = key.match(/^Reset returns to (.+)$/u);
    if (match) return "重置后返回到 " + match[1];

    match = key.match(/^Missing (front|side) (reference|result) image\.$/u);
    if (match) return "缺少" + (match[1] === "front" ? "正面" : "侧面") + (match[2] === "reference" ? "参考" : "结果") + "图。";

    match = key.match(/^My presets · (\d+)$/u);
    if (match) return "我的预设 · " + match[1];

    match = key.match(/^Review (\d+) points · (\d+) contours$/u);
    if (match) return "检查 " + match[1] + " 个点位 · " + match[2] + " 条轮廓";

    match = key.match(/^(\d+) paired · Edit head points$/u);
    if (match) return match[1] + " 对 · 编辑头部点位";

    match = key.match(/^(.+) · Esc to cancel$/u);
    if (match) return translateKnownFragment(match[1]) + " · 按 Esc 取消";

    match = key.match(/^Reset (.+?) shape to (.+)$/u);
    if (match) return "将" + translateKnownFragment(match[1]) + "形状重置为" + translateKnownFragment(match[2]);

    match = key.match(/^Aim (.+) at view center$/u);
    if (match) return "将" + translateKnownFragment(match[1]) + "对准视图中心";

    match = key.match(/^(\d[\d,]*(?:\.\d+)?)\s+(guides?|strands?|fibers?|locks?|points?|contours?|passes?|sliders?|structures?|samples?|frames?|files?|projects?|references?|maps?|values?)\b(.*)$/iu);
    if (match) {
      const unit = countedUnits[match[2].toLowerCase()];
      if (unit) return match[1] + " " + unit + match[3];
    }

    for (const [prefix, translation] of dynamicPrefixes) {
      if (!key.startsWith(prefix) || key.length === prefix.length) continue;
      const rawSuffix = key.slice(prefix.length);
      const suffix = translateCountedUnits(translateKnownFragment(rawSuffix));
      const separator = suffix === rawSuffix && /^[A-Za-z0-9]/u.test(rawSuffix) ? " " : "";
      return translation + separator + suffix;
    }

    const translatedCountedUnits = translateCountedUnits(key);
    if (translatedCountedUnits !== key) return translatedCountedUnits;

    return undefined;
  }

  function translatedValue(source) {
    if (locale !== "zh-CN") return source;
    const translation = lookup(source);
    if (translation === undefined) return source;

    const leading = (source.match(/^\s*/u) || [""])[0];
    const trailing = (source.match(/\s*$/u) || [""])[0];
    return leading + translation + trailing;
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
    window.postMessage({source: hostId, type: "locale", locale}, location.origin);
    document.documentElement.lang = locale === "zh-CN" ? "zh-CN" : initialLang;
    processElement(document.documentElement);
    updateButton();
  }

  function updateButton() {
    if (!mountedButton) return;
    const chinese = locale === "zh-CN";
    mountedButton.textContent = chinese ? "EN" : "简中";
    mountedButton.title = chinese ? "Switch to English" : "切换为简体中文";
    mountedButton.setAttribute("aria-label", mountedButton.title);
    mountedButton.setAttribute("aria-pressed", String(chinese));
  }

  function saveLocale() {
    try {
      chrome.storage.local.set({humanoitZhCNLocale: locale});
    } catch {
      // The current page language still works if extension storage is unavailable.
    }
  }

  function setLocale(value, persist) {
    locale = value === "en" ? "en" : "zh-CN";
    rescan();
    if (persist) saveLocale();
  }

  function mountToggle() {
    if (document.getElementById(hostId)) return;

    const host = document.createElement("div");
    host.id = hostId;
    const shadow = host.attachShadow({mode: "open"});
    const style = document.createElement("style");
    style.textContent = [
      ":host{all:initial;position:fixed;right:16px;bottom:16px;z-index:2147483647}",
      "button{all:unset;box-sizing:border-box;display:grid;place-items:center;width:42px;height:42px;border:1px solid rgba(246,226,204,.55);border-radius:50%;background:#c77f56;color:#211a16;box-shadow:0 4px 16px rgba(0,0,0,.28);font:700 12px/1 system-ui,-apple-system,sans-serif;letter-spacing:.02em;cursor:pointer;user-select:none}",
      "button:hover{background:#dfa17b;transform:translateY(-1px)}",
      "button:focus-visible{outline:2px solid #fff;outline-offset:3px}",
      "@media(prefers-reduced-motion:reduce){button:hover{transform:none}}"
    ].join("");
    const button = document.createElement("button");
    button.type = "button";
    button.addEventListener("click", () => setLocale(locale === "zh-CN" ? "en" : "zh-CN", true));
    shadow.append(style, button);
    document.documentElement.append(host);
    mountedButton = button;
    updateButton();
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

  async function start() {
    observeChanges();
    mountToggle();

    try {
      const saved = await chrome.storage.local.get("humanoitZhCNLocale");
      locale = saved.humanoitZhCNLocale === "en" ? "en" : "zh-CN";
    } catch {
      locale = "zh-CN";
    }

    rescan();

    try {
      chrome.storage.onChanged.addListener((changes, area) => {
        if (area !== "local" || !changes.humanoitZhCNLocale) return;
        setLocale(changes.humanoitZhCNLocale.newValue, false);
      });
    } catch {
      // Storage sync is optional; the visible toggle remains usable.
    }
  }

  start();
})();
