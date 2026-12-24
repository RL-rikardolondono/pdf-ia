import{t as e}from"./chunk-JWPE2WC7-DVXcaiue.js";import{t}from"./chunk-OYAV6JZA-DofJvkIX.js";import{i as n}from"./chunk-7S6XSTFO-C3_1NADz.js";import{C as r,E as i,H as a,U,_,a as l,c,f,q as d,v,y}from"./chunk-DSNLSHJZ-CeIHaNIo.js";import{m}from"./src-BquOAVwt.js";import{n as h}from"./chunk-Y2CYZVJY-DsF7k-Jl.js";import{n as g}from"./mermaid-parser.core-BQST0myW.js";var s={showLegend:!0,ticks:5,max:null,min:0,graticule:`circle`},u=32,p={axes:[],curves:[],options:s},b=structuredClone(p),x=f.radar,S=h(()=>n({...x,...y().radar}),`getConfig`),C=h(()=>b.axes,`getAxes`),w=h(()=>b.curves,`getCurves`),T=h(()=>b.options,`getOptions`),E=h(e=>{b.axes=e.map(e=>({name:e.name,label:e.label??e.name}))},`setAxes`),D=h(e=>{b.curves=e.map(e=>({name:e.name,label:e.label??e.name,entries:O(e.entries)}))},`setCurves`),O=h(e=>{if(e[0].axis==null)return e.map(e=>e.value);let t=C();if(t.length===0)throw Error(`Axes must be populated before curves for reference entries`);return t.map(t=>{let n=e.find(e=>e.axis?.$refText===t.name);if(n===void 0)throw Error(`Missing entry for axis `+t.label);return n.value})},`computeCurveEntries`),k={getAxes:C,getCurves:w,getOptions:T,setAxes:E,setCurves:D,setOptions:h(e=>{let t=e.reduce((e,t)=>(e[t.name]=t,e),{});b.options={showLegend:t.showLegend?.value??s.showLegend,ticks:t.ticks?.value??s.ticks,max:t.max?.value??s.max,min:t.min?.value??s.min,graticule:t.graticule?.value??s.graticule},b.options.ticks>u&&(m.warn(`Radar diagram ticks (${b.options.ticks}) exceeds maximum allowed (${u}). Using ${u} instead.`),b.options.ticks=u)},`setOptions`),getConfig:S,clear:h(()=>{l(),b=structuredClone(p)},`clear`),setAccTitle:U,getAccTitle:v,setDiagramTitle:d,getDiagramTitle:r,getAccDescription:_,setAccDescription:a},A=h(t=>{e(t,k);let{axes:n,curves:r,options:i}=t;k.setAxes(n),k.setCurves(r),k.setOptions(i)},`populate`),j={parse:h(async e=>{let t=await g(`radar`,e);m.debug(t),A(t)},`parse`)},M=h((e,n,r,i)=>{let a=i.db,U=a.getAxes(),_=a.getCurves(),l=a.getOptions(),c=a.getConfig(),f=a.getDiagramTitle(),d=N(t(n),c),v=l.max??Math.max(..._.map(e=>Math.max(...e.entries))),y=l.min,m=Math.min(c.width,c.height)/2;P(d,U,m,l.ticks,l.graticule),F(d,U,m,c),I(d,U,_,y,v,l.graticule,c),z(d,_,l.showLegend,c),d.append(`text`).attr(`class`,`radarTitle`).text(f).attr(`x`,0).attr(`y`,-c.height/2-c.marginTop)},`draw`),N=h((e,t)=>{let n=t.width+t.marginLeft+t.marginRight,r=t.height+t.marginTop+t.marginBottom,i={x:t.marginLeft+t.width/2,y:t.marginTop+t.height/2};return c(e,r,n,t.useMaxWidth??!0),e.attr(`viewBox`,`0 0 ${n} ${r}`).attr(`overflow`,`visible`),e.append(`g`).attr(`transform`,`translate(${i.x}, ${i.y})`)},`drawFrame`),P=h((e,t,n,r,i)=>{if(i===`circle`)for(let t=0;t<r;t++){let i=n*(t+1)/r;e.append(`circle`).attr(`r`,i).attr(`class`,`radarGraticule`)}else if(i===`polygon`){let i=t.length;for(let a=0;a<r;a++){let U=n*(a+1)/r,_=t.map((e,t)=>{let n=2*t*Math.PI/i-Math.PI/2;return`${U*Math.cos(n)},${U*Math.sin(n)}`}).join(` `);e.append(`polygon`).attr(`points`,_).attr(`class`,`radarGraticule`)}}},`drawGraticule`),F=h((e,t,n,r)=>{let i=t.length;for(let a=0;a<i;a++){let U=t[a].label,_=2*a*Math.PI/i-Math.PI/2,l=Math.cos(_),c=Math.sin(_);e.append(`line`).attr(`x1`,0).attr(`y1`,0).attr(`x2`,n*r.axisScaleFactor*l).attr(`y2`,n*r.axisScaleFactor*c).attr(`class`,`radarAxisLine`);let f=l>.01?`start`:l<-.01?`end`:`middle`,d=c>.01?`hanging`:c<-.01?`auto`:`central`;e.append(`text`).text(U).attr(`x`,n*r.axisLabelFactor*l+4*l).attr(`y`,n*r.axisLabelFactor*c+4*c).attr(`text-anchor`,f).attr(`dominant-baseline`,d).attr(`class`,`radarAxisLabel`)}},`drawAxes`);function I(e,t,n,r,i,a,U){let _=t.length,l=Math.min(U.width,U.height)/2;n.forEach((t,n)=>{if(t.entries.length!==_)return;let c=t.entries.map((e,t)=>{let n=2*Math.PI*t/_-Math.PI/2,a=L(e,r,i,l);return{x:a*Math.cos(n),y:a*Math.sin(n)}});a===`circle`?e.append(`path`).attr(`d`,R(c,U.curveTension)).attr(`class`,`radarCurve-${n}`):a===`polygon`&&e.append(`polygon`).attr(`points`,c.map(e=>`${e.x},${e.y}`).join(` `)).attr(`class`,`radarCurve-${n}`)})}function L(e,t,n,r){return r*(Math.min(Math.max(e,t),n)-t)/(n-t)}function R(e,t){let n=e.length,r=`M${e[0].x},${e[0].y}`;for(let i=0;i<n;i++){let a=e[(i-1+n)%n],U=e[i],_=e[(i+1)%n],l=e[(i+2)%n],c={x:U.x+(_.x-a.x)*t,y:U.y+(_.y-a.y)*t},f={x:_.x-(l.x-U.x)*t,y:_.y-(l.y-U.y)*t};r+=` C${c.x},${c.y} ${f.x},${f.y} ${_.x},${_.y}`}return`${r} Z`}function z(e,t,n,r){if(!n)return;let i=(r.width/2+r.marginRight)*3/4,a=-(r.height/2+r.marginTop)*3/4;t.forEach((t,n)=>{let r=e.append(`g`).attr(`transform`,`translate(${i}, ${a+n*20})`);r.append(`rect`).attr(`width`,12).attr(`height`,12).attr(`class`,`radarLegendBox-${n}`),r.append(`text`).attr(`x`,16).attr(`y`,0).attr(`class`,`radarLegendText`).text(t.label)})}h(I,`drawCurves`),h(L,`relativeRadius`),h(R,`closedRoundCurve`),h(z,`drawLegend`);var B={draw:M},V=h((e,t)=>{let n=``;for(let r=0;r<e.THEME_COLOR_LIMIT;r++){let i=e[`cScale${r}`];n+=`
		.radarCurve-${r} {
			color: ${i};
			fill: ${i};
			fill-opacity: ${t.curveOpacity};
			stroke: ${i};
			stroke-width: ${t.curveStrokeWidth};
		}
		.radarLegendBox-${r} {
			fill: ${i};
			fill-opacity: ${t.curveOpacity};
			stroke: ${i};
		}
		`}return n},`genIndexStyles`),H=h(e=>{let t=i(),r=y(),a=n(t,r.themeVariables);return{themeVariables:a,radarOptions:n(a.radar,e)}},`buildRadarStyleOptions`),o={parser:j,db:k,renderer:B,styles:h(({radar:e}={})=>{let{themeVariables:t,radarOptions:n}=H(e);return`
	.radarTitle {
		font-size: ${t.fontSize};
		color: ${t.titleColor};
		dominant-baseline: hanging;
		text-anchor: middle;
	}
	.radarAxisLine {
		stroke: ${n.axisColor};
		stroke-width: ${n.axisStrokeWidth};
	}
	.radarAxisLabel {
		font-size: ${n.axisLabelFontSize}px;
		color: ${n.axisColor};
	}
	.radarGraticule {
		fill: ${n.graticuleColor};
		fill-opacity: ${n.graticuleOpacity};
		stroke: ${n.graticuleColor};
		stroke-width: ${n.graticuleStrokeWidth};
	}
	.radarLegendText {
		text-anchor: start;
		font-size: ${n.legendFontSize}px;
		dominant-baseline: hanging;
	}
	${V(t,n)}
	`},`styles`)};export{o as diagram};