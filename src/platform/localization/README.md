# Humanoit 多语言界面

这个模块在 Humanoit 启动时加载界面翻译，不依赖浏览器扩展。页面右下角提供简体中文、繁体中文、日语、韩语和英文选择，选择保存在当前浏览器的 `localStorage`。DOM、Canvas 2D 与 CSS 伪元素共享同一语言状态。

词典由 `plugins/humanoit-zh-CN` 统一提供：简体中文基础词条分布在 `zh-CN.js`、`zh-CN-extra.js`、`zh-CN-ui.js` 和 `zh-CN-global.js`；其他语种分别位于 `zh-TW.js`、`ja.js` 和 `ko.js`。`locale-runtime.js` 实现共享的动态句式和回退规则，浏览器扩展与内置翻译使用相同词典，避免译文分叉。

上游增加文案时，将完整英文 key 加入每种语言的词典。缺少目标语言译文时保留英文原文，不会回退到简体中文。用户填写的项目名、预设名和路径继续保留原文。
