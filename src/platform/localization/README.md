# 简体中文界面

这个目录将简体中文翻译直接加载到 Humanoit 页面中，不依赖浏览器扩展。`index.js` 由 `src/start.js` 在应用启动时加载；`dom.js` 翻译 DOM 文本和常见属性、处理动态状态并提供语言切换按钮；`canvas.js` 翻译 Canvas 2D 文本；`localized-pseudo.css` 覆盖少量 CSS 伪元素文案。

基础词典位于 `zh-CN.js`、`zh-CN-extra.js` 和 `zh-CN-ui.js`。扩展目录中的 `plugins/humanoit-zh-CN/zh-CN-global.js` 是补充词典，并由浏览器扩展和内置模式共同加载，避免两份译文分叉。新增或改写上游文案时，把英文原文和简体中文译文加到合适的词典。动态拼接的状态文案还应检查 `dom.js` 中的 `lookup` 和 `dynamicPrefixes`。用户填写的项目名、预设名和路径会保留原文。

界面右下角的语言按钮在简体中文与英文之间切换，选择保存在当前浏览器的 `localStorage`。
