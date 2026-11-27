(function(wp){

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
 var el=wp.element.createElement,useState=wp.element.useState,useEffect=wp.element.useEffect,useRef=wp.element.useRef;
 var bp=wp.blockEditor,C=wp.components,__=wp.i18n.__;
 var TPL={
  'Flowchart':'flowchart LR\n  A[Start] --> B{Decision}\n  B -->|yes| C[Do it]\n  B -->|no| D[Skip]',
  'Sequence':'sequenceDiagram\n  participant U as User\n  participant S as Server\n  U->>S: Request\n  S-->>U: Response',
  'Gantt':'gantt\n  title Plan\n  dateFormat YYYY-MM-DD\n  section Build\n  Design :a1, 2026-01-01, 7d\n  Code   :after a1, 10d',
  'Class':'classDiagram\n  Animal <|-- Dog\n  Animal : +name\n  Dog : +bark()',
  'State':'stateDiagram-v2\n  [*] --> Idle\n  Idle --> Busy : start\n  Busy --> Idle : done',
  'Pie':'pie title Share\n  "A" : 40\n  "B" : 35\n  "C" : 25',
  'Mind map':'mindmap\n  root((Topic))\n    Branch A\n      Leaf\n    Branch B'
 };
 var n=0;
 function Preview(p){
  var ref=useRef(),st=useState(''),err=st[0],setErr=st[1];
  useEffect(function(){
   var t=setTimeout(function(){
    var m=window.mermaid;if(!m||!ref.current)return;
    m.initialize(ddmgConfig(p.theme,false));
    m.parse(p.source).then(function(){return m.render('ddmge-'+(++n),p.source);}).then(function(r){ref.current.innerHTML=r.svg;setErr('');})
     .catch(function(e){if(ref.current)ref.current.innerHTML='';setErr(String(e&&e.message||e));var b=document.getElementById('dddmge-'+n);if(b)b.remove();});
   },350);
   return function(){clearTimeout(t);};
  },[p.source,p.theme]);
  return el('div',{className:'ddg ddg-card ddmge-prev ddmg-bgtheme','data-theme':p.theme},el('div',{ref:ref}),err?el('div',{className:'ddmge-err'},err):null);
 }
 wp.blocks.registerBlockType('dd/mermaid-glass',{
  edit:function(props){
   var a=props.attributes,set=props.setAttributes;
   return el('div',bp.useBlockProps(),
    el(bp.InspectorControls,null,el(C.PanelBody,{title:__('Diagram')},
     el(C.SelectControl,{label:__('Theme'),value:a.theme,options:['aurora','sunset','ocean','mint','candy','graphite','glass','default','neutral','forest','dark'].map(function(v){return{label:v,value:v};}),onChange:function(v){set({theme:v});}}),
     el(C.TextControl,{label:__('Alt text (for screen readers)'),value:a.alt,onChange:function(v){set({alt:v});}}),
     el(C.ToggleControl,{label:__('Show SVG/PNG/copy buttons to readers'),checked:a.download,onChange:function(v){set({download:v});}}))),
    el('div',{className:'ddmge-bar'},Object.keys(TPL).map(function(k){return el(C.Button,{key:k,variant:'secondary',size:'small',onClick:function(){set({source:TPL[k]});}},k);})),
    el('div',{className:'ddmge'},
     el('textarea',{value:a.source,spellCheck:false,'aria-label':__('Mermaid source'),onChange:function(e){set({source:e.target.value});}}),
     el(Preview,{source:a.source,theme:a.theme})),
    el(bp.RichText,{tagName:'figcaption',placeholder:__('Caption (optional)'),value:a.caption,onChange:function(v){set({caption:v});}}));
  },
  save:function(){return null;}
 });
})(window.wp);
