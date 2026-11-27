(function(){

var DDMG_PAL={aurora:['#5b8cff','#8b5cf6','#ec4899','#22d3ee','#34d399','#f59e0b'],sunset:['#ff7a45','#ff4d7e','#f5b301','#b83280','#ff9a62','#7c3aed'],ocean:['#0ea5e9','#2563eb','#06b6d4','#14b8a6','#6366f1','#38bdf8'],mint:['#10b981','#06b6d4','#84cc16','#0ea5a4','#22c55e','#3b82f6'],candy:['#f472b6','#a78bfa','#60a5fa','#34d399','#fbbf24','#fb7185'],graphite:['#475569','#64748b','#334155','#0f766e','#7c3aed','#94a3b8']};
function ddmgConfig(theme,dark){
  var p=DDMG_PAL[theme];
  if(!p)return {startOnLoad:false,securityLevel:'strict',theme:theme==='glass'?(dark?'dark':'default'):theme};
  var v={darkMode:dark,background:'transparent',fontFamily:'-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif',fontSize:'15px',
   primaryColor:p[0],primaryTextColor:'#ffffff',primaryBorderColor:'rgba(255,255,255,.55)',secondaryColor:p[1],secondaryTextColor:'#ffffff',secondaryBorderColor:'rgba(255,255,255,.55)',tertiaryColor:p[2],tertiaryTextColor:'#ffffff',tertiaryBorderColor:'rgba(255,255,255,.55)',
   lineColor:dark?'#d5d9ea':'#4b5270',textColor:dark?'#f2f4f8':'#1b1f33',mainBkg:p[0],nodeBorder:'rgba(255,255,255,.6)',clusterBkg:dark?'rgba(255,255,255,.07)':'rgba(255,255,255,.45)',clusterBorder:dark?'rgba(255,255,255,.25)':'rgba(80,90,130,.35)',
   edgeLabelBackground:'rgba(255,255,255,0)',titleColor:dark?'#f2f4f8':'#1b1f33',
   actorBkg:p[0],actorTextColor:'#fff',actorBorder:'rgba(255,255,255,.6)',signalColor:dark?'#d5d9ea':'#4b5270',signalTextColor:dark?'#f2f4f8':'#1b1f33',noteBkgColor:'#fff3c4',noteTextColor:'#4a3b00',labelBoxBkgColor:p[1],labelTextColor:'#fff',
   pieOuterStrokeWidth:'0px',pieStrokeColor:'rgba(255,255,255,.8)',pieStrokeWidth:'2px',pieTitleTextColor:dark?'#f2f4f8':'#1b1f33',pieLegendTextColor:dark?'#f2f4f8':'#1b1f33',pieSectionTextColor:'#fff',
   taskBkgColor:p[0],taskBorderColor:'rgba(255,255,255,.6)',taskTextColor:'#fff',activeTaskBkgColor:p[2],doneTaskBkgColor:p[4],gridColor:dark?'rgba(255,255,255,.18)':'rgba(70,80,120,.2)',sectionBkgColor:dark?'rgba(255,255,255,.06)':'rgba(255,255,255,.4)',altSectionBkgColor:'transparent'};
  for(var i=0;i<12;i++){v['cScale'+i]=p[i%p.length];v['cScaleLabel'+i]='#ffffff';v['pie'+(i+1)]=p[i%p.length];}
  return {startOnLoad:false,securityLevel:'strict',theme:'base',themeVariables:v,flowchart:{curve:'basis',htmlLabels:true,padding:14},themeCSS:'.edgeLabel span,.edgeLabel p,.edgeLabel div{color:'+(dark?'#f2f4f8':'#1b1f33')+'!important;font-weight:600}.edgeLabel,.edgeLabel p,.labelBkg{background:transparent!important}.edgeLabel rect{fill:transparent!important;opacity:0}.node rect,.node polygon,.node circle,.node ellipse,.node path{filter:drop-shadow(0 4px 10px rgba(30,40,90,.25));stroke-width:1.5px}.edgePath path,.flowchart-link{stroke-width:2px}.cluster rect{rx:16;ry:16}.node rect{rx:12;ry:12}'};
}
  var figs=[].slice.call(document.querySelectorAll('.ddmg'));if(!figs.length||!window.mermaid)return;
  var dark=function(f){return f.classList.contains('ddg-dark')||(f.classList.contains('ddg-auto')&&window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches);};
  var n=0,chain=Promise.resolve();
    function draw(f){chain=chain.then(function(){return draw1(f);});}
  function draw1(f){
    var src=f.querySelector('.ddmg-src').textContent,stage=f.querySelector('.ddmg-stage'),id='ddmg-'+(++n);
    window.mermaid.initialize(ddmgConfig(f.getAttribute('data-theme'),dark(f)));
    return window.mermaid.render(id,src).then(function(r){
      var box=stage.querySelector('.ddmg-svg');if(!box){box=document.createElement('div');box.className='ddmg-svg';stage.appendChild(box);}
      box.innerHTML=r.svg;f.classList.add('is-ready');
    }).catch(function(e){var d=document.createElement('div');d.className='ddmg-error';d.textContent='Diagram error: '+(e&&e.message||e);stage.appendChild(d);f.classList.add('is-ready');
      var bad=document.getElementById('d'+id);if(bad)bad.remove();});
  }
  function svgOf(f){return f.querySelector('.ddmg-svg svg');}
  function dl(name,blob){var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},500);}
  figs.forEach(function(f){
    draw(f);
    f.addEventListener('click',function(e){
      var b=e.target.closest('[data-ddmg]');if(!b)return;var k=b.getAttribute('data-ddmg'),s=svgOf(f);
      if(k==='copy'){navigator.clipboard&&navigator.clipboard.writeText(f.querySelector('.ddmg-src').textContent);b.textContent='Copied';setTimeout(function(){b.textContent='Copy source';},1500);return;}
      if(!s)return;var xml=new XMLSerializer().serializeToString(s);
      if(k==='svg'){dl('diagram.svg',new Blob([xml],{type:'image/svg+xml'}));return;}
      var vb=s.viewBox.baseVal,w=(vb&&vb.width)||s.clientWidth,h=(vb&&vb.height)||s.clientHeight,sc=2,img=new Image();
      img.onload=function(){var c=document.createElement('canvas');c.width=w*sc;c.height=h*sc;var x=c.getContext('2d');x.fillStyle=dark(f)?'#1e202c':'#ffffff';x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0,c.width,c.height);c.toBlob(function(bl){dl('diagram.png',bl);});};
      img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(xml.replace('<svg ','<svg width="'+w+'" height="'+h+'" '));
    });
  });
})();
