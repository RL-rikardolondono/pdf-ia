import{t as e}from"./pdf-decrypt-DmkeVebJ.js";import{A as t,T as n,b as r}from"./ui-BviiOseU.js";import{n as i,t as a}from"./style-Datwtwsg.js";import{d as o,f}from"./i18n-eZdfHQ3h.js";var c=null,l=null;function u(e){return document.getElementById(e)}function d(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}function s(e,n){return new Promise(i=>{let a=!1,o=r({data:e.slice(0),password:n});o.onPassword=(e,n)=>{a||(a=!0,i(n!==t.INCORRECT_PASSWORD),o.destroy().catch(()=>{}))},o.promise.then(e=>{e.destroy(),a||(a=!0,i(!0))}).catch(()=>{a||(a=!0,i(!1))})})}async function p(e){let t=await n(e);return new Promise(e=>{let n=!1,i=r({data:t.slice(0)});i.onPassword=()=>{n||(n=!0,e(!0),i.destroy().catch(()=>{}))},i.promise.then(t=>{t.destroy(),n||(n=!0,e(!1))}).catch(()=>{n||(n=!0,e(!1))})})}async function m(t,r){let i=await n(t),a=new Uint8Array(i),o=await e(a,r);return new File([new Uint8Array(o.bytes)],t.name,{type:`application/pdf`})}async function h(e){l&&await l;let t=await n(e);if(c){if(await s(t,c))try{return await m(e,c)}catch{c=null}else c=null}let r=function(){let e=u(`password-modal`);return e||(e=document.createElement(`div`),e.id=`password-modal`,e.className=`fixed inset-0 bg-black/70 backdrop-blur-sm z-[100] hidden items-center justify-center p-4`,e.innerHTML=`
    <div class="bg-gray-800 rounded-xl border border-gray-700 shadow-2xl max-w-md w-full overflow-hidden">
      <div class="p-6">
        <div class="flex items-start gap-4 mb-4">
          <div class="w-12 h-12 flex items-center justify-center rounded-full bg-indigo-500/10 flex-shrink-0">
            <i data-lucide="lock" class="w-6 h-6 text-indigo-400"></i>
          </div>
          <div class="flex-1">
            <h3 id="password-modal-title" class="text-xl font-bold text-white mb-1">${o(`Password Required`)}</h3>
            <p id="password-modal-subtitle" class="text-gray-400 text-sm truncate"></p>
          </div>
        </div>
        <div class="mt-4">
          <div class="relative">
            <input type="password" id="password-modal-input"
              class="w-full bg-gray-700 border border-gray-600 text-gray-200 rounded-lg px-4 py-2.5 pr-10 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="${o(`Enter password`)}" autocomplete="off" />
            <button id="password-modal-toggle" type="button"
              class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-200">
              <i data-lucide="eye" class="w-4 h-4"></i>
            </button>
          </div>
          <p id="password-modal-error" class="text-xs text-red-400 mt-2 hidden"></p>
          <p id="password-modal-progress" class="text-xs text-gray-400 mt-2 hidden"></p>
        </div>
      </div>
      <div class="flex gap-3 p-4 border-t border-gray-700">
        <button id="password-modal-cancel"
          class="flex-1 px-4 py-2.5 bg-gray-700 hover:bg-gray-600 text-white rounded-lg font-medium transition-colors">
          ${o(`Skip`)}
        </button>
        <button id="password-modal-submit"
          class="flex-1 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors">
          ${o(`Unlock`)}
        </button>
      </div>
    </div>`,document.body.appendChild(e),e)}(),d=u(`password-modal-input`),p=u(`password-modal-title`),h=u(`password-modal-subtitle`),g=u(`password-modal-error`),_=u(`password-modal-progress`),v=u(`password-modal-submit`),y=u(`password-modal-cancel`),b=u(`password-modal-toggle`);if(!d||!v||!y)return null;p&&(p.textContent=f(`Password Required`)),h&&(h.textContent=e.name),g&&(g.textContent=``,g.classList.add(`hidden`)),_&&(_.textContent=``,_.classList.add(`hidden`)),d.value=``,d.type=`password`,v.disabled=!1,v.textContent=f(`Unlock`),v.dataset.originalText=f(`Unlock`),y.disabled=!1,y.textContent=f(`Skip`),r.classList.remove(`hidden`),r.classList.add(`flex`),a({icons:i}),setTimeout(()=>d.focus(),100);let x=new Promise(n=>{let o=!1,l=!1;function u(e){o||(o=!0,r.classList.add(`hidden`),r.classList.remove(`flex`),v.removeEventListener(`click`,p),y.removeEventListener(`click`,h),d.removeEventListener(`keydown`,x),b&&b.removeEventListener(`click`,S),n(e))}async function p(){if(l)return;let n=d.value;if(!n)g&&(g.textContent=f(`Please enter a password`),g.classList.remove(`hidden`));else if(g&&g.classList.add(`hidden`),l=!0,v.disabled=!0,y.disabled=!0,_&&(_.textContent=f(`Validating...`),_.classList.remove(`hidden`)),!await s(t,n))l=!1,v.disabled=!1,y.disabled=!1,_&&_.classList.add(`hidden`),d.value=``,d.focus(),g&&(g.textContent=f(`Incorrect password. Please try again.`),g.classList.remove(`hidden`));else{_&&(_.textContent=f(`Decrypting...`));try{let t=await m(e,n);c=n,_&&_.classList.add(`hidden`),u(t)}catch{l=!1,v.disabled=!1,y.disabled=!1,_&&_.classList.add(`hidden`),g&&(g.textContent=f(`Failed to decrypt. Try the Decrypt tool instead.`),g.classList.remove(`hidden`))}}}function h(){l||u(null)}function x(e){e.key===`Enter`?(e.preventDefault(),p()):e.key===`Escape`&&(e.preventDefault(),h())}function S(){let e=d.type===`password`;d.type=e?`text`:`password`;let t=b?.querySelector(`i[data-lucide]`);t&&t.setAttribute(`data-lucide`,e?`eye-off`:`eye`),a({icons:i})}v.addEventListener(`click`,p),y.addEventListener(`click`,h),d.addEventListener(`keydown`,x),b&&b.addEventListener(`click`,S)});return l=x,x.finally(()=>{l===x&&(l=null)}),x}async function g(e,t){l&&await l;let r=new Map;if(t.length===0)return r;if(t.length===1){let n=t[0],i=await h(e[n]);return i&&r.set(n,i),r}if(c){let i=!0;for(let r of t)if(!await s(await n(e[r]),c)){i=!1,c=null;break}if(i&&c){let n=new Map,i=!0;for(let r of t)try{n.set(r,await m(e[r],c))}catch{c=null,i=!1;break}if(i&&n.size===t.length){for(let[e,t]of n)r.set(e,t);return r}}}let p=t.map(t=>e[t].name),g=function(){let e=u(`password-batch-modal`);return e||(e=document.createElement(`div`),e.id=`password-batch-modal`,e.className=`fixed inset-0 bg-black/70 backdrop-blur-sm z-[100] hidden items-center justify-center p-4`,e.innerHTML=`
    <div class="bg-gray-800 rounded-xl border border-gray-700 shadow-2xl max-w-lg w-full max-h-[90vh] flex flex-col overflow-hidden">
      <div class="p-6 overflow-y-auto flex-1 min-h-0">
        <div class="flex items-start gap-4 mb-4">
          <div class="w-12 h-12 flex items-center justify-center rounded-full bg-indigo-500/10 flex-shrink-0">
            <i data-lucide="lock" class="w-6 h-6 text-indigo-400"></i>
          </div>
          <div class="flex-1">
            <h3 id="batch-modal-title" class="text-xl font-bold text-white mb-1"></h3>
            <p class="text-gray-400 text-sm">${o(`Enter passwords for each encrypted file`)}</p>
          </div>
        </div>
        <div class="flex items-center gap-2 mt-3 mb-3">
          <input type="checkbox" id="batch-modal-same-pw" checked
            class="w-4 h-4 rounded bg-gray-700 border-gray-600 text-indigo-500 focus:ring-indigo-500 focus:ring-offset-0 cursor-pointer" />
          <label for="batch-modal-same-pw" class="text-sm text-gray-300 cursor-pointer select-none">${o(`Use same password for all files`)}</label>
        </div>
        <div id="batch-modal-shared" class="mb-3">
          <div class="relative">
            <input type="password" id="batch-modal-shared-input"
              class="w-full bg-gray-700 border border-gray-600 text-gray-200 rounded-lg px-4 py-2.5 pr-10 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="${o(`Password for all files`)}" autocomplete="off" />
            <button id="batch-modal-shared-toggle" type="button"
              class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-200">
              <i data-lucide="eye" class="w-4 h-4"></i>
            </button>
          </div>
        </div>
        <div id="batch-modal-filelist" class="space-y-2 hidden"></div>
        <p id="batch-modal-error" class="text-xs text-red-400 mt-2 hidden"></p>
        <p id="batch-modal-progress" class="text-xs text-gray-400 mt-2 hidden"></p>
      </div>
      <div class="flex gap-3 p-4 border-t border-gray-700 flex-shrink-0">
        <button id="batch-modal-cancel"
          class="flex-1 px-4 py-2.5 bg-gray-700 hover:bg-gray-600 text-white rounded-lg font-medium transition-colors">
          ${o(`Skip All`)}
        </button>
        <button id="batch-modal-submit"
          class="flex-1 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors">
          ${o(`Unlock All`)}
        </button>
      </div>
    </div>`,document.body.appendChild(e),e)}(),_=u(`batch-modal-title`),v=u(`batch-modal-same-pw`),y=u(`batch-modal-shared`),b=u(`batch-modal-shared-input`),x=u(`batch-modal-shared-toggle`),S=u(`batch-modal-filelist`),C=u(`batch-modal-error`),w=u(`batch-modal-progress`),T=u(`batch-modal-submit`),E=u(`batch-modal-cancel`);if(!T||!E||!v||!b||!S)return r;_&&(_.textContent=f(`{{length}} Files Need a Password`,{length:p.length})),v.checked=!0,b.value=``,b.type=`password`,y&&y.classList.remove(`hidden`),S.classList.add(`hidden`),S.innerHTML=p.map((e,t)=>`<div class="flex items-center gap-2 p-2 bg-gray-700/50 rounded-lg transition-all" data-file-idx="${t}">
          <i data-lucide="file-lock" class="w-4 h-4 text-indigo-400 flex-shrink-0" data-icon-idx="${t}"></i>
          <span class="text-sm text-gray-300 truncate flex-1" title="${d(e)}">${d(e)}</span>
          <div class="flex items-center gap-1.5 flex-shrink-0">
            <input type="password" data-pw-idx="${t}" placeholder="${o(`Password`)}"
              class="w-32 bg-gray-600 border border-gray-500 text-gray-200 rounded px-2 py-1 text-xs focus:ring-1 focus:ring-indigo-500 focus:border-transparent" autocomplete="off" />
            <button type="button" data-skip-idx="${t}" title="${o(`Skip this file`)}"
              class="p-1 rounded text-gray-400 hover:text-red-400 hover:bg-gray-600 transition-colors">
              <i data-lucide="x" class="w-3.5 h-3.5"></i>
            </button>
          </div>
        </div>`).join(``),C&&(C.textContent=``,C.classList.add(`hidden`)),w&&(w.textContent=``,w.classList.add(`hidden`)),T.disabled=!1,T.textContent=f(`Unlock All`),T.dataset.originalText=f(`Unlock All`),E.disabled=!1,g.classList.remove(`hidden`),g.classList.add(`flex`),a({icons:i}),setTimeout(()=>b.focus(),100);let D=new Promise(o=>{let l=!1,u=!1,d=new Set,h=new Set;function _(e=!1){let t=h.size>0;E.textContent=f(t?`Skip Remaining`:`Skip All`);let n=function(){let e=0;for(let t=0;t<p.length;t++)!d.has(t)&&!h.has(t)&&e++;return e}();e&&n===0?j(r):t&&(T.textContent=f(`Unlock Remaining ({{remaining}})`,{remaining:n}),T.dataset.originalText=T.textContent)}function D(){let e=v.checked;if(y&&y.classList.toggle(`hidden`,!e),S.classList.toggle(`hidden`,e),e)setTimeout(()=>b.focus(),50);else{let e=S.querySelector(`input[data-pw-idx]:not(:disabled)`);e&&setTimeout(()=>e.focus(),50)}}function O(e){h.add(e);let t=S.querySelector(`[data-file-idx="${e}"]`);if(!t)return;t.classList.remove(`border`,`border-red-500/50`),t.classList.add(`opacity-50`,`border`,`border-green-500/50`);let n=t.querySelector(`input[data-pw-idx]`);n&&(n.disabled=!0);let r=t.querySelector(`[data-skip-idx]`);r&&r.classList.add(`hidden`);let o=t.querySelector(`[data-icon-idx="${e}"]`);o&&(o.setAttribute(`data-lucide`,`check-circle`),o.classList.remove(`text-indigo-400`),o.classList.add(`text-green-400`)),a({icons:i})}function k(e){let t=S.querySelector(`[data-file-idx="${e}"]`);if(!t)return;t.classList.remove(`border-green-500/50`),t.classList.add(`border`,`border-red-500/50`);let n=t.querySelector(`input[data-pw-idx]`);n&&(n.value=``,n.focus(),n.classList.add(`border-red-500`),setTimeout(()=>n.classList.remove(`border-red-500`),2e3))}function A(e){if(u)return;let t=e.target.closest(`[data-skip-idx]`);if(!t||t.dataset.skipIdx===void 0)return;let n=parseInt(t.dataset.skipIdx,10);if(isNaN(n)||h.has(n))return;let r=S.querySelector(`[data-file-idx="${n}"]`);if(r){if(d.has(n)){d.delete(n),r.classList.remove(`opacity-40`);let e=r.querySelector(`input[data-pw-idx]`);e&&(e.disabled=!1),t.title=f(`Skip this file`)}else{d.add(n),r.classList.add(`opacity-40`),r.classList.remove(`border`,`border-red-500/50`);let e=r.querySelector(`input[data-pw-idx]`);e&&(e.disabled=!0),t.title=f(`Include this file`)}_(!0)}}function j(e){l||(l=!0,g.classList.add(`hidden`),g.classList.remove(`flex`),T.removeEventListener(`click`,M),E.removeEventListener(`click`,N),v.removeEventListener(`change`,D),S.removeEventListener(`click`,A),x&&x.removeEventListener(`click`,F),b.removeEventListener(`keydown`,P),o(e))}async function M(){if(u)return;let i=v.checked,a=[];for(let e=0;e<p.length;e++){if(d.has(e)||h.has(e))continue;let t;if(!(t=i?b.value:S.querySelector(`input[data-pw-idx="${e}"]`)?.value||``)){if(C){let t=i?f(`Please enter a password`):f(`Please enter a password for {{i}} or skip it`,{i:p[e]});C.textContent=t,C.classList.remove(`hidden`)}return}a.push({localIdx:e,password:t})}if(a.length===0){j(r);return}C&&C.classList.add(`hidden`),u=!0,T.disabled=!0,E.disabled=!0;let o=[];for(let i=0;i<a.length;i++){let{localIdx:c,password:l}=a[i],u=t[c];if(w&&(w.textContent=f(`Validating {{n}} of {{length}}: {{name}}`,{n:i+1,length:a.length,name:e[u].name}),w.classList.remove(`hidden`)),!await s(await n(e[u]),l))o.push(e[u].name),k(c);else{w&&(w.textContent=f(`Decrypting {{n}} of {{length}}: {{name}}`,{n:i+1,length:a.length,name:e[u].name}));try{let t=await m(e[u],l);r.set(u,t),O(c)}catch{o.push(e[u].name),k(c)}}}if(w&&w.classList.add(`hidden`),u=!1,T.disabled=!1,E.disabled=!1,o.length>0){if(C&&(C.textContent=f(`Wrong password for: {{join}}`,{join:o.join(`, `)}),C.classList.remove(`hidden`)),v.checked)b.value=``,b.focus();else{let e=S.querySelector(`input[data-pw-idx]:not(:disabled)`);e&&e.focus()}_(),T.textContent=f(`Retry Failed`)}else i&&a.length>0&&(c=a[0].password),_(),l||j(r)}function N(){u||j(r)}function P(e){e.key===`Enter`?(e.preventDefault(),M()):e.key===`Escape`&&(e.preventDefault(),N())}function F(){let e=b.type===`password`;b.type=e?`text`:`password`;let t=x?.querySelector(`i[data-lucide]`);t&&t.setAttribute(`data-lucide`,e?`eye-off`:`eye`),a({icons:i})}v.addEventListener(`change`,D),T.addEventListener(`click`,M),E.addEventListener(`click`,N),S.addEventListener(`click`,A),b.addEventListener(`keydown`,P),x&&x.addEventListener(`click`,F)});return l=D,D.finally(()=>{l===D&&(l=null)}),D}async function _(e,t,i){let a=await n(e),o=e;try{return{pdf:await r(a.slice(0)).promise,bytes:a,file:o}}catch(e){if(e&&typeof e==`object`&&`name`in e&&e.name===`PasswordException`){let e=await h(o);return e?(o=e,t&&i!==void 0&&(t[i]=e),a=await n(e),{pdf:await r(a.slice(0)).promise,bytes:a,file:o}):null}throw e}}async function v(e){let t=[];for(let n=0;n<e.length;n++)await p(e[n])&&t.push(n);if(t.length===0)return[...e];let n=await g(e,t),r=new Set(t.filter(e=>!n.has(e))),i=[];for(let t=0;t<e.length;t++)r.has(t)||i.push(n.get(t)??e[t]);return i}export{_ as n,v as t};