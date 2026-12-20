import base from './zh-CN.js'
import extra from './zh-CN-extra.js'
import ui from './zh-CN-ui.js'
import '../../../plugins/humanoit-zh-CN/zh-CN-global.js'

const dictionary=Object.freeze({...base,...extra,...ui,...globalThis.HUMANOIT_ZH_CN_GLOBAL})
const contextType=globalThis.CanvasRenderingContext2D
let locale='zh-CN'

export function setCanvasLocale(value){
  locale=value==='en'?'en':'zh-CN'
}

function translate(value){
  const source=String(value)
  if(locale!=='zh-CN')return source
  const key=source.trim().replace(/\s+/gu,' ')
  if(Object.prototype.hasOwnProperty.call(dictionary,key))return dictionary[key]
  const count=key.match(/^(\d[\d,]*(?:\.\d+)?)\s+(guides?|strands?|fibers?|locks?|points?|contours?|passes?|sliders?|structures?|samples?|frames?|files?|projects?|references?|maps?|values?)$/iu)
  if(count){
    const units={guide:'个引导点',guides:'个引导点',strand:'根发丝',strands:'根发丝',fiber:'根纤维',fibers:'根纤维',
      lock:'个发束',locks:'个发束',point:'个点位',points:'个点位',contour:'条轮廓',contours:'条轮廓',pass:'轮',passes:'轮',
      slider:'个滑块',sliders:'个滑块',structure:'个结构',structures:'个结构',sample:'个样本',samples:'个样本',
      frame:'帧',frames:'帧',file:'个文件',files:'个文件',project:'个项目',projects:'个项目',
      reference:'张参考图',references:'张参考图',map:'张贴图',maps:'张贴图',value:'个值',values:'个值'}
    return count[1]+' '+units[count[2].toLowerCase()]
  }
  return source
}

if(contextType){
  for(const method of ['fillText','strokeText']){
    const original=contextType.prototype[method]
    if(typeof original!=='function')continue
    contextType.prototype[method]=function(text,...args){
      return original.call(this,translate(text),...args)
    }
  }
}
