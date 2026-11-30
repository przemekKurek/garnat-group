(function(){'use strict';
var dialog=document.getElementById('catalog-dialog'),stage=document.getElementById('leaflet-stage'),book=document.getElementById('leaflet-book'),prev=document.getElementById('leaflet-prev'),next=document.getElementById('leaflet-next'),zoom=document.getElementById('leaflet-zoom'),media=window.matchMedia('(max-width:800px), (pointer:coarse) and (max-width:1100px)'),tabs=dialog.querySelector('.leaflet-pages');
var copy=document.documentElement.lang==='en'?{
 page: "Page ",
 pages: "Pages ",
 of: " of ",
 collection: "GARNAT GROUP / Collection",
 inspiration: "Inspiration ",
 image: "Catalog image",
 folio: "GARNAT GROUP · INSPIRATION",
 goToPage: "Go to page ",
 zoomIn: "Zoom in +",
 zoomOut: "Zoom out −",
 imageRetry: "The image couldn’t load. Try again"
}:{
 page: "Strona ",
 pages: "Strony ",
 of: " z ",
 collection: "GARNAT GROUP / Kolekcja",
 inspiration: "Inspiracja ",
 image: "Grafika katalogowa",
 folio: "GARNAT GROUP · INSPIRACJE",
 goToPage: "Przejdź do strony ",
 zoomIn: "Powiększ +",
 zoomOut: "Pomniejsz −",
 imageRetry: "Nie udało się wczytać grafiki. Spróbuj ponownie"
};
var categorySelect=document.getElementById('catalog-category'),selectedCategory='';
var sizeSelect=document.getElementById('catalog-logo-size'),sizeControl=document.getElementById('catalog-size-control'),currentLogoSize='medium';
var background=Array.from(document.querySelectorAll('.site-header,main,.site-footer'));
var entries=Array.isArray(window.GARNAT_KATALOG)?window.GARNAT_KATALOG:[],index=0,opener,startX=0,startY=0,catalogOpened=false,activePage=0,fitFrame=0;
function el(tag,cls,text){var node=document.createElement(tag);if(cls)node.className=cls;if(text!==undefined)node.textContent=text;return node;}
function photoFrame(entry,img){
 var stage=el('div','catalog-photo-stage'),photo=el('span','catalog-photo');
 photo.style.setProperty('--photo-ratio',entry.photo.ratio);
 photo.style.setProperty('--mark-x',entry.photo.x+'%');
 photo.style.setProperty('--mark-y',entry.photo.y+'%');
 photo.style.setProperty('--mark-width',entry.photo.width+'%');
 photo.style.setProperty('--mark-angle',entry.photo.angle+'deg');
 var mark=el('span','catalog-photo-mark');
 mark.setAttribute('aria-hidden','true');
 photo.append(img,mark);
 stage.appendChild(photo);
 return stage;
}
function photoCredit(entry){
 var link=el('a','catalog-photo-credit',document.documentElement.lang==='en'?'Photo source':'Źródło zdjęcia');
 link.href='catalog-photo-credits.html#'+encodeURIComponent(entry.photo.credit);
 link.target='_blank';
 link.rel='noopener';
 return link;
}
entries.forEach(function(entry,i){var article=el('article','leaflet-page');article.dataset.page=String(i+1);article.hidden=true;article.setAttribute('aria-label',copy.page+(i+2)+': '+entry.title);article.appendChild(el('div','eyebrow',entry.category||copy.collection));article.appendChild(el('h3','',entry.title||copy.inspiration+(i+1)));var img=el('img');img.dataset.src=entry.src;img.alt=entry.description||entry.title||copy.image;img.decoding='async';article.appendChild(entry.photo?photoFrame(entry,img):img);if(entry.description)article.appendChild(el('p','page-desc',entry.description));var folio=el('div','page-folio');folio.appendChild(entry.photo?photoCredit(entry):el('span','',copy.folio));folio.appendChild(el('span','',String(i+2).padStart(2,'0')+' / '+String(entries.length+1).padStart(2,'0')));article.appendChild(folio);book.appendChild(article);});
var pages=Array.from(book.querySelectorAll('[data-page]'));
pages.forEach(function(page,i){var button=el('button','',String(i+1));button.type='button';button.dataset.goto=String(i);button.setAttribute('aria-label',copy.goToPage+(i+1));button.addEventListener('click',function(){index=groups().findIndex(function(g){return g.indexOf(i)!==-1;});render();});tabs.appendChild(button);});
function groups(){var visible=[];entries.forEach(function(e,i){if(!selectedCategory||e.category===selectedCategory)visible.push(i+1);});var list=selectedCategory?[]:[[0]];for(var i=0;i<visible.length;i+=media.matches?1:2){list.push(visible.slice(i,i+(media.matches?1:2)));}return list.length?list:[[0]];}
function fitMobileBook(){
 var mobile=media.matches;dialog.classList.toggle('is-mobile',mobile);
 if(!mobile){dialog.style.removeProperty('--catalog-height');dialog.classList.remove('is-compact');book.style.removeProperty('width');book.style.removeProperty('height');return;}
 if(!dialog.classList.contains('is-open'))return;
 var viewport=window.visualViewport;
 var height=viewport&&viewport.scale===1?viewport.height:window.innerHeight;
 dialog.style.setProperty('--catalog-height',Math.round(height)+'px');
 var style=getComputedStyle(stage);
 var availableWidth=stage.clientWidth-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight);
 var availableHeight=stage.clientHeight-parseFloat(style.paddingTop)-parseFloat(style.paddingBottom);
 var width=Math.max(1,Math.min(availableWidth,availableHeight*.75));
 var factor=stage.classList.contains('is-zoomed')?1.8:1;
 dialog.style.setProperty('--mobile-page-width',Math.floor(width*factor)+'px');book.style.width=Math.floor(width*factor)+'px';book.style.height=Math.floor(width/.75*factor)+'px';
 dialog.classList.toggle('is-compact',availableHeight<340);
}
function scheduleFit(){if(!dialog.classList.contains('is-open'))return;cancelAnimationFrame(fitFrame);fitFrame=requestAnimationFrame(fitMobileBook);}
function clearZoom(){stage.classList.remove('is-zoomed');zoom.setAttribute('aria-pressed','false');zoom.textContent=copy.zoomIn;}
function loadVisibleImages(){if(!catalogOpened)return;pages.forEach(function(page){if(page.hidden)return;var entry=entries[Number(page.dataset.page)-1];if(!entry)return;var img=page.querySelector('img'),path=entry.variants&&entry.variants[currentLogoSize]||entry.src;if(img.dataset.loadedPath===path)return;img.dataset.loadedPath=path;img.onload=function(){var error=page.querySelector('.image-retry');if(error)error.remove();};img.onerror=function(){if(page.querySelector('.image-retry'))return;var retry=el('button','image-retry',copy.imageRetry);retry.type='button';retry.addEventListener('click',function(){img.src=img.dataset.loadedPath;});(img.closest('.catalog-photo-stage')||img).insertAdjacentElement('afterend',retry);};img.alt=(entry.description||entry.title)+(entry.variants?(document.documentElement.lang==='en'?' Mark size: ':' Wielkość znaku: ')+(document.documentElement.lang==='en'?{small:'small',medium:'medium',large:'large'}:{small:'mały',medium:'średni',large:'duży'})[currentLogoSize]+'.':'');img.src=path;delete img.dataset.src;});}
function syncLogoSizes(active){var variants=active.filter(function(n){return n>0&&entries[n-1].variants;}).map(function(n){return entries[n-1].variants;});var sizes=variants.length?['small','medium','large'].filter(function(size){return variants.every(function(v){return !!v[size];});}):[];sizeControl.hidden=sizes.length<2;sizeSelect.disabled=sizeControl.hidden;var labels=document.documentElement.lang==='en'?{small:'Small',medium:'Medium',large:'Large'}:{small:'Mały',medium:'Średni',large:'Duży'};sizeSelect.replaceChildren();sizes.forEach(function(size){var option=el('option','',labels[size]);option.value=size;sizeSelect.appendChild(option);});if(sizes.length&&sizes.indexOf(currentLogoSize)===-1)currentLogoSize=sizes.indexOf('medium')!==-1?'medium':sizes[0];sizeSelect.value=currentLogoSize;}
function render(){var sets=groups();index=Math.max(0,Math.min(index,sets.length-1));var active=sets[index];activePage=active[0];syncLogoSizes(active);pages.forEach(function(p,i){p.hidden=active.indexOf(i)===-1;});tabs.querySelectorAll('button').forEach(function(b){var n=Number(b.dataset.goto);b.hidden=!!selectedCategory&&(n===0||entries[n-1].category!==selectedCategory);});prev.disabled=index===0;next.disabled=index===sets.length-1;if(document.activeElement===prev&&prev.disabled||document.activeElement===next&&next.disabled)dialog.focus({preventScroll:true});var positions=selectedCategory?sets.flat().indexOf(active[0])+1:active[0]+1;var total=selectedCategory?sets.flat().length:pages.length;document.getElementById('leaflet-counter').textContent=selectedCategory?(active.length>1?copy.pages+positions+'–'+(positions+active.length-1):copy.page+positions)+copy.of+total:(active.length>1?copy.pages+(active[0]+1)+'–'+(active[1]+1):copy.page+(active[0]+1))+copy.of+pages.length;tabs.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-current',String(active.indexOf(Number(b.dataset.goto))!==-1));});clearZoom();stage.scrollTop=0;stage.scrollLeft=0;stage.classList.remove('turning');void stage.offsetWidth;stage.classList.add('turning');loadVisibleImages();fitMobileBook();}
function openCatalog(link){opener=link;catalogOpened=true;selectedCategory=link&&link.dataset.category||'';categorySelect.value=selectedCategory;index=0;if(link&&link.dataset.product){var target=entries.findIndex(function(e){return e.id===link.dataset.product;})+1;if(target>0)index=groups().findIndex(function(g){return g.indexOf(target)!==-1;});}render();dialog.classList.add('is-open');document.body.classList.add('catalog-open');background.forEach(function(n){n.inert=true;});document.getElementById('catalog-close').focus();fitMobileBook();}
document.querySelectorAll('[data-catalog-open]').forEach(function(link){link.addEventListener('click',function(e){e.preventDefault();openCatalog(link);});});
sizeSelect.addEventListener('change',function(){currentLogoSize=this.value;loadVisibleImages();scheduleFit();});
categorySelect.addEventListener('change',function(){selectedCategory=this.value;index=0;render();});
prev.addEventListener('click',function(){index--;render();});next.addEventListener('click',function(){index++;render();});
zoom.addEventListener('click',function(){var on=stage.classList.toggle('is-zoomed');zoom.setAttribute('aria-pressed',String(on));zoom.textContent=on?copy.zoomOut:copy.zoomIn;fitMobileBook();});
function closeCatalog(){dialog.classList.remove('is-open');document.body.classList.remove('catalog-open');background.forEach(function(n){n.inert=false;});if(location.hash==='#catalog-dialog')history.replaceState(null,'',location.pathname+location.search+'#katalog');if(document.fullscreenElement===dialog&&document.exitFullscreen)document.exitFullscreen().catch(function(){});if(opener&&opener.getClientRects().length)opener.focus();else{var menu=document.querySelector('.mobile-menu summary');if(menu&&menu.getClientRects().length)menu.focus();}}
document.getElementById('catalog-close').addEventListener('click',function(e){e.preventDefault();closeCatalog();});
document.getElementById('leaflet-fullscreen').addEventListener('click',function(){if(document.fullscreenElement&&document.exitFullscreen)document.exitFullscreen().catch(function(){});else if(dialog.requestFullscreen)dialog.requestFullscreen().catch(function(){});});
dialog.addEventListener('keydown',function(e){if(e.target.tagName==='SELECT'&&e.key!=='Escape'&&e.key!=='Tab')return;if(e.key==='Escape'){e.preventDefault();closeCatalog();}else if(e.key==='Tab'){var f=Array.from(dialog.querySelectorAll('a[href],button:not([disabled]):not([hidden]),select')).filter(function(node){return !node.disabled&&node.getClientRects().length;});if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f[f.length-1].focus();}else if(!e.shiftKey&&document.activeElement===f[f.length-1]){e.preventDefault();f[0].focus();}}else if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();index+=e.key==='ArrowRight'?1:-1;render();}else if(e.key==='Home'||e.key==='End'){e.preventDefault();index=e.key==='Home'?0:groups().length-1;render();}});
stage.addEventListener('touchstart',function(e){if(e.touches.length!==1)return;startX=e.touches[0].clientX;startY=e.touches[0].clientY;},{passive:true});stage.addEventListener('touchend',function(e){if(stage.classList.contains('is-zoomed')||!e.changedTouches.length)return;var dx=e.changedTouches[0].clientX-startX,dy=e.changedTouches[0].clientY-startY;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.4){index+=dx<0?1:-1;render();}},{passive:true});
function resize(){var target=activePage;index=groups().findIndex(function(g){return g.indexOf(target)!==-1;});render();}if(media.addEventListener)media.addEventListener('change',resize);else if(media.addListener)media.addListener(resize);
var lastLayoutWidth=window.innerWidth;window.addEventListener('resize',function(){if(window.innerWidth!==lastLayoutWidth){lastLayoutWidth=window.innerWidth;resize();}else scheduleFit();});if(window.visualViewport)window.visualViewport.addEventListener('resize',scheduleFit);
render();dialog.classList.add('js-ready');fitMobileBook();if(location.hash==='#catalog-dialog')openCatalog(null);
})();
