const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/CodePanel-BbqtF_yG.js","assets/main-URPYvo3f.js","assets/main-kdV_vO75.css","assets/CodeBlock-B6F4Yif1.js"])))=>i.map(i=>d[i]);
var Ls=Object.defineProperty;var Ms=(t,e,n)=>e in t?Ls(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var dt=(t,e,n)=>Ms(t,typeof e!="symbol"?e+"":e,n);import{_ as Ae,r as $,j as r,L as qn,l as Os}from"./main-URPYvo3f.js";const Xt=[{id:"rgb16",label:"16-bit color (RGB565)",module:"rgb16",bits:16,cpp:"gfx::rgb_pixel<16, gfx::endian::$e>"},{id:"rgb18",label:"18-bit color (RGB666)",module:"rgb18",bits:24,cpp:"gfx::rgb666_pixel<gfx::endian::$e>"},{id:"rgb24",label:"24-bit color (RGB888)",module:"rgb24",bits:24,cpp:"gfx::rgb_pixel<24, gfx::endian::$e>"},{id:"rgb8",label:"8-bit color (RGB332)",module:"rgb8",bits:8,cpp:"gfx::rgb_pixel<8>"},{id:"gsc8",label:"8-bit gray",module:"gsc8",bits:8,cpp:"gfx::gsc_pixel<8>"},{id:"gsc4",label:"4-bit gray",module:"gsc4",bits:4,cpp:"gfx::gsc_pixel<4>"},{id:"gsc2",label:"2-bit gray",module:"gsc2",bits:2,cpp:"gfx::gsc_pixel<2>"},{id:"gsc1",label:"Black and white, 1-bit",module:"gsc1",bits:1,cpp:"gfx::gsc_pixel<1>"},{id:"indexed1",label:"Palette, 2 colors",module:"indexed4",bits:1,colors:2,cpp:"gfx::indexed_pixel<1>"},{id:"indexed2",label:"Palette, 4 colors",module:"indexed4",bits:2,colors:4,cpp:"gfx::indexed_pixel<2>"},{id:"indexed4",label:"Palette, 16 colors",module:"indexed4",bits:4,colors:16,cpp:"gfx::indexed_pixel<4>"},{id:"indexed8",label:"Palette, 256 colors",module:"indexed8",bits:8,colors:256,cpp:"gfx::indexed_pixel<8>"}],rt=t=>Xt.find(e=>e.id===t.format)??Xt[0],yn=[{name:"Black, white",format:"indexed1",colors:["#000000","#ffffff"]},{name:"Black, white, red e-paper",format:"indexed2",colors:["#000000","#ffffff","#c8202a"]},{name:"Black, white, yellow e-paper",format:"indexed2",colors:["#000000","#ffffff","#e6b800"]},{name:"Black, white, yellow, red e-paper",format:"indexed2",colors:["#000000","#ffffff","#e6b800","#c8202a"]},{name:"Seven color e-paper",format:"indexed4",colors:["#000000","#ffffff","#2f8f4e","#2f4fa8","#c03a2b","#e8c93a","#d9762b"]},{name:"Six color e-paper",format:"indexed4",colors:["#000000","#ffffff","#e8c93a","#c03a2b","#2f4fa8","#2f8f4e"]}],ln=t=>{const{colors:e}=rt(t);if(!e)return[];const n=t.palette.length?t.palette:["#000000","#ffffff"];return Array.from({length:e},(s,a)=>n[a]??n[0])},Ds=["top_left","top_center","top_right","center_left","center","center_right","bottom_left","bottom_center","bottom_right"],Yt=t=>t.map(e=>[e.replaceAll("_"," "),e]),De=(t,e,n,s,a,i)=>({n:t,k:"enum",label:e,type:n,options:Yt(s),d:a,...i}),wn=[{n:"text",k:"text",label:"Text",d:"",cat:"Text"},{n:"font",k:"font",label:"Font",d:0,cat:"Text"},{n:"font_size",k:"int",label:"Font size",d:0,min:0,max:500,cat:"Text",zero:"fits the control"},De("text_justify","Alignment","uix::text_justify",Ds,4,{cat:"Text"})],bn=De("text_orientation","Direction","uix::text_orientation",["horizontal","vertical_up","vertical_down"],0,{cat:"Text"}),vn={n:"margins",k:"ints",label:"Margins",parts:["left","top","right","bottom"],d:[0,0,0,0],cat:"Text"},kn=[{n:"icon",k:"icon",label:"Icon",d:0,cat:"Icon"},De("icon_side","Side of the text","uix::icon_side",["left","right","top","bottom"],0,{cat:"Icon",part:!0}),{n:"icon_gap",k:"int",label:"Gap",d:4,min:0,max:200,cat:"Icon",part:!0}],$t=[{n:"range",k:"ints",label:"Range",parts:["minimum","maximum"],d:[0,100],cat:"Value"},{n:"step",k:"int",label:"Step",d:1,min:1,max:1e9,cat:"Value"},{n:"value",k:"int",label:"Value",d:0,min:-2e9,max:2e9,cat:"Value"}],ht=De("orientation","Direction","uix::uix_orientation",["horizontal","vertical"],0,{cat:"Layout"}),$n={n:"angles",k:"ints",label:"Angles",parts:["start","sweep"],d:[135,270],cat:"Look",angle:!0},jn={n:"cache",k:"bool",label:"Keep what's drawn",d:!1,cat:"Memory",cache:!0,hint:"Faster, for a copy of it in memory"},Cn=[{n:"background",k:"paint",label:"Background",d:null,cat:"Look"},{n:"framed",k:"bool",label:"Framed",d:!1,cat:"Look",hint:"Drawn as a box, in its theme"}],Sn=[{n:"font",k:"font",label:"Font",d:0,cat:"Text",list:!0},{n:"list_font_size",cpp:"font_size",k:"int",label:"Font size",d:16,min:1,max:200,cat:"Text",list:!0},{n:"row_height",k:"int",label:"Row height",d:0,min:0,max:500,cat:"Layout",list:!0,zero:"from the font"},{n:"items",k:"lines",label:"Rows",d:"",cat:"Value",list:!0}],Le=["click","press","release"],ut=["value_changed","press","release"],et=["focus","blur","key_press","key_release"],cn=[{type:"label",label:"Label",group:"Common",size:[100,24],props:[...wn,bn,De("text_wrap","Wrap","uix::text_wrap",["none","character","word"],0,{cat:"Text"}),vn,...kn,{n:"color",k:"paint",label:"Color",d:null,cat:"Look"},{n:"background",k:"paint",label:"Background",d:null,cat:"Look"},{n:"autosize",k:"bool",label:"Size to the text",d:!1,cat:"Layout",hint:"The control is as big as its text. It needs a font size"}],events:[...Le],start:{text:"$name",font_size:16,text_justify:3}},{type:"button",label:"Button",group:"Common",size:[100,36],container:!0,props:[...wn,bn,{...vn,d:[6,3,6,3]},...kn],events:[...Le,...et],start:{text:"$name",font_size:16}},{type:"slider",label:"Slider",group:"Common",size:[140,28],props:[...$t,ht],events:[...ut,...et]},{type:"switch_control",label:"Switch",base:"switch",group:"Common",size:[56,28],props:[{n:"value",k:"bool",label:"On",d:!1,cat:"Value"},ht],events:[...ut,...et]},{type:"progress_bar",label:"Progress bar",group:"Common",size:[140,16],props:[...$t,ht],events:[],start:{value:50}},{type:"knob",label:"Knob",group:"Common",size:[72,72],props:[...$t,$n],events:[...ut,...et]},{type:"gauge",label:"Gauge",group:"Common",size:[96,96],props:[...$t,$n,De("pointer","Pointer","uix::gauge_pointer",["arc","needle","both"],0,{cat:"Look"}),{n:"marks",k:"int",label:"Marks",d:0,min:0,max:255,cat:"Look"},{n:"line_width",k:"int",label:"Line width",d:0,min:0,max:200,cat:"Look",zero:"a tenth of the gauge"}],events:[],start:{value:50}},{type:"list",label:"List",group:"Lists",size:[120,100],props:[...Sn,{n:"margin",k:"int",label:"Margin",d:8,min:0,max:200,cat:"Layout"},{n:"lines",k:"bool",label:"Lines between rows",d:!0,cat:"Look"},{n:"selectable",k:"bool",label:"Selectable",d:!1,cat:"Value"},{n:"selected",k:"int",label:"Selected row",d:-1,min:-1,max:1e6,cat:"Value"}],events:[...ut,"click",...et],start:{items:`First
Second
Third`,selectable:!0}},{type:"drop_down",label:"Drop-down",group:"Lists",size:[130,32],props:[...Sn,{n:"hint",k:"text",label:"Hint",d:"",cat:"Text"},{n:"rows",k:"int",label:"Rows shown",d:5,min:1,max:255,cat:"Layout"},{n:"selected",k:"int",label:"Selected row",d:-1,min:-1,max:1e6,cat:"Value"}],events:[...ut,...et],start:{items:`First
Second
Third`,hint:"Choose"}},{type:"panel",label:"Panel",group:"Containers",size:[140,100],container:!0,props:Cn,events:[...Le],start:{framed:!0}},{type:"scroll_panel",label:"Scroll panel",group:"Containers",size:[140,100],container:!0,scrolls:!0,props:[...Cn,{n:"margin",k:"int",label:"Margin",d:0,min:0,max:500,cat:"Layout",hint:"Space after what's in it"},{n:"scroll_ways",k:"bools",label:"Scrolls",parts:["across","down"],d:[!0,!0],cat:"Layout"}],events:[...Le],start:{framed:!0}},{type:"image_box",label:"Image",group:"Pictures",size:[80,80],props:[{n:"image",k:"image",label:"Image",d:0,cat:"Look"},De("fit","Fit","uix::image_fit",["contain","cover","none"],0,{cat:"Look"}),De("rotation","Rotation","uix::rotation",["none","rotate90","rotate180","rotate270"],0,{cat:"Look"}),{n:"background_color",k:"color",label:"Background",d:null,cat:"Look"},jn],events:[...Le]},{type:"icon_box",label:"Icon",group:"Pictures",size:[40,40],props:[{n:"icon",k:"icon",label:"Icon",d:0,cat:"Look"},De("rotation","Rotation","uix::rotation",["none","rotate90","rotate180","rotate270"],0,{cat:"Look"}),{n:"color",k:"paint",label:"Color",d:null,cat:"Look"}],events:[...Le]},{type:"painter",label:"Painter",group:"Pictures",size:[80,80],props:[{n:"opaque",k:"bool",label:"Paints every pixel",d:!1,cat:"Look"}],events:["paint",...Le]},{type:"graph",label:"Graph",group:"Data",size:[160,90],props:[{n:"range",k:"ints",label:"Range",parts:["minimum","maximum"],d:[0,100],cat:"Value"},{n:"line_width",k:"int",label:"Line width",d:0,min:0,max:50,cat:"Look",zero:"from the height"},{n:"grid",k:"ints",label:"Grid",parts:["across","down"],d:[10,10],cat:"Look"},{n:"grid_color",k:"color",label:"Grid color",d:null,cat:"Look"},{n:"background_color",k:"color",label:"Background",d:null,cat:"Look"},{n:"lines",k:"graph_lines",label:"Lines",d:[],cat:"Value"},jn],events:[],start:{lines:[{color:"#00c853ff",samples:61},{color:"#ffa000ff",samples:61}]}},{type:"battery",label:"Battery",group:"Data",size:[46,22],props:[{n:"level",k:"int",label:"Level",d:100,min:0,max:100,cat:"Value"},{n:"low_level",k:"int",label:"Low at",d:15,min:0,max:100,cat:"Value"},{n:"low_color",k:"color",label:"Color when low",d:null,cat:"Look"},{n:"charging",k:"bool",label:"Charging",d:!1,cat:"Value"},ht],events:[],start:{level:70}},{type:"qr_code",label:"QR code",group:"Data",size:[90,90],props:[{n:"correction",k:"enum",label:"Error correction",type:"uix::qr_correction",options:Yt(["low","medium","quartile","high"]),d:1,cat:"Value",part:!0},{n:"text",k:"text",label:"Text",d:"",cat:"Value",checked:"correction"},{n:"color",k:"color",label:"Color",d:null,cat:"Look"},{n:"background_color",k:"color",label:"Background",d:null,cat:"Look"}],events:[...Le],start:{text:"https://example.com"}},{type:"barcode",label:"Barcode",group:"Data",size:[140,50],props:[{n:"type",k:"enum",label:"Kind",type:"uix::barcode_type",options:Yt(["code128","ean13"]),d:0,cat:"Value",part:!0},{n:"text",k:"text",label:"Text",d:"",cat:"Value",checked:"type"},ht,{n:"color",k:"color",label:"Color",d:null,cat:"Look"},{n:"background_color",k:"color",label:"Background",d:null,cat:"Look"}],events:[...Le],start:{text:"UIX-2"}}],Rs=new Map(cn.map(t=>[t.type,t])),le=t=>Rs.get(t.type),Us=[...new Set(cn.map(t=>t.group))],Ce=(t,e)=>{const n=le(t).props.find(s=>s.n===e);return n&&(t.props[e]===void 0?n.d:t.props[e])},Fs=["press","move","release","cancel","click","value_changed","enter","leave","focus","blur","key_press","key_release"],st=["normal","pressed","disabled","focused","hovered"],mt=[{n:"background",k:"paint",label:"Background",cat:"Box"},{n:"border",k:"paint",label:"Border",cat:"Box"},{n:"border_width",k:"int",label:"Border width",min:0,max:255,cat:"Box"},{n:"radius",k:"int",label:"Corner radius",min:0,max:255,cat:"Box"},{n:"foreground",k:"paint",label:"Text and icons",cat:"Colors"},{n:"accent",k:"paint",label:"Accent",cat:"Colors"},{n:"handle.background",k:"paint",label:"Handle",cat:"Handle"},{n:"handle.border",k:"paint",label:"Handle border",cat:"Handle"},{n:"handle.border_width",k:"int",label:"Handle border width",min:0,max:255,cat:"Handle"},{n:"handle.radius",k:"int",label:"Handle radius",min:0,max:255,cat:"Handle"},{n:"track_radius",k:"int",label:"Track radius",min:0,max:255,cat:"Handle"},{n:"shadow_color",k:"color",label:"Shadow color",cat:"Shadow"},{n:"shadow.offset",k:"ints",label:"Shadow offset",parts:["x","y"],d:[0,2],cat:"Shadow"},{n:"shadow.blur",k:"int",label:"Shadow blur",min:0,max:100,d:6,cat:"Shadow"},{n:"shadow.spread",k:"int",label:"Shadow spread",min:-100,max:100,d:0,cat:"Shadow"},{n:"shadow.inset",k:"bool",label:"Shadow inside",d:!1,cat:"Shadow"}],Jn=["across","down","diagonal","outward"],xt=t=>t!==null&&typeof t=="object",Zt=(t,e)=>`on_${t.name}_${e==="value_changed"?"changed":e}`,gt=t=>[1,3,5,7].map(e=>e<t.length?parseInt(t.slice(e,e+2),16):255),jt=t=>{const[e,n,s,a]=gt(t);return(e<<24|n<<16|s<<8|a)>>>0},zs=(t,e)=>t.slice(0,7)+Math.max(0,Math.min(255,Math.round(e))).toString(16).padStart(2,"0"),Bs=Object.assign({"./wasm/uix_gsc1.js":()=>Ae(()=>import("./uix_gsc1-B5kzer1_.js"),[]),"./wasm/uix_gsc2.js":()=>Ae(()=>import("./uix_gsc2-D84_ZKJw.js"),[]),"./wasm/uix_gsc4.js":()=>Ae(()=>import("./uix_gsc4-CLBsxnjT.js"),[]),"./wasm/uix_gsc8.js":()=>Ae(()=>import("./uix_gsc8-BKxCQ45b.js"),[]),"./wasm/uix_indexed4.js":()=>Ae(()=>import("./uix_indexed4-BjSLFpVE.js"),[]),"./wasm/uix_indexed8.js":()=>Ae(()=>import("./uix_indexed8-CjHHLy8N.js"),[]),"./wasm/uix_rgb16.js":()=>Ae(()=>import("./uix_rgb16-DKUFgoGX.js"),[]),"./wasm/uix_rgb18.js":()=>Ae(()=>import("./uix_rgb18-CYhOWjtr.js"),[]),"./wasm/uix_rgb24.js":()=>Ae(()=>import("./uix_rgb24-CWJiH2HT.js"),[]),"./wasm/uix_rgb8.js":()=>Ae(()=>import("./uix_rgb8-CCf_xAVJ.js"),[])}),Gt=new Map,Gs=t=>{if(!Gt.has(t)){const e=Bs[`./wasm/uix_${t}.js`];if(!e)return Promise.reject(new Error(`There's no wasm module for ${t}. Run build-web.ps1`));Gt.set(t,e().then(n=>n.default()))}return Gt.get(t)};class dn{static async create(e){const n=new dn;return n.m=await Gs(rt(e).module),n.scratch=n.m._malloc(65536),n.scratchSize=65536,n.sent=new Set,n.width=e.width,n.height=e.height,n.pixels=n.m._uix_start(e.width,e.height),n.palette(e),n}palette(e){ln(e).forEach((n,s)=>this.m._uix_palette(s,jt(n)))}put(...e){const n=e.map(i=>typeof i=="string"?new TextEncoder().encode(i.replaceAll("\0","")+"\0"):i),s=n.reduce((i,o)=>i+(o.length+7&-8),0);s>this.scratchSize&&(this.m._free(this.scratch),this.scratch=this.m._malloc(s),this.scratchSize=s);let a=this.scratch;return n.map(i=>{const o=a;return this.m.HEAPU8.set(i,o),a+=i.length+7&-8,o})}draw(){const e=this.m._uix_update();return{image:e&1?new ImageData(new Uint8ClampedArray(this.m.HEAPU8.buffer,this.pixels,this.width*this.height*4).slice(),this.width,this.height):void 0,more:(e&2)!==0}}assets(e,n){const s={};for(const a of e)if(a.kind==="icon"){const i=n.bitmap(a),o=`${a.id}:${a.height}:${a.bits}`;if(!i||this.sent.has(o))continue;const[c]=this.put(i.data);this.m._uix_icon(a.id,i.width,i.height,a.bits,c,i.data.length);for(const l of this.sent)typeof l=="string"&&l.startsWith(`${a.id}:`)&&this.sent.delete(l);this.sent.add(o)}else if(!this.sent.has(a.id)){const i=n.bytes(a.id);if(!i)continue;const[o,c]=this.put(a.format,i),l=(a.kind==="font"?this.m._uix_font:this.m._uix_image)(a.id,o,c,i.length);l===0?this.sent.add(a.id):s[a.id]=l}return s}paint(e,n,s,a){const i=a===null?[]:xt(a)?a.stops:[{at:0,color:a}],o=new Uint8Array(new Uint32Array(i.map(p=>jt(p.color))).buffer),c=new Uint8Array(new Int32Array(i.map(p=>Math.round(p.at*10))).buffer),[l,u,h]=this.put(s,o,c);e(...n,l,i.length,xt(a)?Jn.indexOf(a.fit):0,u,h)}themes(e){for(const n of e)this.m._uix_theme(n.id,n.base==="light"?1:0),st.forEach((s,a)=>{for(const[i,o]of Object.entries(n.states[s]??{}))if(["background","border","foreground","accent","handle.background","handle.border"].includes(i))this.paint(this.m._uix_style_paint,[n.id,a],i,o);else{const[c]=this.put(i),[l,u]=Array.isArray(o)?o:[i==="shadow_color"?jt(o):Number(o),0];this.m._uix_style(n.id,a,c,l,u)}})}set(e,n){const s=Ce(e,n.n),a=e.id,i=(o,c=0,l=0,u=0)=>this.m._uix_number(a,this.put(n.n)[0],o,c,l,u);switch(n.k){case"int":case"enum":return i(s);case"bool":return n.cache?1:i(s?1:0);case"ints":return i(...s);case"bools":return i(...s.map(Number));case"text":case"lines":return this.m._uix_text(a,...this.put(n.n,s));case"font":case"icon":case"image":return s?this.m._uix_asset(a,this.put(n.n)[0],s):1;case"color":if(s===null)return 1;case"paint":return s===null?1:this.paint(this.m._uix_paint_value,[a],n.n,s);case"graph_lines":{const o=new Uint8Array(new Uint32Array(s.map(p=>jt(p.color))).buffer),c=new Uint8Array(new Int32Array(s.map(p=>p.samples)).buffer),[l,u,h]=this.put(n.n,o,c);return this.m._uix_paint_value(a,l,s.length,0,u,h),this.m._uix_samples(a,0,Math.max(0,...s.map(p=>p.samples)))}}return 0}bounds(e,n){this.m._uix_bounds(e,n.x,n.y,n.w,n.h)}boundsOf(e){const n=this.m._uix_get_bounds(e)>>2,[s,a,i,o]=this.m.HEAP32.subarray(n,n+4);return{x:s,y:a,w:i,h:o}}sync(e,n,{live:s=!1,scrolls:a={}}={}){this.m._uix_clear(),this.themes(e.themes);const i={},o={},c=(l,u)=>{const h=u===0;this.m._uix_add(l.id,this.put(l.type)[0],u),h||this.bounds(l.id,l.bounds),this.m._uix_use_theme(l.id,l.theme);for(const m of le(l).props)l.type==="scroll_panel"&&h&&m.n==="framed"||this.set(l,m)===-1&&(i[l.id]=m.k==="text"?`${le(l).label} can't hold that text`:`The ${m.k} couldn't be read`);this.m._uix_finish(l.id);const[p,x]=this.put("visible","enabled");!l.visible&&s&&this.m._uix_number(l.id,p,0,0,0,0),l.enabled||this.m._uix_number(l.id,x,0,0,0,0),l.type==="label"&&Ce(l,"autosize")&&(o[l.id]=this.boundsOf(l.id));for(const m of l.children)c(m,l.id)};for(const l of e.screens)(s||l.id===n)&&c(l,0);this.m._uix_root(n);for(const[l,u]of Object.entries(a))this.m._uix_scroll(Number(l),u.x,u.y);return{problems:i,sizes:o}}root(e){this.m._uix_root(e)}scroll(e,n,s){this.m._uix_scroll(e,n,s)}pointer(e,n,s,a){this.m._uix_pointer(e,n,s?1:0,a?1:0)}key(e,n,s,a){this.m._uix_key(e,n,s,a?1:0)}samples(e,n,s){this.m._uix_samples(e,n,s)}events(){const e=this.m._uix_event_count();if(e===0)return[];const n=this.m._uix_events()>>2,s=Array.from({length:e},(a,i)=>({id:this.m.HEAP32[n+i*3],type:this.m.HEAP32[n+i*3+1],value:this.m.HEAP32[n+i*3+2]}));return this.m._uix_events_clear(),s}}const Hs=1,qt=1,Qn=()=>({version:Hs,name:"my_ui",nextId:10,display:{width:320,height:240,format:"rgb16",endian:"big",palette:[],custom:{on:!1,pixel:"",palette:"",instance:"",include:""}},target:{id:"desktop",options:{}},assets:[{id:qt,name:"poppins",kind:"font",format:"ttf",file:"Poppins-Latin.ttf"}],themes:[],screens:[es(2,"main_screen")]}),es=(t,e)=>({id:t,type:"panel",name:e,theme:0,visible:!0,enabled:!0,bounds:{x:0,y:0,w:0,h:0},props:{background:"#101216ff"},events:{},children:[]}),ts=new Set("alignas alignof and and_eq asm auto bitand bitor bool break case catch char char16_t char32_t class compl const constexpr const_cast continue decltype default delete do double dynamic_cast else enum explicit export extern false float for friend goto if inline int long mutable namespace new noexcept not not_eq nullptr operator or or_eq private protected public register reinterpret_cast return short signed sizeof static static_assert static_cast struct switch template this thread_local throw true try typedef typeid typename union unsigned using virtual void volatile wchar_t while xor xor_eq main setup loop Arduino uix gfx ui std pixel_type palette_type display_type surface_type palette width height initialize show showing INPUT OUTPUT HIGH LOW abs access atoi bind bsearch ceil clock close connect cos dup erf exit exp fabs fork free gamma getenv index j0 j1 jn labs link listen lcd log malloc open pause pipe pow printf puts qsort raise rand read recv remove rename rindex round select send shutdown signal sin sleep socket sqrt stderr stdin stdout strdup sync system tan time tolower toupper truncate unlink wait write y0 y1 yn".split(" ")),Rt=(t,e,n)=>{if(!/^[A-Za-z][A-Za-z0-9_]*$/.test(e))return"Use letters, digits and underscores, and begin with a letter";if(ts.has(e)||e.includes("__"))return`C++ or uix uses "${e}" already`;if(Ut(t,n).has(e.toLowerCase()))return`Something else is called "${e}"`},Ut=(t,e)=>{const n=new Set;Re(t,s=>s.id!==e&&n.add(s.name.toLowerCase()));for(const s of[t.assets,t.themes])for(const a of s)a.id!==e&&n.add(a.name.toLowerCase());return n},En=t=>{let e=t.normalize("NFKD").replace(/[^\w]+/g,"_").replace(/_+/g,"_").replace(/^_+|_+$/g,"").toLowerCase();return(!e||!/^[a-z]/.test(e))&&(e=`item_${e}`),e.slice(0,48).replace(/_+$/,"")},Et=(t,e)=>{const n=Ut(t);let s=e.replace(/\d+$/,"")||e;if(!n.has(e.toLowerCase())&&!ts.has(e))return e;for(let a=1;;++a)if(!n.has((s+a).toLowerCase()))return s+a},ns=(t,e)=>{const n=le({type:e}).base??e,s=Ut(t);for(let a=1;;++a)if(!s.has(n+a))return n+a},Re=(t,e)=>{const n=(s,a,i)=>{e(s,a,i);for(const o of s.children)n(o,s,i)};for(const s of t.screens)n(s,null,s)},te=(t,e)=>{let n;return Re(t,(s,a,i)=>{s.id===e&&(n={node:s,parent:a,screen:i})}),n},ss=(t,e,n)=>{if(t.id===e)return n(t);let s=!1;const a=t.children.map(i=>{const o=ss(i,e,n);return s||(s=o!==i),o});return s?{...t,children:a}:t},Xe=(t,e,n)=>({...t,screens:t.screens.map(s=>ss(s,e,n))}),Ws=(t,e,n)=>e.reduce((s,a)=>Xe(s,a,n),t),Nn=(t,e)=>{const n=new Set(e),s=a=>({...a,children:a.children.filter(i=>!n.has(i.id)).map(s)});return{...t,screens:t.screens.map(s)}},Nt=(t,e)=>{const n=new Set(e),s=[];return Re(t,(a,i)=>{if(n.has(a.id)){for(let o=i;o;o=te(t,o.id).parent)if(n.has(o.id))return;s.push(a.id)}}),s},Ve=(t,e,n={})=>{const s=[];for(let l=te(t,e);l!=null&&l.parent;l=te(t,l.parent.id))s.push(l);if(!s.length)return{x:0,y:0,w:t.display.width,h:t.display.height};const{w:a,h:i}=s[0].node.bounds;let o=0,c=0;for(const{node:l,parent:u}of s){const h=n[u.id];o+=l.bounds.x-((h==null?void 0:h.x)??0),c+=l.bounds.y-((h==null?void 0:h.y)??0)}return{x:o,y:c,w:a,h:i}},Tn=(t,e,n)=>{var o;const s=le({type:e}),a=ns(t,e),i={};for(const[c,l]of Object.entries(s.start??{}))i[c]=l==="$name"?a:structuredClone(l);return s.props.some(c=>c.n==="font")&&(i.font=((o=t.assets.find(c=>c.kind==="font"))==null?void 0:o.id)??0),{id:t.nextId,type:e,name:a,theme:0,visible:!0,enabled:!0,bounds:{x:0,y:0,w:s.size[0],h:s.size[1],...n},props:i,events:{},children:[]}},Jt=(t,e,n)=>({...Xe(t,e,s=>({...s,children:[...s.children,n]})),nextId:Math.max(t.nextId,n.id+1)}),Ks=(t,e,n,s=0,a=0)=>{let i=t;const o=[],c=(u,h,p,x)=>{const{children:m,...d}=structuredClone(u),_=Ut(i).has(u.name.toLowerCase()),v={...d,id:i.nextId,name:_?ns(i,u.type):u.name,bounds:{...u.bounds,x:u.bounds.x+p,y:u.bounds.y+x},children:[]};i=Jt(i,h,v),o.push(v.id);for(const C of m)c(C,v.id,0,0);return v.id},l=n.map(u=>c(u,e,s,a));return{project:i,ids:l}},Tt=(t,e,n)=>{const s=a=>{const i={...a.props};for(const c of le(a).props)c.k===e&&i[c.n]===n&&(i[c.n]=0);const o=Object.fromEntries(Object.entries(a.events).map(([c,l])=>[c,e==="screen"&&l.screen===n?{...l,screen:0}:l]));return{...a,theme:e==="theme"&&a.theme===n?0:a.theme,props:i,events:o,children:a.children.map(s)}};return{...t,screens:t.screens.map(s)}},Be=8,Ct=(t,e)=>[t,t+e/2,t+e],An=(t,e)=>{const n=[],s=[],a=(i,o,c,l)=>i.push({at:o,from:c,until:l});for(const i of t){for(const o of Ct(i.x,i.w))a(n,o,i.y,i.y+i.h);for(const o of Ct(i.y,i.h))a(s,o,i.x,i.x+i.w);n.push({at:i.x-Be,from:i.y,until:i.y+i.h,side:2},{at:i.x+i.w+Be,from:i.y,until:i.y+i.h,side:0}),s.push({at:i.y-Be,from:i.x,until:i.x+i.w,side:2},{at:i.y+i.h+Be,from:i.x,until:i.x+i.w,side:0})}for(const i of Ct(e.x,e.w))a(n,i,e.y,e.y+e.h);for(const i of Ct(e.y,e.h))a(s,i,e.x,e.x+e.w);return n.push({at:e.x+Be,from:e.y,until:e.y+e.h,side:0},{at:e.x+e.w-Be,from:e.y,until:e.y+e.h,side:2}),s.push({at:e.y+Be,from:e.x,until:e.x+e.w,side:0},{at:e.y+e.h-Be,from:e.x,until:e.x+e.w,side:2}),{x:n,y:s}},In=(t,e,n,s,a)=>{let i;for(const o of s){const c=e+n*o/2;for(const l of t){if(l.side!==void 0&&l.side!==o)continue;const u=l.at-c;Math.abs(u)<=a&&Number.isInteger(u)&&(!i||Math.abs(u)<Math.abs(i.by))&&(i={by:u,line:l})}}return i},Pn=(t,e,{sidesX:n=[0,2,1],sidesY:s=[0,2,1],reach:a=5}={})=>{const i=In(t.x,e.x,e.w,n,a),o=In(t.y,e.y,e.h,s,a),c=(i==null?void 0:i.by)??0,l=(o==null?void 0:o.by)??0,u=[];return i&&u.push({x1:i.line.at,x2:i.line.at,y1:Math.min(i.line.from,e.y+l),y2:Math.max(i.line.until,e.y+l+e.h)}),o&&u.push({y1:o.line.at,y2:o.line.at,x1:Math.min(o.line.from,e.x+c),x2:Math.max(o.line.until,e.x+c+e.w)}),{dx:c,dy:l,guides:u}},Ln=t=>{const e=Math.min(...t.map(s=>s.x)),n=Math.min(...t.map(s=>s.y));return{x:e,y:n,w:Math.max(...t.map(s=>s.x+s.w))-e,h:Math.max(...t.map(s=>s.y+s.h))-n}},Vs=["none","character","Enter","Escape","Tab","Backspace","Delete","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End","PageUp","PageDown","Insert","next","previous"],Xs=18,Ys=t=>{const e=(t.shiftKey?1:0)|(t.ctrlKey?2:0)|(t.altKey?4:0)|(t.metaKey?8:0),n=/^F(\d+)$/.exec(t.key);if(n&&Number(n[1])<=12)return{code:Xs+Number(n[1])-1,character:0,modifiers:e};const s=Vs.indexOf(t.key);return s>1?{code:s,character:0,modifiers:e}:[...t.key].length===1?{code:1,character:t.key.codePointAt(0),modifiers:e}:void 0},Zs=(t,e)=>{const n=Math.pow(2,e)-1,s=new DataView(t),a=e/8;let i=Math.ceil(s.byteLength/4*a);const o=new Uint8ClampedArray(i);let c=0,l=0,u=0;for(let h=0;h<s.byteLength;h+=4){const p=s.getUint8(h+3);if(e===8){o[c++]=p;continue}const x=p/255,m=Math.round(n*x);switch(e){case 1:{l<<=1,l|=m,++u===8&&(u=0,o[c++]=l,l=0);continue}case 2:{l<<=2,l|=m,(u+=2)===8&&(u=0,o[c++]=l,l=0);continue}case 4:{l<<=4,l|=m,(u+=4)===8&&(u=0,o[c++]=l,l=0);continue}}throw new Error("Unsupported bit depth")}return u>0&&(o[c]=l<<8-u),o.buffer},is=t=>{let e=t.toString(16);return e.length===1?"0"+e:e},Qt=(t,e=0)=>{let n='"';if(t){const s=new DataView(t);let a=e;for(let i=0;i<s.byteLength;i++){i>0&&a%80===0&&i<s.byteLength-1&&(n+=`"\r
    "`);let o=s.getUint8(i);if(o<128){const c=String.fromCharCode(o);switch(c){case"\r":n+="\\r";break;case`
`:n+="\\n",i<s.byteLength-1&&(n+=`"\r
    "`),a=0;break;case"	":n+="\\t";break;case'"':n+='\\"';break;case"\\":n+="\\\\";break;default:n+=c;break}}else n+=`\\x${is(o)}`,i<s.byteLength-1&&/[0-9A-Fa-f]/.test(String.fromCharCode(s.getUint8(i+1)))&&(n+='""');++a}}else n+="...";return n+'"'},en=(t,e)=>{let n="";if(t){(!e||e===0)&&(e=30);const s=new DataView(t);for(let a=0;a<s.byteLength;++a){a%e===0&&(a<s.byteLength-1?n+=`\r
    `:n+=`\r
`);let i="0x"+is(s.getUint8(a));a<s.byteLength-1&&(i+=", "),n+=i}}else n="...";return n},Mn=(t,e,n,s)=>{let a="";return n?(a=`static const char* ${t}`,s&&(a+=" PROGMEM"),a+=` = ${Qt(e,18+t.length)};`,a):(a=`const char* ${t}`,s&&(a+=" PROGMEM"),a+=` = ${Qt(e,18+t.length)};`,a)},On=(t,e,n,s,a)=>{let i="";return n?(i=`static const uint8_t ${t}[]`,s&&(i+=" PROGMEM"),i+=` = {${en(e,a)}};`,i):(i=`const uint8_t ${t}[]`,s&&(i+=" PROGMEM"),i+=` = {${en(e,a)}};`,i)},Ft=t=>!!t&&t!=="C",qs=t=>Ft(t)?".hpp":".h",Js=(t,e)=>Ft(t)||e?".cpp":".c",as=t=>{const{identifier:e,page:n,outputType:s,arduino:a,separate:i,usage:o,declarations:c,implementation:l}=t,u=Ft(s),h=`${e}${qs(s)}`,p=`${e}${Js(s,a)}`,x=e.toUpperCase()+(u?"_HPP":"_H"),m=e.toUpperCase()+"_IMPLEMENTATION",d=`// Automatically generated by https://codewitch-honey-crisis.github.io/gfx_web/${n}\r
`;let _=d;return i?(_+=`// ${p} goes with this header: add it to your project\r
`,_+=`\r
// USAGE:\r
`,_+=`#if 0\r
`,s==="GFX3"&&(_+=`#include <gfx.hpp>\r
`),_+=`#include "${h}"\r
`):(_+=`// #define ${m} in exactly one\r
`,_+=`// translation unit (${u||a?".cpp":".c/.cpp"} file) before including this header\r
`,_+=`\r
// USAGE:\r
`,_+=`#if 0\r
`,s==="GFX3"&&(_+=`#include <gfx.hpp>\r
`),_+=`#define ${m}\r
`,_+=`#include "${h}"\r
`,_+=`#undef ${m}\r
`),_+=o??"",_+=`#endif\r
`,_+=`#ifndef ${x}\r
`,_+=`#define ${x}\r
`,_+=c,_+=`#endif // ${x}\r
`,i?{header:_,source:`${d}#include "${h}"\r
\r
${l}`,headerName:h,sourceName:p}:(_+=`\r
#ifdef ${m}\r
${l}#endif // ${m}\r
`,{header:_,source:void 0,headerName:h,sourceName:p})},rs=(t,e,n,s,a)=>{const i=s?" GFX_PROGMEM":"";return n?`static const char ${t}[]${i} = ${Qt(e,24+t.length)};`:`static const uint8_t ${t}[]${i} = {${en(e,a)}};`},Qs=t=>t?"gfx::progmem_stream":"gfx::const_buffer_stream",ei=(t,e,n)=>{const s=`sizeof(${t})${e?" - 1":""}`;return n?`GFX_PROGMEM_ADDRESS(${t}), ${s}`:`${e?`(const uint8_t*)${t}`:t}, ${s}`},os=t=>t.type.endsWith("/json")||t.type.endsWith("/xml")||t.type.endsWith("+xml")||t.type.startsWith("text/"),At=(t,e)=>t&&t.name&&t.name.toLowerCase().endsWith(e.toLowerCase()),ti=t=>{const e=t.name.toLowerCase();return e.endsWith(".ttf")||e.endsWith(".otf")},ni=(t,e)=>{let n=1;switch(e){case"scale_1_2":n=.5;break;case"scale_1_4":n=.25;break;case"scale_1_8":n=.125;break;default:return t}return{width:Math.ceil(t.width*n),height:Math.ceil(t.height*n)}},hn=t=>{if(At(t,".fon"))return"fon";if(t.type==="image/jpeg")return"jpg";if(t.type==="image/svg+xml")return"svg";if(At(t,".tvg"))return"tvg";if(t.type==="image/png")return"png";if(At(t,".vlw"))return"vlw";if(ti(t))return"ttf"},ls=(t,e,n)=>{switch(t){case"fon":return"Windows 3.1 raster font";case"vlw":return"Processing antialiased raster font";case"ttf":return At(e,".otf")?"OpenType vector font":"TrueType vector font";case"jpg":return"JPEG image";case"png":return"PNG image";case"svg":return"Scalable Vector Graphic";case"tvg":return"TinyVG binary vector graphic"}return n?"constant data stream":"constant source data"},si={png:{include:"gfx_png_image.hpp",decoder:"png_image_decoder",type:"raster_image",image:!0},jpg:{include:"gfx_jpg_image.hpp",decoder:"jpg_image_decoder",type:"raster_image",image:!0},svg:{include:"gfx_svg_image.hpp",decoder:"svg_image_decoder",type:"vector_image",image:!0},tvg:{include:"gfx_tvg_image.hpp",decoder:"tvg_image_decoder",type:"vector_image",image:!0},fon:{include:"gfx_win_font.hpp",decoder:"win_font_decoder",type:"raster_font",extra:"nullptr, "},vlw:{include:"gfx_vlw_font.hpp",decoder:"vlw_font_decoder",type:"raster_font",extra:""},ttf:{include:"gfx_ttf_font.hpp",decoder:"ttf_font_decoder",type:"vector_font",extra:"0, "}},ii={pt:72,pc:6,mm:25.4,cm:2.54,in:1},Dn=t=>{const e=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(px|pt|pc|mm|cm|in|em|ex)?\s*$/i.exec(t??"");if(!e)return 0;const n=Number(e[1]),s=(e[2]??"px").toLowerCase();return n>0?s==="px"?n:s==="em"?n*16:s==="ex"?n*8:n/ii[s]*96:0},cs=t=>{const e=new DOMParser().parseFromString(t,"image/svg+xml").documentElement;if(!e||e.localName!=="svg")return;let n=Dn(e.getAttribute("width")),s=Dn(e.getAttribute("height"));const a=(e.getAttribute("viewBox")??"").trim().split(/[\s,]+/).map(Number);for(a.length===4&&a[2]>0&&a[3]>0?(n===0&&s===0&&(n=a[2],s=a[3]),n===0&&(n=s*a[2]/a[3]),s===0&&(s=n*a[3]/a[2])):(n===0&&(n=300),s===0&&(s=150));n>32767||s>32767;)n/=2,s/=2;const i=o=>Math.max(1,Math.ceil(o-1/256));return{width:i(n),height:i(s)}},un=t=>{const e=new DataView(t);let n=2;for(;n+9<e.byteLength;){if(e.getUint8(n)!==255)return;const s=e.getUint8(n+1);if(s===255){++n;continue}if(s>=192&&s<=207&&s!==196&&s!==200&&s!==204){const a=e.getUint8(n+9);return{width:e.getUint16(n+7),height:e.getUint16(n+5),supported:s<=193&&e.getUint8(n+4)===8&&(a===1||a===3)}}n+=2+e.getUint16(n+2)}},ds=t=>{const e=[],n=t.match(/@font-face\s*\{[^}]*\}/g)??[];let s=!1,a=!1;for(const i of n)for(const o of i.matchAll(/base64\s*,\s*([A-Za-z0-9+/]{6})/g))/^(AAEAA|T1RUT|dHJ1Z|dHRjZ)/.test(o[1])?s=!0:/^d09G/.test(o[1])||(a=!0);return s&&e.push("enable_embedded_fonts"),a&&e.push("enable_embedded_raster_fonts"),/<image\b[^>]*href\s*=\s*["']\s*data:image\//.test(t)&&e.push("enable_embedded_images"),e},ai=(t,e)=>{const n=hn(t),s=[];if(!e)return s;if(n==="jpg"){const a=un(e);a&&!a.supported&&s.push(`GFX 3 can't read this JPEG: it only takes baseline files, in gray or color. Save it again without "progressive".`)}else if(n==="svg"){const a=new TextDecoder().decode(e);/<(\w+:)?text\b/.test(a)&&ds(a).every(i=>i==="enable_embedded_images")&&s.push('This SVG has text, but no font that GFX 3 can read. To draw the text, check "Decoder" and give the decoder a fallback_font().')}return s},ri=t=>{const{identifier:e,fileInfo:n,imageDim:s,exposeStream:a,exposeDecoder:i,arduino:o,contents:c,data:l}=t,u=hn(n),h=si[u],p=os(n),x=ls(u,n,!0),m=Qs(o);let d="",_=rs(`${e}_data`,l,p,o)+`\r
\r
`;const v=ei(`${e}_data`,p,o);if(!h)return d+=`#include <stdint.h>\r
#include "gfx_core.hpp"\r
\r
`,d+=`/// @brief A ${x}\r
`,d+=`extern ${m} ${e};\r
`,_+=`${m} ${e}\r
    (${v});\r
`,{declarations:d,implementation:_,usage:`// use ${e}\r
`};let C=s&&s.width>0&&s.height>0?s:void 0,P=[];if(c&&u==="svg"){const z=new TextDecoder().decode(c);C=cs(z)??C,P=ds(z)}else c&&u==="jpg"&&(C=un(c)??C);d+=`#include <stdint.h>\r
#include "gfx_core.hpp"\r
#include "gfx_positioning.hpp"\r
`,d+=`#include "${h.include}"\r
\r
`,h.image&&C&&(d+=`/// @brief The size of ${e} in pixels\r
`,d+=`constexpr gfx::size16 ${e}_dimensions(${C.width}, ${C.height});\r
`),d+=`/// @brief A ${x}. Call ${e}_initialize() before you use it\r
`,d+=`extern gfx::${h.type} ${e};\r
`,d+=`/// @brief Gets ${e} ready to use\r
`,d+=`/// @param alloc where it takes memory from, now and when it's drawn. It must outlive ${e}\r
`,d+=`/// @return gfx::gfx_result::success, or what went wrong\r
`,d+=`gfx::gfx_result ${e}_initialize(gfx::allocator& alloc = gfx::default_allocator());\r
`,i&&(d+=`/// @brief What reads the file, for its settings\r
`,d+=`extern gfx::${h.decoder} ${e}_decoder;\r
`),a&&(d+=`/// @brief A ${x} constant source stream\r
`,d+=`extern ${m} ${e}_stream;\r
`),_+=`${a?"":"static "}${m} ${e}_stream\r
    (${v});\r
`,_+=`static gfx::allocator ${e}_allocator = gfx::default_allocator();\r
`,_+=`${i?"":"static "}gfx::${h.decoder} ${e}_decoder\r
    (${e}_stream, ${h.extra??""}${e}_allocator);\r
`,_+=`gfx::${h.type} ${e}\r
    (${e}_decoder${h.image?`, ${e}_allocator`:""});\r
`,_+=`gfx::gfx_result ${e}_initialize(gfx::allocator& alloc) {\r
`,_+=`    // give back what an earlier call took, to where it came from\r
`,_+=`    ${e}_decoder.deinitialize();\r
`,_+=`    ${e}_allocator = alloc;\r
`;for(const z of P)_+=`    ${e}_decoder.${z}();\r
`;_+=`    return ${e}_decoder.initialize();\r
`,_+=`}\r
`;let G=`if (${e}_initialize() == gfx::gfx_result::success) {\r
`;if(h.image)G+=`    gfx::draw::fast_image(destination, gfx::spoint16(0, 0), ${e});\r
`;else{const z=u==="ttf"?"24":`${e}.size_at(0)`;G+=`    gfx::draw::fast_text(destination, gfx::srect16(destination.bounds()),\r
`,G+=`        gfx::text_info("Hello", ${e}, ${z}), color);\r
`}return G+=`}\r
`,{declarations:d,implementation:_,usage:G}},oi=t=>{const{identifier:e,fileInfo:n,imageDim:s,fontSetIndex:a,size:i,units:o,exposeStream:c,outputType:l,arduino:u,data:h}=t,p=t.imageScale?t.imageScale:"scale_1_1",x=Ft(l),m=os(n),d=hn(n),_=d==="ttf"&&i&&!isNaN(i)&&i!=0&&o&&o!==""&&o!=="none",v=d==="fon"||d==="vlw"||d==="jpg"||d==="png"||_,C=d==="svg"||d==="tvg",P=C||d==="jpg"||d==="png",G=ls(d,n,x),z=s&&s.width>0&&s.height>0?s:void 0,T=E=>`#define ${e.toUpperCase()}_DIMENSIONS {${E.width}, ${E.height}}\r
\r
`,q=h?h.byteLength:n.size;let N="";if(u&&(N+=`#include <Arduino.h>\r
`),(x||!m)&&(N+=`#include <stdint.h>\r
`),x){if(v){const[E,M]={fon:["gfx_win_font.hpp","win_font"],vlw:["gfx_vlw_font.hpp","vlw_font"],jpg:["gfx_jpg_image.hpp","jpg_image"],png:["gfx_png_image.hpp","png_image"],ttf:["gfx_tt_font.hpp","tt_font"]}[d];N+=`#include "${E}"\r
\r
`,z&&P&&(N+=T(d==="jpg"?ni(z,p):z)),N+=`/// @brief A ${G}\r
`,N+=`extern gfx::${M} ${e};\r
`}else N+=`#include "gfx_core.hpp"\r
`,C&&z&&(N+=`#include "gfx_positioning.hpp"\r
\r
`,N+=`const constexpr gfx::sizef ${e}_dimensions(${z.width}, ${z.height});\r
`),N+=`\r
/// @brief A ${G}\r
`,N+=`extern gfx::const_buffer_stream ${e};\r
`;c&&v&&(N+=`/// @brief A ${G} constant source stream\r
`,N+=`extern gfx::const_buffer_stream ${e}_stream;\r
`)}else m&&(N+=`#define ${e.toUpperCase()}_LENGTH (${q})\r
`),P&&z&&(N+=T(z)),N+=`#ifdef __cplusplus\r
extern "C"\r
#else\r
extern\r
#endif\r
`,N+=`/// @brief A ${G}\r
`,N+=m?`const char* ${e};\r
`:`const uint8_t ${e}[];\r
`;let A="";return x?(A+=(m?Mn:On)(e+"_data",h,!0,u)+`\r
\r
`,v&&(A+=`${c?"":"static "}gfx::const_buffer_stream ${e}_stream\r
    (${e}_data, sizeof(${e}_data));\r
`),d==="fon"?A+=`gfx::win_font ${e}\r
    (${e}_stream${a?`, ${a}`:""});\r
`:d==="vlw"?A+=`gfx::vlw_font ${e}\r
    (${e}_stream);\r
`:d==="jpg"?A+=`gfx::jpg_image ${e}\r
    (${e}_stream${p!=="scale_1_1"?`, gfx::jpg_scale::${p}`:""});\r
`:d==="png"?A+=`gfx::png_image ${e}\r
    (${e}_stream);\r
`:_?A+=`gfx::tt_font ${e}\r
    (${e}_stream, ${i}, gfx::font_size_units::${o});\r
`:m?A+=`gfx::const_buffer_stream ${e}\r
    ((const uint8_t*)${e}_data, ${q});\r
`:A+=`gfx::const_buffer_stream ${e}\r
    (${e}_data, sizeof(${e}_data));\r
`):A+=(m?Mn:On)(e,h,!1,u)+`\r
`,{declarations:N,implementation:A,usage:`// use ${e}\r
`}},li=t=>{const e=t.outputType==="GFX3"?ri({...t,contents:t.contents??t.data}):oi(t);return as({...t,page:"header",...e})},ci="/uix_web/assets/Poppins-Latin-ygcyosQ5.ttf",hs={ttf:["font","ttf","font/ttf"],otf:["font","ttf","font/otf"],vlw:["font","vlw",""],fon:["font","fon",""],png:["image","png","image/png"],jpg:["image","jpg","image/jpeg"],jpeg:["image","jpg","image/jpeg"],svg:["image","svg","image/svg+xml"],tvg:["image","tvg",""]},di=t=>t.slice(t.lastIndexOf(".")+1).toLowerCase(),us=t=>hs[di(t)],hi=Object.keys(hs).map(t=>`.${t}`).join(","),ps=t=>["ttf","svg","tvg"].includes(t.format),ui=t=>`${ps(t)?"vector":"raster"} ${t.kind}, ${t.file.split(".").pop().toUpperCase()}`,fs=t=>{var e;return((e=us(t.file))==null?void 0:e[2])??""};class pi{constructor(){dt(this,"files",new Map);dt(this,"bitmaps",new Map);dt(this,"urls",new Map)}bytes(e){return this.files.get(e)}put(e,n){this.files.set(e,n),URL.revokeObjectURL(this.urls.get(e)),this.urls.delete(e);for(const s of this.bitmaps.keys())s.startsWith(`${e}:`)&&this.bitmaps.delete(s)}clear(){for(const e of this.urls.values())URL.revokeObjectURL(e);this.files.clear(),this.bitmaps.clear(),this.urls.clear()}url(e){if(this.files.has(e.id))return this.urls.has(e.id)||this.urls.set(e.id,URL.createObjectURL(new Blob([this.files.get(e.id)],{type:fs(e)}))),this.urls.get(e.id)}bitmap(e){return this.bitmaps.get(`${e.id}:${e.height}:${e.bits}`)}async defaultFont(){if(this.files.has(qt))return;const e=await fetch(ci);if(!e.ok)throw new Error("The font that comes with the designer couldn't be loaded");this.put(qt,new Uint8Array(await e.arrayBuffer()))}async prepare(e){const n=e.filter(s=>s.kind==="icon"&&!this.bitmap(s)&&this.files.has(s.id));for(const s of n)this.bitmaps.set(`${s.id}:${s.height}:${s.bits}`,await mi(this.url(s),s));return n.length>0}}const me=new pi,fi=t=>new Promise((e,n)=>{const s=new Image;s.onload=()=>e(s),s.onerror=()=>n(new Error("The browser can't read this picture")),s.src=t}),tn=t=>({width:Math.max(1,Math.round(t.height*t.ratio)),height:t.height}),mi=async(t,e)=>{const{width:n,height:s}=tn(e),a=document.createElement("canvas");a.width=n,a.height=s;const i=a.getContext("2d",{willReadFrequently:!0}),o=await fi(t);i.imageSmoothingQuality="high",i.drawImage(o,0,0,n,s);const{data:c}=i.getImageData(0,0,n,s);let l=!0;for(let u=3;u<c.length&&l;u+=4)l=c[u]>250;if(l)for(let u=0;u<c.length;u+=4)c[u+3]=255-Math.round(.299*c[u]+.587*c[u+1]+.114*c[u+2]);return{width:n,height:s,data:new Uint8Array(Zs(c.buffer,e.bits))}},_i=async t=>{const e=us(t.name);if(!e)throw new Error(`${t.name}: only fonts (TTF, OTF, VLW, FON) and pictures (PNG, JPEG, SVG, TVG) can be used`);const n=new Uint8Array(await t.arrayBuffer()),s={kind:e[0],format:e[1],file:t.name},a={name:t.name,type:e[2],size:n.length},i=ai(a,n.buffer);if(s.kind==="image"){const o=await xi(s,n);o&&Object.assign(s,{width:o.width,height:o.height})}return{asset:s,bytes:n,warnings:i}},xi=async(t,e)=>{if(t.format==="jpg")return un(e.buffer);if(t.format==="svg")return cs(new TextDecoder().decode(e));if(t.format==="png"&&e.length>24){const n=new DataView(e.buffer);return{width:n.getUint32(16),height:n.getUint32(20)}}},gi=t=>t.kind==="image"&&t.format!=="tvg",yi=t=>{let e="";for(let n=0;n<t.length;n+=32768)e+=String.fromCharCode(...t.subarray(n,n+32768));return btoa(e)},wi=t=>Uint8Array.from(atob(t),e=>e.charCodeAt(0)),nn=t=>JSON.stringify({uix_designer:t.version,project:t,files:Object.fromEntries(t.assets.filter(e=>me.bytes(e.id)).map(e=>[e.id,yi(me.bytes(e.id))]))},null,1),Ht=t=>{var n,s;let e;try{e=JSON.parse(t)}catch{throw new Error("That isn't a designer project")}if(!(e!=null&&e.uix_designer)||!((s=(n=e.project)==null?void 0:n.screens)!=null&&s.length))throw new Error("That isn't a designer project");if(e.uix_designer>1)throw new Error("That project is from a newer designer than this one");me.clear();for(const[a,i]of Object.entries(e.files??{}))me.put(Number(a),wi(i));return e.project},bi=[[-1,-1],[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0]],vi=["nwse-resize","ns-resize","nesw-resize","ew-resize","nwse-resize","ns-resize","nesw-resize","ew-resize"],Rn=(t,e,n)=>e>=t.x&&n>=t.y&&e<t.x+t.w&&n<t.y+t.h,ki=({project:t,screenId:e,selection:n,select:s,change:a,insert:i,move:o,tool:c,setTool:l,zoom:u,using:h,scrolls:p,setScrolls:x,assetsVersion:m,onProblems:d,onEvent:_,onScreen:v,onOpen:C,onFiles:P,onAsset:G,commands:z})=>{var kt;const{display:T}=t,q=$.useRef(null),N=$.useRef(null),A=$.useRef(null),[E,M]=$.useState(null),[he,ne]=$.useState(null),[B,se]=$.useState(null),[ue,$e]=$.useState({}),{module:ie}=rt(T),ae=$.useCallback(w=>{const{image:y,more:k}=w.draw();return y&&q.current&&q.current.getContext("2d").putImageData(y,0,0),k},[]),ge=$.useRef(T);ge.current=T,$.useEffect(()=>{let w=!1;return ne(null),dn.create(ge.current).then(y=>{w||M(y)},y=>{w||ne(y.message)}),()=>{w=!0,M(null)}},[ie,T.width,T.height]),$.useEffect(()=>{E&&E.palette(T)},[E,T]);const _e=h?t.screens[0].id:e,ce=$.useRef({});ce.current={project:t,scrolls:p,onProblems:d,onEvent:_,onScreen:v},$.useEffect(()=>{if(!E)return;const w=E.assets(t.assets,me),{problems:y,sizes:k}=E.sync(t,h?e:_e,{live:h,scrolls:h?{}:ce.current.scrolls});ce.current.onProblems({controls:y,assets:w}),$e(S=>JSON.stringify(S)===JSON.stringify(k)?S:k),ae(E)},[E,t,_e,h,m,ae]);const je=$.useRef(0);$.useEffect(()=>{E&&h&&je.current&&je.current!==e&&E.root(e),je.current=h?e:0},[E,h,e]),$.useEffect(()=>{if(!E||!h)return;let w,y=0,k=0;const S=[];Re(ce.current.project,U=>{U.type==="graph"&&S.push(U)});const D=new Map,O=new Map;Re(ce.current.project,(U,V)=>{D.set(U.id,V),O.set(U.id,U)});const Y=U=>{if(w=requestAnimationFrame(Y),U-k>100){k=U;for(const V of S)E.samples(V.id,61+y,1);++y}ae(E);for(const V of E.events()){const re=Fs[V.type],ve=O.get(V.id);let ye=ve,Q;for(;ye&&(Q=ye.events[re],!(Q!=null&&Q.handler||Q!=null&&Q.screen));ye=D.get(ye.id))Q=void 0;ve&&!["enter","leave"].includes(re)&&ce.current.onEvent({name:ve.name,type:re,value:V.value,handler:Q==null?void 0:Q.handler}),Q!=null&&Q.screen&&(E.root(Q.screen),je.current=Q.screen,ce.current.onScreen(Q.screen))}};return w=requestAnimationFrame(Y),()=>{cancelAnimationFrame(w),E.pointer(0,0,!1,!1)}},[E,h,ae]);const H=(w,y)=>{const{x:k,y:S}=K(w);E==null||E.pointer(Math.max(0,Math.min(T.width-1,k)),Math.max(0,Math.min(T.height-1,S)),y,Rn({x:0,y:0,w:T.width,h:T.height},k,S))},K=w=>{const y=q.current.getBoundingClientRect();return{x:Math.floor((w.clientX-y.left)*T.width/y.width),y:Math.floor((w.clientY-y.top)*T.height/y.height)}},F=$.useCallback(w=>{const y=Ve(t,w,p),k=ue[w];return k?{...y,w:k.w,h:k.h}:y},[t,p,ue]),X=t.screens.find(w=>w.id===e)??t.screens[0],xe=(w,y,{onlyContainers:k=!1,except:S=[]}={})=>{const D=(O,Y,U)=>{const V=p[O.id]??{x:0,y:0};for(const re of O.children.toReversed()){const ve=ue[re.id],ye={x:Y-V.x+re.bounds.x,y:U-V.y+re.bounds.y,w:(ve==null?void 0:ve.w)??re.bounds.w,h:(ve==null?void 0:ve.h)??re.bounds.h};if(!(S.includes(re.id)||!Rn(ye,w,y))){if(le(re).container)return D(re,ye.x,ye.y);if(!k)return re}}return O};return D(X,0,0)},Ee=(w,y)=>{var k,S;(S=(k=w.currentTarget).setPointerCapture)==null||S.call(k,w.pointerId),A.current={...y,start:K(w),moved:!1}},Ze=w=>{if(w.button!==0)return;if(N.current.focus({preventScroll:!0}),h)return N.current.setPointerCapture(w.pointerId),H(w,!0);const y=K(w);if(c)return Ee(w,{kind:"draw",type:c,parent:xe(y.x,y.y,{onlyContainers:!0}).id});const k=xe(y.x,y.y),S=w.ctrlKey||w.metaKey||w.shiftKey;if(k.id===X.id)return S||s([X.id]),Ee(w,{kind:"marquee",add:S});const D=n.includes(k.id),O=S?D?n.filter(Y=>Y!==k.id):[k.id,...n.filter(Y=>Y!==X.id)]:D?[k.id,...n.filter(Y=>Y!==k.id)]:[k.id];s(O),O.length&&Ne(w,O,S?void 0:k.id)},Ne=(w,y,k)=>{var Y;const S=Nt(t,y).filter(U=>U!==X.id),D=(Y=te(t,y[0]))==null?void 0:Y.parent;if(!D||!S.length)return;const O=D.children.filter(U=>!S.includes(U.id)).map(U=>F(U.id));Ee(w,{kind:"move",moving:S,only:k,boxes:Object.fromEntries(S.map(U=>[U,F(U)])),lines:An(O,F(D.id))})},qe=(w,y)=>{if(w.stopPropagation(),w.button!==0)return;const k=te(t,n[0]).parent,S=n.filter(O=>O!==X.id),D=k.children.filter(O=>!S.includes(O.id)).map(O=>F(O.id));Ee(w,{kind:"size",side:y,ids:S,boxes:Object.fromEntries(S.map(O=>[O,F(O)])),lines:An(D,F(k.id))})},J=(w,y)=>{for(const[k,S]of Object.entries(w)){const D=Number(k),O=y.boxes[D],Y=te(t,D).node.bounds;E==null||E.bounds(D,{x:Y.x+S.x-O.x,y:Y.y+S.y-O.y,w:S.w,h:S.h})}E&&ae(E)},Je=w=>{if(h)return H(w,w.buttons===1);const y=A.current;if(!y)return;const k=K(w),S=k.x-y.start.x,D=k.y-y.start.y;if(!y.moved&&Math.hypot(S,D)*u<4)return;y.moved=!0;const O=w.altKey,Y=Math.max(1,Math.round(8/u));if(y.kind==="marquee"||y.kind==="draw")return y.area={x:Math.min(y.start.x,k.x),y:Math.min(y.start.y,k.y),w:Math.abs(S),h:Math.abs(D)},se({marquee:y.area});if(y.kind==="move"){const de=Ln(Object.values(y.boxes)),f={...de,x:de.x+S,y:de.y+D},g=O?{dx:0,dy:0,guides:[]}:Pn(y.lines,f,{reach:Y}),b=Object.fromEntries(y.moving.map(L=>[L,{...y.boxes[L],x:y.boxes[L].x+S+g.dx,y:y.boxes[L].y+D+g.dy}])),j=xe(k.x,k.y,{onlyContainers:!0,except:y.moving});Object.assign(y,{dx:S+g.dx,dy:D+g.dy,target:j.id}),J(b,y);const I=te(t,y.moving[0]).parent.id;return se({boxes:b,guides:g.guides,target:j.id!==I?j.id:void 0})}const[U,V]=y.side,re=y.boxes[y.ids[0]],ve=(de,f,g)=>{const b=Math.max(1,de.w+U*f),j=Math.max(1,de.h+V*g);return{x:U<0?de.x+de.w-b:de.x,y:V<0?de.y+de.h-j:de.y,w:b,h:j}},ye=O?{dx:0,dy:0,guides:[]}:Pn(y.lines,ve(re,S,D),{reach:Y,sidesX:U===0?[]:[U<0?0:2],sidesY:V===0?[]:[V<0?0:2]}),Q=Object.fromEntries(y.ids.map(de=>[de,ve(y.boxes[de],S+ye.dx,D+ye.dy)]));y.to=Q,J(Q,y),se({boxes:Q,guides:ye.guides})},Ue=w=>{if(h)return H(w,!1);const y=A.current;if(A.current=null,se(null),!!y){if(y.kind==="draw"){const k=y.area&&y.area.w>3&&y.area.h>3?y.area:y.start;i(y.type,y.parent,k),l(null)}else if(y.kind==="marquee"&&y.area){const k=X.children.filter(S=>{const D=F(S.id),O=y.area;return D.x<O.x+O.w&&D.y<O.y+O.h&&D.x+D.w>O.x&&D.y+D.h>O.y}).map(S=>S.id);s(y.add?[...new Set([...n.filter(S=>S!==X.id),...k])]:k.length?k:[X.id])}else if(y.kind==="move"&&!y.moved&&y.only)s([y.only]);else if(y.kind==="move"&&y.moved)o(y.moving,y.dx,y.dy,y.target);else if(y.kind==="size"&&y.to){const{to:k,boxes:S}=y;a(D=>Object.keys(k).reduce((O,Y)=>{const U=Number(Y),V={x:k[U].x-S[U].x,y:k[U].y-S[U].y};return z.setBounds(O,U,re=>({x:re.x+V.x,y:re.y+V.y,w:k[U].w,h:k[U].h}))},D))}}},Pe=()=>A.current?(A.current=null,se(null),E&&(E.sync(t,e,{scrolls:p}),ae(E)),!0):!1,zt=w=>{if(h||!w.deltaY&&!w.deltaX)return;const y=K(w);let k=xe(y.x,y.y);for(;k&&k.type!=="scroll_panel";)k=te(t,k.id).parent;if(!k)return;const S=Ln([{x:0,y:0,w:k.bounds.w,h:k.bounds.h},...k.children.map(re=>re.bounds)]),D=Ce(k,"margin"),O=p[k.id]??{x:0,y:0},Y=w.shiftKey?w.deltaY:w.deltaX,U=w.shiftKey?0:w.deltaY,V={x:Math.round(Math.max(0,Math.min(O.x+Y/u,S.x+S.w+D-k.bounds.w))),y:Math.round(Math.max(0,Math.min(O.y+U/u,S.y+S.h+D-k.bounds.h)))};V.x===O.x&&V.y===O.y||(x({...p,[k.id]:V}),E==null||E.scroll(k.id,V.x,V.y),E&&ae(E))},lt=(w,y)=>{if(h){const k=Ys(w);if(y&&w.key==="Escape"&&w.shiftKey)return N.current.blur();if(!k||w.ctrlKey&&k.code===1)return;w.preventDefault(),w.repeat||E==null||E.key(k.code,k.character,k.modifiers,y)}else if(y){if(w.key==="Escape"&&(Pe()||c)){l(null),w.preventDefault();return}z.key(w)}},Bt=w=>{w.preventDefault();const y=K(w),k=w.dataTransfer.getData("application/x-uix-control"),S=w.dataTransfer.getData("application/x-uix-asset");k?i(k,xe(y.x,y.y,{onlyContainers:!0}).id,y):S?G(Number(S),xe(y.x,y.y),y):w.dataTransfer.files.length&&P([...w.dataTransfer.files],{node:xe(y.x,y.y),at:y})},Qe=$.useMemo(()=>h?[]:n.filter(w=>{var y;return w!==e&&((y=te(t,w))==null?void 0:y.screen.id)===e}),[h,n,t,e]),ct=w=>{var y;return((y=B==null?void 0:B.boxes)==null?void 0:y[w])??F(w)},Fe=w=>({left:w.x*u,top:w.y*u,width:w.w*u,height:w.h*u}),vt=h?[]:(()=>{const w=[];return Re({screens:[X]},y=>!y.visible&&y.id!==X.id&&w.push(y.id)),w})();return r.jsxs("div",{className:"surfaceRoom",children:[he&&r.jsx("p",{className:"error",children:he}),!E&&!he&&r.jsx("div",{className:"surfaceLoading",children:r.jsx(qn,{children:"Getting the display ready"})}),r.jsxs("div",{ref:N,className:`surface${c?" drawing":""}${h?" using":""}`,tabIndex:0,role:"application","aria-label":h?"The screen, being used":"The design surface",style:{width:T.width*u,height:T.height*u},onPointerDown:Ze,onPointerMove:Je,onPointerUp:Ue,onPointerCancel:()=>h?E==null?void 0:E.pointer(0,0,!1,!1):Pe(),onPointerLeave:w=>h&&w.buttons===0&&(E==null?void 0:E.pointer(0,0,!1,!1)),onKeyDown:w=>lt(w,!0),onKeyUp:w=>h&&lt(w,!1),onWheel:zt,onDoubleClick:w=>{if(!h){const y=K(w),k=xe(y.x,y.y);k.id!==X.id&&C(k)}},onDragOver:w=>{w.preventDefault(),w.dataTransfer.dropEffect="copy"},onDrop:Bt,children:[r.jsx("canvas",{ref:q,width:T.width,height:T.height}),vt.map(w=>r.jsx("div",{className:"hiddenControl",style:Fe(ct(w))},w)),(B==null?void 0:B.target)!==void 0&&r.jsx("div",{className:"dropInto",style:Fe(F(B.target))}),Qe.map((w,y)=>r.jsx("div",{className:y===0?"chosen main":"chosen",style:Fe(ct(w)),children:y===0&&bi.map((k,S)=>r.jsx("span",{className:"grip",style:{left:`${(k[0]+1)*50}%`,top:`${(k[1]+1)*50}%`,cursor:vi[S]},onPointerDown:D=>qe(D,k)},S))},w)),(kt=B==null?void 0:B.guides)==null?void 0:kt.map((w,y)=>r.jsx("div",{className:"guide",style:{left:w.x1*u,top:w.y1*u,width:Math.max(1,(w.x2-w.x1)*u),height:Math.max(1,(w.y2-w.y1)*u)}},y)),(B==null?void 0:B.marquee)&&r.jsx("div",{className:"marquee",style:Fe(B.marquee)}),(B==null?void 0:B.boxes)&&Qe[0]!==void 0&&B.boxes[Qe[0]]&&(()=>{const w=B.boxes[Qe[0]];return r.jsxs("output",{className:"sizeTip",style:{left:w.x*u,top:(w.y+w.h)*u+8},children:[w.x,", ",w.y," · ",w.w," × ",w.h]})})()]})]})},Un=(t,e)=>Math.max(e.min??-32768,Math.min(e.max??32767,t)),We=({value:t,onChange:e,p:n={},label:s,id:a})=>{const[i,o]=$.useState(String(t));return $.useEffect(()=>{o(c=>Number(c)===t&&c.trim()!==""?c:String(t))},[t]),r.jsx("input",{id:a,type:"number","aria-label":s,value:i,min:n.min,max:n.max,step:"1",onChange:c=>{o(c.target.value);const l=Number(c.target.value);c.target.value.trim()!==""&&Number.isInteger(l)&&l===Un(l,n)&&e(l)},onBlur:()=>{const c=Math.round(Number(i)),l=i.trim()===""||Number.isNaN(c)?t:Un(c,n);o(String(l)),l!==t&&e(l)}})},ot=({value:t,onChange:e,check:n,id:s,label:a,placeholder:i,onDoubleClick:o})=>{const[c,l]=$.useState(t),[u,h]=$.useState();$.useEffect(()=>{l(t),h(void 0)},[t]);const p=()=>{if(c===t)return h(void 0);const x=n==null?void 0:n(c);h(x),x||e(c)};return r.jsxs(r.Fragment,{children:[r.jsx("input",{id:s,type:"text","aria-label":a,value:c,placeholder:i,spellCheck:"false",autoComplete:"off","aria-invalid":!!u,onDoubleClick:o,onChange:x=>{l(x.target.value),u&&h(n==null?void 0:n(x.target.value))},onBlur:p,onKeyDown:x=>{x.key==="Enter"&&p(),x.key==="Escape"&&(l(t),h(void 0))}}),u&&r.jsx("span",{className:"error fieldError",role:"alert",children:u})]})},yt=({value:t,onChange:e,label:n,alpha:s=!0})=>{const[a,i]=$.useState(t);return $.useEffect(()=>i(t),[t]),r.jsxs("span",{className:"colorField",children:[r.jsx("input",{type:"color","aria-label":n,value:t.slice(0,7),onChange:o=>e(s?o.target.value+t.slice(7):o.target.value)}),r.jsx("input",{type:"text",className:"hex","aria-label":`${n}, in hexadecimal`,value:a,spellCheck:"false",onChange:o=>{i(o.target.value);const c=/^#?([0-9a-f]{6})([0-9a-f]{2})?$/i.exec(o.target.value.trim());c&&e(`#${c[1].toLowerCase()}${s?(c[2]??"ff").toLowerCase():""}`)},onBlur:()=>i(t)}),s&&r.jsx("input",{type:"range",min:"0",max:"255","aria-label":`${n}, how solid`,title:`Opacity ${Math.round(gt(t)[3]/2.55)}%`,value:gt(t)[3],onChange:o=>e(zs(t,Number(o.target.value)))})]})},$i=({value:t,onChange:e,label:n,unset:s="Not set",first:a="#808080ff"})=>{const i=t===null?"none":xt(t)?"gradient":"color",o=t===null?a:xt(t)?t.stops[0].color:t,c=u=>e(u==="none"?null:u==="color"?o:{fit:"down",stops:[{at:0,color:o},{at:100,color:"#000000ff"}]}),l=(u,h)=>e({...t,stops:t.stops.map((p,x)=>x===u?{...p,...h}:p).sort((p,x)=>p.at-x.at)});return r.jsxs("span",{className:"paintField",children:[r.jsxs("select",{"aria-label":`${n}, kind`,value:i,onChange:u=>c(u.target.value),children:[s&&r.jsx("option",{value:"none",children:s}),r.jsx("option",{value:"color",children:"Color"}),r.jsx("option",{value:"gradient",children:"Gradient"})]}),i==="color"&&r.jsx(yt,{label:n,value:t,onChange:e}),i==="gradient"&&r.jsxs(r.Fragment,{children:[r.jsx("select",{"aria-label":`${n}, direction`,value:t.fit,onChange:u=>e({...t,fit:u.target.value}),children:Jn.map(u=>r.jsx("option",{children:u},u))}),t.stops.map((u,h)=>r.jsxs("span",{className:"stop",children:[r.jsx(We,{label:`Stop ${h+1}, percent`,value:u.at,p:{min:0,max:100},onChange:p=>l(h,{at:p})}),r.jsx(yt,{label:`Stop ${h+1}`,value:u.color,onChange:p=>l(h,{color:p})}),t.stops.length>2&&r.jsx("button",{type:"button",className:"small","aria-label":`Remove stop ${h+1}`,onClick:()=>e({...t,stops:t.stops.filter((p,x)=>x!==h)}),children:"×"})]},h)),t.stops.length<6&&r.jsx("button",{type:"button",className:"small",onClick:()=>e({...t,stops:[...t.stops,{...t.stops.at(-1),at:100}]}),children:"Add a stop"})]})]})},ji=({value:t,onChange:e})=>{const n=(s,a)=>e(t.map((i,o)=>o===s?{...i,...a}:i));return r.jsxs("span",{className:"paintField",children:[t.map((s,a)=>r.jsxs("span",{className:"stop",children:[r.jsx(We,{label:`Line ${a+1}, samples`,value:s.samples,p:{min:2,max:2e3},onChange:i=>n(a,{samples:i})}),r.jsx(yt,{label:`Line ${a+1}`,value:s.color,onChange:i=>n(a,{color:i})}),r.jsx("button",{type:"button",className:"small","aria-label":`Remove line ${a+1}`,onClick:()=>e(t.filter((i,o)=>o!==a)),children:"×"})]},a)),t.length<4&&r.jsx("button",{type:"button",className:"small",onClick:()=>{var s;return e([...t,{color:"#1e88e5ff",samples:((s=t[0])==null?void 0:s.samples)??61}])},children:"Add a line"})]})},it=({p:t,value:e,onChange:n,assets:s=[],unset:a})=>{const i=$.useId();let o;const c=["paint","color","lines","graph_lines"].includes(t.k)||t.k==="text"&&t.multi;switch(t.k){case"int":o=r.jsx(We,{id:i,value:e,p:t,onChange:n});break;case"bool":o=r.jsx("input",{id:i,type:"checkbox",checked:e,onChange:l=>n(l.target.checked)});break;case"text":o=r.jsx("textarea",{id:i,rows:Math.min(4,e.split(`
`).length),value:e,onChange:l=>n(l.target.value)});break;case"lines":o=r.jsx("textarea",{id:i,rows:Math.min(8,e.split(`
`).length+1),value:e,placeholder:"One on each line",onChange:l=>n(l.target.value)});break;case"enum":o=t.n==="text_justify"?r.jsx("span",{className:"justify",role:"radiogroup","aria-label":t.label,children:t.options.map(([l],u)=>r.jsx("button",{type:"button",role:"radio","aria-checked":u===e,"aria-label":l,title:l,onClick:()=>n(u)},u))}):r.jsx("select",{id:i,value:e,onChange:l=>n(Number(l.target.value)),children:t.options.map(([l],u)=>r.jsx("option",{value:u,children:l},u))});break;case"ints":o=r.jsx("span",{className:"parts",children:t.parts.map((l,u)=>r.jsxs("label",{children:[r.jsx("span",{children:l}),r.jsx(We,{value:e[u],p:{min:-32768,max:32767},onChange:h=>n(e.map((p,x)=>x===u?h:p))})]},l))});break;case"bools":o=r.jsx("span",{className:"parts",children:t.parts.map((l,u)=>r.jsxs("label",{className:"tick",children:[r.jsx("input",{type:"checkbox",checked:e[u],onChange:h=>n(e.map((p,x)=>x===u?h.target.checked:p))}),l]},l))});break;case"font":case"icon":case"image":{const l=s.filter(u=>u.kind===t.k);o=r.jsxs("select",{id:i,value:e,onChange:u=>n(Number(u.target.value)),children:[r.jsx("option",{value:"0",children:l.length?"None":"None (add one under Assets)"}),l.map(u=>r.jsxs("option",{value:u.id,children:[u.name,t.k==="icon"?"":ps(u)?" (vector)":" (raster)"]},u.id))]});break}case"color":o=e===null?r.jsx("button",{type:"button",className:"small",onClick:()=>n("#808080ff"),children:"Set a color"}):r.jsxs(r.Fragment,{children:[r.jsx(yt,{label:t.label,value:e,onChange:n}),a!==null&&r.jsx("button",{type:"button",className:"small",onClick:()=>n(null),children:"Reset"})]});break;case"paint":o=r.jsx($i,{label:t.label,value:e,onChange:n,unset:a});break;case"graph_lines":o=r.jsx(ji,{value:e,onChange:n});break;default:o=null}return r.jsxs("div",{className:c?"field wide":"field",children:[r.jsx("label",{htmlFor:i,children:t.label}),r.jsxs("div",{children:[o,t.zero&&e===0&&r.jsxs("span",{className:"hint",children:["0: ",t.zero]}),t.hint&&r.jsx("span",{className:"hint",children:t.hint})]})]})},Ci=({asset:t})=>{const[e,n]=$.useState();return $.useEffect(()=>{if(t.format!=="ttf")return;const s=me.bytes(t.id),a=`designer_font_${t.id}`;if(!s)return;const i=new FontFace(a,s.slice().buffer);let o=!1;return i.load().then(()=>{o||(document.fonts.add(i),n(a))},()=>{}),()=>{o=!0,document.fonts.delete(i)}},[t.id,t.format]),r.jsx("span",{className:"preview fontPreview",style:{fontFamily:e},children:e?"Aa":t.format.toUpperCase()})},Si=({asset:t})=>{if(t.kind==="font")return r.jsx(Ci,{asset:t});const e=t.format==="tvg"?void 0:me.url(t);return r.jsx("span",{className:"preview",children:e?r.jsx("img",{src:e,alt:"",draggable:!1}):"TVG"})},Fn=t=>t<1024?`${t} bytes`:`${(t/1024).toFixed(t<10240?1:0)} KB`;let ms;const Ei=()=>ms??(ms=fetch("/uix_web/icons/icons.json").then(t=>{if(!t.ok)throw new Error;return t.json()}).then(t=>Object.entries(t).flatMap(([e,n])=>Object.entries(n.svg).map(([s,a])=>{var i,o;return{name:s==="solid"?e:`${e}_${s}`,label:n.label,words:`${e} ${n.label} ${((o=(i=n.search)==null?void 0:i.terms)==null?void 0:o.join(" "))??""}`.toLowerCase(),width:a.width,height:a.height,svg:a.raw.replace("<svg ",`<svg width="${a.width}" height="${a.height}" `)}})))),Ni=({onPick:t,onClose:e})=>{const n=$.useRef(null),[s,a]=$.useState(),[i,o]=$.useState(!1),[c,l]=$.useState("");$.useEffect(()=>{n.current.showModal(),Ei().then(a,()=>{ms=void 0,o(!0)})},[]);const u=$.useMemo(()=>{const h=c.trim().toLowerCase();return(s??[]).filter(p=>p.words.includes(h))},[s,c]);return r.jsxs("dialog",{ref:n,className:"iconPicker",onClose:e,children:[r.jsx("h2",{children:"Add an icon"}),r.jsx("input",{type:"text","aria-label":"Find an icon",placeholder:"Find: bell, arrow, wifi…",value:c,onChange:h=>l(h.target.value),autoFocus:!0}),i?r.jsx("p",{className:"error",children:"The icons couldn't be loaded"}):s?r.jsx("p",{className:"hint",children:u.length===0?"There are none like that":u.length>240?`The first 240 of ${u.length}`:`${u.length} icons`}):r.jsx("p",{className:"hint",children:"Loading…"}),r.jsx("div",{className:"icons",children:u.slice(0,240).map(h=>r.jsx("button",{type:"button",title:h.label,onClick:()=>{t(h),n.current.close()},children:r.jsx("img",{alt:h.label,src:`data:image/svg+xml,${encodeURIComponent(h.svg)}`})},h.name))}),r.jsx("button",{type:"button",onClick:()=>n.current.close(),children:"Close"})]})},Ti=({project:t,change:e,onFiles:n,addIcon:s,makeIcon:a,remove:i,errors:o})=>{const c=$.useRef(null),[l,u]=$.useState(!1),h=(p,x,m)=>e(d=>({...d,assets:d.assets.map(_=>_.id===p?{..._,...x}:_)}),m&&`asset${p}${m}`);return r.jsxs("div",{className:"assets",children:[r.jsxs("div",{className:"row",children:[r.jsx("button",{type:"button",className:"small",onClick:()=>c.current.click(),children:"Add files"}),r.jsx("button",{type:"button",className:"small",onClick:()=>u(!0),children:"Add an icon"}),r.jsx("input",{ref:c,type:"file",multiple:!0,hidden:!0,accept:hi,onChange:p=>{n([...p.target.files]),p.target.value=""}}),r.jsx("span",{className:"hint",children:"Or drop them anywhere here: TTF, OTF, VLW, FON, PNG, JPEG, SVG, TVG. Drag one onto the screen to use it."})]}),r.jsx("ul",{children:t.assets.map(p=>{var x;return r.jsxs("li",{draggable:!0,onDragStart:m=>{var d,_;if((_=(d=m.target).closest)!=null&&_.call(d,"input"))return m.preventDefault();m.dataTransfer.setData("application/x-uix-asset",String(p.id)),m.dataTransfer.effectAllowed="copy"},children:[r.jsx(Si,{asset:p}),r.jsxs("div",{children:[r.jsx(ot,{label:"Name",value:p.name,check:m=>Rt(t,m,p.id),onChange:m=>h(p.id,{name:m})}),r.jsx("span",{className:"hint",children:p.kind==="icon"?`icon, ${tn(p).width} × ${p.height}, ${Fn(Math.ceil(tn(p).width*p.height*p.bits/8))}`:`${ui(p)}, ${p.width?`${p.width} × ${p.height}, `:""}${Fn(((x=me.bytes(p.id))==null?void 0:x.length)??0)}`}),p.kind==="icon"&&r.jsxs("span",{className:"row",children:[r.jsxs("label",{className:"inline",children:["Height ",r.jsx(We,{value:p.height,p:{min:1,max:512},onChange:m=>h(p.id,{height:m},"h")})]}),r.jsxs("label",{className:"inline",children:["Bits ",r.jsx("select",{value:p.bits,onChange:m=>h(p.id,{bits:Number(m.target.value)}),children:[1,2,4,8].map(m=>r.jsx("option",{children:m},m))})]})]}),o[p.id]&&r.jsxs("span",{className:"error",children:["gfx can't read it (error ",o[p.id],")"]}),r.jsxs("span",{className:"row",children:[gi(p)&&r.jsx("button",{type:"button",className:"small",onClick:()=>a(p),children:"Make an icon of it"}),r.jsx("button",{type:"button",className:"small",onClick:()=>i(p),children:"Remove"})]})]})]},p.id)})}),l&&r.jsx(Ni,{onPick:s,onClose:()=>u(!1)})]})};var be=Uint8Array,Se=Uint16Array,pn=Int32Array,fn=new be([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),mn=new be([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),zn=new be([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),_s=function(t,e){for(var n=new Se(31),s=0;s<31;++s)n[s]=e+=1<<t[s-1];for(var a=new pn(n[30]),s=1;s<30;++s)for(var i=n[s];i<n[s+1];++i)a[i]=i-n[s]<<5|s;return{b:n,r:a}},xs=_s(fn,2),Ai=xs.b,sn=xs.r;Ai[28]=258,sn[258]=28;var Ii=_s(mn,0),Bn=Ii.r,an=new Se(32768);for(var Z=0;Z<32768;++Z){var Ge=(Z&43690)>>1|(Z&21845)<<1;Ge=(Ge&52428)>>2|(Ge&13107)<<2,Ge=(Ge&61680)>>4|(Ge&3855)<<4,an[Z]=((Ge&65280)>>8|(Ge&255)<<8)>>1}var _t=function(t,e,n){for(var s=t.length,a=0,i=new Se(e);a<s;++a)t[a]&&++i[t[a]-1];var o=new Se(e);for(a=1;a<e;++a)o[a]=o[a-1]+i[a-1]<<1;var c;if(n){c=new Se(1<<e);var l=15-e;for(a=0;a<s;++a)if(t[a])for(var u=a<<4|t[a],h=e-t[a],p=o[t[a]-1]++<<h,x=p|(1<<h)-1;p<=x;++p)c[an[p]>>l]=u}else for(c=new Se(s),a=0;a<s;++a)t[a]&&(c[a]=an[o[t[a]-1]++]>>15-t[a]);return c},Ye=new be(288);for(var Z=0;Z<144;++Z)Ye[Z]=8;for(var Z=144;Z<256;++Z)Ye[Z]=9;for(var Z=256;Z<280;++Z)Ye[Z]=7;for(var Z=280;Z<288;++Z)Ye[Z]=8;var Mt=new be(32);for(var Z=0;Z<32;++Z)Mt[Z]=5;var Pi=_t(Ye,9,0),Li=_t(Mt,5,0),gs=function(t){return(t+7)/8|0},ys=function(t,e,n){return(n==null||n>t.length)&&(n=t.length),new be(t.subarray(e,n))},Mi=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],at=function(t,e,n){var s=new Error(e||Mi[t]);if(s.code=t,Error.captureStackTrace&&Error.captureStackTrace(s,at),!n)throw s;return s},Me=function(t,e,n){n<<=e&7;var s=e/8|0;t[s]|=n,t[s+1]|=n>>8},pt=function(t,e,n){n<<=e&7;var s=e/8|0;t[s]|=n,t[s+1]|=n>>8,t[s+2]|=n>>16},Wt=function(t,e){for(var n=[],s=0;s<t.length;++s)t[s]&&n.push({s,f:t[s]});var a=n.length,i=n.slice();if(a<=1){var o=a&&n[0].s,c=new be(o+1);return c[o]=1,{t:c,l:1}}n.sort(function(q,N){return q.f-N.f}),n.push({s:-1,f:25001});var l=n[0],u=n[1],h=0,p=1,x=2;for(n[0]={s:-1,f:l.f+u.f,l,r:u};p!=a-1;)l=n[n[h].f<n[x].f?h++:x++],u=n[h!=p&&n[h].f<n[x].f?h++:x++],n[p++]={s:-1,f:l.f+u.f,l,r:u};for(var m=i[0].s,s=1;s<a;++s)i[s].s>m&&(m=i[s].s);var d=new Se(m+1),_=rn(n[p-1],d,0);if(_>e){var s=0,v=0,C=_-e,P=1<<C;for(i.sort(function(N,A){return d[A.s]-d[N.s]||N.f-A.f});s<a;++s){var G=i[s].s;if(d[G]>e)v+=P-(1<<_-d[G]),d[G]=e;else break}for(v>>=C;v>0;){var z=i[s].s;d[z]<e?v-=1<<e-d[z]++-1:++s}for(;s>=0&&v;--s){var T=i[s].s;d[T]==e&&(--d[T],++v)}_=e}return{t:new be(d),l:_}},rn=function(t,e,n){return t.s==-1?Math.max(rn(t.l,e,n+1),rn(t.r,e,n+1)):e[t.s]=n},Gn=function(t){for(var e=t.length;e&&!t[--e];);for(var n=new Se(++e),s=0,a=t[0],i=1,o=function(l){n[s++]=l},c=1;c<=e;++c)if(t[c]==a&&c!=e)++i;else{if(!a&&i>2){for(;i>138;i-=138)o(32754);i>2&&(o(i>10?i-11<<5|28690:i-3<<5|12305),i=0)}else if(i>3){for(o(a),--i;i>6;i-=6)o(8304);i>2&&(o(i-3<<5|8208),i=0)}for(;i--;)o(a);i=1,a=t[c]}return{c:n.subarray(0,s),n:e}},ft=function(t,e){for(var n=0,s=0;s<e.length;++s)n+=t[s]*e[s];return n},ws=function(t,e,n){var s=n.length,a=gs(e+2);t[a]=s,t[a+1]=s>>8,t[a+2]=t[a]^255,t[a+3]=t[a+1]^255;for(var i=0;i<s;++i)t[a+i+4]=n[i];return(a+4+s)*8},Hn=function(t,e,n,s,a,i,o,c,l,u,h){Me(e,h++,n),++a[256];for(var p=Wt(a,15),x=p.t,m=p.l,d=Wt(i,15),_=d.t,v=d.l,C=Gn(x),P=C.c,G=C.n,z=Gn(_),T=z.c,q=z.n,N=new Se(19),A=0;A<P.length;++A)++N[P[A]&31];for(var A=0;A<T.length;++A)++N[T[A]&31];for(var E=Wt(N,7),M=E.t,he=E.l,ne=19;ne>4&&!M[zn[ne-1]];--ne);var B=u+5<<3,se=ft(a,Ye)+ft(i,Mt)+o,ue=ft(a,x)+ft(i,_)+o+14+3*ne+ft(N,M)+2*N[16]+3*N[17]+7*N[18];if(l>=0&&B<=se&&B<=ue)return ws(e,h,t.subarray(l,l+u));var $e,ie,ae,ge;if(Me(e,h,1+(ue<se)),h+=2,ue<se){$e=_t(x,m,0),ie=x,ae=_t(_,v,0),ge=_;var _e=_t(M,he,0);Me(e,h,G-257),Me(e,h+5,q-1),Me(e,h+10,ne-4),h+=14;for(var A=0;A<ne;++A)Me(e,h+3*A,M[zn[A]]);h+=3*ne;for(var ce=[P,T],je=0;je<2;++je)for(var H=ce[je],A=0;A<H.length;++A){var K=H[A]&31;Me(e,h,_e[K]),h+=M[K],K>15&&(Me(e,h,H[A]>>5&127),h+=H[A]>>12)}}else $e=Pi,ie=Ye,ae=Li,ge=Mt;for(var A=0;A<c;++A){var F=s[A];if(F>255){var K=F>>18&31;pt(e,h,$e[K+257]),h+=ie[K+257],K>7&&(Me(e,h,F>>23&31),h+=fn[K]);var X=F&31;pt(e,h,ae[X]),h+=ge[X],X>3&&(pt(e,h,F>>5&8191),h+=mn[X])}else pt(e,h,$e[F]),h+=ie[F]}return pt(e,h,$e[256]),h+ie[256]},Oi=new pn([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Di=new be(0),Ri=function(t,e,n,s,a,i){var o=i.z==null?t.length:i.z,c=new be(s+o+5*(1+Math.ceil(o/7e3))+a),l=c.subarray(s,c.length-a),u=i.l,h=(i.r||0)&7,p=i.w||0;if(e){h&&(l[0]=i.r>>3);for(var x=Oi[e-1],m=x>>13,d=x&8191,_=(1<<n)-1,v=i.p||new Se(32768),C=i.h||new Se(_+1),P=Math.ceil(n/3),G=2*P,z=function(Pe){return(t[Pe]^t[Pe+1]<<P^t[Pe+2]<<G)&_},T=new pn(25e3),q=new Se(288),N=new Se(32),A=0,E=0,M=i.i||0,he=0,ne=p;M+2<o;++M){var B=z(M),se=M&32767,ue=C[B];if(v[se]=ue,C[B]=se,p<=M){var $e=o-M;if((A>7e3||he>24576)&&($e>423||!u)){h=Hn(t,l,0,T,q,N,E,he,ne,M-ne,h),he=A=E=0,ne=M;for(var ie=0;ie<286;++ie)q[ie]=0;for(var ie=0;ie<30;++ie)N[ie]=0}var ae=2,ge=0,_e=d,ce=se-ue&32767;if($e>2&&B==z(M-ce))for(var je=Math.min(m,$e)-1,H=Math.min(32767,M),K=Math.min(258,$e);ce<=H&&--_e&&se!=ue;){if(t[M+ae]==t[M+ae-ce]){for(var F=0;F<K&&t[M+F]==t[M+F-ce];++F);if(F>ae){if(ae=F,ge=ce,F>je)break;for(var X=Math.min(ce,F-2),xe=0,ie=0;ie<X;++ie){var Ee=M-ce+ie&32767,Ze=v[Ee],Ne=Ee-Ze&32767;Ne>xe&&(xe=Ne,ue=Ee)}}}se=ue,ue=v[se],ce+=se-ue&32767}if(ge){T[he++]=268435456|sn[ae]<<18|Bn[ge];var qe=sn[ae]&31,J=Bn[ge]&31;E+=fn[qe]+mn[J],++q[257+qe],++N[J],p=M+ae,++A}else T[he++]=t[M],++q[t[M]]}}for(M=Math.max(M,p);M<o;++M)T[he++]=t[M],++q[t[M]];h=Hn(t,l,u,T,q,N,E,he,ne,M-ne,h),u||(i.r=h&7|l[h/8|0]<<3,h-=7,i.h=C,i.p=v,i.i=M)}else{for(var Je=Math.max(o,p+u),M=p;M<Je;M+=65535){var Ue=M+65535;Ue>=o&&(l[h/8|0]=u,Ue=o),h=ws(l,h+1,t.subarray(M,Ue))}i.i=o}return ys(c,0,s+gs(h)+a)},Ui=function(){for(var t=new Int32Array(256),e=0;e<256;++e){for(var n=e,s=9;--s;)n=(n&1&&-306674912)^n>>>1;t[e]=n}return t}(),Fi=function(){var t=-1;return{p:function(e){for(var n=t,s=0;s<e.length;++s)n=Ui[n&255^e[s]]^n>>>8;t=n},d:function(){return~t}}},zi=function(t,e,n,s,a){if(!a&&(a={l:1},e.dictionary)){var i=e.dictionary.subarray(-32768),o=new be(i.length+t.length);o.set(i),o.set(t,i.length),t=o,a.w=i.length}return Ri(t,e.level==null?6:e.level,e.mem==null?a.l?Math.ceil(Math.max(8,Math.min(13,Math.log(t.length)))*1.5):20:12+e.mem,n,s,a)},_n=function(t,e){var n={};for(var s in t)n[s]=t[s];for(var s in e)n[s]=e[s];return n},fe=function(t,e,n){for(;n;++e)t[e]=n,n>>>=8},He=function(t,e,n){for(;n;++e)n-=t[e]=n%256,n/=256};function Bi(t,e){return zi(t,e||{},0,0)}var bs=function(t,e,n,s){for(var a in t){var i=t[a],o=e+a,c=s;Array.isArray(i)&&(c=_n(s,i[1]),i=i[0]),ArrayBuffer.isView(i)?n[o]=[i,c]:(n[o+="/"]=[new be(0),c],bs(i,o,n,s))}},Wn=typeof TextEncoder<"u"&&new TextEncoder,Gi=typeof TextDecoder<"u"&&new TextDecoder,Hi=0;try{Gi.decode(Di,{stream:!0}),Hi=1}catch{}function Ot(t,e){var n;if(Wn)return Wn.encode(t);for(var s=t.length,a=new be(t.length+(t.length>>1)),i=0,o=function(u){a[i++]=u},n=0;n<s;++n){if(i+5>a.length){var c=new be(i+8+(s-n<<1));c.set(a),a=c}var l=t.charCodeAt(n);l<128||e?o(l):l<2048?(o(192|l>>6),o(128|l&63)):l>55295&&l<57344?(l=65536+((l&1023)<<10)|t.charCodeAt(++n)&1023,o(240|l>>18),o(128|l>>12&63),o(128|l>>6&63),o(128|l&63)):(o(224|l>>12),o(128|l>>6&63),o(128|l&63))}return ys(a,0,i)}var vs=function(t){var e=0;if(t)for(var n in t){var s=t[n].length;e+=s+4}return e>65535&&at(9),e},on=function(t,e,n){return Math.max(t,e,n)>4294967295?n<0?20:28:0},Kn=function(t,e,n,s,a,i,o,c){var l=s.length,u=c&&c.length,h=n.extra,p=n.size;h&&h[1]&&at(9),fe(t,e,o>=0?33639248:67324752),e+=4,o>=0&&(t[e++]=20,t[e++]=n.os),t[e]=20,e+=2,t[e++]=n.flag<<1|(i<0&&8),t[e++]=a&&8,t[e++]=n.compression,t[e++]=n.compression>>8;var x=new Date(n.mtime==null?Date.now():n.mtime),m=x.getFullYear()-1980;if((m<0||m>119)&&at(10),fe(t,e,m<<25|x.getMonth()+1<<21|x.getDate()<<16|x.getHours()<<11|x.getMinutes()<<5|x.getSeconds()>>1),e+=4,i>=0){var d=on(p,i,o);if(d){var _=new be(d-4);h=_n(h||{},{1:_}),He(_,0,p),He(_,8,i),o>=0&&(He(_,16,o),o=4294967295),p=i=4294967295}fe(t,e,n.crc),fe(t,e+4,i),fe(t,e+8,p)}fe(t,e+12,l),fe(t,e+14,vs(h)),e+=16,o>=0&&(fe(t,e,u),fe(t,e+6,n.attrs),fe(t,e+10,o),e+=14),t.set(s,e),e+=l;for(var v in h){var C=h[v],P=C.length;fe(t,e,+v),fe(t,e+2,P),t.set(C,e+4),e+=4+P}return u&&(t.set(c,e),e+=u),e},Wi=function(t,e){return t>65535||e>4294967295?98:22},Ki=function(t,e,n,s,a,i){(s>65535||i>4294967295)&&(fe(t,e,101075792),t[e+4]=44,t[e+12]=t[e+14]=45,He(t,e+24,s),He(t,e+32,s),He(t,e+40,a),He(t,e+48,i),fe(t,e+56,117853008),He(t,e+64,e+n),t[e+72]=1,s=65535,a=i=4294967295,e+=76),fe(t,e,101010256),fe(t,e+8,s),fe(t,e+10,s),fe(t,e+12,a),fe(t,e+16,i)};function Vi(t,e){e||(e={});var n=Object.create(null),s=[];bs(t,"",n,e);var a=0,i=0;for(var o in n){var c=n[o],l=c[0],u=c[1],h=u.level==0?0:8,p=Ot(o),x=p.length,m=u.comment,d=m&&Ot(m),_=d?d.length:0,v=vs(u.extra);x>65535&&at(11),_>65535&&at(15);var C=h?Bi(l,u):l,P=C.length,G=Fi();G.p(l),s.push(_n(u,{size:l.length,crc:G.d(),c:C,f:p,m:d,u:x!=o.length||d&&m.length!=_,o:a,compression:h}));var z=30+x+v+on(l.length,P,-1)+P;i+=z+46+x+v+on(l.length,P,a)+_,a+=z}for(var T=new be(i+Wi(s.length,a)),q=a,N=i-a,A=0;A<s.length;++A){var p=s[A];T.set(p.c,Kn(T,p.o,p,p.f,p.u,p.c.length,-1)),a=Kn(T,a,p,p.f,p.u,p.c.length,p.o,p.m)}return Ki(T,a,0,s.length,N,q),T}const bt=`// Generated by the UIX designer: https://codewitch-honey-crisis.github.io/uix_web/designer/
`,It=`${bt}// It's written again each time, so don't change it here.
`,Xi=`// This file is yours. The designer makes it to begin with, and you keep your own when you generate again.
`,Kt=t=>{let e="";for(const n of new TextEncoder().encode(t))n===10?e+="\\n":n===34||n===92?e+=`\\${String.fromCharCode(n)}`:n===63?e+="\\?":n<32||n>126?e+=`\\${n.toString(8).padStart(3,"0")}`:e+=String.fromCharCode(n);return`"${e}"`},wt=t=>`uix::uix_pixel(${gt(t).join(", ")})`,ks=(t,e)=>JSON.stringify(t)===JSON.stringify(e),Yi=t=>{const e=new Map,n=new Set,s=[];return Re(t,a=>{for(const i of le(a).props)["font","icon","image"].includes(i.k)&&Ce(a,i.n)&&n.add(Ce(a,i.n));for(const[i,o]of Object.entries(a.events)){if(!o.handler)continue;const c=i==="paint"?"paint":"event",l=e.get(o.handler);l&&l.kind!==c?s.push(`${o.handler}() is used both to paint and for events, which are given different things`):l?l.from.push(`${a.name}: ${i}`):e.set(o.handler,{kind:c,from:[`${a.name}: ${i}`]})}Ce(a,"text")&&le(a).props.some(i=>i.n==="font")&&!Ce(a,"font")&&s.push(`${a.name} has text and no font, so the text won't show`),a.type==="label"&&Ce(a,"autosize")&&!Ce(a,"font_size")&&s.push(`${a.name} is sized to its text, so it needs a font size`)}),Re(t,a=>{e.has(a.name)&&s.push(`${a.name} is a control and a handler. One of them needs another name`)}),{handlers:e,used:n,problems:s}},Zi=t=>{const{display:e}=t,n=rt(e),s=e.custom.on;let a=`${It}//
// What kind of display the screens are for.
#ifndef UI_TYPES_HPP
#define UI_TYPES_HPP
#include <gfx.hpp>
#include <uix.hpp>
`;s&&e.custom.include.trim()&&(a+=`#include "${e.custom.include.trim()}"
`),a+=`
namespace ui {
/// The display's size in pixels
constexpr uint16_t width = ${e.width}, height = ${e.height};
/// One of its pixels
`,a+=`using pixel_type = ${s?e.custom.pixel.trim():n.cpp.replace("$e",e.endian)};
`;let i="nullptr";if(s&&e.custom.palette.trim())a+=`/// The colors that its pixels stand for
using palette_type = ${e.custom.palette.trim()};
inline const palette_type palette${e.custom.instance.trim()?` = ${e.custom.instance.trim()}`:"{}"};
`,i="&palette";else if(!s&&n.colors){const o=ln(e);a+=`/// The colors that its pixels stand for
using palette_type = gfx::const_palette<pixel_type, gfx::rgb_pixel<24>>;
`,a+=`inline constexpr gfx::rgb_pixel<24> palette_colors[${o.length}] = {
${o.map(c=>`    gfx::rgb_pixel<24>(${gt(c).slice(0,3).join(", ")})`).join(`,
`)}};
`,a+=`inline constexpr palette_type palette(palette_colors);
`,i="&palette"}else a+=`/// It has no palette
using palette_type = gfx::palette_none<pixel_type>;
`;return a+=`using display_type = uix::display<pixel_type, palette_type>;
using surface_type = display_type::surface_type;
`,a+=`/// What a display_type is given for its palette
inline const palette_type* display_palette() { return ${i}; }
`,`${a}}  // namespace ui
#endif
`};class qi{constructor(){dt(this,"text","")}paint(e,n){if(!xt(n))return n===null?"uix::uix_paint()":wt(n);const s=`${e.replace(/[^A-Za-z0-9]/g,"_")}_stops`;return this.text+=`constexpr uix::uix_stop ${s}[] = {${n.stops.map(a=>`{${a.at===0?"0":a.at===100?"1":`${a.at/100}f`}, ${wt(a.color)}}`).join(", ")}};
`,`{${s}, uix::gradient_fit::${n.fit}}`}}const Ji=(t,e)=>{var i;let n="";const s=[];for(const o of mt){const c=st.map(l=>{var u;return(u=t.states[l])==null?void 0:u[o.n]});c.every(l=>l!==void 0&&ks(l,c[0]))&&s.push(o.n)}const a=(o,c,l,u)=>{const h=c.k==="paint"?e.paint(`${t.name}_${u}_${c.n}`,l):c.k==="color"?wt(l):c.k==="ints"?`uix::coord_point(${l.join(", ")})`:String(l);return`${o}${c.n} = ${h};
`};if(s.length){n+=`    for (uix::control_style* style : {${st.map(o=>`&${t.name}.${o}`).join(", ")}}) {
`;for(const o of mt)s.includes(o.n)&&(n+=`        ${a("style->",o,t.states.normal[o.n],"all")}`);n+=`    }
`}for(const o of st)for(const c of mt){const l=(i=t.states[o])==null?void 0:i[c.n];l!==void 0&&!s.includes(c.n)&&(n+=`    ${a(`${t.name}.${o}.`,c,l,o)}`)}return n},Qi=(t,e,n,s,a)=>{var p;const i=e.name,o=le(e),c=[],l=x=>Ce(e,x),u=x=>{var m;return`::${(m=t.assets.find(d=>d.id===x))==null?void 0:m.name}`};if(!n){const x=e.bounds;c.push(`${i}.bounds(uix::srect16(${x.x}, ${x.y}, ${x.x+x.w-1}, ${x.y+x.h-1}));`)}if(e.theme){const x=t.themes.find(m=>m.id===e.theme);(e.theme<0||x)&&c.push(`${i}.theme(&${e.theme===-1?"uix::default_theme":e.theme===-2?"uix::light_theme":x.name});`)}for(const x of o.props){const m=l(x.n),d=`${i}${x.list&&e.type==="drop_down"?".items()":""}.${x.cpp??x.n}`;if(x.part||ks(m,x.d))continue;const _=v=>c.push(`${d}(${v});`);switch(x.k){case"int":_(m);break;case"bool":x.cache?c.push(`${i}.cache_allocator(&alloc);`):_(m);break;case"enum":_(`${x.type}::${x.options[m][1]}`);break;case"ints":_(x.n==="margins"?`uix::smargins16(${m.join(", ")})`:m.join(", "));break;case"bools":_(m.join(", "));break;case"text":if(x.checked){const v=o.props.find(C=>C.n===x.checked);c.push(`(void)${d}(${Kt(m)}, ${v.type}::${v.options[l(x.checked)][1]});`)}else _(Kt(m));break;case"lines":{const v=m.replace(/\n$/,"").split(`
`);a.text+=`constexpr const char* const ${i}_rows[] = {${v.map(Kt).join(", ")}};
`,_(`${i}_rows`);break}case"font":_(u(m));break;case"image":_(`&${u(m)}`);break;case"icon":_(e.type==="icon_box"?u(m):`${u(m)}, uix::icon_side::${["left","right","top","bottom"][l("icon_side")]}, ${l("icon_gap")}`);break;case"color":_(wt(m));break;case"paint":_(s.paint(`${i}_${x.n}`,m));break;case"graph_lines":m.length&&c.push(`${i}.lines({${m.map((v,C)=>`&${i}_line${C+1}`).join(", ")}});`);break}}e.visible||c.push(`${i}.visible(false);`),e.enabled||c.push(`${i}.enabled(false);`),e.children.length&&c.push(`${i}.controls({${e.children.map(x=>`&${x.name}`).join(", ")}});`),(p=e.events.paint)!=null&&p.handler&&c.push(`${i}.on_paint_callback([](surface_type& destination, const uix::paint_context& context, void*) { ${e.events.paint.handler}(destination, context); });`);const h=Object.entries(e.events).filter(([x,m])=>x!=="paint"&&(m.handler||m.screen));if(h.length){c.push(`${i}.on_event_callback([](const uix::event& e, uix::control_base&, void*) {`,"    switch (e.type) {");for(const[x,m]of h){const d=t.screens.find(_=>_.id===m.screen);c.push(`        case uix::event_type::${x}:`),m.handler&&c.push(`            ${m.handler}(e);`),d&&c.push(`            show(${d.name});`),c.push("            return true;")}c.push("        default:","            return false;","    }","});")}return c.map(x=>`    ${x}
`).join("")},Vn=t=>`uix::${t.type}<surface_type>`,ea=(t,{handlers:e,used:n})=>{const s=new qi,a={text:""},i=[];Re(t,(d,_)=>i.push({node:d,isScreen:!_}));const o=t.themes.map(d=>Ji(d,s)||""),c=t.screens.map(d=>{const _=[],v=C=>{C.children.forEach(v);const P=Qi(t,C,C===d,s,a);P&&_.push(P)};return v(d),{screen:d,text:_.join(`
`)}}),l=i.map(d=>d.node).filter(d=>d.type==="graph"),u=d=>l.flatMap(_=>Ce(_,"lines").map((v,C)=>d(_,v,C))).join("");let h=`${It}//
// The screens, and what's on them. Call ui::initialize() before you use any of it.
#ifndef UI_HPP
#define UI_HPP
#include "ui_types.hpp"

namespace ui {
`;h+=`/// Sets up every screen, and shows the first one, ${t.screens[0].name}
/// @param display the display. It has to have its buffers already
/// @param alloc where fonts and pictures take their memory from. It has to last as long as they do
`,h+=`/// @return uix::uix_result::success, or what went wrong: a font or picture that couldn't be read, usually
uix::uix_result initialize(display_type& display, gfx::allocator& alloc = gfx::default_allocator());
`,h+=`/// Goes to a screen
/// @param screen one of the screens below
void show(uix::panel<surface_type>& screen);
`,t.themes.length&&(h+=`
// ---- themes ----
${t.themes.map(d=>`extern uix::control_theme ${d.name};
`).join("")}`);for(const d of t.screens){h+=`
// ---- ${d.name} ----
extern uix::panel<surface_type> ${d.name};
`;const _=v=>v.children.map(C=>{const P=C.type==="graph"?Ce(C,"lines").map((G,z)=>`extern uix::graph_line ${C.name}_line${z+1};
`).join(""):"";return`extern ${Vn(C)} ${C.name};
${P}${_(C)}`}).join("");h+=_(d)}h+=`}  // namespace ui
#endif
`;let p=`${It}#include "ui.hpp"

${e.size?`#include "ui_events.hpp"
`:""}${t.assets.filter(d=>n.has(d.id)).map(d=>`#include "assets/${d.name}.hpp"
`).join("")}
namespace ui {
`;p+=`static display_type* showing_on = nullptr;
`,(s.text||a.text)&&(p+=`
namespace {
${s.text}${a.text}}  // namespace
`),t.themes.length&&(p+=`
${t.themes.map(d=>`uix::control_theme ${d.name} = uix::${d.base==="light"?"light_theme":"default_theme"};
`).join("")}`),u(()=>"x")&&(p+=`
${u((d,_,v)=>`static int16_t ${d.name}_samples${v+1}[${_.samples}];
uix::graph_line ${d.name}_line${v+1}(${d.name}_samples${v+1}, ${_.samples}, ${wt(_.color)});
`)}`),p+=`
${i.map(({node:d})=>`${Vn(d)} ${d.name};
`).join("")}`;for(const{screen:d,text:_}of c)p+=`
static void make_${d.name}(gfx::allocator& alloc) {
    (void)alloc;
${_}}
`;p+=`
uix::uix_result initialize(display_type& display, gfx::allocator& alloc) {
`;const x=t.assets.filter(d=>n.has(d.id)&&d.kind!=="icon");if(x.length){p+=`    uix::uix_result result;
`;for(const d of x)p+=`    if ((result = ::${d.name}_initialize(alloc)) != uix::uix_result::success) return result;
`}p+=o.join("");for(const{screen:d}of c)p+=`    make_${d.name}(alloc);
`;p+=`    showing_on = &display;
    display.root(${t.screens[0].name});
    return uix::uix_result::success;
}
`,p+=`void show(uix::panel<surface_type>& screen) {
    if (showing_on != nullptr) showing_on->root(screen);
}
}  // namespace ui
`;const m=[{path:"ui_types.hpp",text:Zi(t)},{path:"ui.hpp",text:h},{path:"ui.cpp",text:p}];if(e.size){const d=(C,P)=>P.kind==="paint"?`void ${C}(surface_type& destination, const uix::paint_context& context)`:`void ${C}(const uix::event& e)`;let _=`${It}//
// What ui.cpp calls when something happens. They're written in ui_events.cpp, which is yours.
#ifndef UI_EVENTS_HPP
#define UI_EVENTS_HPP
#include "ui.hpp"

namespace ui {
`,v=`${Xi}// If you add a handler in the designer, copy its declaration here from ui_events.hpp.
#include "ui_events.hpp"

namespace ui {
`;for(const[C,P]of e)_+=`/// ${P.from.join(", ")}
${d(C,P)};
`,v+=`// ${P.from.join(", ")}
${d(C,P)} {
    ${P.kind==="paint"?"(void)destination, (void)context;":"(void)e;"}
}
`;m.push({path:"ui_events.hpp",text:`${_}}  // namespace ui
#endif
`},{path:"ui_events.cpp",text:`${v}}  // namespace ui
`,yours:!0})}return m},ta=(t,e,n)=>{const s=me.bitmap(t);if(!s)throw new Error(`${t.name} hasn't been drawn yet`);const a=`gfx::${e?"progmem_bitmap":"const_bitmap"}<gfx::alpha_pixel<${t.bits}>>`;let i=`#include <stdint.h>
#include "gfx_pixel.hpp"
#include "gfx_bitmap.hpp"

`;i+=`/// @brief ${t.file}, a ${s.width}x${s.height} icon
extern const ${a} ${t.name};
`;let o=`${rs(`${t.name}_data`,n?void 0:s.data.slice().buffer,!1,e,Math.max(1,Math.ceil(s.width*t.bits/8)))}
`;return o+=`const ${a} ${t.name}
    ({${s.width}, ${s.height}}, ${e?`GFX_PROGMEM_ADDRESS(${t.name}_data)`:`${t.name}_data`});
`,as({identifier:t.name,page:"header",outputType:"GFX3",arduino:e,separate:!0,declarations:i,implementation:o,usage:`// gfx::draw::fast_icon(destination, gfx::spoint16(0, 0), ${t.name}, color);
`})},na=(t,{arduino:e=!1,preview:n=!1}={})=>t.assets.flatMap(s=>{const a=me.bytes(s.id);if(!a)throw new Error(`The file for ${s.name} is missing`);let i;if(s.kind==="icon")i=ta(s,e,n);else{const c=a.slice().buffer;i=li({identifier:s.name,fileInfo:{name:s.file,type:fs(s),size:a.length},outputType:"GFX3",separate:!0,arduino:e,contents:c,data:n?void 0:c})}const o=c=>c.replaceAll(`\r
`,`
`);return[{path:`assets/${i.headerName}`,text:o(i.header)},{path:`assets/${i.sourceName}`,text:o(i.source)}]}),Xn="2.0.0",sa=`${bt}//
// The display: a window. It's Win32 on Windows, and X11 on anything else.
#ifndef UI_DISPLAY_HPP
#define UI_DISPLAY_HPP
#include "ui_types.hpp"

/// The display
extern ui::display_type lcd;
/// Opens the window, and gets the display ready to use
/// @return false if it couldn't
bool ui_display_initialize();
/// Draws what has to be drawn, and reads the mouse and the keyboard. Call it over and over
/// @return false once the window's been closed
bool ui_display_update();
#endif
`,ia=(t,e)=>`${bt}#include "ui_display.hpp"

#ifdef _WIN32
#ifndef NOMINMAX
#define NOMINMAX
#endif
#define WIN32_LEAN_AND_MEAN
#include <windows.h>
#include <windowsx.h>
#else
#include <X11/Xlib.h>
#include <X11/Xutil.h>
#include <X11/keysym.h>
#include <time.h>
#endif
#include <stdint.h>

// how many of the PC's pixels each of the display's is, across and down
static constexpr int scale = ${t};
static constexpr int window_width = ui::width * scale, window_height = ui::height * scale;

ui::display_type lcd({ui::width, ui::height}, ui::display_palette());

// the display's pixels, as the panel would get them, and the window's: blue, green, red and a spare byte
alignas(16) static uint8_t frame[(size_t(ui::width) * ui::height * ui::pixel_type::bit_depth + 7) / 8];
static uint32_t window_pixels[size_t(window_width) * window_height];
static gfx::font_glyph_cache glyphs;
static gfx::static_draw_cache<16384> scratch;

static struct {
    int x, y;
    bool down, over;
} mouse = {};
static uix::key_data keys = {};
static bool closed = false;

// what's changed in the window, for whichever kind of window it is
static void show(int x, int y, int width, int height);

template <typename PixelType, typename PaletteType>
static uint32_t window_color(PixelType px, const PaletteType* palette) {
    gfx::rgb_pixel<24> color;
    if constexpr (PixelType::is_indexed) (void)palette->map(px, &color);
    else color = gfx::convert<gfx::rgb_pixel<24>>(px);
    (void)palette;
    return uint32_t(color.template channel<gfx::channel_name::R>()) << 16 | uint32_t(color.template channel<gfx::channel_name::G>()) << 8 | uint32_t(color.template channel<gfx::channel_name::B>());
}
static void flush(const uix::flush_info& info, void*) {
    const gfx::const_bitmap<ui::pixel_type, ui::palette_type> from({ui::width, ui::height}, frame, ui::display_palette());
    const uix::rect16& r = info.bounds;
    for (int y = r.y1; y <= r.y2; ++y) {
        for (int x = r.x1; x <= r.x2; ++x) {
            ui::pixel_type px;
            (void)from.point(gfx::point16(uint16_t(x), uint16_t(y)), &px);
            const uint32_t color = window_color(px, ui::display_palette());
            for (int j = 0; j < scale; ++j)
                for (int i = 0; i < scale; ++i) window_pixels[size_t(y * scale + j) * window_width + x * scale + i] = color;
        }
    }
    show(r.x1 * scale, r.y1 * scale, r.width() * scale, r.height() * scale);
    lcd.flush_complete();
}
static uix::pointer_input pointer([](uix::pointer_data& data, void*) {
    if (mouse.down) data.add(mouse.x / scale, mouse.y / scale);
    else if (mouse.over) data.hover(mouse.x / scale, mouse.y / scale);
});
static uix::key_input keyboard([](uix::key_data& data, void*) {
    data = keys;
    keys = uix::key_data{};
});
static void key_changed(uix::key_code key, uint32_t character, uint8_t modifiers, bool down) {
    if (!down) (void)keys.release(key, character, modifiers);
    else if (character != 0) (void)keys.type(character, modifiers);
    else (void)keys.press(key, modifiers);
}

#ifdef _WIN32
static HWND window = nullptr;

static void show(int x, int y, int width, int height) {
    const RECT r = {x, y, x + width, y + height};
    InvalidateRect(window, &r, FALSE);
}
static uix::key_code key_of(WPARAM key) {
    if (key >= VK_F1 && key <= VK_F12) return uix::key_code(int(uix::key_code::f1) + int(key - VK_F1));
    switch (key) {
        case VK_RETURN: return uix::key_code::enter;
        case VK_ESCAPE: return uix::key_code::escape;
        case VK_TAB: return uix::key_code::tab;
        case VK_BACK: return uix::key_code::backspace;
        case VK_DELETE: return uix::key_code::del;
        case VK_LEFT: return uix::key_code::left;
        case VK_RIGHT: return uix::key_code::right;
        case VK_UP: return uix::key_code::up;
        case VK_DOWN: return uix::key_code::down;
        case VK_HOME: return uix::key_code::home;
        case VK_END: return uix::key_code::end;
        case VK_PRIOR: return uix::key_code::page_up;
        case VK_NEXT: return uix::key_code::page_down;
        case VK_INSERT: return uix::key_code::insert;
        default: return uix::key_code::none;
    }
}
static uint8_t modifiers_now() {
    return uint8_t((GetKeyState(VK_SHIFT) < 0 ? uix::modifier_shift : 0) | (GetKeyState(VK_CONTROL) < 0 ? uix::modifier_control : 0) | (GetKeyState(VK_MENU) < 0 ? uix::modifier_alt : 0));
}
static LRESULT CALLBACK window_proc(HWND hwnd, UINT message, WPARAM wparam, LPARAM lparam) {
    switch (message) {
        case WM_PAINT: {
            PAINTSTRUCT ps;
            const HDC dc = BeginPaint(hwnd, &ps);
            BITMAPINFO info = {};
            info.bmiHeader.biSize = sizeof(info.bmiHeader);
            info.bmiHeader.biWidth = window_width;
            info.bmiHeader.biHeight = -window_height;  // (from the top down)
            info.bmiHeader.biPlanes = 1;
            info.bmiHeader.biBitCount = 32;
            info.bmiHeader.biCompression = BI_RGB;
            SetDIBitsToDevice(dc, 0, 0, window_width, window_height, 0, 0, 0, window_height, window_pixels, &info, DIB_RGB_COLORS);
            EndPaint(hwnd, &ps);
            return 0;
        }
        case WM_LBUTTONDOWN:
        case WM_LBUTTONUP:
        case WM_MOUSEMOVE: {
            mouse.x = GET_X_LPARAM(lparam);
            mouse.y = GET_Y_LPARAM(lparam);
            mouse.over = true;
            if (message == WM_LBUTTONDOWN) {
                mouse.down = true;
                SetCapture(hwnd);
            } else if (message == WM_LBUTTONUP) {
                mouse.down = false;
                ReleaseCapture();
            }
            TRACKMOUSEEVENT track = {sizeof(track), TME_LEAVE, hwnd, 0};
            TrackMouseEvent(&track);
            return 0;
        }
        case WM_MOUSELEAVE: mouse.over = false; return 0;
        case WM_CAPTURECHANGED: mouse.down = false; return 0;
        case WM_KEYDOWN:
            // (uix repeats keys itself)
            if ((lparam & 0x40000000) == 0 && key_of(wparam) != uix::key_code::none) key_changed(key_of(wparam), 0, modifiers_now(), true);
            return 0;
        case WM_CHAR:
            if ((lparam & 0x40000000) == 0 && wparam >= 32 && wparam != 127) key_changed(uix::key_code::character, uint32_t(wparam), modifiers_now(), true);
            return 0;
        case WM_KEYUP: {
            const uix::key_code key = key_of(wparam);
            key_changed(key != uix::key_code::none ? key : uix::key_code::character, 0, modifiers_now(), false);
            return 0;
        }
        case WM_DESTROY: closed = true; return 0;
        default: return DefWindowProcW(hwnd, message, wparam, lparam);
    }
}
static bool open_window() {
    SetProcessDPIAware();
    WNDCLASSW kind = {};
    kind.lpfnWndProc = window_proc;
    kind.hInstance = GetModuleHandleW(nullptr);
    kind.hCursor = LoadCursorW(nullptr, MAKEINTRESOURCEW(32512));  // (IDC_ARROW)
    kind.lpszClassName = L"uix_window";
    if (RegisterClassW(&kind) == 0) return false;
    const DWORD style = WS_OVERLAPPED | WS_CAPTION | WS_SYSMENU | WS_MINIMIZEBOX;
    RECT r = {0, 0, window_width, window_height};
    AdjustWindowRect(&r, style, FALSE);
    window = CreateWindowW(kind.lpszClassName, L${e}, style, CW_USEDEFAULT, CW_USEDEFAULT, r.right - r.left, r.bottom - r.top, nullptr, nullptr, kind.hInstance, nullptr);
    if (window == nullptr) return false;
    ShowWindow(window, SW_SHOWDEFAULT);
    return true;
}
static void read_window() {
    MSG message;
    while (PeekMessageW(&message, nullptr, 0, 0, PM_REMOVE)) {
        TranslateMessage(&message);
        DispatchMessageW(&message);
        // (a click that's down and up again in one go has to be seen as both)
        if (message.message == WM_LBUTTONDOWN || message.message == WM_LBUTTONUP) break;
    }
}
static void rest() { Sleep(5); }
#else
static Display* server = nullptr;
static Window window;
static XImage* image = nullptr;
static Atom delete_window;

static void show(int x, int y, int width, int height) {
    XPutImage(server, window, DefaultGC(server, DefaultScreen(server)), image, x, y, x, y, unsigned(width), unsigned(height));
}
static uix::key_code key_of(KeySym key) {
    if (key >= XK_F1 && key <= XK_F12) return uix::key_code(int(uix::key_code::f1) + int(key - XK_F1));
    switch (key) {
        case XK_Return:
        case XK_KP_Enter: return uix::key_code::enter;
        case XK_Escape: return uix::key_code::escape;
        case XK_Tab:
        case XK_ISO_Left_Tab: return uix::key_code::tab;
        case XK_BackSpace: return uix::key_code::backspace;
        case XK_Delete: return uix::key_code::del;
        case XK_Left: return uix::key_code::left;
        case XK_Right: return uix::key_code::right;
        case XK_Up: return uix::key_code::up;
        case XK_Down: return uix::key_code::down;
        case XK_Home: return uix::key_code::home;
        case XK_End: return uix::key_code::end;
        case XK_Page_Up: return uix::key_code::page_up;
        case XK_Page_Down: return uix::key_code::page_down;
        case XK_Insert: return uix::key_code::insert;
        default: return uix::key_code::none;
    }
}
static bool open_window() {
    server = XOpenDisplay(nullptr);
    if (server == nullptr) return false;
    const int screen = DefaultScreen(server);
    window = XCreateSimpleWindow(server, RootWindow(server, screen), 0, 0, unsigned(window_width), unsigned(window_height), 0, 0, 0);
    XStoreName(server, window, ${e});
    XSizeHints* const hints = XAllocSizeHints();
    hints->flags = PMinSize | PMaxSize;
    hints->min_width = hints->max_width = window_width;
    hints->min_height = hints->max_height = window_height;
    XSetWMNormalHints(server, window, hints);
    XFree(hints);
    delete_window = XInternAtom(server, "WM_DELETE_WINDOW", False);
    XSetWMProtocols(server, window, &delete_window, 1);
    XSelectInput(server, window, ExposureMask | ButtonPressMask | ButtonReleaseMask | PointerMotionMask | LeaveWindowMask | KeyPressMask | KeyReleaseMask);
    // (it takes 24-bit color, which any PC has had for a long time)
    image = XCreateImage(server, DefaultVisual(server, screen), unsigned(DefaultDepth(server, screen)), ZPixmap, 0, (char*)window_pixels, unsigned(window_width), unsigned(window_height), 32, 0);
    if (image == nullptr || image->bits_per_pixel != 32) return false;
    XMapWindow(server, window);
    return true;
}
static void read_window() {
    while (XPending(server) != 0) {
        XEvent e;
        XNextEvent(server, &e);
        switch (e.type) {
            case Expose: show(e.xexpose.x, e.xexpose.y, e.xexpose.width, e.xexpose.height); break;
            case MotionNotify:
                mouse.x = e.xmotion.x;
                mouse.y = e.xmotion.y;
                mouse.over = true;
                break;
            case LeaveNotify: mouse.over = false; break;
            case ButtonPress:
            case ButtonRelease:
                if (e.xbutton.button != Button1) break;
                mouse.x = e.xbutton.x;
                mouse.y = e.xbutton.y;
                mouse.down = e.type == ButtonPress;
                return;  // (a click that's down and up again in one go has to be seen as both)
            case KeyPress:
            case KeyRelease: {
                // X repeats a key by letting go of it and pressing it again at once. uix repeats keys itself
                if (e.type == KeyRelease && XPending(server) != 0) {
                    XEvent next;
                    XPeekEvent(server, &next);
                    if (next.type == KeyPress && next.xkey.time == e.xkey.time && next.xkey.keycode == e.xkey.keycode) {
                        XNextEvent(server, &next);
                        break;
                    }
                }
                char text[8];
                KeySym symbol;
                const int count = XLookupString(&e.xkey, text, sizeof(text), &symbol, nullptr);
                const uint8_t modifiers = uint8_t(((e.xkey.state & ShiftMask) != 0 ? uix::modifier_shift : 0) | ((e.xkey.state & ControlMask) != 0 ? uix::modifier_control : 0) | ((e.xkey.state & Mod1Mask) != 0 ? uix::modifier_alt : 0));
                const uix::key_code key = key_of(symbol);
                if (key != uix::key_code::none) key_changed(key, 0, modifiers, e.type == KeyPress);
                else if (count == 1 && uint8_t(text[0]) >= 32 && text[0] != 127) key_changed(uix::key_code::character, uint8_t(text[0]), modifiers, e.type == KeyPress);
                break;
            }
            case ClientMessage:
                if (Atom(e.xclient.data.l[0]) == delete_window) closed = true;
                break;
            default: break;
        }
    }
}
static void rest() {
    XFlush(server);
    const timespec t = {0, 5000000};
    nanosleep(&t, nullptr);
}
#endif

bool ui_display_initialize() {
    if (!open_window()) return false;
    lcd.on_flush_callback(flush);
    lcd.glyph_cache(&glyphs);
    lcd.draw_cache(&scratch);
    lcd.add(pointer);
    lcd.add(keyboard);
    return lcd.buffers(uix::update_mode::direct, sizeof(frame), frame) == uix::uix_result::success;
}
bool ui_display_update() {
    read_window();
    if (closed) return false;
    (void)lcd.update();
    if (lcd.state() != uix::update_state::busy) rest();
    return true;
}
`,aa=`// This file is yours. The designer makes it to begin with, and you keep your own when you generate again.
#include <stdio.h>

#include "ui.hpp"
#include "ui_display.hpp"

int main() {
    if (!ui_display_initialize()) {
        fprintf(stderr, "The window couldn't be opened\\n");
        return 1;
    }
    const uix::uix_result result = ui::initialize(lcd);
    if (result != uix::uix_result::success) {
        fprintf(stderr, "A font or picture couldn't be read: %d\\n", int(result));
        return 1;
    }
    while (ui_display_update()) {
        // whatever else has to be done goes here, as long as it doesn't take long
    }
    return 0;
}
`,ra=t=>`# This file is yours. The designer makes it to begin with, and you keep your own when you generate again.
cmake_minimum_required(VERSION 3.24)
project(${t} LANGUAGES C CXX)
set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED True)
if(NOT CMAKE_BUILD_TYPE AND NOT CMAKE_CONFIGURATION_TYPES)
    set(CMAKE_BUILD_TYPE Release)
endif()

# To use a copy of uix that you have, add -DUIX_DIR=<its folder>
set(UIX_DIR "" CACHE PATH "A copy of uix. Without one, it's got from GitHub")
if(UIX_DIR)
    add_subdirectory("\${UIX_DIR}" "\${CMAKE_CURRENT_BINARY_DIR}/uix")
else()
    include(FetchContent)
    FetchContent_Declare(htcw_uix
        GIT_REPOSITORY https://github.com/codewitch-honey-crisis/uix.git
        GIT_TAG ${Xn}
        GIT_SHALLOW ON
        FIND_PACKAGE_ARGS ${Xn}
    )
    FetchContent_MakeAvailable(htcw_uix)
endif()

file(GLOB SOURCES CONFIGURE_DEPENDS "src/*.cpp" "src/*.hpp" "src/assets/*.cpp" "src/assets/*.hpp")
add_executable(${t} \${SOURCES})
target_link_libraries(${t} PRIVATE htcw_uix)
if(WIN32)
    target_link_libraries(${t} PRIVATE user32 gdi32)
    target_compile_definitions(${t} PRIVATE UNICODE _UNICODE)
else()
    find_package(X11 REQUIRED)
    target_link_libraries(${t} PRIVATE X11::X11)
endif()
`,oa={id:"desktop",label:"Windows and Linux",folder:"src",generate:(t,e)=>[{path:"src/ui_display.hpp",text:sa},{path:"src/ui_display.cpp",text:ia(t.target.options.scale??1,`"${e}"`)},{path:"src/main.cpp",text:aa,yours:!0},{path:"CMakeLists.txt",text:ra(e),yours:!0}],readme:t=>`It needs CMake 3.24 or later, git, and a C++17 compiler: Visual Studio, GCC or Clang. On Linux it needs X11's headers too (\`libx11-dev\`).

\`\`\`
cmake -S . -B build
cmake --build build --config Release
\`\`\`

The program is \`build/Release/${t}.exe\` with Visual Studio, and \`build/${t}\` elsewhere.
`},St=["CONFIG_SPIRAM=y","CONFIG_SPIRAM_MODE_OCT=y","CONFIG_SPIRAM_SPEED_80M=y","CONFIG_SPIRAM_XIP_FROM_PSRAM=y","CONFIG_SPIRAM_USE_MALLOC=y"],Yn=["CONFIG_SPIRAM=y","CONFIG_SPIRAM_MODE_QUAD=y","CONFIG_SPIRAM_USE_MALLOC=y"],Oe=t=>`CONFIG_ESPTOOLPY_FLASHSIZE_${t}MB=y`,pe="codewitch-honey-crisis",Ke={pio:[`${pe}/htcw_esp_lcd_touch_gt911`],idf:{"espressif/esp_lcd_touch_gt911":"^1.2.0~1"}},Dt=[{id:"ttgo-t1",label:"LilyGO TTGO T-Display, 240x135",define:"TTGO_T1",width:240,height:135,chip:"esp32",pioBoard:"ttgo-t1",pio:[`${pe}/htcw_ttgo_power`],idf:{[`${pe}/htcw_ttgo_power`]:"^0.1.3"},sdkconfig:[Oe(4)]},{id:"cyd",label:"Cheap Yellow Display 2432S028, 320x240",define:"CYD_2432S028",width:320,height:240,chip:"esp32",pioBoard:"esp32dev",pio:[`${pe}/htcw_esp_lcd_panel_ili9341`,`${pe}/htcw_esp_lcd_touch_xpt2046`],idf:{[`${pe}/esp_lcd_touch_xpt2046`]:"^0.2.0","espressif/esp_lcd_ili9341":"^2.0.2"},sdkconfig:[Oe(4)]},{id:"m5stack-core2",label:"M5Stack Core2, 320x240",define:"M5STACK_CORE2",width:320,height:240,chip:"esp32",pioBoard:"m5stack-core2",pio:[`${pe}/htcw_esp_lcd_touch_ft6x36`,`${pe}/htcw_esp_lcd_panel_ili9342`,`${pe}/htcw_m5_stack_core2_power`],idf:{[`${pe}/htcw_m5_stack_core2_power`]:"^0.1.4",[`${pe}/htcw_esp_lcd_touch_ft6x36`]:"^0.1.2",[`${pe}/htcw_esp_lcd_panel_ili9342`]:"^0.2.5"},sdkconfig:[...Yn,Oe(16)]},{id:"matouch-35",label:'MaTouch 3.5" parallel, 480x320',define:"MATOUCH_ESP_DISPLAY_PARALLEL_35",width:480,height:320,endian:"little",chip:"esp32s3",pioBoard:"esp32-s3-devkitc-1",pio:[`${pe}/htcw_esp_lcd_panel_ili9488`,`${pe}/htcw_esp_lcd_touch_ft6x36`],idf:{"cfscn/esp_lcd_touch_ft6x36":"^1.0.8",[`${pe}/esp_lcd_panel_ili9488`]:"^0.1.1"},sdkconfig:[...Yn,Oe(16)]},{id:"matouch-4",label:'MaTouch 4" parallel, 480x480',define:"MATOUCH_ESP_DISPLAY_PARALLEL_4",width:480,height:480,chip:"esp32s3",pioBoard:"esp32-s3-devkitc-1",pioPsram:"opi",pio:[`${pe}/htcw_esp_lcd_st7701`,...Ke.pio,`${pe}/htcw_esp_lcd_panel_io_additions`],idf:{...Ke.idf,"espressif/esp_lcd_panel_io_additions":"^1.0.1","espressif/esp_lcd_st7701":"^2.0.2"},sdkconfig:[...St,Oe(16)]},{id:"matouch-43",label:'MaTouch 4.3" parallel, 800x480',define:"MATOUCH_ESP_DISPLAY_PARALLEL_43",width:800,height:480,chip:"esp32s3",pioBoard:"esp32-s3-devkitc-1",pioPsram:"opi",...Ke,sdkconfig:[...St,Oe(16)]},{id:"matouch-7",label:'MaTouch 7" parallel, 1024x600',define:"MATOUCH_ESP_DISPLAY_PARALLEL_7",width:1024,height:600,chip:"esp32s3",pioBoard:"esp32-s3-devkitc-1",pioPsram:"opi",...Ke,sdkconfig:[...St,Oe(16)]},{id:"waveshare-s3-43",label:'Waveshare ESP32-S3 4.3", 800x480',define:"WAVESHARE_S3_43_DEVKIT",width:800,height:480,chip:"esp32s3",pioBoard:"esp32-s3-devkitc-1",pioPsram:"opi",...Ke,sdkconfig:[...St,Oe(8)]},{id:"waveshare-p4-86",label:"Waveshare ESP32-P4 Smart 86 Box, 720x720",define:"WAVESHARE_P4_SMART86BOX",width:720,height:720,endian:"little",chip:"esp32p4",pioBoard:"esp32-p4",pioPlatform:"https://github.com/pioarduino/platform-espressif32/releases/download/stable/platform-espressif32.zip",pio:[`${pe}/htcw_esp_lcd_st7703`,...Ke.pio],idf:{...Ke.idf,[`${pe}/htcw_esp_lcd_st7703`]:"^0.1.5"},sdkconfig:["CONFIG_ESP32P4_SELECTS_REV_LESS_V3=y","CONFIG_ESP32P4_REV_MIN_1=y","CONFIG_ESP_DEFAULT_CPU_FREQ_MHZ_360=y","CONFIG_IDF_EXPERIMENTAL_FEATURES=y","CONFIG_SPIRAM=y","CONFIG_SPIRAM_MODE_HEX=y","CONFIG_SPIRAM_SPEED_200M=y","CONFIG_SPIRAM_USE_MALLOC=y","CONFIG_ESPTOOLPY_FLASHMODE_QIO=y","CONFIG_ESPTOOLPY_FLASHFREQ_80M=y",Oe(32)]},{id:"custom",label:"Another panel (custom_panel.h)",custom:!0,chip:"esp32",pioBoard:"esp32dev",pio:[],idf:{},sdkconfig:[]}],Pt=t=>Dt.find(e=>e.id===t.board)??Dt[1],$s="^0.15.0",js="^2.0.0",la=`${bt}//
// The display: the board's own panel, through htcw_esp_panel.
#ifndef UI_DISPLAY_HPP
#define UI_DISPLAY_HPP
#include "ui_types.hpp"

/// The display
extern ui::display_type lcd;
/// Turns the panel on, and gets the display ready to use. Call it from the task that calls ui_display_update()
/// @return false if it couldn't
bool ui_display_initialize();
/// Draws what has to be drawn, and reads the touch panel. Call it over and over
void ui_display_update();
#endif
`,ca=`${bt}#include "ui_display.hpp"

#include <esp_heap_caps.h>
#include <esp_idf_version.h>
#include <esp_timer.h>
#include <freertos/FreeRTOS.h>
#include <freertos/task.h>
#include <panel.h>
#if LCD_BUS == PANEL_BUS_RGB
#include <esp_cache.h>
#include <esp_lcd_panel_rgb.h>
#endif

#ifndef LCD_BUS
#error There is no panel. Pick a board in the build settings, or fill in custom_panel.h
#endif
// (panel.h only declares it for panels that have transfer buffers)
extern "C" void* panel_lcd_handle(void);

#if LCD_BUS == PANEL_BUS_RGB || LCD_BUS == PANEL_BUS_MIPI
#define UI_DIRECT 1
#else
#define UI_DIRECT 0
#endif
// The panel's bytes are big endian, unless its settings say otherwise, or it's an I8080 bus that swaps them itself
#if (defined(LCD_DATA_ENDIAN_LITTLE) && LCD_DATA_ENDIAN_LITTLE > 0) || (defined(LCD_LITTLE_ENDIAN) && LCD_LITTLE_ENDIAN > 0) || (LCD_BUS == PANEL_BUS_I8080 && defined(LCD_SWAP_COLOR_BYTES) && LCD_SWAP_COLOR_BYTES > 0)
#define UI_PANEL_ENDIAN gfx::endian::little
#else
#define UI_PANEL_ENDIAN gfx::endian::big
#endif
static_assert(ui::width == LCD_WIDTH && ui::height == LCD_HEIGHT, "The screens were designed for a display of another size");
static_assert(ui::pixel_type::bit_depth == LCD_BIT_DEPTH, "The screens were designed for another color depth");
static_assert(ui::pixel_type::bit_depth <= 8 || ui::pixel_type::byte_order == UI_PANEL_ENDIAN, "The panel has the other byte order: change it in the designer, under Display");

ui::display_type lcd({ui::width, ui::height}, ui::display_palette());
static gfx::font_glyph_cache glyphs;
static gfx::static_draw_cache<4096> scratch;

#if UI_DIRECT
// Set once the driver has been given a new frame buffer, until it's showing it
static volatile bool swapping = false;
static IRAM_ATTR void frame_shown() {
    if (!swapping) return;
    swapping = false;
    lcd.flush_complete();
}
#if LCD_BUS == PANEL_BUS_RGB && ESP_IDF_VERSION >= ESP_IDF_VERSION_VAL(5, 4, 0)
static IRAM_ATTR bool on_frame(esp_lcd_panel_handle_t, const esp_lcd_rgb_panel_event_data_t*, void*) {
    frame_shown();
    return false;
}
#else
extern "C" IRAM_ATTR void panel_lcd_on_vsync() { frame_shown(); }
#endif
extern "C" IRAM_ATTR void panel_lcd_flush_complete(void) {}
#else
extern "C" IRAM_ATTR void panel_lcd_flush_complete(void) { lcd.flush_complete(); }
#endif

static void flush(const uix::flush_info& info, void*) {
#if LCD_BUS == PANEL_BUS_RGB
    // Interrupts are off while a piece of the cache is written back, and the panel's can't wait
    // long. So it's a few rows at a time, and the driver, which would do all it's given at once, gets one row
    constexpr size_t row = size_t(ui::width) * ui::pixel_type::bit_depth / 8;
    for (int y = info.drawn.y1; y <= info.drawn.y2; y += 4) {
        const int rows = info.drawn.y2 - y + 1 < 4 ? info.drawn.y2 - y + 1 : 4;
        (void)esp_cache_msync((uint8_t*)info.data + size_t(y) * row, size_t(rows) * row, ESP_CACHE_MSYNC_FLAG_DIR_C2M | ESP_CACHE_MSYNC_FLAG_UNALIGNED);
    }
    panel_lcd_flush(0, 0, ui::width - 1, 0, info.data);
#else
    const uix::rect16& r = UI_DIRECT ? info.drawn : info.bounds;
    panel_lcd_flush(r.x1, r.y1, r.x2, r.y2, info.data);
#endif
#if UI_DIRECT
    swapping = true;
#endif
}

#ifdef TOUCH_BUS
static uix::pointer_input touch([](uix::pointer_data& data, void*) {
    uint16_t x[UIX_CONTACTS], y[UIX_CONTACTS], strength[UIX_CONTACTS];
    size_t count = UIX_CONTACTS;
    panel_touch_update();
    panel_touch_read(&count, x, y, strength);
    for (size_t i = 0; i < count; ++i) data.add(int(x[i]), int(y[i]));
});
#endif

bool ui_display_initialize() {
    // power first: some displays have none until this is done
#ifdef POWER
    panel_power_init();
#endif
#ifdef EXPANDER_BUS
    panel_expander_init();
#endif
    panel_lcd_init();
#ifdef TOUCH_BUS
    panel_touch_init();
#endif
#ifdef LCD_BCKL_PWM
    panel_lcd_backlight(192);
#endif
    lcd.on_flush_callback(flush);
    lcd.glyph_cache(&glyphs);
    lcd.draw_cache(&scratch);
#ifdef TOUCH_BUS
    touch.release_delay(30);  // (some touch panels lose sight of a finger now and then)
    lcd.add(touch);
#endif
#if UI_DIRECT
#if LCD_BUS == PANEL_BUS_RGB && ESP_IDF_VERSION >= ESP_IDF_VERSION_VAL(5, 4, 0)
    esp_lcd_rgb_panel_event_callbacks_t callbacks = {};
    callbacks.on_frame_buf_complete = on_frame;
    if (esp_lcd_rgb_panel_register_event_callbacks((esp_lcd_panel_handle_t)panel_lcd_handle(), &callbacks, nullptr) != ESP_OK) return false;
#endif
    // the panel starts out showing buffer 0, so that one's drawn in last
    void* const third = panel_lcd_framebuffer(2);
    const size_t bytes = size_t(ui::width) * ui::height * ui::pixel_type::bit_depth / 8;
    const uix::uix_result result = third != nullptr ? lcd.buffers(uix::update_mode::direct, bytes, panel_lcd_framebuffer(1), third, panel_lcd_framebuffer(0))
                                                    : lcd.buffers(uix::update_mode::direct, bytes, panel_lcd_framebuffer(1), panel_lcd_framebuffer(0));
#else
    size_t bytes = (size_t(ui::width) * ui::height * ui::pixel_type::bit_depth / 8 + 9) / 10;
    if (bytes > 32768) bytes = 32768;
    if (bytes > LCD_TRANSFER_SIZE) bytes = LCD_TRANSFER_SIZE;
    const uix::uix_result result = lcd.buffers(uix::update_mode::partial, bytes, panel_lcd_transfer_buffer(), panel_lcd_transfer_buffer2());
#endif
    return result == uix::uix_result::success;
}
void ui_display_update() {
    static int64_t rested = 0;
    (void)lcd.update();
    // the idle task has to run now and then, and there's nothing to hurry for when nothing's moving
    const int64_t now = esp_timer_get_time();
    if (now - rested > 500000 || lcd.state() != uix::update_state::busy) {
        vTaskDelay(1);
        rested = now;
    }
}
`,da=`// This file is yours. The designer makes it to begin with, and you keep your own when you generate again.
#include <esp_log.h>
#include <freertos/FreeRTOS.h>
#include <freertos/task.h>

#include "ui.hpp"
#include "ui_display.hpp"

// Only this task can use the display and the controls. (See "One thread for each display" in uix's documentation)
static void ui_task(void*) {
    if (!ui_display_initialize()) {
        ESP_LOGE("ui", "the display wouldn't start");
        vTaskDelete(nullptr);
    }
    const uix::uix_result result = ui::initialize(lcd);
    if (result != uix::uix_result::success) {
        ESP_LOGE("ui", "a font or picture couldn't be read: %d", int(result));
        vTaskDelete(nullptr);
    }
    for (;;) {
        ui_display_update();
        // whatever else has to be done to the controls goes here, as long as it doesn't take long
    }
}
extern "C" void app_main() {
    // on the core that has the panel's interrupt, which is this one
    xTaskCreatePinnedToCore(ui_task, "ui", 16384, nullptr, 5, nullptr, xPortGetCoreID());
}
`,ha=t=>`// This file is yours: what the panel is, and which pins it's on.
//
// The easy way is to make it with https://codewitch-honey-crisis.github.io/htcw_esp_panel/ and put that
// here instead. This is a 240x320 ST7789 on SPI, turned on its side. The names are explained in
// https://github.com/codewitch-honey-crisis/htcw_esp_panel
#ifndef CUSTOM_PANEL_H
#define CUSTOM_PANEL_H
#define LCD_SPI_HOST SPI_2
#define LCD_PIN_NUM_MOSI 23
#define LCD_PIN_NUM_CLK 18
#define LCD_PIN_NUM_CS 5
#define LCD_PIN_NUM_DC 21
#define LCD_PIN_NUM_RST 22
#define LCD_INIT esp_lcd_new_panel_st7789
#define LCD_HRES ${Math.min(t.display.width,t.display.height)}
#define LCD_VRES ${Math.max(t.display.width,t.display.height)}
#define LCD_SWAP_XY ${t.display.width>t.display.height?1:0}
#define LCD_COLOR_SPACE LCD_COLOR_RGB
#define LCD_BIT_DEPTH ${rt(t.display).bits}${t.display.endian==="little"?`
#define LCD_DATA_ENDIAN_LITTLE 1`:""}
#define LCD_CLOCK_HZ (40 * 1000 * 1000)
#endif // CUSTOM_PANEL_H
`,ua=(t,e)=>`${e?`CONFIG_IDF_TARGET="${t.chip}"
`:""}CONFIG_COMPILER_OPTIMIZATION_PERF=y
CONFIG_FREERTOS_HZ=1000
${t.chip==="esp32p4"?"":`CONFIG_ESP_DEFAULT_CPU_FREQ_MHZ_240=y
`}${t.chip==="esp32p4"&&!e?`CONFIG_PARTITION_TABLE_CUSTOM=y
CONFIG_PARTITION_TABLE_CUSTOM_FILENAME="partitions.csv"`:"CONFIG_PARTITION_TABLE_SINGLE_APP_LARGE=y"}
${t.sdkconfig.map(n=>`${n}
`).join("")}`,Lt="This file is yours. The designer makes it to begin with, and you keep your own when you generate again.",pa=(t,e)=>`; ${Lt}
[env:${e.id}]
platform = ${e.pioPlatform??"espressif32"}
board = ${e.pioBoard}
framework = espidf
monitor_speed = 115200
upload_speed = 921600
monitor_filters = esp32_exception_decoder
${e.pioPsram?`board_build.psram_type = ${e.pioPsram}
`:""}${e.chip==="esp32p4"?`board_build.partitions = partitions.csv
`:""}build_unflags = -std=gnu++11 -std=gnu++14
build_flags = -std=gnu++17
${e.custom?"    -Iinclude":`    -D${e.define}`}
lib_ldf_mode = deep
lib_deps =
    codewitch-honey-crisis/htcw_uix@${js}
    codewitch-honey-crisis/htcw_esp_panel@${$s}
${e.pio.map(n=>`    ${n}
`).join("")}`,tt=t=>t.build==="idf",fa={id:"espidf",label:"ESP-IDF (ESP32)",folderOf:t=>tt(t)?"main":"src",problems:t=>{const e=Pt(t.target.options),n=t.display,s=[];return e.custom||((n.width!==e.width||n.height!==e.height)&&s.push(`${e.label.replace(/,[^,]*$/,"")} is ${e.width}x${e.height}, and the display here is ${n.width}x${n.height}`),n.format!=="rgb16"||n.custom.on?s.push(`${e.label.replace(/,[^,]*$/,"")} has 16-bit color (RGB565)`):n.endian!==(e.endian??"big")&&s.push(`${e.label.replace(/,[^,]*$/,"")} is ${e.endian??"big"} endian`)),s},generate:(t,e)=>{const{options:n}=t.target,s=Pt(n),a=tt(n),i=a?"main":"src",o=[{path:`${i}/ui_display.hpp`,text:la},{path:`${i}/ui_display.cpp`,text:ca},{path:`${i}/main.cpp`,text:da,yours:!0},{path:"sdkconfig.defaults",text:ua(s,a),yours:!0}],c=u=>`# ${Lt}
cmake_minimum_required(VERSION 3.16.0)
include($ENV{IDF_PATH}/tools/cmake/project.cmake)
${u}project(${e})
`,l=`# ${Lt}
file(GLOB SOURCES CONFIGURE_DEPENDS "\${CMAKE_CURRENT_LIST_DIR}/*.cpp" "\${CMAKE_CURRENT_LIST_DIR}/assets/*.cpp")
idf_component_register(SRCS \${SOURCES} INCLUDE_DIRS ".")
`;if(s.custom&&o.push({path:a?"main/custom_panel.h":"include/custom_panel.h",text:ha(t),yours:!0}),a){const u={"codewitch-honey-crisis/htcw_uix":js,"codewitch-honey-crisis/htcw_esp_panel":$s,...s.idf};o.push({path:"CMakeLists.txt",text:c(s.custom?"":`# which board it is, for htcw_esp_panel
idf_build_set_property(COMPILE_DEFINITIONS "${s.define}" APPEND)
`),yours:!0},{path:"main/CMakeLists.txt",text:l.replace("CONFIGURE_DEPENDS ",""),yours:!0},{path:"main/idf_component.yml",text:`# ${Lt}
dependencies:
  idf: ">=5.0.0"
${Object.entries(u).map(([h,p])=>`  ${h}: "${p}"
`).join("")}`,yours:!0})}else o.push({path:"platformio.ini",text:pa(t,s),yours:!0},{path:"CMakeLists.txt",text:c(""),yours:!0},{path:"src/CMakeLists.txt",text:l.replace("CONFIGURE_DEPENDS ",""),yours:!0}),s.chip==="esp32p4"&&o.push({path:"partitions.csv",text:`# Name,   Type, SubType, Offset,  Size, Flags
nvs,      data, nvs,     0x9000,  0x6000,
phy_init, data, phy,     0xf000,  0x1000,
factory,  app,  factory, 0x10000, 0x600000,
`,yours:!0});return o},readme:(t,e)=>{const n=Pt(e),s=n.custom?`First, put your panel's settings in \`${tt(e)?"main":"include"}/custom_panel.h\`. The [panel generator](https://codewitch-honey-crisis.github.io/htcw_esp_panel/) makes one. If its driver is in a library of its own, add that to ${tt(e)?"`main/idf_component.yml`":"`platformio.ini`"}. If the chip isn't an ESP32, change ${tt(e)?"`CONFIG_IDF_TARGET` in `sdkconfig.defaults`":"`board` in `platformio.ini`"}.

`:"";return tt(e)?`${s}It needs the ESP-IDF, 5.0 or later. Its chip is in \`sdkconfig.defaults\` already.

\`\`\`
idf.py build flash monitor
\`\`\`
`:`${s}Open the folder in PlatformIO, or:

\`\`\`
pio run -t upload -t monitor
\`\`\`

If you change \`sdkconfig.defaults\`, delete \`sdkconfig.${n.id}\`, as PlatformIO keeps it otherwise.
`}},Cs=t=>/^[A-Za-z][A-Za-z0-9_]*$/.test(t)&&t!=="test"?void 0:"Letters, digits and underscores, beginning with a letter",Ss={id:"none",label:"None (only the UI files)",folder:"",generate:()=>[],readme:()=>`There's nothing here for any platform. Add these files to a project that has [uix](https://github.com/codewitch-honey-crisis/uix) 2 or later, and give \`ui::initialize()\` your display:

\`\`\`cpp
#include "ui.hpp"

static ui::display_type lcd({ui::width, ui::height}, ui::display_palette());
// ...give it its buffers and a flush callback, and then
ui::initialize(lcd);
for (;;) lcd.update();
\`\`\`
`},Es=[Ss,oa,fa],ma=["Arduino","Zephyr"],Ns=t=>Es.find(e=>e.id===t.target.id)??Ss,xn=(t,{preview:e=!1}={})=>{var h,p;const n=Ns(t),{options:s}=t.target,a=Yi(t),i=[...a.problems,...((h=n.problems)==null?void 0:h.call(n,t))??[]],o=((p=n.folderOf)==null?void 0:p.call(n,s))??n.folder,c=x=>({...x,path:o?`${o}/${x.path}`:x.path}),l=[...ea(t,a).map(c),...na(t,{arduino:n.arduino,preview:e}).map(c),...n.generate(t,t.name)],u=l.filter(x=>x.yours).map(x=>x.path);return l.push({path:"README.md",text:`# ${t.name}

Made with the [UIX designer](https://codewitch-honey-crisis.github.io/uix_web/designer/). To change it there, open \`${t.name}.uix.json\`.

${n.readme(t.name,s)}
## When you change the design

Choose Download, and then "Download only the changes". Unzip that over this folder. It leaves out the files that are yours to change:

${u.map(x=>`- \`${x}\``).join(`
`)||"- (there are none)"}

Everything else is written again each time. If you name a new event handler in the designer, write it in \`ui_events.cpp\` yourself. If you change the platform or the board, download the whole project again.
`,yours:!0}),{files:l,problems:i}},_a=(t,{update:e=!1}={})=>{const{files:n,problems:s}=xn(t),a={};for(const i of n)(!e||!i.yours)&&(a[`${t.name}/${i.path}`]=Ot(i.text));return a[`${t.name}/${t.name}.uix.json`]=Ot(nn(t)),{bytes:Vi(a,{level:6}),problems:s}},xa=[[128,64],[135,240],[240,135],[240,240],[240,320],[320,240],[480,320],[480,480],[720,720],[800,480],[1024,600],[200,200],[296,128],[400,300]],Ts=({project:t,change:e})=>{const{display:n,target:s}=t,a=rt(n),i=Pt(s.options),o=(m,d)=>e(_=>({..._,display:{..._.display,...m}}),d&&`display:${d}`),c=m=>e(d=>({...d,target:{...d.target,options:{...d.target.options,...m}}})),l=(m,d)=>o({custom:{...n.custom,...m}},d),u=(m,d=t.target)=>e(_=>{const v=Dt.find(P=>P.id===m),C={..._,target:{...d,options:{...d.options,board:m}}};return v.custom?C:{...C,display:{..._.display,width:v.width,height:v.height,format:"rgb16",endian:v.endian??"big",custom:{..._.display.custom,on:!1}}}}),h=a.colors&&a.colors<=16?ln(n).slice(0,Math.max(2,Math.min(n.palette.length||2,a.colors))):[],p={width:n.height,height:n.width},x=(m,d,_,v)=>r.jsxs("div",{className:"field wide",children:[r.jsx("label",{htmlFor:`c${d}`,children:m}),r.jsxs("div",{children:[r.jsx("input",{id:`c${d}`,type:"text",spellCheck:"false",value:n.custom[d],placeholder:_,onChange:C=>l({[d]:C.target.value},d)}),v&&r.jsx("span",{className:"hint",children:v})]})]});return r.jsxs("div",{className:"properties",children:[r.jsx("h2",{children:"Project"}),r.jsxs("section",{children:[r.jsx("h3",{children:"Platform"}),r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:"target",children:"Code for"}),r.jsx("div",{children:r.jsxs("select",{id:"target",value:Ns(t).id,onChange:m=>{const d={...s,id:m.target.value};d.id==="espidf"&&s.id!=="espidf"?u(i.id,d):e(_=>({..._,target:d}))},children:[Es.map(m=>r.jsx("option",{value:m.id,children:m.label},m.id)),ma.map(m=>r.jsxs("option",{disabled:!0,children:[m," (not yet)"]},m))]})})]}),s.id==="espidf"&&r.jsxs(r.Fragment,{children:[r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:"board",children:"Board"}),r.jsx("div",{children:r.jsx("select",{id:"board",value:i.id,onChange:m=>u(m.target.value),children:Dt.map(m=>r.jsx("option",{value:m.id,children:m.label},m.id))})})]}),r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:"build",children:"Built with"}),r.jsx("div",{children:r.jsxs("select",{id:"build",value:s.options.build??"pio",onChange:m=>c({build:m.target.value}),children:[r.jsx("option",{value:"pio",children:"PlatformIO"}),r.jsx("option",{value:"idf",children:"idf.py"})]})})]})]}),s.id==="desktop"&&r.jsx(it,{p:{k:"int",label:"Window scale",min:1,max:8,hint:"How many of the PC's pixels each one is"},value:s.options.scale??1,onChange:m=>c({scale:m})})]}),r.jsxs("section",{children:[r.jsx("h3",{children:"Display"}),r.jsxs("div",{className:"field wide",children:[r.jsx("span",{className:"label",children:"Size"}),r.jsxs("div",{className:"parts four",children:[r.jsxs("label",{children:[r.jsx("span",{children:"Width"}),r.jsx(We,{value:n.width,p:{min:8,max:2048},onChange:m=>o({width:m},"w")})]}),r.jsxs("label",{children:[r.jsx("span",{children:"Height"}),r.jsx(We,{value:n.height,p:{min:8,max:2048},onChange:m=>o({height:m},"h")})]}),r.jsx("button",{type:"button",className:"small",onClick:()=>o(p),children:"Turn"})]})]}),r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:"sizes",children:"Common sizes"}),r.jsx("div",{children:r.jsxs("select",{id:"sizes",value:"",onChange:m=>{const[d,_]=m.target.value.split("x").map(Number);o({width:d,height:_})},children:[r.jsx("option",{value:"",disabled:!0,children:"Choose…"}),xa.map(([m,d])=>r.jsxs("option",{value:`${m}x${d}`,children:[m," × ",d]},`${m}x${d}`))]})})]}),r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:"format",children:n.custom.on?"Drawn here as":"Pixels"}),r.jsx("div",{children:r.jsx("select",{id:"format",value:a.id,onChange:m=>o({format:m.target.value}),children:Xt.map(m=>r.jsx("option",{value:m.id,children:m.label},m.id))})})]}),a.cpp.includes("$e")&&!n.custom.on&&r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:"endian",children:"Byte order"}),r.jsx("div",{children:r.jsxs("select",{id:"endian",value:n.endian,onChange:m=>o({endian:m.target.value}),children:[r.jsx("option",{value:"big",children:"Big endian (most panels)"}),r.jsx("option",{value:"little",children:"Little endian"})]})})]})]}),r.jsxs("section",{children:[r.jsx("h3",{children:"Palette, for e-paper and the like"}),r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:"palettes",children:"Begin with"}),r.jsx("div",{children:r.jsxs("select",{id:"palettes",value:"",onChange:m=>{const d=yn[Number(m.target.value)];o({format:d.format,palette:d.colors})},children:[r.jsx("option",{value:"",disabled:!0,children:"Choose…"}),yn.map((m,d)=>r.jsx("option",{value:d,children:m.name},m.name))]})})]}),h.length>0&&r.jsx("ol",{className:"palette",start:"0",children:h.map((m,d)=>r.jsxs("li",{children:[r.jsx(yt,{alpha:!1,label:`Color ${d}`,value:m,onChange:_=>o({palette:h.map((v,C)=>C===d?_:v)},`c${d}`)}),h.length>2&&d===h.length-1&&r.jsx("button",{type:"button",className:"small","aria-label":`Remove color ${d}`,onClick:()=>o({palette:h.slice(0,-1)}),children:"×"})]},d))}),h.length>0&&h.length<a.colors&&r.jsx("button",{type:"button",className:"small",onClick:()=>o({palette:[...h,"#808080"]}),children:"Add a color"}),a.colors>16&&r.jsx("p",{className:"hint",children:"It begins as black and white. To use more, choose types of your own, below."})]}),r.jsxs("section",{children:[r.jsx("h3",{children:"Types of your own"}),r.jsx(it,{p:{k:"bool",label:"Use my own",hint:"A pixel_type and palette_type that you write. The browser can't compile them, so it draws with the kind of pixel above"},value:n.custom.on,onChange:m=>l({on:m})}),n.custom.on&&r.jsxs(r.Fragment,{children:[x("pixel_type","pixel","gfx::indexed_pixel<2>"),x("palette_type","palette","my_epaper_palette","Leave it empty if there's none"),n.custom.palette&&x("The palette is made with","instance","palette_type(my_colors)","Leave it empty if it's made with nothing"),x("Header to include","include","my_palette.hpp","One of yours, that has them in it")]})]})]})},As=({title:t,onClose:e,children:n})=>{const s=$.useRef(null);return $.useEffect(()=>{s.current.open||s.current.showModal()},[]),r.jsxs("dialog",{ref:s,className:"projectDialog","aria-label":t,onClose:e,children:[r.jsx("h1",{children:t}),n]})},ga=({first:t,onCreate:e,onClose:n})=>{const[s,a]=$.useState(Qn);return r.jsxs(As,{title:"New project",onClose:n,children:[r.jsxs("p",{className:"hint",children:["You can change all of this later, under Project settings.",!t&&" This takes the place of the project that's open, so save that first if you want it."]}),r.jsxs("div",{className:"properties scrolling",children:[r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:"newName",children:"Name"}),r.jsx("div",{children:r.jsx(ot,{id:"newName",value:s.name,check:Cs,onChange:i=>a(o=>({...o,name:i}))})})]}),r.jsx(Ts,{project:s,change:i=>a(i)})]}),r.jsxs("div",{className:"buttons",children:[r.jsx("button",{type:"button",onClick:n,children:"Cancel"}),r.jsx("button",{type:"button",className:"primary",onClick:()=>e(s),children:"Create project"})]})]})},ya=({project:t,problems:e,onDownload:n,onClose:s})=>{const a=$.useMemo(()=>{try{return xn(t,{preview:!0}).files.filter(i=>i.yours&&i.path!=="README.md").map(i=>i.path)}catch{return[]}},[t]);return r.jsxs(As,{title:"Download",onClose:s,children:[e>0&&r.jsxs("p",{className:"error",children:[e===1?"There's a problem":`There are ${e} problems`," with this project. See Problems, at the bottom of the window."]}),r.jsxs("section",{children:[r.jsx("h2",{children:"The first time"}),r.jsx("p",{children:"Everything: a whole project, ready to build."}),r.jsx("button",{type:"button",className:"primary",onClick:()=>n(!1),children:"Download the whole project"})]}),r.jsxs("section",{children:[r.jsx("h2",{children:"After you've changed the design"}),r.jsx("p",{children:"Only what the designer writes. Unzip it over the folder that you have already, and your own code isn't touched."}),a.length>0&&r.jsxs("p",{className:"hint",children:["It leaves these out, as they're yours: ",a.map((i,o)=>r.jsxs("span",{children:[o>0&&", ",r.jsx("code",{children:i})]},i)),". If you've named a new event handler since, write it in ",r.jsx("code",{children:"ui_events.cpp"})," yourself."]}),r.jsx("button",{type:"button",onClick:()=>n(!0),children:"Download only the changes"})]}),r.jsx("div",{className:"buttons",children:r.jsx("button",{type:"button",onClick:s,children:"Cancel"})})]})},nt=(...t)=>`#${t.map(e=>e.toString(16).padStart(2,"0")).join("")}ff`,Ie=(t,e,n,s,a,i,o)=>({background:nt(...t),border:nt(...e),foreground:nt(...n),accent:nt(...s),"handle.background":nt(...a),"handle.border":nt(...s),border_width:i,radius:o,"handle.border_width":i+1,"handle.radius":255,track_radius:255,shadow_color:"#00000000","shadow.offset":[0,2],"shadow.blur":6,"shadow.spread":0,"shadow.inset":!1}),wa={dark:{normal:Ie([44,50,60],[84,94,110],[240,244,248],[33,150,243],[250,250,250],1,6),pressed:Ie([25,103,170],[33,150,243],[255,255,255],[66,170,255],[200,228,255],1,6),disabled:Ie([32,35,41],[52,57,66],[104,112,124],[72,82,94],[112,120,132],1,6),focused:Ie([50,60,74],[255,202,40],[255,255,255],[66,170,255],[255,236,179],2,6),hovered:Ie([56,64,76],[110,124,144],[255,255,255],[66,170,255],[255,255,255],1,6)},light:{normal:Ie([228,232,238],[176,184,196],[28,32,38],[25,118,210],[255,255,255],1,6),pressed:Ie([173,210,247],[25,118,210],[10,14,20],[13,92,172],[236,246,255],1,6),disabled:Ie([240,242,245],[214,219,226],[160,168,178],[190,198,208],[248,249,251],1,6),focused:Ie([236,240,246],[230,81,0],[10,14,20],[13,92,172],[255,243,224],2,6),hovered:Ie([218,225,234],[140,152,170],[10,14,20],[13,92,172],[255,255,255],1,6)}},ba=({project:t,change:e})=>{const[n,s]=$.useState(0),[a,i]=$.useState("all"),o=t.themes.find(p=>p.id===n)??t.themes[0],c=()=>{s(t.nextId),e(p=>({...p,nextId:p.nextId+1,themes:[...p.themes,{id:p.nextId,name:Et(p,"my_theme"),base:"dark",states:{}}]}))},l=(p,x)=>e(m=>({...m,themes:m.themes.map(d=>d.id===o.id?p(d):d)}),x&&`theme${o.id}:${a}:${x}`),u=a==="all"?st:[a],h=(p,x)=>l(m=>{const d={...m.states};for(const _ of u)d[_]={...d[_]},x===void 0?delete d[_][p]:d[_][p]=x;return{...m,states:d}},p);return r.jsxs("div",{className:"properties",children:[r.jsx("h2",{children:"Themes"}),r.jsx("p",{className:"hint",children:"How controls look in each state. Give one to a screen, and everything on it has it."}),r.jsxs("div",{className:"row",children:[t.themes.length>0&&r.jsx("select",{"aria-label":"Theme",value:o.id,onChange:p=>s(Number(p.target.value)),children:t.themes.map(p=>r.jsx("option",{value:p.id,children:p.name},p.id))}),r.jsx("button",{type:"button",className:"small",onClick:c,children:"New theme"}),o&&r.jsx("button",{type:"button",className:"small",onClick:()=>e(p=>({...Tt(p,"theme",o.id),themes:p.themes.filter(x=>x.id!==o.id)})),children:"Delete"})]}),o&&r.jsxs(r.Fragment,{children:[r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:"themeName",children:"Name"}),r.jsx("div",{children:r.jsx(ot,{id:"themeName",value:o.name,check:p=>Rt(t,p,o.id),onChange:p=>l(x=>({...x,name:p}))})})]}),r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:"themeBase",children:"Begins as"}),r.jsx("div",{children:r.jsxs("select",{id:"themeBase",value:o.base,onChange:p=>l(x=>({...x,base:p.target.value})),children:[r.jsx("option",{value:"dark",children:"Dark"}),r.jsx("option",{value:"light",children:"Light"})]})})]}),r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:"themeState",children:"State"}),r.jsx("div",{children:r.jsxs("select",{id:"themeState",value:a,onChange:p=>i(p.target.value),children:[r.jsx("option",{value:"all",children:"All of them"}),st.map(p=>r.jsx("option",{value:p,children:p},p))]})})]}),[...new Set(mt.map(p=>p.cat))].map(p=>r.jsxs("section",{children:[r.jsx("h3",{children:p}),mt.filter(x=>x.cat===p).map(x=>{const m=u.map(P=>{var G;return(G=o.states[P])==null?void 0:G[x.n]}),d=m[0],_=m.some(P=>P!==void 0),v=m.some(P=>JSON.stringify(P)!==JSON.stringify(d)),C=wa[o.base][u[0]][x.n];return r.jsx("div",{className:_?"themed set":"themed",children:_?r.jsxs(r.Fragment,{children:[r.jsx(it,{p:{...x,hint:v?"Different in some states":void 0},value:d??C,unset:null,onChange:P=>h(x.n,P)}),r.jsxs("button",{type:"button",className:"small",onClick:()=>h(x.n,void 0),children:["Reset ",x.label.toLowerCase()]})]}):r.jsxs("div",{className:"field",children:[r.jsx("span",{className:"label",children:x.label}),r.jsx("div",{children:r.jsx("button",{type:"button",className:"small",onClick:()=>h(x.n,C),children:"Change"})})]})},x.n)})]},p))]})]})},va=t=>[...new Set(t.map(e=>e.cat))],ka=t=>{const e=t.replaceAll("_"," ");return e[0].toUpperCase()+e.slice(1)},$a=({project:t,nodes:e,screenId:n,change:s,commands:a,measured:i})=>{const[o]=e,c=o.id===n,l=e.length>1,u=e.map(d=>d.id),h=le(o).props.filter(d=>e.every(_=>le(_).props.some(v=>v.n===d.n&&v.k===d.k))&&!(c&&d.n==="framed")),p=(d,_)=>s(v=>a.update(v,u,d),`${u}:${_}`),x=d=>_=>p(v=>({...v,props:{...v.props,[d]:_}}),d),m=d=>_=>p(v=>({...v,bounds:{...v.bounds,[d]:_}}),d);return r.jsxs("div",{className:"properties",children:[r.jsx("h2",{children:l?`${e.length} controls`:c?"Screen":le(o).label}),!l&&r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:"controlName",children:"Name"}),r.jsx("div",{children:r.jsx(ot,{id:"controlName",value:o.name,check:d=>Rt(t,d,o.id),onChange:d=>p(_=>({..._,name:d}))})})]}),!c&&r.jsxs("div",{className:"field wide",children:[r.jsx("span",{className:"label",children:"Position and size"}),r.jsx("div",{className:"parts four",children:[["x","Left"],["y","Top"],["w","Width"],["h","Height"]].map(([d,_])=>{var v;return r.jsxs("label",{children:[r.jsx("span",{children:_}),r.jsx(We,{value:((v=i==null?void 0:i[o.id])==null?void 0:v[d])??o.bounds[d],p:d==="w"||d==="h"?{min:1,max:32767}:{},onChange:m(d)})]},d)})})]}),va(h).map(d=>r.jsxs("section",{children:[r.jsx("h3",{children:d}),h.filter(_=>_.cat===d).map(_=>r.jsx(it,{p:_,value:Ce(o,_.n),assets:t.assets,onChange:x(_.n),unset:_.n==="background"?"See-through":"From the theme"},`${o.id}${_.n}`))]},d)),r.jsxs("section",{children:[r.jsx("h3",{children:"State"}),r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:"controlTheme",children:"Theme"}),r.jsx("div",{children:r.jsxs("select",{id:"controlTheme",value:o.theme,onChange:d=>p(_=>({..._,theme:Number(d.target.value)})),children:[r.jsx("option",{value:"0",children:c?"None (dark)":"From what it's in"}),r.jsx("option",{value:"-1",children:"Dark"}),r.jsx("option",{value:"-2",children:"Light"}),t.themes.map(d=>r.jsx("option",{value:d.id,children:d.name},d.id))]})})]}),!c&&r.jsxs(r.Fragment,{children:[r.jsx(it,{p:{k:"bool",label:"Visible"},value:o.visible,onChange:d=>p(_=>({..._,visible:d}))}),r.jsx(it,{p:{k:"bool",label:"Enabled"},value:o.enabled,onChange:d=>p(_=>({..._,enabled:d}))})]})]})]})},ja=({project:t,node:e,change:n,commands:s})=>{const{events:a}=le(e),i=(c,l)=>n(u=>s.update(u,[e.id],h=>{const p={...h.events,[c]:{handler:"",screen:0,...h.events[c],...l}};return!p[c].handler&&!p[c].screen&&delete p[c],{...h,events:p}})),o=c=>c===""?void 0:/^[A-Za-z_][A-Za-z0-9_]*$/.test(c)?Rt(t,c):"Use letters, digits and underscores";return r.jsxs("div",{className:"properties",children:[r.jsx("h2",{children:e.name}),a.length===0?r.jsx("p",{className:"hint",children:"It only shows something, so it has no events."}):r.jsxs("p",{className:"hint",children:["Name a function, and it's made in ",r.jsx("code",{children:"ui_events.cpp"}),". Double-click for the usual name."]}),a.map(c=>{var l,u;return r.jsxs("section",{children:[r.jsx("h3",{children:ka(c)}),r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:`h${c}`,children:"Handler"}),r.jsx("div",{children:r.jsx(ot,{id:`h${c}`,value:((l=e.events[c])==null?void 0:l.handler)??"",placeholder:Zt(e,c),check:o,onChange:h=>i(c,{handler:h}),onDoubleClick:()=>{var h;(h=e.events[c])!=null&&h.handler||i(c,{handler:Zt(e,c)})}})})]}),c!=="paint"&&!c.startsWith("key")&&c!=="focus"&&c!=="blur"&&r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:`s${c}`,children:"Go to"}),r.jsx("div",{children:r.jsxs("select",{id:`s${c}`,value:((u=e.events[c])==null?void 0:u.screen)??0,onChange:h=>i(c,{screen:Number(h.target.value)}),children:[r.jsx("option",{value:"0",children:"Stay here"}),t.screens.map(h=>r.jsx("option",{value:h.id,children:h.name},h.id))]})})]})]},c)})]})},Ca=()=>new Promise((t,e)=>{const n=indexedDB.open("uix_designer",1);n.onupgradeneeded=()=>n.result.createObjectStore("projects"),n.onsuccess=()=>t(n.result),n.onerror=()=>e(n.error)}),Is=async(t,e)=>{const n=await Ca();try{return await new Promise((s,a)=>{const i=n.transaction("projects",t),o=e(i.objectStore("projects"));i.oncomplete=()=>s(o.result),i.onerror=()=>a(i.error)})}finally{n.close()}},Sa=t=>Is("readwrite",e=>e.put(t,"last")),Ea=()=>Is("readonly",t=>t.get("last")),Na=(t,e)=>{switch(e.type){case"change":{const n=e.change(t.present);return n===t.present?t:{past:e.key!==void 0&&e.key===t.key&&e.at-t.at<1e3?t.past:[...t.past.slice(-200),t.present],present:n,future:[],key:e.key,at:e.at}}case"undo":return t.past.length?{past:t.past.slice(0,-1),present:t.past.at(-1),future:[t.present,...t.future]}:t;case"redo":return t.future.length?{past:[...t.past,t.present],present:t.future[0],future:t.future.slice(1)}:t;case"open":return{past:[],present:e.project,future:[]};default:return t}},Ta=t=>{const[e,n]=$.useReducer(Na,void 0,()=>({past:[],present:t(),future:[]})),s=$.useCallback((a,i)=>n({type:"change",change:a,key:i,at:performance.now()}),[]);return{project:e.present,change:s,canUndo:e.past.length>0,canRedo:e.future.length>0,undo:$.useCallback(()=>n({type:"undo"}),[]),redo:$.useCallback(()=>n({type:"redo"}),[]),open:$.useCallback(a=>n({type:"open",project:a}),[])}},Aa=$.lazy(()=>Ae(()=>import("./CodePanel-BbqtF_yG.js"),__vite__mapDeps([0,1,2,3]))),Zn=(t,e,n)=>{const s=URL.createObjectURL(new Blob([e],{type:n})),a=document.createElement("a");a.href=s,a.download=t,a.click(),setTimeout(()=>URL.revokeObjectURL(s),1e3)},Ia=[.5,1,1.5,2,3,4,6],Vt=({tabs:t,value:e,onChange:n,label:s})=>r.jsx("div",{className:"tabs",role:"tablist","aria-label":s,children:t.map(([a,i])=>r.jsx("button",{type:"button",role:"tab","aria-selected":a===e,onClick:()=>n(a),children:i},a))}),Ps=({node:t,screenId:e,selection:n,select:s})=>r.jsxs("li",{children:[r.jsxs("button",{type:"button","aria-current":n.includes(t.id)?"true":void 0,onClick:a=>s(a.ctrlKey||a.metaKey?[t.id,...n.filter(i=>i!==t.id&&i!==e)]:[t.id]),children:[t.name,r.jsxs("span",{className:"hint",children:[t.id===e?"screen":le(t).label.toLowerCase(),t.visible?"":", hidden"]})]}),t.children.length>0&&r.jsx("ul",{children:t.children.map(a=>r.jsx(Ps,{node:a,screenId:e,selection:n,select:s},a.id))})]}),Pa=()=>{const{project:t,change:e,undo:n,redo:s,canUndo:a,canRedo:i,open:o}=Ta(Qn),[c,l]=$.useState(),[u,h]=$.useState(!1),[p,x]=$.useState(0),[m,d]=$.useState(2),[_,v]=$.useState([2]),[C,P]=$.useState(null),[G,z]=$.useState(2),[T,q]=$.useState(!1),[N,A]=$.useState({}),[E,M]=$.useState(0),[he,ne]=$.useState("properties"),[B,se]=$.useState("assets"),[ue,$e]=$.useState({controls:{},assets:{}}),[ie,ae]=$.useState([]),[ge,_e]=$.useState(),ce=$.useRef([]),je=$.useRef(null),H=t.screens.find(f=>f.id===m)??t.screens[0],K=$.useMemo(()=>{const f=_.map(g=>te(t,g)).filter(g=>g&&g.screen.id===H.id).map(g=>g.node);return f.length?f:[H]},[t,_,H]),F=$.useCallback(f=>{v(f),ne(g=>g==="events"&&f.length===1?g:g==="events"||g==="properties"?"properties":f[0]===void 0?g:"properties")},[]),X=$.useCallback(f=>{d(f),v([f]),A({})},[]),xe=$.useCallback(f=>{o(f),x(g=>g+1),X(f.screens[0].id),q(!1)},[o,X]);$.useEffect(()=>{let f=!1;return(async()=>{try{const g=await Ea();g&&!f?xe(Ht(g)):f||l("first")}catch{}try{await me.defaultFont()}catch(g){_e(g.message)}f||h(!0)})(),()=>{f=!0}},[xe]),$.useEffect(()=>{if(!u)return;const f=setTimeout(()=>Sa(nn(t)).catch(()=>_e("This browser won't keep your work. Save the project to a file")),800);return()=>clearTimeout(f)},[t,u]),$.useEffect(()=>{u&&me.prepare(t.assets).then(f=>f&&M(g=>g+1),f=>_e(f.message))},[t.assets,u]),$.useEffect(()=>{if(!ge)return;const f=setTimeout(()=>_e(void 0),8e3);return()=>clearTimeout(f)},[ge]);const Ee=$.useCallback((f,g,b,j)=>{const I=Ve(t,g,N),L=N[g]??{x:0,y:0},W=le({type:f}).size,ee=Tn(t,f,{x:b.x-I.x+L.x,y:b.y-I.y+L.y,w:b.w??W[0],h:b.h??W[1]});return Object.assign(ee.props,j),e(Te=>Jt(Te,g,ee)),F([ee.id]),ee},[t,N,e,F]),Ze=f=>{const g=le(K[0]).container?K[0]:H,b=Ve(t,g.id,N),[j,I]=le({type:f}).size,L=g.children.length%6*8;Ee(f,g.id,{x:Math.round(b.x+Math.max(0,(b.w-j)/2))+L,y:Math.round(b.y+Math.max(0,(b.h-I)/2))+L})},Ne=(f,g,b)=>Xe(f,g,j=>({...j,bounds:b(j.bounds)})),qe=$.useCallback((f,g,b,j)=>e(I=>{const L=te(I,f[0]).parent.id;if(j===void 0||j===L)return f.reduce((oe,ke)=>Ne(oe,ke,R=>({...R,x:R.x+g,y:R.y+b})),I);const W=Ve(I,j,N),ee=N[j]??{x:0,y:0},Te=f.map(oe=>{const ke=Ve(I,oe,N),R=te(I,oe).node;return{...R,bounds:{...R.bounds,x:ke.x+g-W.x+ee.x,y:ke.y+b-W.y+ee.y}}});return Xe(Nn(I,f),j,oe=>({...oe,children:[...oe.children,...Te]}))}),[e,N]),J=K.filter(f=>f.id!==H.id),Je=()=>{if(J.length){const f=te(t,J[0].id).parent.id;e(g=>Nn(g,J.map(b=>b.id))),F([f])}},Ue=()=>{ce.current=Nt(t,J.map(f=>f.id)).map(f=>te(t,f).node)},Pe=(f=ce.current)=>{var I;if(!f.length)return;const g=K[0],b=le(g).container&&!f.includes(g)?g.id:((I=te(t,g.id).parent)==null?void 0:I.id)??H.id,j=Ks(t,b,f,8,8);e(()=>j.project),F(j.ids)},zt=(f,g,b)=>e(j=>(b?J.map(I=>I.id):Nt(j,J.map(I=>I.id))).reduce((I,L)=>Ne(I,L,W=>b?{...W,w:Math.max(1,W.w+f),h:Math.max(1,W.h+g)}:{...W,x:W.x+f,y:W.y+g}),j),`nudge${b}${_}`),lt=f=>e(g=>J.reduce((b,j)=>{const{parent:I}=te(b,j.id),L=te(b,j.id).node,W=I.children.filter(ee=>ee.id!==j.id);return Xe(b,I.id,ee=>({...ee,children:f?[...W,L]:[L,...W]}))},g)),Bt=f=>e(g=>{const b=J.map(R=>({id:R.id,...Ve(g,R.id)})),[j]=b,I={left:R=>[j.x-R.x,0],center:R=>[Math.round(j.x+j.w/2-R.x-R.w/2),0],right:R=>[j.x+j.w-R.x-R.w,0],top:R=>[0,j.y-R.y],middle:R=>[0,Math.round(j.y+j.h/2-R.y-R.h/2)],bottom:R=>[0,j.y+j.h-R.y-R.h]}[f];if(I)return b.reduce((R,we)=>Ne(R,we.id,ze=>({...ze,x:ze.x+I(we)[0],y:ze.y+I(we)[1]})),g);if(f==="width"||f==="height")return b.reduce((R,we)=>Ne(R,we.id,ze=>f==="width"?{...ze,w:j.w}:{...ze,h:j.h}),g);const[L,W]=f==="across"?["x","w"]:["y","h"],ee=b.toSorted((R,we)=>R[L]-we[L]),Te=ee.at(-1),oe=(Te[L]+Te[W]-ee[0][L]-ee.reduce((R,we)=>R+we[W],0))/(ee.length-1);let ke=ee[0][L];return ee.reduce((R,we)=>{const ze=Math.round(ke)-we[L];return ke+=we[W]+oe,Ne(R,we.id,gn=>({...gn,[L]:gn[L]+ze}))},g)}),Qe=f=>{const g=f.ctrlKey||f.metaKey,b={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[f.key],j=f.key.toLowerCase(),I=L=>{f.preventDefault(),L()};if(b&&J.length)return I(()=>{const L=g?8:1;zt(b[0]*L,b[1]*L,f.shiftKey)});if(f.key==="Delete"||f.key==="Backspace")return I(Je);if(f.key==="Escape"&&J.length)return I(()=>F([te(t,J[0].id).parent.id]));if(g&&j==="c")return I(Ue);if(g&&j==="x")return I(()=>{Ue(),Je()});if(g&&j==="v")return I(()=>Pe());if(g&&j==="d")return I(()=>Pe(Nt(t,J.map(L=>L.id)).map(L=>te(t,L).node)));if(g&&j==="a")return I(()=>F(H.children.length?H.children.map(L=>L.id):[H.id]))};$.useEffect(()=>{const f=g=>{var j,I;if(!(g.ctrlKey||g.metaKey)||(I=(j=g.target).closest)!=null&&I.call(j,"input, textarea, .using"))return;const b=g.key.toLowerCase();(b==="z"||b==="y")&&(g.preventDefault(),(b==="y"||g.shiftKey?s:n)())};return window.addEventListener("keydown",f),()=>window.removeEventListener("keydown",f)},[n,s]);const ct=$.useCallback((f,g)=>{const b={...f,id:t.nextId,name:Et(t,En(f.name??f.file.replace(/\.[^.]*$/,"")))};return me.put(b.id,g),e(j=>({...j,nextId:Math.max(j.nextId,b.id+1),assets:[...j.assets,b]})),b},[t,e]),Fe=async(f,g)=>{const b=[];let j=t;const I=[];for(const L of f)try{if(L.name.endsWith(".uix.json")){xe(Ht(await L.text()));return}const{asset:W,bytes:ee,warnings:Te}=await _i(L);b.push(...Te.map(ke=>`${L.name}: ${ke}`));const oe={...W,id:j.nextId,name:Et(j,En(L.name.replace(/\.[^.]*$/,"")))};me.put(oe.id,ee),j={...j,nextId:oe.id+1,assets:[...j.assets,oe]},I.push(oe)}catch(W){b.push(W.message)}I.length&&(e(L=>({...L,nextId:Math.max(L.nextId,j.nextId),assets:[...L.assets,...I]})),g?I.forEach((L,W)=>vt(L,g.node,{x:g.at.x+W*8,y:g.at.y+W*8})):se("assets")),b.length&&_e(b.join(". "))},vt=(f,g,b)=>{const j=le(g).props.find(oe=>oe.k===f.kind);if(j)return e(oe=>Xe(oe,g.id,ke=>({...ke,props:{...ke.props,[j.n]:f.id}})));if(f.kind==="font")return;const I=le(g).container?g.id:te(t,g.id).parent.id,L=f.kind==="icon"?"icon_box":"image_box",W=f.kind==="icon"?Math.round(f.height*f.ratio):f.width??80,ee=f.height??80,Te=Math.min(1,t.display.width/W,t.display.height/ee);e(oe=>{const ke=Ve(oe,I,N),R=N[I]??{x:0,y:0},we=Tn(oe,L,{x:b.x-ke.x+R.x,y:b.y-ke.y+R.y,w:Math.max(1,Math.round(W*Te)),h:Math.max(1,Math.round(ee*Te))});return we.props[f.kind]=f.id,Jt(oe,I,we)})},kt=f=>ct({kind:"icon",format:f.format,file:f.file,name:`${f.name}_icon`,height:Math.min(32,f.height??32),bits:4,ratio:(f.width??1)/(f.height??1)},me.bytes(f.id)),w=f=>ct({kind:"icon",format:"svg",file:`${f.name}.svg`,name:`${f.name}_icon`,height:24,bits:4,ratio:f.width/f.height},new TextEncoder().encode(f.svg)),y=f=>e(g=>({...Tt(g,f.kind,f.id),assets:g.assets.filter(b=>b.id!==f.id)})),k=$.useMemo(()=>{if(!u)return[];try{return xn(t,{preview:!0}).problems}catch(f){return[f.message]}},[t,u,E]),S=[...Object.entries(ue.controls).map(([f,g])=>{var b;return{id:Number(f),text:`${(b=te(t,Number(f)))==null?void 0:b.node.name}: ${g}`}}),...Object.keys(ue.assets).map(f=>{var g;return{text:`gfx can't read ${(g=t.assets.find(b=>b.id===Number(f)))==null?void 0:g.file}`}}),...k.map(f=>({text:f}))],D=async f=>{try{await me.prepare(t.assets);const{bytes:g}=_a(t,{update:f});Zn(`${t.name}${f?"_changes":""}.zip`,g,"application/zip"),S.length&&(se("problems"),_e("It's been downloaded, but there are problems with it"))}catch(g){_e(g.message)}},O=$.useCallback(f=>$e(g=>JSON.stringify(g)===JSON.stringify(f)?g:f),[]),Y=$.useCallback(f=>ae(g=>[{...f,at:performance.now()},...g].slice(0,200)),[]),U=$.useCallback(f=>{d(f),v([f])},[]),V=()=>{const f=t.nextId,g=Et(t,"screen1");e(b=>({...b,nextId:f+1,screens:[...b.screens,es(f,g)]})),X(f)},re=()=>{const f=t.screens.filter(g=>g.id!==H.id);e(g=>({...Tt(g,"screen",H.id),screens:f.map(b=>te(Tt(g,"screen",H.id),b.id).node)})),X(f[0].id)},ve=f=>{var b;const[g]=le(f).events;g&&!((b=f.events[g])!=null&&b.handler)&&e(j=>Xe(j,f.id,I=>({...I,events:{...I.events,[g]:{screen:0,...I.events[g],handler:Zt(f,g)}}}))),v([f.id]),ne("events")},ye={key:Qe,setBounds:Ne,update:Ws},Q=J.length>1,de=(f,g,b=2)=>r.jsx("button",{type:"button",disabled:J.length<b,onClick:()=>Bt(f),children:g},f);return r.jsxs("div",{className:"designer",onDragOver:f=>{f.dataTransfer.types.includes("Files")&&f.preventDefault()},onDrop:f=>{!f.defaultPrevented&&f.dataTransfer.files.length&&(f.preventDefault(),Fe([...f.dataTransfer.files]))},children:[r.jsxs("header",{children:[r.jsx("a",{href:"/uix_web/index.html",children:r.jsx("img",{src:Os,alt:"UIX home"})}),r.jsx("div",{className:"projectName",children:r.jsx(ot,{label:"Project name",value:t.name,check:Cs,onChange:f=>e(g=>({...g,name:f}))})}),r.jsx("button",{type:"button",onClick:()=>l("new"),children:"New"}),r.jsx("button",{type:"button",onClick:()=>je.current.click(),children:"Open"}),r.jsx("button",{type:"button",onClick:()=>Zn(`${t.name}.uix.json`,nn(t),"application/json"),children:"Save"}),r.jsx("input",{ref:je,type:"file",hidden:!0,accept:".json",onChange:async f=>{const[g]=f.target.files;if(f.target.value="",g)try{xe(Ht(await g.text()))}catch(b){_e(b.message)}}}),r.jsx("button",{type:"button",disabled:T,onClick:()=>ne("project"),title:"The platform, the size of the display, and its pixels",children:"Project settings"}),r.jsx("span",{className:"gap"}),r.jsx("button",{type:"button",disabled:!a||T,onClick:n,children:"Undo"}),r.jsx("button",{type:"button",disabled:!i||T,onClick:s,children:"Redo"}),r.jsxs("label",{className:"inline",children:["Zoom ",r.jsx("select",{value:G,onChange:f=>z(Number(f.target.value)),children:Ia.map(f=>r.jsxs("option",{value:f,children:[f*100,"%"]},f))})]}),r.jsx("button",{type:"button",className:T?"try on":"try","aria-pressed":T,onClick:()=>{q(!T),P(null),ae([]),se(T?"assets":"events")},children:T?"Stop":"Try it"}),r.jsx("span",{className:"gap"}),r.jsx("button",{type:"button",className:"primary",onClick:()=>l("download"),children:"Download"})]}),r.jsxs("aside",{className:"left",inert:T,children:[r.jsx("h2",{children:"Controls"}),Us.map(f=>r.jsxs("section",{children:[r.jsx("h3",{children:f}),r.jsx("div",{className:"toolbox",children:cn.filter(g=>g.group===f).map(g=>r.jsx("button",{type:"button",draggable:!0,"aria-pressed":C===g.type,title:"Drag it to the screen, or click and draw it. Double-click puts one in the middle",onDragStart:b=>{b.dataTransfer.setData("application/x-uix-control",g.type),b.dataTransfer.effectAllowed="copy"},onClick:b=>b.detail===0?Ze(g.type):b.detail===1&&P(C===g.type?null:g.type),onDoubleClick:()=>{P(null),Ze(g.type)},children:g.label},g.type))})]},f)),r.jsx("h2",{children:"Outline"}),r.jsx("ul",{className:"outline",children:r.jsx(Ps,{node:H,screenId:H.id,selection:_,select:F})})]}),r.jsxs("main",{children:[r.jsxs("div",{className:"screens",children:[r.jsx(Vt,{label:"Screens",tabs:t.screens.map(f=>[f.id,f.name]),value:H.id,onChange:X}),r.jsx("button",{type:"button",className:"small",disabled:T,onClick:V,children:"Add a screen"}),t.screens.length>1&&r.jsxs("button",{type:"button",className:"small",disabled:T,onClick:re,children:["Remove ",H.name]})]}),r.jsxs("div",{className:"arrange",role:"toolbar","aria-label":"Arrange",inert:T,children:[r.jsx("span",{children:"Align"}),[["left","Left"],["center","Center"],["right","Right"],["top","Top"],["middle","Middle"],["bottom","Bottom"]].map(([f,g])=>de(f,g)),r.jsx("span",{children:"Same"}),de("width","Width"),de("height","Height"),r.jsx("span",{children:"Space"}),de("across","Across",3),de("down","Down",3),r.jsx("span",{children:"Bring"}),r.jsx("button",{type:"button",disabled:!J.length,onClick:()=>lt(!0),children:"To front"}),r.jsx("button",{type:"button",disabled:!J.length,onClick:()=>lt(!1),children:"To back"})]}),!u&&r.jsx("div",{className:"surfaceRoom",children:r.jsx(qn,{children:"Opening your project"})}),u&&r.jsx(ki,{project:t,screenId:H.id,selection:_,select:F,change:e,insert:Ee,move:qe,tool:C,setTool:P,zoom:G,using:T,scrolls:N,setScrolls:A,assetsVersion:E,onProblems:O,onEvent:Y,onScreen:U,commands:ye,onOpen:ve,onFiles:Fe,onAsset:(f,g,b)=>vt(t.assets.find(j=>j.id===f),g,b)},p),r.jsx("p",{className:"status hint",children:T?"You're using it: the mouse is a finger, and the keyboard works. Shift+Escape gives the keyboard back.":C?"Draw it on the screen, or click for its usual size. Escape forgets it.":Q?`${J.length} selected. They line up with ${K[0].name}, the first.`:"Hold Alt while you drag to stop it snapping. Arrow keys move, and with Shift they resize."})]}),r.jsxs("aside",{className:"right",inert:T,children:[r.jsx(Vt,{label:"Settings",tabs:[["properties","Properties"],["events","Events"],["themes","Themes"],["project","Project"]],value:he,onChange:ne}),he==="properties"&&r.jsx($a,{project:t,nodes:K,screenId:H.id,change:e,commands:ye}),he==="events"&&r.jsx(ja,{project:t,node:K[0],change:e,commands:ye},K[0].id),he==="themes"&&r.jsx(ba,{project:t,change:e}),he==="project"&&!c&&r.jsx(Ts,{project:t,change:e})]}),r.jsxs("footer",{children:[r.jsx(Vt,{label:"More",tabs:[["assets","Assets"],["code","Code"],["events","What happened"],["problems",S.length?`Problems (${S.length})`:"Problems"]],value:B,onChange:se}),B==="assets"&&u&&r.jsx(Ti,{project:t,change:e,makeIcon:kt,addIcon:w,errors:ue.assets,remove:y,onFiles:f=>Fe(f)}),B==="code"&&u&&r.jsx($.Suspense,{fallback:r.jsx("p",{className:"hint",children:"Loading…"}),children:r.jsx(Aa,{project:t,version:E})}),B==="events"&&(ie.length?r.jsx("ol",{className:"log",children:ie.map(f=>r.jsxs("li",{children:[r.jsx("b",{children:f.name})," ",f.type,["value_changed","release"].includes(f.type)?` ${f.value}`:"",f.handler&&r.jsxs("code",{children:[f.handler,"()"]})]},`${f.at}${f.name}${f.type}`))}):r.jsx("p",{className:"hint",children:'Choose "Try it" and use the screen. What each control sends shows here.'})),B==="problems"&&(S.length?r.jsx("ul",{className:"log",children:S.map((f,g)=>r.jsxs("li",{children:[f.id?r.jsx("button",{type:"button",className:"small",onClick:()=>{const b=te(t,f.id);b&&(d(b.screen.id),v([f.id]),ne("properties"))},children:"Show"}):null," ",f.text]},g))}):r.jsx("p",{className:"hint",children:"There are none."}))]}),(c==="new"||c==="first")&&r.jsx(ga,{first:c==="first",onClose:()=>l(void 0),onCreate:async f=>{l(void 0),me.clear();try{await me.defaultFont()}catch(g){_e(g.message)}xe(f)}}),c==="download"&&r.jsx(ya,{project:t,problems:S.length,onClose:()=>l(void 0),onDownload:f=>{l(void 0),D(f)}}),ge&&r.jsxs("div",{className:"notice",role:"status",children:[ge,r.jsx("button",{type:"button",className:"small",onClick:()=>_e(void 0),children:"Close"})]})]})},Oa=Object.freeze(Object.defineProperty({__proto__:null,default:Pa},Symbol.toStringTag,{value:"Module"}));export{Oa as D,xn as g};
