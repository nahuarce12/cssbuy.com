;/*!visitor/plugin/sg/entryPlugin.js*/
(function _entry () {
  var diyPrefix = window._join_name_used;
  var __topVar = (window[diyPrefix] =
    window[diyPrefix] ||
    function () {
      (window[diyPrefix].q = window[diyPrefix].q || []).push(arguments);
    });

  "use strict";function Echat_plugin(){function a(){this.level=0,this.open=!1,this.hasPositionDom=!0,this.Bool=!1,this.bottomtrue=!1,this.timeOut=5e3,this.setTime=null,this.hearImg=null,this.nickName=null,this.domHeight=36,this.timeOutArr={},this.transitionStyle="",this.contentdom=null,this.scrolldom=null,this.triangle=null,this.uldom=null,this.agentImgtrue=!0,this.params=h,this.echatServer="object"==("undefined"==typeof _echatServer?"undefined":typeof _echatServer)?_echatServer[0]:h.echatServer,Boolean(this.echatServer)||(echatServer="es.echatsoft.com"),g?this.mobileInit():this.init()}function b(a){if(tipNum=a,g){_.MobileHandleTrue(Number(a)),localStorage.newMsg=Number(a);var b=document.getElementsByClassName("rr_mes_num_tip");b=new Array(b),b.map("open"==ECHAT.getMiniStatus()?function(a){a[0].style.display="none"}:a?function(b){b[0].style.display="block",b[0].innerHTML=maxTipNum>=a?a:maxTipNum+"+"}:function(a){a[0].style.display="none"})}else{_.HandleTrue(Number(a)),localStorage.newMsg=Number(a);var b=document.getElementsByClassName("rr_mes_num_tip");b=new Array(b),b.map("open"==ECHAT.getMiniStatus()?function(a){a[0].style.display="none"}:a?function(b){b[0].style.display="block",b[0].innerHTML=maxTipNum>=a?a:maxTipNum+"+"}:function(a){a[0].style.display="none"})}}var c=0,h={bubbleColor:"#444",bubbleMinWidth:"250px",bubbleMaxWidth:"250px",bubbleBackground:"#fff",bubbleRadius:"5px",bubbleLineCount:1,timeOut:4e3,bubbleFlowDom:"rr_entry_btn",agentImgShow:!0,mobileparams:{color:"#323232",background:"#fff",timeOut:4e3,position:"top",showNum:1,transition:"1",agentImgShow:!0}};if("object"==typeof EchatMsgBubbleTipPluginParams)for(var p in EchatMsgBubbleTipPluginParams)h[p]=EchatMsgBubbleTipPluginParams[p];a.prototype.CreateDom=function(a,b,c){b=b||{},c=c||"";var h=document.createElement(a);for(var i in b)h[i]=b[i];return""!==c&&(h.style.cssText=c),h},a.prototype.Append=function(a,b){a.appendChild(b)},a.prototype.getDomById=function(a){return document.getElementById(a)},a.prototype.HandleTrue=function(a){var b=this;0>a?(b.Bool=!1,b.hideWarm()):(this.getinitStyle(),b.Bool=!0)},a.prototype.getvalue=function(a){return a.indexOf("px")?Number(a.split("px")[0]):void 0},a.prototype.hasProperty=function(a){return"undefined"!=typeof a?!0:!1},a.prototype.MesHandle=function(a){var b=this;switch(a.eventAction){case"chatStaffInfo":var c=JSON.parse(a.eventLabel);b.hearImg=c.staffHead||"https://www.echatsoft.com/res/imgs/staff.png",b.nickName=c.staffNickName;break;case"newSysMsg":if(!b.Bool)return!1;b.addSysMes(a);break;case"newMsg":if(!b.Bool||""==a.eventLabel)return!1;var c=a.staffInfo;b.hearImg=b.hearImg||c.staffHead||"https://www.echatsoft.com/res/imgs/staff.png",b.nickName=b.nickName||c.staffNickName||"客服",b.getinitStyle(),b.addContent(a)}},a.prototype.addSysMes=function(a){var b=this,c=b.CreateDom("li",{className:"sys echat_bubbleli"}),h=b.CreateDom("span",{className:"echat_bubblelispan"}),g=a.eventLabel.replace(/<[^>]+>/g,"");h.innerText=g,b.Append(c,h),b.uldom.innerHTML="",b.Append(b.uldom,c),b.showWarm(b.timeOut)},a.prototype.addContent=function(a){var b=this,c=a.eventLabel;c=c.replace(/<[^>]+>/g,""),-1!=c.indexOf("img-emo")&&(c=c.split('src="'),c=c[0]+'src="'+b.echatServer+c[1]),-1!=c.indexOf("[file]"),-1!=c.indexOf("[image]"),b.showMsgTipForPC(b.nickName,c,b.hearImg,b.timeOut)},a.prototype.hideWarm=function(){this.initStyle(function(){})},a.prototype.showWarm=function(a){var b=this,p=b.params;return b.hasPositionDom?(b.open=!0,void this.initStyle(function(r){if("ok"==r){switch(p.scrollderection){case"left":b.scrolldom.style.right="0px";break;case"right":b.scrolldom.style.left="18px"}if(0==b.timeOut)return!1;null!=b.setTime&&clearTimeout(b.setTime),b.setTime=setTimeout(function(){b.hideWarm(),b.scrolldom.style.opacity=0},a)}})):!1},a.prototype.getBound=function(a){var b=this.getHandW(),c={x:0,y:0},h=a.getBoundingClientRect(),g={x:"",y:""};return c.x=h.width/2+h.left,c.y=h.height/2+h.top,g.x=c.x>b.W/2?"right":"left",g.y="top",g},a.prototype.getHandW=function(){var a={};return a.H=document.documentElement.clientHeight,a.W=document.documentElement.clientWidth,a},a.prototype.init=function(){var a=this;a.contentdom=a.CreateDom("div",{id:"echat_bubble_content",className:"echat_bubble_content"}),a.scrolldom=a.CreateDom("div",{id:"echat_bubble_scroll",className:"echat_bubble_scroll"}),a.uldom=a.CreateDom("ul",{id:"echat_bubble_contentul",className:"echat_bubbleul"}),a.triangle=a.CreateDom("div"),a.closepopup=a.CreateDom("img",{className:"echat_bubble_closepopup",src:"https://www.echatsoft.com/res/imgs/close.png",alt:"X"}),a.Append(document.body,a.contentdom),a.Append(a.contentdom,a.scrolldom),a.Append(a.scrolldom,a.uldom),a.Append(a.scrolldom,a.triangle),a.Append(a.scrolldom,a.closepopup),a.closepopup.onclick=function(){event.stopPropagation(),a.hideWarm()},a.scrolldom.onclick=function(){a.hideWarm(),entryBtn.show()},a.addCssStyle()},a.prototype.getinitStyle=function(){var a,b,h,g=this,p=g.params,_=null==p.bubbleFlowDom?null:g.getDomById(p.bubbleFlowDom),y=g.getDomById("ECHAT_icon"),w=g.getDomById("ECHAT_mini_icon"),v=g.getHandW();if(null!=_||null!=y||null!=w)if(null!==_)g.level=0,b=_,a=g.getBound(b),h=b.getBoundingClientRect(),"right"===a.x?(p.scrollderection="left",g.params.bubbleleft=null,g.params.bubbleright=v.W-h.left+10+"px"):(p.scrollderection="right",g.params.bubbleright=null,g.params.bubbleleft=h.right+12+"px"),"bottom"===a.y?(g.bottomtrue=!0,g.params.bubbletop=null,g.params.bubblebottom=v.H-h.bottom,g.params.bubblebottom=100*g.params.bubblebottom/v.H+"%"):"top"===a.y&&(g.params.bubblebottom=null,g.params.bubbletop=h.top-10+"px",c=h.top-10);else if(null!==y)g.level=1,b=y,a=g.getBound(b),h=b.getBoundingClientRect(),"right"===a.x?(p.scrollderection="left",g.params.bubbleleft=null,g.params.bubbleright=v.W-h.left+9+"px"):(p.scrollderection="right",g.params.bubbleright=null,g.params.bubbleleft=h.right+12+"px"),"bottom"===a.y?(g.bottomtrue=!0,g.params.bubbletop=null,g.params.bubblebottom=v.H-h.bottom,g.params.bubblebottom=100*g.params.bubblebottom/v.H+"%"):"top"===a.y&&(g.params.bubblebottom=null,g.params.bubbletop=h.top,g.params.bubbletop=100*g.params.bubbletop/v.H+"%");else{if(null===w||"none"===w.style.display)return g.hasPositionDom=!1,!1;g.level=2,b=w,a=g.getBound(b),h=b.getBoundingClientRect(),"right"===a.x?(p.scrollderection="left",g.params.bubbleright=document.body.offsetWidth-h.left-27+"px",g.params.bubbleleft=null):(p.scrollderection="right",g.params.bubbleright=null,g.params.bubbleleft=h.right-h.width/2+"px"),"bottom"===a.y&&(g.params.bubbletop=null,g.params.bubblebottom=v.H-h.bottom+b.offsetHeight,g.params.bubblebottom=100*g.params.bubblebottom/v.H+"%")}},a.prototype.initStyle=function(a){var b,c,h,g=this,p=g.params,_="",y="",w="",v="30px";switch(g.timeOut=Number(p.timeOut),g.agentImgtrue=p.agentImgShow,g.domHeight=21*(Number(p.bubbleLineCount)+1)+40,h=g.domHeight-20,y="height:"+g.domHeight+"px;max-width:"+p.bubbleMaxWidth+";min-width:"+p.bubbleMinWidth+";width:auto;display:block;",_="background: "+p.bubbleBackground+";border-radius:"+p.bubbleRadius+";color:"+p.bubbleColor+";width: 100%;height:"+h+"px;-moz-transition:all .5s ease 0s;-o-transition: all .5s ease 0s;-webkit-transition: all .5s ease 0s;",w="width: 10px;height: 10px;background:"+p.bubbleBackground+";position: absolute;-webkit-box-shadow: 4px 4px 8px -2px rgba(0,0,0,0.12);box-shadow: 4px 4px 8px -2px rgba(0,0,0,0.12);",Boolean(p.bubbleRadius)&&(-1!=p.bubbleRadius.indexOf("%")&&parseFloat(p.bubbleRadius)>18?g.scrolldom.style["border-bottom-right-radius"]="18%":-1!=p.bubbleRadius.indexOf("px")&&parseFloat(p.bubbleRadius)>15&&(g.scrolldom.style["border-bottom-right-radius"]="15px")),null!=p.bubbleright&&(y+="right:"+p.bubbleright+";"),null!=p.bubbleleft&&(y+="left:"+p.bubbleleft+";"),null!=p.bubbletop&&(y+="top:"+p.bubbletop+";"),null!=p.bubblebottom&&(y+="bottom:"+p.bubblebottom+";"),g.bottomtrue&&(v="calc(100% - 36px)"),p.scrollderection){case"left":switch(b=-20,_+="-webkit-box-shadow: 0px 0px 10px rgba(0,0,0,0.15);box-shadow:0px 0px 10px rgba(0,0,0,0.12);",c=-g.contentdom.offsetWidth+b+"px",c=_+"right:"+c,g.level){case 2:w+="top: calc(100% - 8px);right:12px;-webkit-transform: rotate(45deg)skew(21deg,21deg);transform: rotate(45deg)skew(21deg,21deg);";break;default:w+="top:"+v+";right:-5px;-webkit-transform: rotate(-45deg)skew(21deg,21deg);transform: rotate(-45deg)skew(21deg,21deg);"}break;case"right":switch(b=20,_+="-webkit-box-shadow: 0px 0px 10px rgba(0,0,0,0.12);box-shadow:0px 0px 10px rgba(0,0,0,0.12);",c=-g.contentdom.offsetWidth-b+"px",c=_+"left:"+c,g.level){case 2:w+="top: calc(100% - 8px);left:12px;-webkit-transform: rotate(-45deg)skew(21deg,21deg);transform: rotate(-45deg)skew(21deg,21deg);";break;default:w+="top:"+v+";left:-5px;-webkit-transform: rotate(135deg)skew(21deg,21deg);transform: rotate(135deg)skew(21deg,21deg);"}}g.open?(g.contentdom.style.cssText=y,b+=-g.scrolldom.offsetWidth,_+="left"==p.scrollderection?"right:"+b:"left:"+b+"px;",g.scrolldom.style.cssText=_):(g.scrolldom.style.cssText=c,null!=g.setTime&&clearTimeout(g.setTime),g.setTime=setTimeout(function(){g.contentdom.style.cssText=y,g.contentdom.style.display="none"},500)),g.triangle.style.cssText=w,g.Append(g.scrolldom,g.triangle),g.open=!1,a&&a("ok")},a.prototype.addCssStyle=function(){var a=this,b=".echat_bubble_scroll{position: relative;width:0px;}.echat_bubble_content{z-index:99999;position: fixed;height: 82px;max-width: 250px;min-width: 250px;width: auto;display: none;right: 96px;top: 683px;}.echat_bubble_content .echat_bubbleul{cursor: pointer;margin: 0;padding:10px;height: 100%;width:100%;-webkit-box-sizing: border-box;box-sizing: border-box;}.echat_bubble_content .echat_bubbleul .echat_bubbleli{display: -webkit-box;display: -ms-flexbox;display: flex;font-size: 13px;list-style: none;height: 100%;overflow-y: hidden;overflow-x: hidden;}.echat_bubble_content .echat_bubbleul .echat_bubbleli .echat_bubblelidiv{display: inline-block;width: calc(94% - 28px);vertical-align: text-bottom;font-size: 12px;min-width: 60%;line-height: 21px;padding: 0% 0 0% 10px;}.echat_bubble_content .echat_bubbleul .echat_bubbleli .echat_bubbleliimg{width: 42px;height: 42px; border-radius: 50%;display: inline-block;vertical-align: top;}.echat_bubble_content .echat_bubbleul .echat_bubbleli .echat_bubblelipre,.echat_bubble_content ul li div .echat_bubblelispan{display: block;text-align: left;color:#101010;}.echat_bubble_content .echat_bubbleul .echat_bubbleli div echat_bubblelispan:nth-child(1){font-size: 12px;}.echat_bubble_content .echat_bubbleul .echat_bubbleli.me{-webkit-box-orient: horizontal;-webkit-box-direction: reverse;-ms-flex-direction: row-reverse;flex-direction: row-reverse;}.echat_bubble_content .echat_bubbleul .echat_bubbleli.sys{text-align: left;display: block;}.echat_bubble_content .echat_bubbleul .echat_bubbleli.sys echat_bubblelispan{text-align: left;width: 100%;font-size: 13px;display: inline-block;padding: 1%;border-radius: 5px;}.echat_bubble_closepopup {position: absolute;top: 9px;cursor: pointer;right: 13px;width:18px;}",c=a.CreateDom("style",{innerHTML:b});a.Append(document.body,c)},a.prototype.mobileInit=function(){var a,b,c,h=this,g=h.params.mobileparams.transition;g="all "+g+"s ease-in-out 0s;",g="-webkit-transition:"+g+"-o-transition:"+g+"-o-transition:"+g+"transition: "+g,h.transitionStyle=g,h.contentdom=h.CreateDom("div",{id:"echat_bubble_mobile",className:"echat_bubble_mobile"},g),a=h.CreateDom("div",{className:"echat_bubble_mobile_title"}),b=h.CreateDom("span",{innerText:"消息中弨",className:"echat_mobile_title_span"}),c=h.CreateDom("span",{src:"//es.echatsoft.com/res/imgs/close.png",alt:"X",className:"echat_mobile_title_span"}),h.uldom=h.CreateDom("ul",{className:"echat_bubble_mobileul"}),h.Append(document.body,h.contentdom),h.Append(h.contentdom,a),h.Append(h.contentdom,h.uldom),c.onclick=function(){event.stopPropagation(),h.hideMobileWarm()},h.uldom.onclick=function(){h.hideMobileWarm(),entryBtn.show()},h.addMobileStyle()},a.prototype.MobileHandle=function(a){var b=this;switch(a.eventAction){case"chatStaffInfo":var c=JSON.parse(a.eventLabel);b.hearImg=c.staffHead||"https://www.echatsoft.com/res/imgs/staff.png",b.nickName=c.staffNickName;break;case"newSysMsg":if(!b.Bool)return!1;b.addMobileSysMes(a);break;case"newMsg":if(!b.Bool||""==a.eventLabel)return!1;var c=a.staffInfo;b.hearImg=b.hearImg||c.staffHead||"https://www.echatsoft.com/res/imgs/staff.png",b.nickName=b.nickName||c.staffNickName||"客服",b.addMobileContent(a)}},a.prototype.initMobileStyle=function(a){var b=this,p=b.params.mobileparams,c=b.uldom.offsetHeight||80*b.params.showNum;b.agentImgtrue=p.agentImgShow,b.contentdom.style[p.position]="-"+c+"px",b.contentdom.style.height="auto",a&&a("ok")},a.prototype.MobileHandleTrue=function(a){var b=this;0==a?(b.Bool=!1,b.hideMobileWarm()):b.Bool=!0},a.prototype.newMesDerection=function(a,b,c){var h=this,p=h.params.mobileparams;switch(p.position){case"top":var g=a.firstChild;if(null!=g?a.insertBefore(b,g):h.Append(a,b),b.style["z-index"]=9999+a.childNodes.length,a.childNodes.length>p.showNum&&Boolean(p.showNum)&&a.removeChild(a.childNodes[p.showNum-1]),0!=p.timeOut)for(var i=0;i<a.childNodes.length;i++)h.oneByOneHide(i,b);break;case"bottom":if(h.Append(a,b),a.childNodes.length>p.showNum&&Boolean(p.showNum)&&a.removeChild(a.childNodes[0]),0!=p.timeOut)for(var i=0;i<a.childNodes.length;i++)h.oneByOneHide(i,b)}c&&c("ok")},a.prototype.oneByOneHide=function(i,a){var b=this,c=0,p=b.params.mobileparams,h=b.uldom;"object"!=typeof b.timeOutArr[i]&&(b.timeOutArr[i]={t0:null,t1:null}),"number"!=typeof b.timeOutArr[i].t0&&(b.timeOutArr[i].t1=null,b.timeOutArr[i].t0=setTimeout(function(){clearTimeout(b.timeOutArr[i].t0),b.timeOutArr[i].t0=null,a.style.top="top"==p.position?-a.offsetHeight+"px":a.offsetHeight+"px",0==i&&(c=b.contentdom.style.height),b.timeOutArr[i].t1=setTimeout(function(){return 0==h.childNodes.length?(b.contentdom.style.height="0px",!1):(clearTimeout(b.timeOutArr[i].t1),b.timeOutArr[i].t1=null,void("top"==p.position?(h.removeChild(h.childNodes[h.childNodes.length-1]),b.contentdom.style.height=b.contentdom.offsetHeight-a.offsetHeight-c+"px"):h.removeChild(h.firstChild)))},Number(p.transition))},Number(p.timeOut)))},a.prototype.addMobileSysMes=function(a){var b=this,p=b.params.mobileparams,c=a.eventLabel.replace(/<[^>]+>/g,""),h=";color:"+p.color+";background-color:"+p.background+";border-radius:"+p.radius+";",g=b.CreateDom("li",{className:"echat_bubble_mobileli"},b.transitionStyle+h),_=b.CreateDom("div",{className:"echat_bubble_mobileheader"}),y=b.CreateDom("span",{innerText:"系统消息",className:"echat_bubble_mobileheaderspan"}),w=b.CreateDom("span",{innerHTML:c,className:"echat_bubble_mobilelicontent"});b.Append(_,y),b.Append(g,_),b.Append(g,w),b.newMesDerection(b.uldom,g,function(){b.showMobileWarm(g)})},a.prototype.addMobileContent=function(a){var b=this,c=a.eventLabel;c=c.replace(/<[^>]+>/g,""),-1!=c.indexOf("img-emo")&&(c=c.split('src="'),c=c[0]+'src="'+b.echatServer+c[1]),-1!=c.indexOf("[file]"),-1!=c.indexOf("[image]"),b.showMsgTipForMobile(b.nickName,c,b.hearImg)},a.prototype.addMobileStyle=function(){var a=this,b=".echat_bubble_mobile{overflow: hidden;z-index: 9999;position: fixed;left: 0;width: 100%;height: 0;}.echat_bubble_mobile .echat_bubble_mobile_title{padding: 1vh 6vw 0 6vw;}.echat_bubble_mobile .echat_bubble_mobile_title echat_mobile_title_span{vertical-align: middle;}.echat_bubble_mobile .echat_bubble_mobile_title echat_mobile_title_img{vertical-align: middle;float: right;}.echat_bubble_mobile .echat_bubble_mobileul{padding: 1vh 3vw;margin: 0;}.echat_bubble_mobile .echat_bubble_mobileul .echat_bubble_mobileli{position: relative;top:0px;list-style: none;padding: 2vh 3vw;margin-bottom: 6px;border-radius:6px;box-shadow:0 0 20px rgba(0,0,0,0.12);}.echat_bubble_mobile .echat_bubble_mobileul .echat_bubble_mobileli .echat_bubble_mobileheader .echat_bubble_mobileheaderimg{height: 27px;width:27px;vertical-align: middle;margin-right: 3vw;display: inline-block;}.echat_bubble_mobile .echat_bubble_mobileul .echat_bubble_mobileli .echat_bubble_mobileheader .echat_bubble_mobileheaderspan{vertical-align: middle;font-size: 14px;color:#989898;}.echat_bubble_mobile .echat_bubble_mobileul .echat_bubble_mobileli .echat_bubble_mobilelicontent{padding-top: 8px;display: block;max-height: 42px;overflow: hidden;line-height: 15px;font-size:13px;}.echat_bubble_mobile .echat_bubble_mobileul .echat_bubble_mobileli .content{padding-top: 8px;display: block;max-height: 42px;overflow: hidden;line-height: 20px;}",c=a.CreateDom("style",{innerHTML:b});a.Append(document.body,c)},a.prototype.showMsgTipForPC=function(a,b,c,h){var g=this;g.getinitStyle();var _,y=g.CreateDom("li"),w=g.CreateDom("div",{className:"echat_bubblelidiv"}),v=g.CreateDom("span",{className:"echat_bubblelispan"});b=b.replace(/<[^>]+>/g,""),y.className="you echat_bubbleli",v.innerHTML=a||"???",_=1==g.params.bubbleLineCount?g.CreateDom("pre",{innerHTML:b,className:"echat_bubblelipre"},"margin:0;color: inherit;border:0;padding:0;background: transparent;overflow:hidden;font-family:'Microsoft Yahei';font-size:12px;line-height:16px;white-space: nowrap;text-overflow: ellipsis;border:0 !important;background-color:transparent !important;border-radius:0;"):g.CreateDom("span",{innerHTML:b,className:"echat_bubblelispan"}),g.uldom.innerHTML="",g.Append(g.uldom,y);var N,k;g.agentImgtrue&&(k=g.CreateDom("div",{},"height:42px;width:42px!important;min-width:auto;padding:0;"),N=g.CreateDom("img",{src:c||"https://www.echatsoft.com/res/imgs/staff.png",className:"echat_bubbleliimg"}),g.Append(y,k),g.Append(k,N)),g.Append(y,w),g.Append(w,v),g.Append(w,_),g.showWarm(h)},a.prototype.showMsgTipForMobile=function(a,b,c){var h,g,_,y,w,v=this,p=v.params.mobileparams,N=";color:"+p.color+";background-color:"+p.background+";border-radius:"+p.radius+";";b=b.replace(/<[^>]+>/g,""),a=a||"???",h=v.CreateDom("li",{className:"echat_bubble_mobileli"},v.transitionStyle+N),g=v.CreateDom("div",{className:"echat_bubble_mobileheader"}),v.agentImgtrue&&(_=v.CreateDom("img",{src:c,className:"echat_bubble_mobileheaderimg"}),v.Append(g,_)),Boolean(a)&&(y=v.CreateDom("span",{innerText:a,className:"echat_bubble_mobileheaderspan"}),v.Append(g,y)),""!=g.innerHTML&&v.Append(h,g),w=v.CreateDom("span",{innerHTML:b,className:"content"},"className","echat_bubble_mobilelicontent"),v.Append(h,w),v.newMesDerection(v.uldom,h,function(){v.showMobileWarm()})},a.prototype.showMsgTip=function(a,b,c,h){g?this.showMsgTipForMobile(a,b,c,h):this.showMsgTipForPC(a,b,c,h)},a.prototype.showMobileWarm=function(){var a=this,p=a.params.mobileparams;a.open=!0,this.initMobileStyle(function(r){"ok"==r&&(a.contentdom.style[p.position]="0px")})},a.prototype.hideMobileWarm=function(){this.open=!1,this.initMobileStyle(function(){})};var g="ontouchstart"in window,_=new a;return _echat("on",{ready:function(){g||_.getinitStyle()},newMsg:b,newEvent:function(a){if(g)_.MobileHandle(a);else{var b="open"==ECHAT.getMiniStatus();b?b&&"chatStaffInfo"==a.eventAction&&_.MesHandle(a):_.MesHandle(a)}a.eventAction}}),window.echatMsgTips=_,_};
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

  function getServerStatus() {
    // 是否处于服务中->打开customOpenChat携带参数
    // 不处于服务中且有未读消息->打开customOpenChat携带参数
    // 不处于服务中且无未读消息->打开entry的咨询入口

    // 1、不在对话服务中
    let flag1 = ECHAT.getChatStatus() != 0 && ECHAT.getChatStatus() != 4
    // 4、是留言或创建工单
    let flag2 = _this.isOtherServer
    // 3、有未读消息
    let flag3 = tipNum > 0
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
  function show() {
    // 处理btn图标信息
    _this.entryOpen = true
    let btn = document.getElementById('rr_entry_btn')
    let img1 = document.getElementsByClassName('rr_entry_img_open')[0]
    let img2 = document.getElementsByClassName('rr_entry_img_close')[0]
    img1.style.display = 'none'
    img2.style.display = 'block'
    btn.style.background = _this.entryConfig.btnIcon.color || 'transparent'
    getServerStatus()
    // console.log('show', _this.isEntryServer)

    if (_this.isEntryServer) {
      if (_this.isOtherServer && sessionStorage.ticketOption) {
        let ticketOption = JSON.parse(sessionStorage.ticketOption)
        ECHAT.customMiniChat(ticketOption)
      } else {
        ECHAT.customMiniChat(_this.entryConfig.initEchatOptions)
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
          ECHATMINI.style.width =
            _this.entryConfig.initEchatOptions.pcMiniWinParam.width + 'px'
          ECHATMINI.style.height =
            _this.entryConfig.initEchatOptions.pcMiniWinParam.height + 'px'
          ECHATMINI.style.margin = '0'
          ECHATMINI.style[_this.entryConfig.position[0]] = _this.entryConfig.positionNum[0] + 'px'
          ECHATMINI.style[_this.entryConfig.position[1]] = _this.entryConfig.positionNum[1] * 1 + 70 + 'px'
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
        echatTag: item.echatTag,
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
      let ECHATMINI = document.getElementById('ECHAT_mini')
      if (ECHATMINI) {
        ECHATMINI.style.visibility = 'hidden'
        ECHATMINI.style.opacity = 0
        setTimeout(function () {
          ECHATMINI.style.width = option.pcMiniWinParam.width + 'px'
          ECHATMINI.style.height = option.pcMiniWinParam.height + 'px'
          ECHATMINI.style.margin = '0'
          ECHATMINI.style[position[0]] = data.routeEntranceMulti.routeEntranceIcon.positionLevel * 1 + 'px'
          ECHATMINI.style[position[1]] = data.routeEntranceMulti.routeEntranceIcon.positionVertical * 1 + 70 + 'px'
          ECHATMINI.style.visibility = 'visible'
          ECHATMINI.style.opacity = 1
        }, 0)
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
