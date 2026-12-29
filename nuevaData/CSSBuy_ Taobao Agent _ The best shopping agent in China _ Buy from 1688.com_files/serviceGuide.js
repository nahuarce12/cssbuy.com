;/*!visitor/plugin/sg/entryPlugin.js*/
(function _entry () {
  var diyPrefix = window._join_name_used;
  var __topVar = (window[diyPrefix] =
    window[diyPrefix] ||
    function () {
      (window[diyPrefix].q = window[diyPrefix].q || []).push(arguments);
    });

  "use strict";function Echat_plugin(){function a(){this.level=0,this.open=!1,this.tipVisible=!1,this.currentTimeout=0,this.motionToken=0,this.hideTimer=null,this.hasPositionDom=!0,this.Bool=!1,this.bottomtrue=!1,this.timeOut=5e3,this.setTime=null,this.hearImg=null,this.nickName=null,this.domHeight=36,this.timeOutArr={},this.transitionStyle="",this.contentdom=null,this.scrolldom=null,this.triangle=null,this.uldom=null,this.agentImgtrue=!0,this.params=C,this.echatServer="object"==("undefined"==typeof _echatServer?"undefined":typeof _echatServer)?_echatServer[0]:C.echatServer,Boolean(this.echatServer)||(echatServer="es.echatsoft.com"),H?this.mobileInit():this.init()}function c(){var a="string"==typeof window.lanName&&window.lanName||navigator.language||navigator.browserLanguage||"zh-CN";a=String(a).toLowerCase().replace(/-/g,"");var c={zhhk:"zhtw",zhmo:"zhtw",zhcht:"zhtw",zhhant:"zhtw",zhsg:"zhcn",jp:"ja",en:"enus"};return c[a]&&(a=c[a]),k[a]?a:0===a.indexOf("zh")?/tw|hk|mo|hant|cht/.test(a)?"zhtw":"zhcn":0===a.indexOf("en")?"enus":0===a.indexOf("ja")?"ja":0===a.indexOf("ko")?"ko":0===a.indexOf("de")?"de":0===a.indexOf("fr")?"fr":"zhcn"}function b(a){return a[c()]||a.zhcn}function h(){return b(k)}function g(){return b(A)}function y(){return b(S)}function _(){var a,c={};for(a in B)B.hasOwnProperty(a)&&(c[a]=1);var b="undefined"!=typeof ECHAT&&ECHAT.LANG?ECHAT.LANG:{};return b.imageMsg&&(c[b.imageMsg]=1),b.fileMsg&&(c[b.fileMsg]=1),b.customMsg&&(c[b.customMsg]=1),b.newMsg&&(c[b.newMsg]=1),c}function v(a){if(null==a||""===a)return!0;var c=String(a),b=c.replace(/<img[^>]*img-emo[^>]*>/gi,"");if(/<[^>]+>/i.test(b))return!0;var h=c.replace(/<[^>]+>/g,"").replace(/^\s+|\s+$/g,"");if(!h)return!/img-emo/i.test(c)&&!/\[#[a-z0-9A-Z]+(_[a-z0-9A-Z]+)*#\]/.test(c);var g=_();return!!g[h]}function w(a){if(null==a||""===a)return h();var c=String(a);return v(c)?h():(c=c.replace(/<img[^>]*img-emo[^>]*>/gi,"[face]"),c=c.replace(/\[#[a-z0-9A-Z]+(_[a-z0-9A-Z]+)*#\]/g,"[face]"),c=c.replace(/\ud83c[\udf00-\udfff]|\ud83d[\udc00-\ude4f]|\ud83d[\ude80-\udeff]/g,"[face]"),c=c.replace(/<[^>]+>/g,""),c=c.replace(/^\s+|\s+$/g,""),!c||v(c)?h():(c.length>30&&(c=c.substring(0,30)),c))}function N(){return[".echat_notify_card{background:#ffffff75;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);padding:25px 30px;min-height:142px;border-radius:8px;box-sizing:border-box;box-shadow:0 8px 50px rgba(0,0,0,0.15);font-family:sans-serif;font-size:16px;color:#000;position:relative;cursor:pointer;transition:all 0.3s ease,transform 0.3s ease,opacity 0.3s ease;}",".echat_notify_title{font-weight:bold;margin-bottom:12px;display:flex;align-items:center;color:#000;min-width:0;padding-right:18px;}",".echat_notify_avatar{flex:0 0 32px;width:32px;height:32px;border-radius:50%;object-fit:cover;}",".echat_notify_name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#000;font-weight:bold;}",".echat_notify_avatar+.echat_notify_name{margin-left:12px;}",".echat_notify_desc{font-size:14px;color:#333;display:-webkit-box;-webkit-line-clamp:3;line-height:24px;-webkit-box-orient:vertical;overflow:hidden;text-overflow:ellipsis;word-break:break-all;margin:0;white-space:normal;font-family:sans-serif;background:transparent;border:0;padding:0;}",".echat_bubble_closepopup{position:absolute;top:6px;right:10px;cursor:pointer;font-size:22px;line-height:1;color:#333;z-index:2;-webkit-user-select:none;user-select:none;}",".echat_bubble_scroll.echat_notify_card{width:100%;opacity:0;}",".echat_bubble_scroll.echat_notify_card.echat-notify-in-left{transform:translateX(-100%);opacity:0;}",".echat_bubble_scroll.echat_notify_card.echat-notify-in-right{transform:translateX(100%);opacity:0;}",".echat_bubble_scroll.echat_notify_card.echat-notify-in-left.active,.echat_bubble_scroll.echat_notify_card.echat-notify-in-right.active{transform:translateX(0);opacity:1;}",".echat_bubble_scroll.echat_notify_card.echat-notify-out-left{transform:translateX(-100%);opacity:0;}",".echat_bubble_scroll.echat_notify_card.echat-notify-out-right{transform:translateX(100%);opacity:0;}",".echat_bubble_mobileli.echat-notify-out-mobile{transform:translateY(-100%);opacity:0;}"].join("")}function T(a){if(tipNum=a,H){z.MobileHandleTrue(Number(a)),localStorage.newMsg=Number(a);var c=document.getElementsByClassName("rr_mes_num_tip");c=new Array(c),c.map("open"==ECHAT.getMiniStatus()?function(a){a[0].style.display="none"}:a?function(c){c[0].style.display="block",c[0].innerHTML=maxTipNum>=a?a:maxTipNum+"+"}:function(a){a[0].style.display="none"})}else{z.HandleTrue(Number(a)),localStorage.newMsg=Number(a);var c=document.getElementsByClassName("rr_mes_num_tip");c=new Array(c),c.map("open"==ECHAT.getMiniStatus()?function(a){a[0].style.display="none"}:a?function(c){c[0].style.display="block",c[0].innerHTML=maxTipNum>=a?a:maxTipNum+"+"}:function(a){a[0].style.display="none"})}}var M=0,C={bubbleColor:"#444",bubbleMinWidth:"250px",bubbleMaxWidth:"250px",bubbleBackground:"#fff",bubbleRadius:"5px",bubbleLineCount:1,timeOut:4e3,bubbleFlowDom:"rr_entry_btn",agentImgShow:!0,mobileparams:{color:"#323232",background:"#fff",timeOut:4e3,position:"top",showNum:1,transition:"1",agentImgShow:!0}};if("object"==typeof EchatMsgBubbleTipPluginParams)for(var p in EchatMsgBubbleTipPluginParams)C[p]=EchatMsgBubbleTipPluginParams[p];a.prototype.CreateDom=function(a,c,b){c=c||{},b=b||"";var h=document.createElement(a);for(var i in c)h[i]=c[i];return""!==b&&(h.style.cssText=b),h},a.prototype.Append=function(a,c){a.appendChild(c)},a.prototype.getDomById=function(a){return document.getElementById(a)},a.prototype.HandleTrue=function(a){var c=this;0>a?(c.Bool=!1,c.hideWarm()):(this.getinitStyle(),c.Bool=!0)},a.prototype.getvalue=function(a){return a.indexOf("px")?Number(a.split("px")[0]):void 0},a.prototype.hasProperty=function(a){return"undefined"!=typeof a?!0:!1};var k={zhcn:"您有新的消息",zhtw:"您有新的訊息",enus:"You have a new message",ja:"新しいメッセージがあります",ko:"새 메시지가 있습니다",de:"Sie haben eine neue Nachricht",fr:"Vous avez un nouveau message"},A={zhcn:"系统消息",zhtw:"系統消息",enus:"System message",ja:"システムメッセージ",ko:"시스템 메시지",de:"Systemnachricht",fr:"Message système"},S={zhcn:"客服",zhtw:"客服",enus:"Agent",ja:"サポート",ko:"상담원",de:"Support",fr:"Assistance"},B={"[file]":1,"[image]":1,"[图片]":1,"[圖片]":1,"[文件]":1,"[图文消息]":1,"[圖文消息]":1,"[链接]":1,"[連結]":1,"[画像]":1,"[ファイル]":1,"[メッセージ]":1,"[그림]":1,"[파일]":1,"[도문 소식]":1,"[Bild]":1,"[Datei]":1,"[Graphische Nachricht]":1,"[photo]":1,"[Documentation]":1,"[Message graphique]":1,"[New Message]":1};a.prototype.MesHandle=function(a){var c=this;switch(a.eventAction){case"chatStaffInfo":var b=JSON.parse(a.eventLabel);c.hearImg=b.staffHead||"https://www.echatsoft.com/res/imgs/staff.png",c.nickName=b.staffNickName;break;case"newSysMsg":if(!c.Bool)return!1;c.addSysMes(a);break;case"newMsg":if(!c.Bool||""==a.eventLabel)return!1;var b=a.staffInfo;c.hearImg=b.staffHead||c.hearImg||"https://www.echatsoft.com/res/imgs/staff.png",c.nickName=b.staffNickName||c.nickName||y(),c.getinitStyle(),c.addContent(a)}},a.prototype.addSysMes=function(a){var c=this,b=c.CreateDom("li",{className:"sys echat_bubbleli"});c.uldom.innerHTML="",c.buildNotifyBody(b,g(),w(a.eventLabel),""),c.Append(c.uldom,b),c.showWarm(c.timeOut)},a.prototype.addContent=function(a){var c=this;c.showMsgTipForPC(c.nickName,w(a.eventLabel),c.hearImg,c.timeOut)},a.prototype.buildNotifyBody=function(a,c,b,h){var g=this;if(c||h){var y=g.CreateDom("div",{className:"echat_notify_title"});h&&g.Append(y,g.CreateDom("img",{className:"echat_notify_avatar",src:h,alt:""})),c&&g.Append(y,g.CreateDom("span",{className:"echat_notify_name",innerText:c})),g.Append(a,y)}g.Append(a,g.CreateDom("div",{className:"echat_notify_desc",innerText:b||""}))},a.prototype.bindNotifyClose=function(a,c){var b=this,h=b.CreateDom("span",{className:"echat_bubble_closepopup",innerText:"×"});return h.onclick=function(a){a&&a.stopPropagation&&a.stopPropagation(),"function"==typeof c&&c()},b.Append(a,h),h},a.prototype.dismissMobileCard=function(a){var c=this;a&&"1"!==a.getAttribute("data-closing")&&(a.setAttribute("data-closing","1"),a.className+=" echat-notify-out-mobile",setTimeout(function(){a.parentNode&&a.parentNode.removeChild(a),c.uldom&&!c.uldom.childNodes.length&&c.hideMobileWarm()},300))},a.prototype.attachMobileNotify=function(a,c,b){var h=this,g=h.CreateDom("li",{className:"echat_bubble_mobileli echat_notify_card"});return h.buildNotifyBody(g,a,c,b||""),h.bindNotifyClose(g,function(){h.dismissMobileCard(g)}),g},a.prototype.bubbleMotionClass=function(){return"right"===this.params.scrollderection?"echat-notify-in-right":"echat-notify-in-left"},a.prototype.applyBubblePosition=function(){var p=this.params,a=this.contentdom.style;a.display="block",a.position="fixed",a.zIndex="99999",a.width=(p.bubbleWidth||350)+"px",a.height="auto",a.maxWidth="none",a.minWidth="0",a.left=null!=p.bubbleleft?p.bubbleleft:"auto",a.right=null!=p.bubbleright?p.bubbleright:"auto",a.top=null!=p.bubbletop?p.bubbletop:"auto",a.bottom=null!=p.bubblebottom?p.bubblebottom:"auto"},a.prototype.playBubbleIn=function(){var a=this,c=a.scrolldom,b=a.bubbleMotionClass();a.motionToken=(a.motionToken||0)+1;var h=a.motionToken;c.style.transition="none",c.className="echat_bubble_scroll echat_notify_card "+b,void c.offsetWidth,c.style.transition="",setTimeout(function(){h===a.motionToken&&a.tipVisible&&(c.className="echat_bubble_scroll echat_notify_card "+b+" active")},10)},a.prototype.playBubbleOut=function(){var a=this,c=a.scrolldom;if(c){a.motionToken=(a.motionToken||0)+1;var b=a.bubbleMotionClass().replace("echat-notify-in-","echat-notify-out-");c.style.transition="",c.className="echat_bubble_scroll echat_notify_card "+b,null!=a.hideTimer&&clearTimeout(a.hideTimer),a.hideTimer=setTimeout(function(){a.hideTimer=null,!a.tipVisible&&a.contentdom&&(a.contentdom.style.display="none")},300)}},a.prototype.armBubbleTimer=function(){var a=this;null!=a.setTime&&(clearTimeout(a.setTime),a.setTime=null),a.tipVisible&&a.currentTimeout&&(a.setTime=setTimeout(function(){a.setTime=null,a.hideWarm()},a.currentTimeout))},a.prototype.hideWarm=function(){var a=this;null!=a.setTime&&(clearTimeout(a.setTime),a.setTime=null),a.open=!1,a.initStyle(function(){})},a.prototype.showWarm=function(a){var c=this;return c.getinitStyle(),c.hasPositionDom?((null==a||""===a)&&(a=c.params.timeOut),c.currentTimeout=Number(a),isNaN(c.currentTimeout)&&(c.currentTimeout=0),c.open=!0,c.initStyle(function(){}),void c.armBubbleTimer()):!1},a.prototype.getBound=function(a){var c=this.getHandW(),b={x:0,y:0},h=a.getBoundingClientRect(),g={x:"",y:""};return b.x=h.width/2+h.left,b.y=h.height/2+h.top,g.x=b.x>c.W/2?"right":"left",g.y="top",g},a.prototype.getHandW=function(){var a={};return a.H=document.documentElement.clientHeight,a.W=document.documentElement.clientWidth,a},a.prototype.init=function(){var a=this;a.contentdom=a.CreateDom("div",{id:"echat_bubble_content",className:"echat_bubble_content"}),a.scrolldom=a.CreateDom("div",{id:"echat_bubble_scroll",className:"echat_bubble_scroll"}),a.uldom=a.CreateDom("ul",{id:"echat_bubble_contentul",className:"echat_bubbleul"}),a.triangle=a.CreateDom("div",{className:"echat_bubble_triangle"}),a.closepopup=a.CreateDom("span",{className:"echat_bubble_closepopup",innerText:"×"}),a.Append(document.body,a.contentdom),a.Append(a.contentdom,a.scrolldom),a.Append(a.scrolldom,a.uldom),a.Append(a.scrolldom,a.triangle),a.Append(a.scrolldom,a.closepopup),a.closepopup.onclick=function(c){c&&c.stopPropagation&&c.stopPropagation(),a.hideWarm()},a.scrolldom.onmouseenter=function(){a.tipVisible&&null!=a.setTime&&(clearTimeout(a.setTime),a.setTime=null)},a.scrolldom.onmouseleave=function(){a.tipVisible&&a.armBubbleTimer()},a.scrolldom.onclick=function(c){c&&c.stopPropagation&&c.stopPropagation(),a.hideWarm(),window.EchatRouteEntrance&&"function"==typeof window.EchatRouteEntrance.open&&window.EchatRouteEntrance.open()},a.addCssStyle(),a._onResize=function(){if(a.tipVisible&&a.contentdom&&(a.getinitStyle(),a.hasPositionDom)){a.applyBubblePosition();var c=a.scrolldom;c&&-1!==c.className.indexOf("active")&&(c.className="echat_bubble_scroll echat_notify_card "+a.bubbleMotionClass()+" active")}},window.addEventListener("resize",a._onResize)},a.prototype.resolveBubbleAnchor=function(){var p=this.params,a=null==p.bubbleFlowDom?null:this.getDomById(p.bubbleFlowDom),c=this.getDomById("ECHAT_icon");return a?(this.level=0,a):c?(this.level=1,c):null},a.prototype.measureBubbleHeight=function(a){var c=this.contentdom,b=this.scrolldom;if(!c||!b)return 142;-1===b.className.indexOf("echat_notify_card")&&(b.className="echat_bubble_scroll echat_notify_card");var h="none"===window.getComputedStyle(c).display;c.style.width=a+"px",h&&(c.style.display="block",c.style.visibility="hidden",c.style.position="fixed",c.style.left="0px",c.style.top="0px",c.style.right="auto",c.style.bottom="auto");var g=b.offsetHeight||c.offsetHeight||142;return h&&(c.style.visibility="",c.style.display="none"),g},a.prototype.placeBubbleNearAnchor=function(a){var c=this,p=c.params,b=16,h=10,g=12,y=10,_=c.getHandW(),v=_.W,w=_.H,N=a.getBoundingClientRect(),T=v-2*b;T>350&&(T=350),0>T&&(T=0);var C=c.measureBubbleHeight(T),k=N.left-h,A=v-N.right-g,S=T+b,B=N.left+N.width/2>v/2,H="left";if(H=B&&k>=S?"left":!B&&A>=S?"right":k>=A?"left":"right",p.bubbleWidth=T,p.scrollderection=H,"left"===H){var z=N.left-h-T;b>z?(p.bubbleleft=b+"px",p.bubbleright=null):(p.bubbleleft=null,p.bubbleright=v-N.left+h+"px")}else{var O=N.right+g;O+T>v-b&&(O=Math.max(b,v-b-T)),p.bubbleleft=O+"px",p.bubbleright=null}var D=N.top-y;if(b>D&&(D=b),D+C>w-b){var I=Math.max(b,w-N.bottom),E=w-I-C;b>E?(p.bubbletop=b+"px",p.bubblebottom=null,c.bottomtrue=!1,M=b):(p.bubbletop=null,p.bubblebottom=I+"px",c.bottomtrue=!0,M=E)}else p.bubbletop=D+"px",p.bubblebottom=null,c.bottomtrue=!1,M=D},a.prototype.getinitStyle=function(){var a=this.resolveBubbleAnchor();return a?(this.hasPositionDom=!0,void this.placeBubbleNearAnchor(a)):(this.hasPositionDom=!1,!1)},a.prototype.initStyle=function(a){var c=this,p=c.params;c.timeOut=Number(p.timeOut),c.agentImgtrue=p.agentImgShow,null!=c.hideTimer&&(clearTimeout(c.hideTimer),c.hideTimer=null),c.open?(c.tipVisible=!0,c.applyBubblePosition(),c.playBubbleIn()):(c.tipVisible=!1,c.playBubbleOut()),c.open=!1,a&&a("ok")},a.prototype.addCssStyle=function(){var a=this,c=".echat_bubble_scroll{position:relative;width:100%;}.echat_bubble_content{z-index:99999;position:fixed;width:350px;height:auto;display:none;overflow:visible;box-sizing:border-box;}.echat_bubble_triangle{display:none;}.echat_bubble_content .echat_bubbleul{cursor:pointer;margin:0;padding:0;height:auto;width:100%;list-style:none;-webkit-box-sizing:border-box;box-sizing:border-box;}.echat_bubble_content .echat_bubbleul .echat_bubbleli{list-style:none;margin:0;padding:0;}"+N(),b=a.CreateDom("style",{innerHTML:c});a.Append(document.body,b)},a.prototype.mobileInit=function(){var a,c,b,h=this;h.transitionStyle="",h.contentdom=h.CreateDom("div",{id:"echat_bubble_mobile",className:"echat_bubble_mobile"}),a=h.CreateDom("div",{className:"echat_bubble_mobile_title"}),c=h.CreateDom("span",{innerText:"消息中弨",className:"echat_mobile_title_span"}),b=h.CreateDom("span",{src:"//es.echatsoft.com/res/imgs/close.png",alt:"X",className:"echat_mobile_title_span"}),h.uldom=h.CreateDom("ul",{className:"echat_bubble_mobileul"}),h.Append(document.body,h.contentdom),h.Append(h.contentdom,a),h.Append(h.contentdom,h.uldom),b.onclick=function(){event.stopPropagation(),h.hideMobileWarm()},h.uldom.onclick=function(a){a&&a.stopPropagation&&a.stopPropagation(),h.hideMobileWarm(),window.EchatRouteEntrance&&"function"==typeof window.EchatRouteEntrance.open&&window.EchatRouteEntrance.open()},h.addMobileStyle()},a.prototype.MobileHandle=function(a){var c=this;switch(a.eventAction){case"chatStaffInfo":var b=JSON.parse(a.eventLabel);c.hearImg=b.staffHead||"https://www.echatsoft.com/res/imgs/staff.png",c.nickName=b.staffNickName;break;case"newSysMsg":if(!c.Bool)return!1;c.addMobileSysMes(a);break;case"newMsg":if(!c.Bool||""==a.eventLabel)return!1;var b=a.staffInfo;c.hearImg=c.hearImg||b.staffHead||"https://www.echatsoft.com/res/imgs/staff.png",c.nickName=c.nickName||b.staffNickName||y(),c.addMobileContent(a)}},a.prototype.initMobileStyle=function(a){var c=this,p=c.params.mobileparams,b=c.uldom.offsetHeight||80*c.params.showNum;c.agentImgtrue=p.agentImgShow,c.contentdom.style[p.position]="-"+b+"px",c.contentdom.style.height="auto",a&&a("ok")},a.prototype.MobileHandleTrue=function(a){var c=this;0==a?(c.Bool=!1,c.hideMobileWarm()):c.Bool=!0},a.prototype.newMesDerection=function(a,c,b){var h=this,p=h.params.mobileparams;switch(p.position){case"top":var g=a.firstChild;if(null!=g?a.insertBefore(c,g):h.Append(a,c),c.style["z-index"]=9999+a.childNodes.length,a.childNodes.length>p.showNum&&Boolean(p.showNum)&&a.removeChild(a.childNodes[p.showNum-1]),0!=p.timeOut)for(var i=0;i<a.childNodes.length;i++)h.oneByOneHide(i,c);break;case"bottom":if(h.Append(a,c),a.childNodes.length>p.showNum&&Boolean(p.showNum)&&a.removeChild(a.childNodes[0]),0!=p.timeOut)for(var i=0;i<a.childNodes.length;i++)h.oneByOneHide(i,c)}b&&b("ok")},a.prototype.oneByOneHide=function(i,a){var c=this,b=0,p=c.params.mobileparams,h=c.uldom;"object"!=typeof c.timeOutArr[i]&&(c.timeOutArr[i]={t0:null,t1:null}),"number"!=typeof c.timeOutArr[i].t0&&(c.timeOutArr[i].t1=null,c.timeOutArr[i].t0=setTimeout(function(){clearTimeout(c.timeOutArr[i].t0),c.timeOutArr[i].t0=null,a.style.top="top"==p.position?-a.offsetHeight+"px":a.offsetHeight+"px",0==i&&(b=c.contentdom.style.height),c.timeOutArr[i].t1=setTimeout(function(){return 0==h.childNodes.length?(c.contentdom.style.height="0px",!1):(clearTimeout(c.timeOutArr[i].t1),c.timeOutArr[i].t1=null,void("top"==p.position?(h.removeChild(h.childNodes[h.childNodes.length-1]),c.contentdom.style.height=c.contentdom.offsetHeight-a.offsetHeight-b+"px"):h.removeChild(h.firstChild)))},Number(p.transition))},Number(p.timeOut)))},a.prototype.addMobileSysMes=function(a){var c=this,b=c.attachMobileNotify(g(),w(a.eventLabel),"");c.newMesDerection(c.uldom,b,function(){c.showMobileWarm(b)})},a.prototype.addMobileContent=function(a){var c=this;c.showMsgTipForMobile(c.nickName,w(a.eventLabel),c.hearImg)},a.prototype.addMobileStyle=function(){var a=this,c=".echat_bubble_mobile{overflow:visible;z-index:99999;position:fixed;left:0;width:100%;height:auto;pointer-events:none;transition:top 0.3s ease,bottom 0.3s ease;}.echat_bubble_mobile .echat_bubble_mobile_title{display:none;}.echat_bubble_mobile .echat_bubble_mobileul{padding:0;margin:0;list-style:none;pointer-events:none;}.echat_bubble_mobile .echat_bubble_mobileli{position:relative;top:0;width:90%;margin:5% 5% 0;list-style:none;pointer-events:auto;}"+N(),b=a.CreateDom("style",{innerHTML:c});a.Append(document.body,b)},a.prototype.showMsgTipForPC=function(a,c,b,h){var g=this,y="";g.agentImgtrue=g.params.agentImgShow,c=c.replace(/<[^>]+>/g,""),g.agentImgtrue&&(y=b||"https://www.echatsoft.com/res/imgs/staff.png");var _=g.CreateDom("li",{className:"you echat_bubbleli"});g.uldom.innerHTML="",g.buildNotifyBody(_,a||"",c,y),g.Append(g.uldom,_),g.showWarm(h)},a.prototype.showMsgTipForMobile=function(a,c,b){var h=this,g="";h.agentImgtrue=h.params.mobileparams.agentImgShow,c=c.replace(/<[^>]+>/g,""),h.agentImgtrue&&(g=b||"https://www.echatsoft.com/res/imgs/staff.png");var y=h.attachMobileNotify(a||"",c,g);h.newMesDerection(h.uldom,y,function(){h.showMobileWarm()})},a.prototype.showMsgTip=function(a,c,b,h){H?this.showMsgTipForMobile(a,c,b,h):this.showMsgTipForPC(a,c,b,h)},a.prototype.showMobileWarm=function(){var a=this,p=a.params.mobileparams;a.open=!0,this.initMobileStyle(function(r){"ok"==r&&(void a.contentdom.offsetHeight,setTimeout(function(){a.open&&(a.contentdom.style[p.position]="0px")},10))})},a.prototype.hideMobileWarm=function(){this.open=!1,this.initMobileStyle(function(){})};var H="ontouchstart"in window,z=new a;return _echat("on",{ready:function(){H||z.getinitStyle()},newMsg:T,newEvent:function(a){if(H)z.MobileHandle(a);else{var c="open"==ECHAT.getMiniStatus();c?c&&"chatStaffInfo"==a.eventAction&&z.MesHandle(a):z.MesHandle(a)}a.eventAction}}),window.echatMsgTips=z,z};
  'use strict'

function ServiceGuide (props) {
  var _this3 = this

  var type = props.type,
    config = props.config,
    callback = props.callback,
    onChange = props.onChange,
    isMobile = props.isMobile,
    newSDK = props.newSDK,
    container = props.container,
    backText = props.backText || '返回'

  /**
   * 初始化
   * @param {string} type 初始化组件类型. 1:大窗口 | 2:小浮窗 | 3:h5或sdk
   * @param {Object} config 初始化组件配置数据.
   * @param {function} callback 初始化组件选择入口后的回调.
   * @param {function} onChange 初始化组件组件状态修改事件. ture | false
   */

  this.id = new Date().getTime()
  this.type = type || '2'
  this.config = config || data
  this.callback = callback || function () { }
  this.onChange = onChange || function () { }
  this.open = false // 组件状态
  this.position = ['', ''] // 组件定位
  this.positionNum = [0, 0] // 组件定位
  this.list = []
  this.level = 1
  this.tip = ''
  /** 实例方法 */
  this.init = init
  this.show = show
  this.hide = hide
  this.getStatus = getStatus

  function getByCls (clsName) {
    return document.getElementsByClassName(clsName)
  }
  function createElem (tag) {
    return document.createElement(tag)
  }
  /** 初始化 创建元素 */
  function init () {
    var _this2 = this
     if(!this.config.routeEntranceMulti){
      return 
    }
    // console.log('start init')
    // 1、生成css文件
    var link = createElem('link')
    link.rel = 'stylesheet'
    link.type = 'text/css'
    // 设置CSS文件的路径
    link.href = _evp_sgp + '/chatEntrance.css'
    // link.href = (newSDK ? '..' : '/visitor') + '/plugin/chatEntrance.css'
    document.head.appendChild(link)

    var guide = getByCls('rr_guide_' + this.id)[0]
    if (guide) {
      guide.remove()
    }

    var body = container || document.getElementsByTagName('body')[0]

    // 1、生成入口菜单样式
    var guideMenuBox = createElem('div')
    guideMenuBox.classList.add('rr_guide_menu_box')
    guideMenuBox.classList.add('rr_guide_' + this.id)
    if(window.parent != window){
      guideMenuBox.classList.add("rr_guide_mini");
    }
    guideMenuBox.classList.add('rr_guide_menu_box_close')
    guideMenuBox.classList.remove('rr_guide_menu_box_open')
    guideMenuBox.style.visibility = 'hidden'

    // 生成非SDK移动端关闭按钮
    var h5Title = createElem('div')
    var h5TitleBack = createElem('img')
    h5Title.classList.add('rr_guide_h5_title')

    h5TitleBack.width = 22
    h5TitleBack.height = 22
    h5TitleBack.src = _evp_sgp + '/images/backClose.svg'
    h5Title.appendChild(h5TitleBack)
    if (this.type == 1) {
      // 大窗口 居中
      guideMenuBox.classList.remove('rr_guide_menu_box_h5sdk')
      guideMenuBox.classList.add('rr_guide_menu_box_big')
      var rr_guide_menu_box_big_bg = getByCls('rr_guide_menu_box_big_bg')[0]
      var newBigBg = createElem('div')
      if (rr_guide_menu_box_big_bg) {
        rr_guide_menu_box_big_bg.remove()
      }
      newBigBg.classList.add('rr_guide_menu_box_big_bg')
      newBigBg.addEventListener('click', function () {
        _this2.hide()
        newBigBg.classList.remove('rr_guide_menu_box_big_bg_show')
      })
      body.appendChild(newBigBg)
    } else if (this.type == 3) {
      // h5 和 sdk 全屏
      guideMenuBox.classList.remove('rr_guide_menu_box_big')
      guideMenuBox.classList.add('rr_guide_menu_box_h5sdk')
    }



    guideMenuBox.style.width = 'auto'
    guideMenuBox.style.maxWidth =
      'calc(100% - ' +
      this.config.routeEntranceMulti.routeEntranceIcon.positionLevel +
      ' px)'

    // guideMenuBox.style.width =
    //   this.config.routeEntranceMulti.routeEntranceIcon.windowWidth + 'px'
    // guideMenuBox.style.height = `fit-content`
    // guideMenuBox.style.maxHeight = `${this.config.routeEntranceMulti.routeEntranceIcon.windowHeight}px`
    this.position = this.config.routeEntranceMulti.routeEntranceIcon.position.split(
      '-'
    )
    this.positionNum[0] = this.config.routeEntranceMulti.routeEntranceIcon.positionLevel
    this.positionNum[1] = this.config.routeEntranceMulti.routeEntranceIcon.positionVertical

    guideMenuBox.style[this.position[0]] = this.positionNum[0] + 'px'
    guideMenuBox.style[this.position[1]] = this.positionNum[1] * 1 + 70 + 'px'

    // 2、生成入口菜单内容标题
    var guideMenuTitle = createElem('div')
    guideMenuTitle.classList.add('rr_guide_menu_title')
    this.tip = (this.config.routeEntranceMulti.routeEntrancePage || {}).pageTips || "";
    guideMenuTitle.innerHTML = this.tip
    guideMenuBox.appendChild(guideMenuTitle)

    if (this.type == 3 && typeof window.ECHAT != 'undefined') {
      h5Title.addEventListener('click', function () {
        // 调用entryBtn.hide()
        try {
          entryBtn.hide()
        } catch (e) {
          console.error(e)
        }
      })
      guideMenuBox.appendChild(h5Title)
      guideMenuTitle.style.position = 'relative'
      guideMenuTitle.style.maxWidth = '100%'
      guideMenuTitle.style.left = '0'
    }


    // 3、生产入口菜单内容列表
    var guideMenuList = createElem('div')
    guideMenuList.classList.add('rr_guide_menu_list')

    this.list = this.config.routeEntranceMulti.routeEntranceConfig.items || []
    guideMenuBox.appendChild(guideMenuList)

    body.appendChild(guideMenuBox)

    setTimeout(() => {
      // document.getElementsByClassName('rr_guide_menu_list')[0].style.marginTop = '18px'
      document.getElementsByClassName('rr_guide_menu_list')[0].style.marginTop = guideMenuTitle.clientHeight + 16 + 'px'
    }, 200)

    // document.getElementsByClassName('rr_guide_menu_list')[0].style.marginTop = guideMenuTitle.scrollHeight + 'px'


    // end、渲染菜单列表
    renderMenu(this.list)
    return guideMenuBox
  }

  /** 显示咨询入口菜单 */
  function show () {
    this.open = true
    // // 重置菜单数据
    _this3.level = 1
    renderMenu(this.list)
    this.onChange(this.open)
    var rr_guide_menu_box = getByCls('rr_guide_' + this.id)[0]
    if (rr_guide_menu_box) {
      // rr_guide_menu_box.style.height = 'fit-content'
      // rr_guide_menu_box.style.opacity = 1
      // rr_guide_menu_box.style.visibility = 'visible'
      // rr_guide_menu_box.style.padding = '40px 24px'
      // rr_guide_menu_box.style.maxHeight = 'fit-content'
      rr_guide_menu_box.classList.remove('rr_guide_menu_box_close')
      rr_guide_menu_box.classList.add('rr_guide_menu_box_open')
    }

    var rr_guide_menu_box_big_bg = getByCls('rr_guide_menu_box_big_bg')[0]
    if (rr_guide_menu_box_big_bg) {
      rr_guide_menu_box_big_bg.classList.add('rr_guide_menu_box_big_bg_show')
    }
  }

  /** 隐藏咨询入口菜单 */
  function hide () {
    this.open = false
    this.onChange(this.open)
    var rr_guide_menu_box = getByCls('rr_guide_' + this.id)[0]
    if (rr_guide_menu_box) {
      // rr_guide_menu_box.style.height = '0'
      // rr_guide_menu_box.style.opacity = 0
      // rr_guide_menu_box.style.visibility = 'hidden'
      // rr_guide_menu_box.style.maxHeight = '0'
      // rr_guide_menu_box.style.padding = '0 24px'
      rr_guide_menu_box.classList.remove('rr_guide_menu_box_open')
      rr_guide_menu_box.classList.add('rr_guide_menu_box_close')
    }
  }

  /** 获取组件状态开启/关闭 */
  function getStatus () {
    return this.open
  }

  var renderMenu = function renderMenu (list) {
    var menus = getByCls('rr_guide_menu_list')[0]
    var rr_guide_menu_box = getByCls('rr_guide_menu_box')[0]
    var rr_h5_back_btn = getByCls('rr_h5_back_btn')[0]
    if (rr_h5_back_btn) {
      rr_h5_back_btn.remove()
    }

    menus.innerHTML = ''

    if (list && list.length) {
      list.forEach(function (item) {
        var newMenuBox = createElem('div')
        var newMenu = createElem('div')
        var newItemTitleBox = createElem('div')
        var newItemTitle = createElem('div')
        var newItemImgBox = createElem('div')
        var newItemBg = createElem('div')
        var newItemImg = createElem('img')
        var newItemIcon = createElem('img')

        newMenuBox.style.display = 'flex'
        newMenuBox.style.flexDirection = 'column'

        newMenu.classList.add('rr_guide_menu_item')

        newItemTitleBox.classList.add('rr_guide_menu_item_title')
        newItemTitle.innerHTML = item.name
        newItemTitleBox.appendChild(newItemTitle)

        newItemImgBox.classList.add('rr_guide_menu_item_imgBox')
        newItemImgBox.style.overflow = 'hidden'
        // if (!!item.iconGradientColor) {
        //   newItemImgBox.style.background = `linear-gradient(135deg, ${item.iconColor} 100%, ${item.iconGradientColor} 0%)`
        // }

        newItemBg.classList.add('rr_guide_menu_bg')
        if (!!item.iconGradientColor) {
          newItemBg.style.background = `linear-gradient(135deg, ${item.iconColor} 0%, ${item.iconGradientColor} 100%)`
        } else {
          newItemBg.style.background = item.iconColor
        }
        var opt = _this3.position[0] == 'right' ? '' : '-';
        var bgPosition = 'calc(' + opt + '100% ' + opt + ' 24px)';
        newItemBg.style.transform = 'translateX(' + bgPosition + ')'
        // 控制背景色动画方向

        newItemImg.style.overflow = 'hidden'
        newItemImg.style.width = '100%'
        newItemImg.style.height = '100%'
        newItemImg.src = item.iconUrl || ''

        // newItemIcon.classList.add('rr_guide_menu_item_icon')
        newItemIcon.width = '24'
        newItemIcon.src = _evp_sgp + '/images/right.svg'
        // newItemIcon.src = (newSDK ? '..' : '/visitor') + '/plugin/img/right.svg'
        newItemIcon.style.marginLeft = '12px'

        if (item.iconUrl) {
          newItemImgBox.appendChild(newItemImg)
        }

        if (type != 3) {
          newItemImgBox.appendChild(newItemBg)
        }

        newMenu.appendChild(newItemImgBox)
        newMenu.appendChild(newItemTitleBox)
        if (type == 2 && _this3.position[0] == 'right') {
          newMenu.classList.add('rr_guide_menu_item_right')
        }

        if (item.items && item.items.length) {
          newMenu.appendChild(newItemIcon)
        } else {
          newItemTitleBox.style.maxWidth = `calc(100% - 52px)`
        }

        newMenuBox.addEventListener('click', function () {
          if (item.items && item.items.length) {
            // 渲染二级路由菜单
            _this3.level += 1
            renderMenu(item.items)
          } else {
            // 触发入口进入事件
            entryEvent(item)
          }
        })
        newMenuBox.appendChild(newMenu)
        menus.appendChild(newMenuBox)
      })
    }

    var _this = _this3
    if (_this3.level > 1) {
      // if (_this.type == 3) {
      //   // h5 + sdk移动端
      //   let backBtnBox = createElem('div')
      //   backBtnBox.classList.add('rr_h5_back_btn')

      //   let backBtn = createElem('img')
      //   backBtn.width = 24
      //   backBtn.src = _evp_sgp + '/images/left.svg'

      //   backBtnBox.appendChild(backBtn)
      //   backBtnBox.addEventListener('click', () => {
      //     _this.level = 1
      //     renderMenu(_this.list)
      //   })
      //   rr_guide_menu_box.appendChild(backBtnBox)
      // } else {
      var title = getByCls('rr_guide_menu_title')[0]
      title.innerHTML = ''
      var backIconBox = createElem('div')
      var backTitle = createElem('div')
      backIconBox.classList.add('rr_guide_menu_tip_back')
      backTitle.innerHTML = _this3.tip
      backIconBox.addEventListener('click', function (e) {
        _this.level = 1
        renderMenu(_this.list)
        e.stopPropagation()
      })
      if (isMobile || _this.type == 3) {
        title.classList.add('rr_no_headback')
        backIconBox.classList.add('rr_guide_menu_tip_back_sdk')
        var backIcon = createElem('img')
        backIcon.src = _evp_sgp + '/images/arrow_long_left.svg'
        backIconBox.appendChild(backIcon)
        menus.appendChild(backIconBox)
      } else {
        var backIcon = createElem('img')
        backIcon.width = 24
        // backIcon.src = (newSDK ? '..' : '/visitor') + '/plugin/img/left.svg'
        backIcon.src = _evp_sgp + '/images/left.svg'
        backIconBox.appendChild(backIcon)
        title.appendChild(backIconBox)
      }
      if (_this.type == 3 && typeof window.ECHAT != 'undefined') {
        title.style.position = 'relative'
        title.style.left = '0'
      }
      title.appendChild(backTitle)
      // }
    } else {
      var _title = getByCls('rr_guide_menu_title')[0]
      if (isMobile || _this.type == 3) {
        _title.classList.add('rr_no_headback')
      }
       _title.innerHTML = ''
      var backTitle = createElem('div')
      var backIconBox = createElem('div')
      backTitle.innerHTML = _this3.tip
      backIconBox.classList.add('rr_guide_menu_tip_back')
      _title.appendChild(backIconBox)
      _title.appendChild(backTitle)
      // _title.innerHTML = _this3.tip
    }
  }

  var entryEvent = function entryEvent (item) {
    _this3.callback(item)
  }
}
;
  function ServiceEntryBtn(props, bindIdList, type = '2') {
  var _this = this
  /**
   * 初始化
   * @param {boolean} entryOpen 咨询入口按钮展开收起状态
   * @param {boolean} isEntryServer 是否服务中（机器人、对话、留言、工单）状态
   * @param {Object} entryConfig 入口配置.
   * @param {string[]} entryConfig.postion 咨询入口位置方向定位参数
   * @param {string[]} entryConfig.positionNum 咨询入口位置数值定位参数
   * @param {Object} entryConfig.btnIcon 咨询入口按钮图标信息
   * @param {Object} entryConfig.initEchatOptions 咨询入口按初始化echat参数配置（initParams）
   */
  this.entryOpen = false
  this.isEntryServer = false
  this.id = new Date().getTime()
  this.isOtherServer = false
  if (!props.routeEntranceMulti) {
    return
  }
  this.entryConfig = {
    show:
      props.routeEntranceMulti.routeEntranceIcon.iconEnable == 1 ? true : false,
    position: props.routeEntranceMulti.routeEntranceIcon.position.split(
      '-'
    ) || ['right', 'bottom'],
    positionNum: [
      props.routeEntranceMulti.routeEntranceIcon.positionLevel,
      props.routeEntranceMulti.routeEntranceIcon.positionVertical,
    ] || [30, 30],
    btnIcon: {
      open: props.routeEntranceMulti.routeEntranceIcon.iconUrl || '',
      close: _evp_sgp + '/images/close.svg' || '',
      color: props.routeEntranceMulti.routeEntranceIcon.iconColor || '#000000',
      width: 56,
      height: 56,
    },
    initEchatOptions: {
      // lan: props.lan || 'zh-CN',
      pcMiniWinParam: {
        width: props.routeEntranceMulti.routeEntranceIcon.windowWidth * 1,
        height: props.routeEntranceMulti.routeEntranceIcon.windowHeight * 1,
        right: 0,
        bottom:
          props.routeEntranceMulti.routeEntranceIcon.positionVertical * 1 +
          50 || 0,
      },
    },
    routeEntranceId: props.routeEntranceMulti.routeEntranceId || '',
  }
  if (props.lan && props.lan != 'default') {
    this.entryConfig.initEchatOptions.lan = props.lan || 'zh-CN'
  }
  this.bindIdList = bindIdList || []
  /** 实例方法  */
  this.init = init // 初始化加载服务导航咨询图标
  this.show = show // 打开咨询服务窗口
  this.hide = hide // 关闭咨询服务窗口
  this.getEntryOpen = getEntryOpen
  this.onChange = onChange
  this.onClick = onClick
  this.placeMiniWindow = placeMiniWindow
  this.markChatOpen = markChatOpen

  function createElement(html) {
    return document.createElement(html)
  }
  function selectEleByCls(className) {
    return document.getElementsByClassName(className)
  }
  function selectEleByTN(tagName) {
    return document.getElementsByTagName(tagName)
  }
  //  亮度颜色拾取器
  function getFontColor(backgroundColor) {
    // 将背景色转换为RGB格式
    const hex = backgroundColor.replace('#', '')
    const r = parseInt(hex.substring(0, 2), 16)
    const g = parseInt(hex.substring(2, 4), 16)
    const b = parseInt(hex.substring(4, 6), 16)

    // 计算背景色的亮度
    const luminance =
      (r / 255) * 0.2126 + (g / 255) * 0.7152 + (b / 255) * 0.0722

    // 计算对比度
    const calculateContrast = (color1, color2) => {
      const rgb1 = color1.match(/\w\w/g).map((hex) => parseInt(hex, 16))
      const rgb2 = color2.match(/\w\w/g).map((hex) => parseInt(hex, 16))
      const luminance1 =
        (rgb1[0] / 255) * 0.2126 +
        (rgb1[1] / 255) * 0.7152 +
        (rgb1[2] / 255) * 0.0722
      const luminance2 =
        (rgb2[0] / 255) * 0.2126 +
        (rgb2[1] / 255) * 0.7152 +
        (rgb2[2] / 255) * 0.0722
      return (
        (Math.max(luminance1, luminance2) + 0.05) /
        (Math.min(luminance1, luminance2) + 0.05)
      )
    }

    // 根据背景色的亮度选择字体颜色，并确保对比度符合可读性标准（推荐对比度大于4.5:1）
    const colorBlack = '#000000'
    const colorWhite = '#FFFFFF'
    const contrastBlack = calculateContrast(colorBlack, backgroundColor)
    const contrastWhite = calculateContrast(colorWhite, backgroundColor)

    return contrastBlack > contrastWhite && contrastBlack > 4.5
      ? colorBlack
      : colorWhite
  }
  // 设置关闭图标
  function setSvgPath(path, element) {
    var xhr = new XMLHttpRequest()
    xhr.open('GET', path, true)
    xhr.withCredentials = false
    xhr.onload = function () {
      if (xhr.status >= 200 && xhr.status < 300) {
        // console.log('xhr.responseText', xhr.responseText)

        element.innerHTML = xhr.responseText
      }
    }
    xhr.send()
  }

  function getEntryOpen() {
    return _this.entryOpen
  }
  /* 初始化 */
  function init() {
    // 设置css样式
    var link = document.createElement('link')
    link.rel = 'stylesheet'
    link.type = 'text/css'
    // 设置CSS文件的路径
    link.href = _evp_sgp + `/rr_entryBtn.css`
    document.head.appendChild(link)

    // 咨询入口元素生成
    let entryBtn = createElement('div')
    entryBtn.id = `rr_entry_btn`
    entryBtn.classList.add('rr_entry_btn')
    // 字体颜色反转
    entryBtn.style.color = getFontColor(_this.entryConfig.btnIcon.color)
    // entryBtn.style.background = _this.entryConfig.btnIcon.color
    entryBtn.style.width = _this.entryConfig.btnIcon.width + 'px'
    entryBtn.style.height = _this.entryConfig.btnIcon.height + 'px'
    entryBtn.style[_this.entryConfig.position[0]] =
      _this.entryConfig.positionNum[0] + 'px'
    entryBtn.style[_this.entryConfig.position[1]] =
      _this.entryConfig.positionNum[1] + 'px'
    entryBtn.style.visibility = 'hidden'
    // entryBtn.style.overflow = 'hidden'
    // 修改为
    entryBtn.addEventListener('click', function (e) {
      // 添加拦截逻辑 - 新增代码
      if (!_this.entryOpen) {
        // console.log("entryBtn click。。。。。。。。。。。。")
        // 只在要打开导航时进行拦截，关闭导航不需要拦截
        if (typeof ECHAT.checkBeforeChatHook === 'function') {
          if (!ECHAT.checkBeforeChatHook('route-entrance-button')) {
            return false;
          }
        }
      }
      // open || close
      // 拦截检查现在在 onClick 内部进行
      var result = _this.onClick();
      // 如果返回 false，表示被拦截，不执行后续操作
      if (result === false) {
        e.preventDefault();
        return false;
      }
      // 阻止事件冒泡
      e.stopPropagation();
    });
    let entryImg = createElement('img')
    entryImg.classList.add('rr_entry_img')
    entryImg.classList.add('rr_entry_img_open')
    entryImg.src = _this.entryConfig.btnIcon.open
    entryImg.style.overflow = 'hidden';
    entryImg.style.borderRadius = '50%';
    if (entryImg.src) {
      entryBtn.appendChild(entryImg)
    }

    if (type == 3) {
      entryBtn.style.cursor = 'none'
    }
    let entryCloseImg = createElement('div')
    entryCloseImg.classList.add('rr_entry_img')
    entryCloseImg.classList.add('rr_entry_img_close')
    entryCloseImg.style.display = 'none'
    entryCloseImg.innerHTML =
      '<svg width="100%" height="100%" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M18.601 8.39897C18.269 8.06702 17.7309 8.06702 17.3989 8.39897L12 13.7979L6.60099 8.39897C6.26904 8.06702 5.73086 8.06702 5.39891 8.39897C5.06696 8.73091 5.06696 9.2691 5.39891 9.60105L11.3989 15.601C11.7309 15.933 12.269 15.933 12.601 15.601L18.601 9.60105C18.9329 9.2691 18.9329 8.73091 18.601 8.39897Z"></path></svg>'
    // setSvgPath(_evp_sgp + '/images/close.svg', entryCloseImg)
    entryBtn.appendChild(entryCloseImg)
    if (!_this.entryConfig.show) {
      entryBtn.style.opacity = 0
      entryBtn.style.visibility = 'hidden'
    }

    // 生成未读角标
    let entryBtnTip = document.createElement('div')
    entryBtnTip.className = 'rr_mes_num_tip'

    entryBtn.appendChild(entryBtnTip)

    let bodyElm = selectEleByTN('body')[0]
    bodyElm.appendChild(entryBtn)
  }

  function localUnread() {
    if (typeof ECHAT !== 'undefined' && typeof ECHAT.getUnReadMsgCount === 'function') {
      return parseInt(ECHAT.getUnReadMsgCount(), 10) || 0
    }
    return 0
  }
  function browseSocketOff() {
    try {
      if (window.EChatQuery && EChatQuery.cometd && typeof EChatQuery.cometd.getStatus === 'function') {
        return EChatQuery.cometd.getStatus() === 'disconnected'
      }
    } catch (e) {}
    return true
  }
  function getServerStatus(unreadCount) {
    // 是否处于服务中->打开customOpenChat携带参数
    // 不处于服务中且有未读消息->打开customOpenChat携带参数
    // 不处于服务中且无未读消息->打开entry的咨询入口

    // 1、不在对话服务中
    let flag1 = ECHAT.getChatStatus() != 0 && ECHAT.getChatStatus() != 4
    // 4、是留言或创建工单
    let flag2 = _this.isOtherServer
    // 3、有未读消息。未读数在浏览页上，不依赖气泡脚本闭包里的 tipNum
    if (typeof unreadCount !== 'number') {
      unreadCount = localUnread()
    }
    _this.unreadCount = unreadCount
    let flag3 = unreadCount > 0
    // 4、窗口已经被打开
    let flag4 = ECHAT.getMiniStatus() == 'open'

    _this.isEntryServer = flag1 || flag2 || flag3 || flag4
  }

  function onClick() {
    if (_this.entryOpen) {
      _this.hide()
    } else {
      _this.show()
    }
  }
  var openingEntry = false
  function show() {
    if (openingEntry) return
    // 处理btn图标信息
    _this.entryOpen = true
    let btn = document.getElementById('rr_entry_btn')
    let img1 = document.getElementsByClassName('rr_entry_img_open')[0]
    let img2 = document.getElementsByClassName('rr_entry_img_close')[0]
    img1.style.display = 'none'
    img2.style.display = 'block'
    btn.style.background = _this.entryConfig.btnIcon.color || 'transparent'
    function openNow(count) {
      openingEntry = false
      getServerStatus(count)
      openEntryByStatus()
    }
    var count = localUnread()
    var inService = (ECHAT.getChatStatus() != 0 && ECHAT.getChatStatus() != 4)
      || _this.isOtherServer
      || ECHAT.getMiniStatus() == 'open'
    if (inService || count > 0 || !browseSocketOff() || typeof ECHAT.queryVisitorUnread !== 'function') {
      openNow(count)
      return
    }
    openingEntry = true
    ECHAT.queryVisitorUnread(function (num) {
      openNow(parseInt(num, 10) || 0)
    })
  }
  function chatOpenOptions() {
    var base = _this.entryConfig.initEchatOptions || {}
    if (!(_this.unreadCount > 0)) {
      return base
    }
    var options = {}
    for (var key in base) {
      if (Object.prototype.hasOwnProperty.call(base, key)) {
        options[key] = base[key]
      }
    }
    // 这次先进入未读页。入口 ID 仍带到窗口，继续咨询再打开入口。
    options.holdEntrance = 1
    if (!options.routeEntranceId && _this.entryConfig.routeEntranceId) {
      options.routeEntranceId = _this.entryConfig.routeEntranceId
    }
    return options
  }
  function oppositeEdge(edge) {
    if (edge === 'left') return 'right'
    if (edge === 'right') return 'left'
    if (edge === 'top') return 'bottom'
    return 'top'
  }
  function placeMiniWindow() {
    var box = document.getElementById('ECHAT_mini')
    var param, pos, num
    if (!box || !_this.entryConfig) return
    param = _this.entryConfig.initEchatOptions.pcMiniWinParam
    pos = _this.entryConfig.position
    num = _this.entryConfig.positionNum
    box.style.width = param.width + 'px'
    box.style.height = param.height + 'px'
    box.style.margin = '0'
    box.style[pos[0]] = num[0] + 'px'
    box.style[oppositeEdge(pos[0])] = 'auto'
    box.style[pos[1]] = num[1] * 1 + 70 + 'px'
    box.style[oppositeEdge(pos[1])] = 'auto'
  }
  function markChatOpen() {
    var img1, img2, btn
    if (!_this.entryConfig || !_this.entryConfig.show) return
    img1 = document.getElementsByClassName('rr_entry_img_open')[0]
    img2 = document.getElementsByClassName('rr_entry_img_close')[0]
    btn = document.getElementById('rr_entry_btn')
    if (!img1 || !img2 || !btn) return
    _this.entryOpen = true
    img1.style.display = 'none'
    img2.style.display = 'block'
    btn.style.background = _this.entryConfig.btnIcon.color || 'transparent'
  }
  function openEntryByStatus() {
    if (_this.isEntryServer) {
      if (_this.isOtherServer && sessionStorage.ticketOption) {
        let ticketOption = JSON.parse(sessionStorage.ticketOption)
        ECHAT.customMiniChat(ticketOption)
      } else {
        ECHAT.customMiniChat(chatOpenOptions())
      }
      if ('ontouchstart' in window) {
        echatMsgTips && echatMsgTips.hideMobileWarm && echatMsgTips.hideMobileWarm()
      } else {
        echatMsgTips && echatMsgTips.hideWarm && echatMsgTips.hideWarm()
      }
      let ECHATMINI = document.getElementById('ECHAT_mini')
      if (ECHATMINI) {
        ECHATMINI.style.visibility = 'hidden'
        ECHATMINI.style.opacity = 0
        setTimeout(function () {
          placeMiniWindow()
          ECHATMINI.style.visibility = 'visible'
          ECHATMINI.style.opacity = 1
        }, 0)
      }
    } else {
      // 操作咨询入口菜单
      entry.show()
    }
  }
  function hide() {
    // 处理btn图标信息
    _this.entryOpen = false
    let btn = document.getElementById('rr_entry_btn')
    let img1 = document.getElementsByClassName('rr_entry_img_open')[0]
    let img2 = document.getElementsByClassName('rr_entry_img_close')[0]
    img1.style.display = 'block'
    img2.style.display = 'none'
    btn.style.background = 'transparent'
    getServerStatus()
    // console.log('hide', _this.isEntryServer)

    if (_this.isEntryServer) {
      ECHAT.hideMiniChat()
      if ('ontouchstart' in window) {
        echatMsgTips && echatMsgTips.hideMobileWarm && echatMsgTips.hideMobileWarm()
      } else {
        echatMsgTips && echatMsgTips.hideWarm && echatMsgTips.hideWarm()
      }
    } else {
      // 操作咨询入口菜单
      entry.hide()
    }
  }
  function onChange() { }
}
;
  /* web端小浮窗 咨询入口插件 */
let tipNum = 0,
  maxTipNum = 9,
  entry = {},
  entryBtn = {},
  data = {}

// 初始化开始
function entryStart(props) {
  props = props || {}
  // 从echat获取下发入口数据

  data = ECHAT.getRouteEntranceInfo()
  // console.log('data', data)
  if (!data) {
    return
  }
  // data.lan = data.lan == 'default' ? navigator.language : data.lan

  entry = new ServiceGuide({
    type: props.type || '2',
    config: data,
    callback: (item) => {
      let position = data.routeEntranceMulti.routeEntranceIcon.position.split(
        '-'
      )
      let option = {
        // lan: data.lan,
        echatTag: item.echatTag || item.name,
        routeEntranceId: '',
        pcMiniWinParam: {},
        routeId: item.routeId,
      }
      option.pcMiniWinParam['width'] =
        data.routeEntranceMulti.routeEntranceIcon.windowWidth * 1
      option.pcMiniWinParam['height'] =
        data.routeEntranceMulti.routeEntranceIcon.windowHeight * 1
      option.pcMiniWinParam[position[0]] = 0
      // (data.routeEntranceMulti.routeEntranceIcon.positionLevel * 1)
      option.pcMiniWinParam[position[1]] =
        data.routeEntranceMulti.routeEntranceIcon.positionVertical * 1 + 70
      entry.hide()
      ECHAT.customMiniChat(option)
      sessionStorage.ticketOption = JSON.stringify(option)
      if (entryBtn && entryBtn.placeMiniWindow) {
        let ECHATMINI = document.getElementById('ECHAT_mini')
        if (ECHATMINI) {
          ECHATMINI.style.visibility = 'hidden'
          ECHATMINI.style.opacity = 0
          setTimeout(function () {
            entryBtn.placeMiniWindow()
            ECHATMINI.style.visibility = 'visible'
            ECHATMINI.style.opacity = 1
          }, 0)
        }
      }
    },
    onChange: (open) => {
      // console.log('菜单展开收起事件', open)
      // entryBtn.onClick()
    },
  })

  entry.init()

  // 2、初始化业务参数
  if(!data.routeEntranceMulti){
    return 
  }
  entryBtn = new ServiceEntryBtn(data, props.allowUseEntryBtnIdList,props.type || '2')
  entryBtn.init()

  // ready ---start
  let position = data.routeEntranceMulti.routeEntranceIcon.position.split('-')
  let option = {
    // lan: data.lan,
    pcMiniWinParam: {},
    webType: 1,
  }

  option.pcMiniWinParam['width'] =
    data.routeEntranceMulti.routeEntranceIcon.windowWidth * 1
  option.pcMiniWinParam['height'] =
    data.routeEntranceMulti.routeEntranceIcon.windowHeight * 1
  option.pcMiniWinParam[position[0]] = 0
  // data.routeEntranceMulti.routeEntranceIcon.positionLevel * 1
  option.pcMiniWinParam[position[1]] =
    data.routeEntranceMulti.routeEntranceIcon.positionVertical * 1 + 70
  console.log('如果处于服务中，直接初始化', option)

  entryBtn.isOtherServer = sessionStorage.isOtherServer == 'true'
  let visId = ECHAT.getEchatVisitorId()
  // 处理当前在服务中，刷新页面不让echat窗口自动打开
  document.cookie = `ECHAT_${data.companyId}_${visId}_miniHide=1`
  _echat('initParam', option)
  //一洽配置加载完成
  // ECHAT_1_web3985687281_miniHide
  // ready ---end
}

// 3、监听echat事件
_echat('on', {
  newEvent: function(event) {
    //一洽事件消息 信息操作
    // let echatBox = document.getElementById('ECHAT_mini')
    if (event.eventAction == 'visitorHide') {
      entryBtn && entryBtn.hide && entryBtn.hide()
    }
    if (event.eventAction == 'showMiniWin') {
      isOpenedEchat = true
      if (entryBtn && entryBtn.placeMiniWindow) {
        entryBtn.placeMiniWindow()
      }
      if (entryBtn && entryBtn.markChatOpen) {
        entryBtn.markChatOpen()
      }
    }
    if (event.eventAction == 'Served by Agent') {
    }
    // 客服主动对话

    // event：进入留言状态
    if (
      event.eventAction == 'chatStatus' &&
      (event.eventLabel == 'leaveToService' || event.eventLabel == 'workorder')
    ) {
      // 进入留言工单状态
      entryBtn.isOtherServer = true
      sessionStorage.isOtherServer = entryBtn.isOtherServer
    }
    // event：退出留言状态
    if (
      event.eventAction == 'chatStatus' &&
      (event.eventLabel == 'end-1-0' || event.eventLabel == 'workorder-cancel')
    ) {
      // 退出留言工单状态
      entryBtn.isOtherServer = false
      sessionStorage.isOtherServer = entryBtn.isOtherServer
      sessionStorage.removeItem('isOtherServer')
    }
    // event：退出工单状态  --------缺少

    if (event.eventAction == 'echatPageStatus' && event.eventLabel.event == 8) {
      // 收起服务状态页面发生变化
      entryBtn && entryBtn.hide && entryBtn.hide()
    }
  },
})
// 气泡脚本和咨询入口不在同一个文件时，仍然可以通过这个方法打开。
window.EchatRouteEntrance = {
  open: function () {
    if (entryBtn && typeof entryBtn.show === 'function') {
      entryBtn.show()
    }
  }
}
// 4.添加全局监听事件
window.addEventListener('click', function(e) {
  // console.log(e.target.offsetParent)
  let entryBox = document.getElementsByClassName('rr_guide_menu_box')[0]
  let idsIncludeFlag = false
  entryBtn &&
    entryBtn.bindIdList &&
    entryBtn.bindIdList.forEach((item) => {
      let ele = document.getElementById(item)
      if (ele.contains(e.target)) {
        idsIncludeFlag = true
      }
    })
  if (idsIncludeFlag || !entryBox) {
    return
  }

  let ChildHasItem =
    e.target &&
    e.target.querySeletor &&
    e.target.querySeletor('.rr_guide_menu_item') !== null
  let isChild = e.target.closest('.rr_guide_menu_item')

  let flag =
    (e.target.offsetParent && e.target.offsetParent.id != e.target.id) ||
    e.target.className.includes('rr_guide_menu_item') ||
    ChildHasItem ||
    isChild

  let rr_echatMiniWindowStatus = ECHAT.getMiniStatus()
  // debugger
  if (
    !entryBox.contains(e.target) &&
    !flag &&
    entryBtn.getEntryOpen() &&
    rr_echatMiniWindowStatus != 'open'
  ) {
    entryBtn.hide()
  }
})
;

  var initProps = {
    type: 2,
  };
  if (typeof ECHAT != 'undefined' && ECHAT.isReady()) {
    initProps = {
      type: ECHATObjKeyMap.surferId.Browser.isMobile ? 3 : 2,
    };
    entryStart(initProps);
  } else {
    __topVar('on', {
      ready: function () {
        try {
          initProps = {
            type: ECHATObjKeyMap.surferId.Browser.isMobile ? 3 : 2,
          };
          _evp_sgp = ECHAT.getHost().loaderHost + '/visitor/plugin/sg';
          entryStart(initProps);
          Echat_plugin();
        } catch (e) {
          console.error(e);
        }
      },
    });
  }
})();
