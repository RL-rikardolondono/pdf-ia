import{t as e}from"./chunk-JWPE2WC7-DVXcaiue.js";import{t}from"./chunk-OYAV6JZA-DofJvkIX.js";import{i,m}from"./chunk-7S6XSTFO-C3_1NADz.js";import{t as r}from"./ordinal-BDEzSJ7C.js";import{C,H as o,U,_ as d,a,b,c,f,q as p,v}from"./chunk-DSNLSHJZ-CeIHaNIo.js";import{m as h}from"./src-BquOAVwt.js";import{t as g}from"./arc-Cq3SODAE.js";import{n as _}from"./chunk-Y2CYZVJY-DsF7k-Jl.js";import{n}from"./mermaid-parser.core-BQST0myW.js";import{t as y}from"./array-CqbSg4U3.js";import{n as u}from"./path-Cwv-xXJx.js";import{m as x}from"./dist-Bg7zo2xN.js";function S(e,t){return t<e?-1:t>e?1:t>=e?0:NaN}function l(e){return e}var w=f.pie,T={sections:new Map,showData:!1,config:w},E=T.sections,D=T.showData,O=structuredClone(w),k={getConfig:_(()=>structuredClone(O),`getConfig`),clear:_(()=>{E=new Map,D=T.showData,a()},`clear`),setDiagramTitle:p,getDiagramTitle:C,setAccTitle:U,getAccTitle:v,setAccDescription:o,getAccDescription:d,addSection:_(({label:e,value:t})=>{if(t<0)throw Error(`"${e}" has invalid value: ${t}. Negative values are not allowed in pie charts. All slice values must be >= 0.`);E.has(e)||(E.set(e,t),h.debug(`added new section: ${e}, with value: ${t}`))},`addSection`),getSections:_(()=>E,`getSections`),setShowData:_(e=>{D=e},`setShowData`),getShowData:_(()=>D,`getShowData`)},A=_((t,i)=>{e(t,i),i.setShowData(t.showData),t.sections.map(i.addSection)},`populateDb`),j={parse:_(async e=>{let t=await n(`pie`,e);h.debug(t),A(t,k)},`parse`)},M=_(e=>`
  .pieCircle{
    stroke: ${e.pieStrokeColor};
    stroke-width : ${e.pieStrokeWidth};
    opacity : ${e.pieOpacity};
  }
  .pieCircle.highlighted{
    scale: 1.05;
    opacity: 1;
  }
  .pieCircle.highlightedOnHover:hover{
    transition-duration: 250ms;
    scale: 1.05;
    opacity: 1;
  }
  .pieOuterCircle{
    stroke: ${e.pieOuterStrokeColor};
    stroke-width: ${e.pieOuterStrokeWidth};
    fill: none;
  }
  .pieTitleText {
    text-anchor: middle;
    font-size: ${e.pieTitleTextSize};
    fill: ${e.pieTitleTextColor};
    font-family: ${e.fontFamily};
  }
  .slice {
    font-family: ${e.fontFamily};
    fill: ${e.pieSectionTextColor};
    font-size:${e.pieSectionTextSize};
    // fill: white;
  }
  .legend text {
    fill: ${e.pieLegendTextColor};
    font-family: ${e.fontFamily};
    font-size: ${e.pieLegendTextSize};
  }
`,`getStyles`),N=_(e=>{let t=[...e.values()].reduce((e,t)=>e+t,0),i=[...e.entries()].map(([e,t])=>({label:e,value:t})).filter(e=>e.value/t*100>=1);return function(){var e=l,t=S,i=null,m=u(0),r=u(x),C=u(0);function o(o){var U,d=(o=y(o)).length,a,b,c=0,f=Array(d),p=Array(d),v=+m.apply(this,arguments),h=Math.min(x,Math.max(-x,r.apply(this,arguments)-v)),g,_=Math.min(Math.abs(h)/d,C.apply(this,arguments)),n=_*(h<0?-1:1),u;for(U=0;U<d;++U)(u=p[f[U]=U]=+e(o[U],U,o))>0&&(c+=u);for(t==null?i!=null&&f.sort(function(e,t){return i(o[e],o[t])}):f.sort(function(e,i){return t(p[e],p[i])}),U=0,b=c?(h-d*n)/c:0;U<d;++U,v=g)a=f[U],u=p[a],g=v+(u>0?u*b:0)+n,p[a]={data:o[a],index:U,value:u,startAngle:v,endAngle:g,padAngle:_};return p}return o.value=function(t){return arguments.length?(e=typeof t==`function`?t:u(+t),o):e},o.sortValues=function(e){return arguments.length?(t=e,i=null,o):t},o.sort=function(e){return arguments.length?(i=e,t=null,o):i},o.startAngle=function(e){return arguments.length?(m=typeof e==`function`?e:u(+e),o):m},o.endAngle=function(e){return arguments.length?(r=typeof e==`function`?e:u(+e),o):r},o.padAngle=function(e){return arguments.length?(C=typeof e==`function`?e:u(+e),o):C},o}().value(e=>e.value).sort(null)(i)},`createPieArcs`),P={parser:j,db:k,renderer:{draw:_((e,C,o,U)=>{h.debug(`rendering pie chart
`+e);let d=U.db,a=b(),f=i(d.getConfig(),a.pie),p=t(C),v=p.append(`g`);v.attr(`transform`,`translate(225,225)`);let{themeVariables:_}=a,[n]=m(_.pieOuterStrokeWidth);n??=2;let y=f.legendPosition,u=f.textPosition,x=f.donutHole>0&&f.donutHole<=.9?f.donutHole:0,S=g().innerRadius(x*185).outerRadius(185),l=g().innerRadius(185*u).outerRadius(185*u),w=v.append(`g`);w.append(`circle`).attr(`cx`,0).attr(`cy`,0).attr(`r`,185+n/2).attr(`class`,`pieOuterCircle`);let T=d.getSections(),E=N(T),D=[_.pie1,_.pie2,_.pie3,_.pie4,_.pie5,_.pie6,_.pie7,_.pie8,_.pie9,_.pie10,_.pie11,_.pie12],O=0;T.forEach(e=>{O+=e});let k=E.filter(e=>(e.data.value/O*100).toFixed(0)!==`0`),A=r(D).domain([...T.keys()]);w.selectAll(`mySlices`).data(k).enter().append(`path`).attr(`d`,S).attr(`fill`,e=>A(e.data.label)).attr(`class`,e=>{let t=`pieCircle`;return f.highlightSlice===`hover`?t+=` highlightedOnHover`:f.highlightSlice===e.data.label&&(t+=` highlighted`),t}),w.selectAll(`mySlices`).data(k).enter().append(`text`).text(e=>(e.data.value/O*100).toFixed(0)+`%`).attr(`transform`,e=>`translate(`+l.centroid(e)+`)`).style(`text-anchor`,`middle`).attr(`class`,`slice`);let j=v.append(`text`).text(d.getDiagramTitle()).attr(`x`,0).attr(`y`,-200).attr(`class`,`pieTitleText`),M=[...T.entries()].map(([e,t])=>({label:e,value:t})),P=v.selectAll(`.legend`).data(M).enter().append(`g`).attr(`class`,`legend`);P.append(`rect`).attr(`width`,18).attr(`height`,18).style(`fill`,e=>A(e.label)).style(`stroke`,e=>A(e.label)),P.append(`text`).attr(`x`,22).attr(`y`,14).text(e=>d.getShowData()?`${e.label} [${e.value}]`:e.label);let F=Math.max(...P.selectAll(`text`).nodes().map(e=>e?.getBoundingClientRect().width??0)),I=450,L=490,R=M.length*22;switch(y){case`center`:P.attr(`transform`,(e,t)=>{let i=22*M.length/2,m=-F/2-22,r=t*22-i;return`translate(`+m+`,`+r+`)`});break;case`top`:I+=R,P.attr(`transform`,(e,t)=>`translate(${-F/2-22}, ${t*22-185})`),w.attr(`transform`,()=>`translate(0, ${R+22})`);break;case`bottom`:I+=R,P.attr(`transform`,(e,t)=>{let i=-F/2-22,m=t*22- -207;return`translate(`+i+`,`+m+`)`});break;case`left`:L+=22+F,P.attr(`transform`,(e,t)=>{let i=22*M.length/2;return`translate(-207,`+(t*22-i)+`)`}),w.attr(`transform`,()=>`translate(${F+18+4}, 0)`);break;default:L+=22+F,P.attr(`transform`,(e,t)=>{let i=22*M.length/2;return`translate(216,`+(t*22-i)+`)`})}let z=j.node()?.getBoundingClientRect().width??0,B=225-z/2,V=225+z/2,H=Math.min(0,B),s=Math.max(L,V)-H;p.attr(`viewBox`,`${H} 0 ${s} ${I}`),c(p,I,s,f.useMaxWidth)},`draw`)},styles:M};export{P as diagram};