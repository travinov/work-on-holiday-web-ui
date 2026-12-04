import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import {flushSync} from 'react-dom';
import {Theme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral/built';
import {InternationalizationProvider} from '@astryxdesign/core/i18n';
import ru from '@astryxdesign/core/locales/ru-RU.json';
import {Button} from '@astryxdesign/core/Button';
import {Badge} from '@astryxdesign/core/Badge';
import {TextInput} from '@astryxdesign/core/TextInput';
import './theme.css';

const roots=[];
function mount(container,element){const root=createRoot(container);roots.push(root);flushSync(()=>root.render(<InternationalizationProvider locale="ru-RU" messages={{'ru-RU':ru}}>{element}</InternationalizationProvider>));}
function propsFrom(node){const attrs={};for(const a of node.attributes){if(a.name.startsWith('data-')||a.name.startsWith('aria-')||['id','title','name','value','form','target','rel'].includes(a.name))attrs[a.name]=a.value;}return attrs;}
function enhanceButton(node){
 // Keep initially disabled controls native: existing scripts enable them later.
 if(node.disabled||node.hasAttribute('onclick'))return;
 const attrs=propsFrom(node),label=node.textContent.trim()||node.getAttribute('aria-label')||node.title;
 if(!label)return;
 const svg=node.querySelector('svg');
 const icon=svg?<span className="woh-icon" aria-hidden="true" dangerouslySetInnerHTML={{__html:svg.outerHTML}}/>:undefined;
 const variant=node.className.includes('danger')?'destructive':node.classList.contains('btn-primary')?'primary':node.className.includes('ghost')?'ghost':'secondary';
 const placeholder=document.createElement('span');placeholder.className='astryx-mount';node.replaceWith(placeholder);
 const className=node.className+' woh-button';
 mount(placeholder,<Button {...attrs} className={className} label={label} variant={variant} size="lg" icon={icon} isIconOnly={!node.textContent.trim()&&!!icon} type={node.tagName==='BUTTON'?(node.getAttribute('type')||'submit'):undefined} href={node.tagName==='A'?node.getAttribute('href'):undefined}><span data-woh-button-label>{node.textContent.trim()||label}</span></Button>);
}
function LoginInput({node}){
 const [value,setValue]=useState(node.value);
 const label=node.getAttribute('aria-label')||[...node.labels].map(x=>x.textContent.trim()).join(' ')||node.placeholder;
 return <TextInput {...propsFrom(node)} id={node.id||undefined} htmlName={node.name} label={label||'Поле ввода'} isLabelHidden type={node.type} value={value} onChange={setValue} isRequired={node.required} maxLength={node.maxLength>0?node.maxLength:undefined} autoComplete={node.autocomplete} placeholder={node.placeholder} size="lg" width="100%"/>;
}
function ThemeControl(){
 const [mode,setMode]=useState(()=>{try{return localStorage.getItem('woh-astryx-mode')==='dark'?'dark':'light'}catch{return 'light'}});
 const toggle=()=>{const next=mode==='light'?'dark':'light';setMode(next);try{localStorage.setItem('woh-astryx-mode',next)}catch{}};
 return <Theme theme={neutralTheme} mode={mode}><Button label={mode==='light'?'Тёмная тема':'Светлая тема'} variant="ghost" size="sm" onClick={toggle}/></Theme>;
}
async function runPageScripts(){
 // Preserve source order: shared scripts first, then each page's existing logic.
 for(const original of document.querySelector('#astryx-page-scripts').content.querySelectorAll('script')){
  const script=document.createElement('script');
  if(original.src){script.src=original.src;script.async=false;await new Promise((resolve,reject)=>{script.onload=resolve;script.onerror=reject;document.body.append(script)});}
  else{script.textContent=original.textContent;document.body.append(script);}
 }
}
async function boot(){
 mount(document.getElementById('astryx-theme'),<ThemeControl/>);
 document.querySelectorAll('button.btn,a.btn').forEach(enhanceButton);
 // Only independent login inputs become React-controlled. Business forms keep
 // their native controls and all date/time, draft, six-system and lock behavior.
 document.querySelectorAll('.entry-form input:not([type=hidden]),input.login-input').forEach(node=>{
  if(!['text','password','email'].includes(node.type))return;
  const host=document.createElement('span');host.className='astryx-login-field';
  // Capture label before detaching the element.
  if(!node.getAttribute('aria-label'))node.setAttribute('aria-label',[...node.labels].map(l=>l.textContent.trim()).join(' ')||node.placeholder);
  node.replaceWith(host);mount(host,<LoginInput node={node}/>);
 });
 document.querySelectorAll('.badge').forEach(node=>{
  const label=node.textContent.trim();const variant=node.classList.contains('in_progress')?'warning':node.classList.contains('active')?'info':node.classList.contains('in_fact')||node.classList.contains('completed')?'success':node.classList.contains('cancelled')?'error':'neutral';
  node.classList.add('astryx-status');mount(node,<Badge label={label} variant={variant}/>);
 });
 const nav=document.getElementById('app-navigation'),toggle=document.getElementById('astryx-menu');
 const closeNav=()=>{nav.classList.remove('show');toggle.setAttribute('aria-expanded','false')};
 toggle.addEventListener('click',()=>{const shown=nav.classList.toggle('show');toggle.setAttribute('aria-expanded',String(shown))});
 document.addEventListener('keydown',event=>{if(event.key==='Escape'&&nav.classList.contains('show')){closeNav();toggle.focus()}});
 // Native dialogs remain the same elements referenced by each existing script.
 document.querySelectorAll('dialog').forEach(dialog=>dialog.addEventListener('click',e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()}}));
 await runPageScripts();
 document.documentElement.dataset.astryxReady='true';
 document.dispatchEvent(new Event('astryx:ready'));
}
boot().catch(error=>{console.error('Astryx initialization failed',error);document.getElementById('astryx-load-error').hidden=false;});
