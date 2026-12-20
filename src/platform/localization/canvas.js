import '../../../plugins/humanoit-zh-CN/zh-CN.js'
import '../../../plugins/humanoit-zh-CN/zh-CN-extra.js'
import '../../../plugins/humanoit-zh-CN/zh-CN-ui.js'
import '../../../plugins/humanoit-zh-CN/zh-CN-global.js'
import '../../../plugins/humanoit-zh-CN/locale-runtime.js'

const localeRuntime = globalThis.HUMANOIT_LOCALE_RUNTIME
const contextType=globalThis.CanvasRenderingContext2D
let locale='zh-CN'

export function setCanvasLocale(value){
  locale=localeRuntime.normalizeLocale(value)
}

if(contextType){
  for(const method of ['fillText','strokeText']){
    const original=contextType.prototype[method]
    if(typeof original!=='function')continue
    contextType.prototype[method]=function(text,...args){
      if(document.documentElement.getAttribute('data-humanoit-locale-owner')==='extension')return original.call(this,text,...args)
      return original.call(this,localeRuntime.translate(text,locale),...args)
    }
  }
}
