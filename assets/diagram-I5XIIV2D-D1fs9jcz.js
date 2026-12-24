import{t as e}from"./chunk-JWPE2WC7-DVXcaiue.js";import{t}from"./chunk-OYAV6JZA-DofJvkIX.js";import{i}from"./chunk-7S6XSTFO-C3_1NADz.js";import{C,H as p,U as s,_,a,c,f,q as u,v,y}from"./chunk-DSNLSHJZ-CeIHaNIo.js";import{m}from"./src-BquOAVwt.js";import{n}from"./chunk-Y2CYZVJY-DsF7k-Jl.js";import{n as h}from"./mermaid-parser.core-BQST0myW.js";var g=f.packet,o=class{constructor(){this.packet=[],this.setAccTitle=s,this.getAccTitle=v,this.setDiagramTitle=u,this.getDiagramTitle=C,this.getAccDescription=_,this.setAccDescription=p}static{n(this,`PacketDB`)}getConfig(){let e=i({...g,...y().packet});return e.showBits&&(e.paddingY+=10),e}getPacket(){return this.packet}pushWord(e){e.length>0&&this.packet.push(e)}clear(){a(),this.packet=[]}},d=1e4,l=n((t,i)=>{e(t,i);let C=-1,p=[],s=1,{bitsPerRow:_}=i.getConfig();for(let{start:e,end:a,bits:c,label:f}of t.blocks){if(e!==void 0&&a!==void 0&&a<e)throw Error(`Packet block ${e} - ${a} is invalid. End must be greater than start.`);if((e??=C+1)!==C+1)throw Error(`Packet block ${e} - ${a??e} is not contiguous. It should start from ${C+1}.`);if(c===0)throw Error(`Packet block ${e} is invalid. Cannot have a zero bit field.`);for(a??=e+(c??1)-1,c??=a-e+1,C=a,m.debug(`Packet block ${e} - ${C} with label ${f}`);p.length<=_+1&&i.getPacket().length<d;){let[t,C]=b({start:e,end:a,bits:c,label:f},s,_);if(p.push(t),t.end+1===s*_&&(i.pushWord(p),p=[],s++),!C)break;({start:e,end:a,bits:c,label:f}=C)}}i.pushWord(p)},`populate`),b=n((e,t,i)=>{if(e.start===void 0)throw Error(`start should have been set during first phase`);if(e.end===void 0)throw Error(`end should have been set during first phase`);if(e.start>e.end)throw Error(`Block start ${e.start} is greater than block end ${e.end}.`);if(e.end+1<=t*i)return[e,void 0];let C=t*i-1,p=t*i;return[{start:e.start,end:C,label:e.label,bits:C-e.start},{start:p,end:e.end,label:e.label,bits:e.end-p}]},`getNextFittingBlock`),x={parser:{yy:void 0},parse:n(async e=>{let t=await h(`packet`,e),i=x.parser?.yy;if(!(i instanceof o))throw Error(`parser.parser?.yy was not a PacketDB. This is due to a bug within Mermaid, please report this issue at https://github.com/mermaid-js/mermaid/issues.`);m.debug(t),l(t,i)},`parse`)},S=n((e,i,C,p)=>{let s=p.db,_=s.getConfig(),{rowHeight:a,paddingY:f,bitWidth:u,bitsPerRow:v}=_,y=s.getPacket(),m=s.getDiagramTitle(),n=a+f,h=n*(y.length+1)-(m?0:a),g=u*v+2,o=t(i);o.attr(`viewBox`,`0 0 ${g} ${h}`),c(o,h,g,_.useMaxWidth);for(let[e,t]of y.entries())r(o,t,e,_);o.append(`text`).text(m).attr(`x`,g/2).attr(`y`,h-n/2).attr(`dominant-baseline`,`middle`).attr(`text-anchor`,`middle`).attr(`class`,`packetTitle`)},`draw`),r=n((e,t,i,{rowHeight:C,paddingX:p,paddingY:s,bitWidth:_,bitsPerRow:a,showBits:c,bitOrder:f})=>{let u=e.append(`g`),v=i*(C+s)+s,y=f===`descending`;for(let e of t){let t=e.end-e.start+1,i=e.start%a,s=(y?a-i-t:i)*_+1,f=t*_-p;if(u.append(`rect`).attr(`x`,s).attr(`y`,v).attr(`width`,f).attr(`height`,C).attr(`class`,`packetBlock`),u.append(`text`).attr(`x`,s+f/2).attr(`y`,v+C/2).attr(`class`,`packetLabel`).attr(`dominant-baseline`,`middle`).attr(`text-anchor`,`middle`).text(e.label),!c)continue;let[m,n]=y?[e.end,e.start]:[e.start,e.end],h=t===1,g=v-2;u.append(`text`).attr(`x`,s+(h?f/2:0)).attr(`y`,g).attr(`class`,`packetByte start`).attr(`dominant-baseline`,`auto`).attr(`text-anchor`,h?`middle`:`start`).text(m),h||u.append(`text`).attr(`x`,s+f).attr(`y`,g).attr(`class`,`packetByte end`).attr(`dominant-baseline`,`auto`).attr(`text-anchor`,`end`).text(n)}},`drawWord`),w={draw:S},T={byteFontSize:`10px`,startByteColor:`black`,endByteColor:`black`,labelColor:`black`,labelFontSize:`12px`,titleColor:`black`,titleFontSize:`14px`,blockStrokeColor:`black`,blockStrokeWidth:`1`,blockFillColor:`#efefef`},E={parser:x,get db(){return new o},renderer:w,styles:n(({packet:e}={})=>{let t=i(T,e);return`
	.packetByte {
		font-size: ${t.byteFontSize};
	}
	.packetByte.start {
		fill: ${t.startByteColor};
	}
	.packetByte.end {
		fill: ${t.endByteColor};
	}
	.packetLabel {
		fill: ${t.labelColor};
		font-size: ${t.labelFontSize};
	}
	.packetTitle {
		fill: ${t.titleColor};
		font-size: ${t.titleFontSize};
	}
	.packetBlock {
		stroke: ${t.blockStrokeColor};
		stroke-width: ${t.blockStrokeWidth};
		fill: ${t.blockFillColor};
	}
	`},`styles`)};export{E as diagram};