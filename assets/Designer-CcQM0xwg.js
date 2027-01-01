const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/CodePanel-oY9KgpgF.js","assets/main-DG27OfAi.js","assets/main-kdV_vO75.css","assets/CodeBlock-ByeDaQWj.js"])))=>i.map(i=>d[i]);
var _i=Object.defineProperty;var mi=(t,e,n)=>e in t?_i(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var wt=(t,e,n)=>mi(t,typeof e!="symbol"?e+"":e,n);import{_ as Fe,r as T,j as r,L as ys,l as xi}from"./main-DG27OfAi.js";const pn=[{id:"rgb16",label:"16-bit color (RGB565)",module:"rgb16",bits:16,cpp:"gfx::rgb_pixel<16, gfx::endian::$e>"},{id:"rgb18",label:"18-bit color (RGB666)",module:"rgb18",bits:24,cpp:"gfx::rgb666_pixel<gfx::endian::$e>"},{id:"rgb24",label:"24-bit color (RGB888)",module:"rgb24",bits:24,cpp:"gfx::rgb_pixel<24, gfx::endian::$e>"},{id:"rgb8",label:"8-bit color (RGB332)",module:"rgb8",bits:8,cpp:"gfx::rgb_pixel<8>"},{id:"gsc8",label:"8-bit gray",module:"gsc8",bits:8,cpp:"gfx::gsc_pixel<8>"},{id:"gsc4",label:"4-bit gray",module:"gsc4",bits:4,cpp:"gfx::gsc_pixel<4>"},{id:"gsc2",label:"2-bit gray",module:"gsc2",bits:2,cpp:"gfx::gsc_pixel<2>"},{id:"gsc1",label:"Black and white, 1-bit",module:"gsc1",bits:1,cpp:"gfx::gsc_pixel<1>"},{id:"indexed1",label:"Palette, 2 colors",module:"indexed4",bits:1,colors:2,cpp:"gfx::indexed_pixel<1>"},{id:"indexed2",label:"Palette, 4 colors",module:"indexed4",bits:2,colors:4,cpp:"gfx::indexed_pixel<2>"},{id:"indexed4",label:"Palette, 16 colors",module:"indexed4",bits:4,colors:16,cpp:"gfx::indexed_pixel<4>"},{id:"indexed8",label:"Palette, 256 colors",module:"indexed8",bits:8,colors:256,cpp:"gfx::indexed_pixel<8>"}],_t=t=>pn.find(e=>e.id===t.format)??pn[0],Fn=[{name:"Black, white",format:"indexed1",colors:["#000000","#ffffff"]},{name:"Black, white, red e-paper",format:"indexed2",colors:["#000000","#ffffff","#c8202a"]},{name:"Black, white, yellow e-paper",format:"indexed2",colors:["#000000","#ffffff","#e6b800"]},{name:"Black, white, yellow, red e-paper",format:"indexed2",colors:["#000000","#ffffff","#e6b800","#c8202a"]},{name:"Seven color e-paper",format:"indexed4",colors:["#000000","#ffffff","#2f8f4e","#2f4fa8","#c03a2b","#e8c93a","#d9762b"]},{name:"Six color e-paper",format:"indexed4",colors:["#000000","#ffffff","#e8c93a","#c03a2b","#2f4fa8","#2f8f4e"]}],In=t=>{const{colors:e}=_t(t);if(!e)return[];const n=t.palette.length?t.palette:["#000000","#ffffff"];return Array.from({length:e},(s,i)=>n[i]??n[0])},gi=["top_left","top_center","top_right","center_left","center","center_right","bottom_left","bottom_center","bottom_right"],fn=t=>t.map(e=>[e.replaceAll("_"," "),e]),Oe=(t,e,n,s,i,a)=>({n:t,k:"enum",label:e,type:n,options:fn(s),d:i,...a}),ce=[{n:"text",k:"text",label:"Text",d:"",cat:"Text"},{n:"font",k:"font",label:"Font",d:0,cat:"Text"},{n:"font_size",k:"int",label:"Font size",d:0,min:0,max:500,cat:"Text",zero:"fits the control"},Oe("text_justify","Alignment","uix::text_justify",gi,4,{cat:"Text"})],zn=Oe("text_orientation","Direction","uix::text_orientation",["horizontal","vertical_up","vertical_down"],0,{cat:"Text"}),Ft={n:"margins",k:"ints",label:"Margins",parts:["left","top","right","bottom"],d:[0,0,0,0],cat:"Text"},Gn=[{n:"icon",k:"icon",label:"Icon",d:0,cat:"Icon"},Oe("icon_side","Side of the text","uix::icon_side",["left","right","top","bottom"],0,{cat:"Icon",part:!0}),{n:"icon_gap",k:"int",label:"Gap",d:4,min:0,max:200,cat:"Icon",part:!0}],vt=[{n:"range",k:"ints",label:"Range",parts:["minimum","maximum"],d:[0,100],cat:"Value"},{n:"step",k:"int",label:"Step",d:1,min:1,max:1e9,cat:"Value"},{n:"value",k:"int",label:"Value",d:0,min:-2e9,max:2e9,cat:"Value"}],kt=Oe("orientation","Direction","uix::uix_orientation",["horizontal","vertical"],0,{cat:"Layout"}),Bn={n:"angles",k:"ints",label:"Angles",parts:["start","sweep"],d:[135,270],cat:"Look",angle:!0},Hn={n:"cache",k:"bool",label:"Keep what's drawn",d:!1,cat:"Memory",cache:!0,hint:"Faster, for a copy of it in memory"},Ye=[{n:"background",k:"paint",label:"Background",d:null,cat:"Look"},{n:"framed",k:"bool",label:"Framed",d:!1,cat:"Look",hint:"Drawn as a box, in its theme"}],Wn={n:"box_size",k:"int",label:"Box size",d:0,min:0,max:500,cat:"Look",zero:"goes with the font"},ln=[{n:"font",k:"font",label:"Font",d:0,cat:"Text",list:!0},{n:"list_font_size",cpp:"font_size",k:"int",label:"Font size",d:16,min:1,max:200,cat:"Text",list:!0},{n:"row_height",k:"int",label:"Row height",d:0,min:0,max:500,cat:"Layout",list:!0,zero:"from the font"},{n:"items",k:"lines",label:"Rows",d:"",cat:"Value",list:!0}],Xn=["none","character","word"],Vn={n:"page",k:"int",label:"First shown",d:0,min:0,max:254,cat:"Value",part:!0,hint:"Which page it begins with, from 0"},Re=["click","press","release"],He=["value_changed","press","release"],Ue=["focus","blur","key_press","key_release"],En=[{type:"label",label:"Label",group:"Common",size:[100,24],props:[...ce,zn,Oe("text_wrap","Wrap","uix::text_wrap",Xn,0,{cat:"Text"}),Ft,...Gn,{n:"color",k:"paint",label:"Color",d:null,cat:"Look"},{n:"background",k:"paint",label:"Background",d:null,cat:"Look"},{n:"autosize",k:"bool",label:"Size to the text",d:!1,cat:"Layout",hint:"The control is as big as its text. It needs a font size"}],events:[...Re],start:{text:"$name",font_size:16,text_justify:3}},{type:"button",label:"Button",group:"Common",size:[100,36],container:!0,props:[...ce,zn,{...Ft,d:[6,3,6,3]},...Gn],events:[...Re,...Ue],start:{text:"$name",font_size:16}},{type:"slider",label:"Slider",group:"Common",size:[140,28],props:[...vt,kt],events:[...He,...Ue]},{type:"switch_control",label:"Switch",base:"switch",group:"Common",size:[56,28],props:[{n:"value",k:"bool",label:"On",d:!1,cat:"Value"},kt],events:[...He,...Ue]},{type:"progress_bar",label:"Progress bar",group:"Common",size:[140,16],props:[...vt,kt],events:[],start:{value:50}},{type:"knob",label:"Knob",group:"Common",size:[72,72],props:[...vt,Bn],events:[...He,...Ue]},{type:"gauge",label:"Gauge",group:"Common",size:[96,96],props:[...vt,Bn,Oe("pointer","Pointer","uix::gauge_pointer",["arc","needle","both"],0,{cat:"Look"}),{n:"marks",k:"int",label:"Marks",d:0,min:0,max:255,cat:"Look"},{n:"line_width",k:"int",label:"Line width",d:0,min:0,max:200,cat:"Look",zero:"a tenth of the gauge"}],events:[],start:{value:50}},{type:"check_box",label:"Check box",group:"Input",size:[130,28],props:[...ce.slice(0,3),Wn,{n:"value",k:"bool",label:"Ticked",d:!1,cat:"Value"}],events:[...He,...Ue],start:{text:"$name",font_size:16}},{type:"radio_button",label:"Radio button",group:"Input",size:[130,28],props:[...ce.slice(0,3),Wn,{n:"group",k:"group",label:"Group",d:"",cat:"Value",part:!0,hint:"Choosing one clears the others in its group"},{n:"value",k:"bool",label:"Chosen",d:!1,cat:"Value"}],events:[...He,...Ue],start:{text:"$name",font_size:16}},{type:"spin_box",label:"Spin box",group:"Input",size:[130,36],needsFont:!0,props:[ce[1],{...ce[2],zero:"half of the height"},...vt,{n:"decimals",k:"int",label:"Decimals",d:0,min:0,max:9,cat:"Value",hint:"Where the point's drawn. The value is a whole number still"}],events:[...He,...Ue]},{type:"text_box",label:"Text box",group:"Input",size:[160,34],silent:!0,props:[{n:"buffer",k:"int",label:"Fixed buffer",d:0,min:0,max:65535,cat:"Memory",zero:"memory that grows",hint:"In bytes, with the terminator"},ce[1],{...ce[2],d:16,min:1},{n:"multiline",k:"bool",label:"Several lines",d:!1,cat:"Text"},{...ce[3],auto:t=>t.props.multiline?0:3},Oe("text_wrap","Wrap","uix::text_wrap",Xn,0,{cat:"Text",auto:t=>t.props.multiline?2:0}),{...Ft,d:[8,6,8,6]},{n:"hint",k:"text",label:"Hint",d:"",cat:"Text"},{n:"password",k:"character",label:"Password",d:"",cat:"Value",hint:"What's drawn for each character, such as *"},{n:"accepted",k:"text",label:"Accepts only",d:"",cat:"Value",hint:"The characters that can be typed. Empty is any"},{n:"max_length",k:"int",label:"Longest",d:0,min:0,max:1e6,cat:"Value",zero:"as long as there's room for"},{n:"read_only",k:"bool",label:"Read-only",d:!1,cat:"Value"},{...ce[0],cat:"Value"}],events:["value_changed","press","release",...Ue],start:{hint:"$name"}},{type:"keyboard",label:"Keyboard",group:"Input",size:[300,120],needsFont:!0,props:[ce[1],{...ce[2],zero:"goes with the keys"},{...Ft,label:"Space around",d:[4,4,4,4],cat:"Layout",part:!0},{n:"gap",k:"int",label:"Space between",d:4,min:0,max:100,cat:"Layout"},{n:"first_page",k:"enum",label:"Begins with",options:[["letters"],["digits"],["symbols"]],d:0,cat:"Layout"},{n:"target",k:"control",label:"Types into",of:["text_box","console"],d:0,cat:"Value",zero:"Whatever has the focus"},Ye[0]],events:["press","release"]},{type:"list",label:"List",group:"Lists",size:[120,100],props:[...ln,{n:"margin",k:"int",label:"Margin",d:8,min:0,max:200,cat:"Layout"},{n:"lines",k:"bool",label:"Lines between rows",d:!0,cat:"Look"},{n:"selectable",k:"bool",label:"Selectable",d:!1,cat:"Value"},{n:"selected",k:"int",label:"Selected row",d:-1,min:-1,max:1e6,cat:"Value"}],events:[...He,"click",...Ue],start:{items:`First
Second
Third`,selectable:!0}},{type:"drop_down",label:"Drop-down",group:"Lists",size:[130,32],props:[...ln,{n:"hint",k:"text",label:"Hint",d:"",cat:"Text"},{n:"rows",k:"int",label:"Rows shown",d:5,min:1,max:255,cat:"Layout"},{n:"selected",k:"int",label:"Selected row",d:-1,min:-1,max:1e6,cat:"Value"}],events:[...He,...Ue],start:{items:`First
Second
Third`,hint:"Choose"}},{type:"roller",label:"Roller",group:"Lists",size:[90,110],props:[...ln.map(t=>t.n==="row_height"?{...t,zero:"twice the font"}:t),{n:"selected",k:"int",label:"Chosen row",d:0,min:0,max:1e6,cat:"Value"}],events:[...He,...Ue],start:{items:`First
Second
Third`}},{type:"panel",label:"Panel",group:"Containers",size:[140,100],container:!0,props:Ye,events:[...Re],start:{framed:!0}},{type:"scroll_panel",label:"Scroll panel",group:"Containers",size:[140,100],container:!0,scrolls:!0,props:[...Ye,{n:"margin",k:"int",label:"Margin",d:0,min:0,max:500,cat:"Layout",hint:"Space after what's in it"},{n:"scroll_ways",k:"bools",label:"Scrolls",parts:["across","down"],d:[!0,!0],cat:"Layout"}],events:[...Re],start:{framed:!0}},{type:"tab_view",label:"Tab view",group:"Containers",size:[200,140],pages:"tab_page",needsFont:!0,props:[ce[1],{...ce[2],d:16,min:1,zero:void 0},{n:"bar_height",k:"int",label:"Tabs' height",d:0,min:0,max:500,cat:"Layout",zero:"from the font"},{n:"at_bottom",k:"bool",label:"Tabs at the bottom",d:!1,cat:"Layout"},Vn,...Ye],events:["value_changed"]},{type:"tab_page",label:"Tab page",base:"page",inside:"tab_view",container:!0,size:[1,1],props:[{n:"title",k:"text",label:"On its tab",d:"",cat:"Text",part:!0},...Ye],events:[...Re],start:{title:"$name"}},{type:"tile_view",label:"Tile view",group:"Containers",size:[200,140],pages:"tile",props:[Vn,{n:"focusable",k:"bool",label:"Takes the focus",d:!0,cat:"Value",hint:"So that the arrow keys go from tile to tile"},...Ye],events:["value_changed","focus","blur"]},{type:"tile",label:"Tile",inside:"tile_view",container:!0,size:[1,1],props:[{n:"place",k:"ints",label:"Place on the grid",parts:["column","row"],d:[0,0],min:0,max:255,cat:"Layout"},...Ye],events:[...Re],start:{}},{type:"message_box",label:"Message box",group:"Over the screen",size:[1,1],over:!0,needsFont:!0,props:[ce[1],{...ce[1],n:"title_font",label:"Title's font",zero:"the same"},{...ce[2],d:16,min:8,zero:void 0},{n:"title",k:"text",label:"Title",d:"",cat:"Text"},ce[0],{n:"buttons",k:"lines",label:"Buttons",d:"",cat:"Value",most:3,hint:"Up to three. The first has the focus when it opens"},{n:"escapes",k:"bool",label:"Escape closes it",d:!0,cat:"Value"},{n:"box_width",k:"int",label:"Width",d:0,min:0,max:32767,cat:"Layout",zero:"from the display and the font"},{...Ye[0],label:"Over the screen",unset:"Half-clear black"}],events:["value_changed"],start:{title:"$name",text:"What it says",buttons:`Cancel
OK`}},{type:"image_box",label:"Image",group:"Pictures",size:[80,80],props:[{n:"image",k:"image",label:"Image",d:0,cat:"Look"},Oe("fit","Fit","uix::image_fit",["contain","cover","none"],0,{cat:"Look"}),Oe("rotation","Rotation","uix::rotation",["none","rotate90","rotate180","rotate270"],0,{cat:"Look"}),{n:"background_color",k:"color",label:"Background",d:null,cat:"Look"},Hn],events:[...Re]},{type:"icon_box",label:"Icon",group:"Pictures",size:[40,40],props:[{n:"icon",k:"icon",label:"Icon",d:0,cat:"Look"},Oe("rotation","Rotation","uix::rotation",["none","rotate90","rotate180","rotate270"],0,{cat:"Look"}),{n:"color",k:"paint",label:"Color",d:null,cat:"Look"}],events:[...Re]},{type:"painter",label:"Painter",group:"Pictures",size:[80,80],props:[{n:"opaque",k:"bool",label:"Paints every pixel",d:!1,cat:"Look"}],events:["paint",...Re]},{type:"graph",label:"Graph",group:"Data",size:[160,90],props:[{n:"range",k:"ints",label:"Range",parts:["minimum","maximum"],d:[0,100],cat:"Value"},{n:"line_width",k:"int",label:"Line width",d:0,min:0,max:50,cat:"Look",zero:"from the height"},{n:"grid",k:"ints",label:"Grid",parts:["across","down"],d:[10,10],cat:"Look"},{n:"grid_color",k:"color",label:"Grid color",d:null,cat:"Look"},{n:"background_color",k:"color",label:"Background",d:null,cat:"Look"},{n:"lines",k:"graph_lines",label:"Lines",d:[],cat:"Value"},Hn],events:[],start:{lines:[{color:"#00c853ff",samples:61},{color:"#ffa000ff",samples:61}]}},{type:"battery",label:"Battery",group:"Data",size:[46,22],props:[{n:"level",k:"int",label:"Level",d:100,min:0,max:100,cat:"Value"},{n:"low_level",k:"int",label:"Low at",d:15,min:0,max:100,cat:"Value"},{n:"low_color",k:"color",label:"Color when low",d:null,cat:"Look"},{n:"charging",k:"bool",label:"Charging",d:!1,cat:"Value"},kt],events:[],start:{level:70}},{type:"qr_code",label:"QR code",group:"Data",size:[90,90],props:[{n:"correction",k:"enum",label:"Error correction",type:"uix::qr_correction",options:fn(["low","medium","quartile","high"]),d:1,cat:"Value",part:!0},{n:"text",k:"text",label:"Text",d:"",cat:"Value",checked:"correction"},{n:"color",k:"color",label:"Color",d:null,cat:"Look"},{n:"background_color",k:"color",label:"Background",d:null,cat:"Look"}],events:[...Re],start:{text:"https://example.com"}},{type:"barcode",label:"Barcode",group:"Data",size:[140,50],props:[{n:"type",k:"enum",label:"Kind",type:"uix::barcode_type",options:fn(["code128","ean13"]),d:0,cat:"Value",part:!0},{n:"text",k:"text",label:"Text",d:"",cat:"Value",checked:"type"},kt,{n:"color",k:"color",label:"Color",d:null,cat:"Look"},{n:"background_color",k:"color",label:"Background",d:null,cat:"Look"}],events:[...Re],start:{text:"UIX-2"}},{type:"console",label:"Console",group:"Data",size:[200,110],props:[ce[1],{...ce[2],d:16,zero:"the largest that its grid fits at"},{n:"grid",k:"ints",label:"Grid",parts:["columns","rows"],d:[0,0],min:0,max:1e3,cat:"Layout",hint:"0 is as many as fit"},{n:"history",k:"int",label:"History",d:0,min:0,max:1e4,cat:"Memory",hint:"Lines to scroll back to"},{n:"depth",k:"enum",label:"Colors kept",options:[["24-bit"],["16-bit"],["256"],["16"]],d:0,cat:"Memory",part:!0,hint:"Fewer take less memory. They're all drawn here"},{n:"foreground_color",k:"color",label:"Text color",d:null,cat:"Look"},{n:"background_color",k:"color",label:"Background",d:null,cat:"Look"},{n:"bold_is_bright",k:"bool",label:"Bold is bright",d:!0,cat:"Look"},{n:"ice_colors",k:"bool",label:"iCE colors",d:!1,cat:"Look",hint:"Bright backgrounds in place of blinking"},{n:"draws_boxes",k:"bool",label:"UIX draws boxes",d:!0,cat:"Look",hint:"Lines and blocks. Turn it off to take them from the font"},{n:"cursor_visible",k:"bool",label:"Shows the cursor",d:!0,cat:"Cursor"},{n:"cursor_blinks",k:"bool",label:"Blinks",d:!0,cat:"Cursor",part:!0},Oe("cursor_style","Shape","uix::console_cursor",["block","underline","bar"],0,{cat:"Cursor"}),Oe("dialect","Behaves as","uix::console_dialect",["vt102","ansi_sys"],0,{cat:"Terminal"}),{n:"newline_returns",k:"bool",label:"Newline returns",d:!1,cat:"Terminal",hint:"For lines that end in only \\n"},{n:"follow",k:"bool",label:"Follows the cursor",d:!0,cat:"Terminal"},{n:"local_echo",k:"bool",label:"Local echo",d:!1,cat:"Terminal"},{...ce[0],label:"Begins with",hint:"\\e is an escape character: \\e[1;32m is green"},Oe("encoding","Encoding","uix::text_encoding",["utf8","latin1","cp437","cp1252"],0,{cat:"Terminal"})],events:["input",...Re,"focus","blur"],start:{text:`\\e[1;32mReady\\e[0m
> `}}],yi=new Map(En.map(t=>[t.type,t])),F=t=>yi.get(t.type),bi=[...new Set(En.map(t=>t.group).filter(Boolean))],Pe=t=>!!(F(t).inside||F(t).over),bs=t=>t.replace(/\\e/g,"\x1B").replace(/\r?\n/g,`\r
`),J=(t,e)=>{const n=F(t).props.find(s=>s.n===e);return n&&(t.props[e]===void 0?n.auto?n.auto(t):n.d:t.props[e])},wi=["press","move","release","cancel","click","value_changed","enter","leave","focus","blur","key_press","key_release"],ct=["normal","pressed","disabled","focused","hovered"],Ct=[{n:"background",k:"paint",label:"Background",cat:"Box"},{n:"border",k:"paint",label:"Border",cat:"Box"},{n:"border_width",k:"int",label:"Border width",min:0,max:255,cat:"Box"},{n:"radius",k:"int",label:"Corner radius",min:0,max:255,cat:"Box"},{n:"foreground",k:"paint",label:"Text and icons",cat:"Colors"},{n:"accent",k:"paint",label:"Accent",cat:"Colors"},{n:"handle.background",k:"paint",label:"Handle",cat:"Handle"},{n:"handle.border",k:"paint",label:"Handle border",cat:"Handle"},{n:"handle.border_width",k:"int",label:"Handle border width",min:0,max:255,cat:"Handle"},{n:"handle.radius",k:"int",label:"Handle radius",min:0,max:255,cat:"Handle"},{n:"track_radius",k:"int",label:"Track radius",min:0,max:255,cat:"Handle"},{n:"shadow_color",k:"color",label:"Shadow color",cat:"Shadow"},{n:"shadow.offset",k:"ints",label:"Shadow offset",parts:["x","y"],d:[0,2],cat:"Shadow"},{n:"shadow.blur",k:"int",label:"Shadow blur",min:0,max:100,d:6,cat:"Shadow"},{n:"shadow.spread",k:"int",label:"Shadow spread",min:-100,max:100,d:0,cat:"Shadow"},{n:"shadow.inset",k:"bool",label:"Shadow inside",d:!1,cat:"Shadow"}],ws=["across","down","diagonal","outward"],Et=t=>t!==null&&typeof t=="object",_n=(t,e)=>`on_${t.name}_${e==="value_changed"?"changed":e}`,mn=2,xn=1,vs=()=>({version:mn,name:"my_ui",nextId:10,display:{width:320,height:240,format:"rgb16",endian:"big",palette:[],custom:{on:!1,pixel:"",palette:"",instance:"",include:""}},target:{id:"desktop",options:{}},assets:[{id:xn,name:"poppins",kind:"font",format:"ttf",file:"Poppins-Latin.ttf"}],themes:[],screens:[ks(2,"main_screen")]}),ks=(t,e)=>({id:t,type:"panel",name:e,theme:0,visible:!0,enabled:!0,bounds:{x:0,y:0,w:0,h:0},props:{background:"#101216ff"},events:{},children:[]}),$s=new Set("alignas alignof and and_eq asm auto bitand bitor bool break case catch char char16_t char32_t class compl const constexpr const_cast continue decltype default delete do double dynamic_cast else enum explicit export extern false float for friend goto if inline int long mutable namespace new noexcept not not_eq nullptr operator or or_eq private protected public register reinterpret_cast return short signed sizeof static static_assert static_cast struct switch template this thread_local throw true try typedef typeid typename union unsigned using virtual void volatile wchar_t while xor xor_eq main setup loop Arduino uix gfx ui std pixel_type palette_type display_type surface_type palette width height initialize show showing INPUT OUTPUT HIGH LOW abs access atoi bind bsearch ceil clock close connect cos dup erf exit exp fabs fork free gamma getenv index j0 j1 jn labs link listen lcd log malloc open pause pipe pow printf puts qsort raise rand read recv remove rename rindex round select send shutdown signal sin sleep socket sqrt stderr stdin stdout strdup sync system tan time tolower toupper truncate unlink wait write y0 y1 yn".split(" ")),Nt=(t,e,n)=>{if(!/^[A-Za-z][A-Za-z0-9_]*$/.test(e))return"Use letters, digits and underscores, and begin with a letter";if($s.has(e)||e.includes("__"))return`C++ or uix uses "${e}" already`;if(tn(t,n).has(e.toLowerCase()))return`Something else is called "${e}"`},tn=(t,e)=>{const n=new Set;Ae(t,s=>{s.id!==e&&n.add(s.name.toLowerCase()),s.props.group&&n.add(s.props.group.toLowerCase())});for(const s of[t.assets,t.themes])for(const i of s)i.id!==e&&n.add(i.name.toLowerCase());return n},Kn=t=>{let e=t.normalize("NFKD").replace(/[^\w]+/g,"_").replace(/_+/g,"_").replace(/^_+|_+$/g,"").toLowerCase();return(!e||!/^[a-z]/.test(e))&&(e=`item_${e}`),e.slice(0,48).replace(/_+$/,"")},dt=(t,e)=>{const n=tn(t);let s=e.replace(/\d+$/,"")||e;if(!n.has(e.toLowerCase())&&!$s.has(e))return e;for(let i=1;;++i)if(!n.has((s+i).toLowerCase()))return s+i},Ts=(t,e)=>{const n=F({type:e}).base??e,s=tn(t);for(let i=1;;++i)if(!s.has(n+i))return n+i},Ae=(t,e)=>{const n=(s,i,a)=>{e(s,i,a);for(const o of s.children)n(o,s,a)};for(const s of t.screens)n(s,null,s)},U=(t,e)=>{let n;return Ae(t,(s,i,a)=>{s.id===e&&(n={node:s,parent:i,screen:a})}),n},Ss=(t,e,n)=>{if(t.id===e)return n(t);let s=!1;const i=t.children.map(a=>{const o=Ss(a,e,n);return s||(s=o!==a),o});return s?{...t,children:i}:t},Be=(t,e,n)=>({...t,screens:t.screens.map(s=>Ss(s,e,n))}),Cs=(t,e,n)=>e.reduce((s,i)=>Be(s,i,n),t),Is=(t,e)=>{const n=new Set(e),s=i=>({...i,children:i.children.filter(a=>!n.has(a.id)).map(s)});return{...t,screens:t.screens.map(s)}},St=(t,e)=>{const n=new Set(e),s=[];return Ae(t,(i,a)=>{if(n.has(i.id)){for(let o=a;o;o=U(t,o.id).parent)if(n.has(o.id))return;s.push(i.id)}}),s},nt=(t,e,n={})=>{const s=[];for(let l=U(t,e);l!=null&&l.parent;l=U(t,l.parent.id))s.push(l);if(!s.length)return{x:0,y:0,w:t.display.width,h:t.display.height};const{w:i,h:a}=s[0].node.bounds;let o=0,d=0;for(const{node:l,parent:p}of s){const h=n[p.id];o+=l.bounds.x-((h==null?void 0:h.x)??0),d+=l.bounds.y-((h==null?void 0:h.y)??0)}return{x:o,y:d,w:i,h:a}},Zt=(t,e,n,s)=>{var h,c,_;const i=F({type:e}),a=Ts(t,e),o={};for(const[f,x]of Object.entries(i.start??{}))o[f]=x==="$name"?a:structuredClone(x);i.props.some(f=>f.n==="font")&&(o.font=((h=t.assets.find(f=>f.kind==="font"))==null?void 0:h.id)??0);const d=(c=U(t,s))==null?void 0:c.node;e==="radio_button"&&(o.group=((_=d==null?void 0:d.children.find(f=>f.type===e&&f.props.group))==null?void 0:_.props.group)??dt(t,"options1")),e==="tile"&&d&&(o.place=Ns(d));const l={id:t.nextId,type:e,name:a,theme:0,visible:!0,enabled:!0,bounds:{x:0,y:0,w:i.size[0],h:i.size[1],...n},props:o,events:{},children:[]};if(!i.pages)return l;let p=pt(t,t.screens[0].id,l);for(let f=0;f<2;++f)p=pt(p,l.id,Zt(p,i.pages,{},l.id));return U(p,l.id).node},Es=t=>Math.max(t.id,...t.children.map(Es)),pt=(t,e,n)=>({...Be(t,e,s=>({...s,children:[...s.children,n]})),nextId:Math.max(t.nextId,Es(n)+1)}),Ns=t=>{for(let e=0;;++e)if(!t.children.some(n=>{const[s,i]=J(n,"place");return s===e&&i===0}))return[e,0]},Yn=(t,e,n)=>{const{inside:s,over:i}=F({type:n}),a=F(e);return i?t.screens.some(o=>o.id===e.id):a.pages?a.pages===n:!s&&!!a.container},mt=(t,e={})=>t.children.find(n=>n.id===e[t.id])??t.children[J(t,"page")]??t.children[0],zt=(t,e,n,s)=>{for(let i=U(t,e);i;i=i.parent&&U(t,i.parent.id)){if(Yn(t,i.node,n))return i.node.id;const a=F(i.node).pages&&mt(i.node,s);if(a&&Yn(t,a,n))return a.id}},Zn=(t,e,n)=>{for(let s=U(t,e);s!=null&&s.parent;s=U(t,s.parent.id))if(F(s.parent).pages&&mt(s.parent,n)!==s.node)return!1;return!0},vi=(t,e,n)=>{let s=n;for(const i of e)for(let a=U(t,i);a!=null&&a.parent;a=U(t,a.parent.id))F(a.parent).pages&&mt(a.parent,s)!==a.node&&(s={...s,[a.parent.id]:a.node.id});return s},js=t=>{const{w:e,h:n}=t.bounds;if(t.type!=="tab_view")return{x:0,y:0,w:e,h:n};const s=Math.min(n,J(t,"bar_height")||Math.floor(J(t,"font_size")*9/4));return{x:0,y:J(t,"at_bottom")?0:s,w:e,h:n-s}},qn=t=>{const{width:e,height:n}=t.display,s=(o,d)=>d&&Object.keys(d).some(l=>d[l]!==o.bounds[l])?{...o,bounds:d}:o,i=o=>{const d=F(o).pages&&js(o),l=o.children.map(p=>i(s(p,F(p).over?{x:0,y:0,w:e,h:n}:d)));return l.some((p,h)=>p!==o.children[h])?{...o,children:l}:o},a=t.screens.map(i);return a.some((o,d)=>o!==t.screens[d])?{...t,screens:a}:t},ki=(t,e)=>{const n=Zt(t,F(U(t,e).node).pages,{},e);return{project:pt(t,e,n),id:n.id}},Jn=(t,e,n)=>{const{node:s,parent:i}=U(t,e),a=i.children.indexOf(s),o=i.children.toSpliced(a,1);return o.splice(Math.max(0,a+n),0,s),Be(t,i.id,d=>({...d,children:o}))},nn=t=>{const e=new Map;return Ae(t,n=>{n.type==="radio_button"&&n.props.group&&e.set(n.props.group,[...e.get(n.props.group)??[],n])}),e},$i=(t,e)=>{const{group:n}=U(t,e).node.props,s=n?nn(t).get(n).filter(i=>i.id!==e&&i.props.value).map(i=>i.id):[];return Be(Cs(t,s,i=>({...i,props:{...i.props,value:!1}})),e,i=>({...i,props:{...i.props,value:!0}}))},Ti=(t,e,n,s=0,i=0)=>{let a=t;const o=new Map,d=new Map,l=(h,c,_,f)=>{const{children:x,...m}=structuredClone(h),g=tn(a).has(h.name.toLowerCase()),$={...m,id:a.nextId,name:g?Ts(a,h.type):h.name,bounds:{...h.bounds,x:h.bounds.x+_,y:h.bounds.y+f},children:[]},{group:N}=$.props;N&&c!==e?(d.has(N)||d.set(N,dt(a,N)),$.props.group=d.get(N)):N&&($.props.value=!1);const E=U(a,c).node;$.type==="tile"&&E.children.some(v=>String(J(v,"place"))===String(J($,"place")))&&($.props.place=Ns(E)),a=pt(a,c,$),o.set(h.id,$.id);for(const v of x)l(v,$.id,0,0);return $.id},p=n.map(h=>l(h,e,s,i));for(const h of o.values())a=Be(a,h,c=>o.has(c.props.target)?{...c,props:{...c.props,target:o.get(c.props.target)}}:c);return{project:a,ids:p}},Ps=(t,e)=>{const n=[];for(const s of e)Ae({screens:[U(t,s).node]},i=>n.push(i.id));return n.reduce((s,i)=>jt(jt(s,"open",i),"control",i),Is(t,e))},jt=(t,e,n)=>{const s=i=>{const a={...i.props};for(const d of F(i).props)d.k===e&&a[d.n]===n&&(a[d.n]=0);const o=Object.fromEntries(Object.entries(i.events).map(([d,l])=>[d,(e==="screen"||e==="open")&&l[e]===n?{...l,[e]:0}:l]));return{...i,theme:e==="theme"&&i.theme===n?0:i.theme,props:a,events:o,children:i.children.map(s)}};return{...t,screens:t.screens.map(s)}},Pt=t=>[1,3,5,7].map(e=>e<t.length?parseInt(t.slice(e,e+2),16):255),Gt=t=>{const[e,n,s,i]=Pt(t);return(e<<24|n<<16|s<<8|i)>>>0},Si=(t,e)=>t.slice(0,7)+Math.max(0,Math.min(255,Math.round(e))).toString(16).padStart(2,"0"),Ci=Object.assign({"./wasm/uix_gsc1.js":()=>Fe(()=>import("./uix_gsc1-DTppxht5.js"),[]),"./wasm/uix_gsc2.js":()=>Fe(()=>import("./uix_gsc2-BiNRP4Gy.js"),[]),"./wasm/uix_gsc4.js":()=>Fe(()=>import("./uix_gsc4-CeStY5Xd.js"),[]),"./wasm/uix_gsc8.js":()=>Fe(()=>import("./uix_gsc8-Bdnl0zJD.js"),[]),"./wasm/uix_indexed4.js":()=>Fe(()=>import("./uix_indexed4-CtVOcC0M.js"),[]),"./wasm/uix_indexed8.js":()=>Fe(()=>import("./uix_indexed8-CX0RlniY.js"),[]),"./wasm/uix_rgb16.js":()=>Fe(()=>import("./uix_rgb16-CHxu4uRR.js"),[]),"./wasm/uix_rgb18.js":()=>Fe(()=>import("./uix_rgb18-DRoJhe3R.js"),[]),"./wasm/uix_rgb24.js":()=>Fe(()=>import("./uix_rgb24-DomEkRLe.js"),[]),"./wasm/uix_rgb8.js":()=>Fe(()=>import("./uix_rgb8-DNrCPt9I.js"),[])}),cn=new Map,Ii=t=>{if(!cn.has(t)){const e=Ci[`./wasm/uix_${t}.js`];if(!e)return Promise.reject(new Error(`There's no wasm module for ${t}. Run build-web.ps1`));cn.set(t,e().then(n=>n.default()))}return cn.get(t)};class Nn{static async create(e){const n=new Nn;if(n.m=await Ii(_t(e).module),!n.m._uix_add_page)throw new Error("The WebAssembly is older than the designer. Run build-web.ps1");return n.scratch=n.m._malloc(65536),n.scratchSize=65536,n.sent=new Set,n.width=e.width,n.height=e.height,n.pixels=n.m._uix_start(e.width,e.height),n.palette(e),n}palette(e){In(e).forEach((n,s)=>this.m._uix_palette(s,Gt(n)))}put(...e){const n=e.map(a=>typeof a=="string"?new TextEncoder().encode(a.replaceAll("\0","")+"\0"):a),s=n.reduce((a,o)=>a+(o.length+7&-8),0);s>this.scratchSize&&(this.m._free(this.scratch),this.scratch=this.m._malloc(s),this.scratchSize=s);let i=this.scratch;return n.map(a=>{const o=i;return this.m.HEAPU8.set(a,o),i+=a.length+7&-8,o})}draw(){const e=this.m._uix_update();return{image:e&1?new ImageData(new Uint8ClampedArray(this.m.HEAPU8.buffer,this.pixels,this.width*this.height*4).slice(),this.width,this.height):void 0,more:(e&2)!==0}}assets(e,n){const s={};for(const i of e)if(i.kind==="icon"){const a=n.bitmap(i),o=`${i.id}:${i.height}:${i.bits}`;if(!a||this.sent.has(o))continue;const[d]=this.put(a.data);this.m._uix_icon(i.id,a.width,a.height,i.bits,d,a.data.length);for(const l of this.sent)typeof l=="string"&&l.startsWith(`${i.id}:`)&&this.sent.delete(l);this.sent.add(o)}else if(!this.sent.has(i.id)){const a=n.bytes(i.id);if(!a)continue;const[o,d]=this.put(i.format,a),l=(i.kind==="font"?this.m._uix_font:this.m._uix_image)(i.id,o,d,a.length);l===0?this.sent.add(i.id):s[i.id]=l}return s}paint(e,n,s,i){const a=i===null?[]:Et(i)?i.stops:[{at:0,color:i}],o=new Uint8Array(new Uint32Array(a.map(c=>Gt(c.color))).buffer),d=new Uint8Array(new Int32Array(a.map(c=>Math.round(c.at*10))).buffer),[l,p,h]=this.put(s,o,d);e(...n,l,a.length,Et(i)?ws.indexOf(i.fit):0,p,h)}themes(e){for(const n of e)this.m._uix_theme(n.id,n.base==="light"?1:0),ct.forEach((s,i)=>{for(const[a,o]of Object.entries(n.states[s]??{}))if(["background","border","foreground","accent","handle.background","handle.border"].includes(a))this.paint(this.m._uix_style_paint,[n.id,i],a,o);else{const[d]=this.put(a),[l,p]=Array.isArray(o)?o:[a==="shadow_color"?Gt(o):Number(o),0];this.m._uix_style(n.id,i,d,l,p)}})}set(e,n){const s=J(e,n.n),i=e.id;if(n.auto&&e.props[n.n]===void 0)return 1;const a=(o,d=0,l=0,p=0)=>this.m._uix_number(i,this.put(n.n)[0],o,d,l,p);switch(n.k){case"int":case"enum":return a(s);case"bool":return n.cache?1:a(s?1:0);case"ints":return a(...s);case"bools":return a(...s.map(Number));case"text":return this.m._uix_text(i,...this.put(n.n,e.type==="console"?bs(s):s));case"lines":case"group":return this.m._uix_text(i,...this.put(n.n,s));case"character":return a(s.codePointAt(0)??0);case"control":return 1;case"font":case"icon":case"image":return s?this.m._uix_asset(i,this.put(n.n)[0],s):1;case"color":if(s===null)return 1;case"paint":return s===null?1:this.paint(this.m._uix_paint_value,[i],n.n,s);case"graph_lines":{const o=new Uint8Array(new Uint32Array(s.map(c=>Gt(c.color))).buffer),d=new Uint8Array(new Int32Array(s.map(c=>c.samples)).buffer),[l,p,h]=this.put(n.n,o,d);return this.m._uix_paint_value(i,l,s.length,0,p,h),this.m._uix_samples(i,0,Math.max(0,...s.map(c=>c.samples)))}}return 0}bounds(e,n){this.m._uix_bounds(e,n.x,n.y,n.w,n.h)}boundsOf(e){const n=this.m._uix_get_bounds(e)>>2,[s,i,a,o]=this.m.HEAP32.subarray(n,n+4);return{x:s,y:i,w:a,h:o}}sync(e,n,{live:s=!1,scrolls:i={},pages:a={},opened:o=0}={}){this.m._uix_clear(),this.themes(e.themes);const d={},l={},p=new Set,h=(c,_)=>{var g;const f=_===0;p.add(c.id),this.m._uix_add(c.id,this.put(c.type)[0],_),!f&&!Pe(c)&&this.bounds(c.id,c.bounds),this.m._uix_use_theme(c.id,c.theme);for(const $ of F(c).props)c.type==="scroll_panel"&&f&&$.n==="framed"||this.set(c,$)===-1&&(d[c.id]=$.k==="text"?`${F(c).label} can't hold that text`:`The ${$.k} couldn't be read`);this.m._uix_finish(c.id),F(c).inside&&this.m._uix_add_page(c.id,_),(g=c.events.input)!=null&&g.handler&&this.m._uix_number(c.id,this.put("input")[0],1,0,0,0);const[x,m]=this.put("visible","enabled");!c.visible&&s&&!Pe(c)&&this.m._uix_number(c.id,x,0,0,0,0),c.enabled||this.m._uix_number(c.id,m,0,0,0,0),c.type==="label"&&J(c,"autosize")&&(l[c.id]=this.boundsOf(c.id));for(const $ of c.children)h($,c.id)};for(const c of e.screens)(s||c.id===n)&&h(c,0);Ae(e,c=>{!s&&!p.has(c.id)||(F(c).pages&&c.children.length&&this.m._uix_page(c.id,mt(c,s?{}:a).id),c.props.target&&this.m._uix_number(c.id,this.put("target")[0],c.props.target,0,0,0))}),this.m._uix_root(n),o&&(this.open(o),l[o]=this.boundsOf(o));for(const[c,_]of Object.entries(i))this.m._uix_scroll(Number(c),_.x,_.y);return{problems:d,sizes:l}}open(e){this.m._uix_open(e,1)}root(e){this.m._uix_root(e)}scroll(e,n,s){this.m._uix_scroll(e,n,s)}pointer(e,n,s,i){this.m._uix_pointer(e,n,s?1:0,i?1:0)}key(e,n,s,i){this.m._uix_key(e,n,s,i?1:0)}samples(e,n,s){this.m._uix_samples(e,n,s)}events(){const e=this.m._uix_event_count();if(e===0)return[];const n=this.m._uix_events()>>2,s=Array.from({length:e},(i,a)=>({id:this.m.HEAP32[n+a*3],type:this.m.HEAP32[n+a*3+1],value:this.m.HEAP32[n+a*3+2]}));return this.m._uix_events_clear(),s}}const Ze=8,Bt=(t,e)=>[t,t+e/2,t+e],Qn=(t,e)=>{const n=[],s=[],i=(a,o,d,l)=>a.push({at:o,from:d,until:l});for(const a of t){for(const o of Bt(a.x,a.w))i(n,o,a.y,a.y+a.h);for(const o of Bt(a.y,a.h))i(s,o,a.x,a.x+a.w);n.push({at:a.x-Ze,from:a.y,until:a.y+a.h,side:2},{at:a.x+a.w+Ze,from:a.y,until:a.y+a.h,side:0}),s.push({at:a.y-Ze,from:a.x,until:a.x+a.w,side:2},{at:a.y+a.h+Ze,from:a.x,until:a.x+a.w,side:0})}for(const a of Bt(e.x,e.w))i(n,a,e.y,e.y+e.h);for(const a of Bt(e.y,e.h))i(s,a,e.x,e.x+e.w);return n.push({at:e.x+Ze,from:e.y,until:e.y+e.h,side:0},{at:e.x+e.w-Ze,from:e.y,until:e.y+e.h,side:2}),s.push({at:e.y+Ze,from:e.x,until:e.x+e.w,side:0},{at:e.y+e.h-Ze,from:e.x,until:e.x+e.w,side:2}),{x:n,y:s}},es=(t,e,n,s,i)=>{let a;for(const o of s){const d=e+n*o/2;for(const l of t){if(l.side!==void 0&&l.side!==o)continue;const p=l.at-d;Math.abs(p)<=i&&Number.isInteger(p)&&(!a||Math.abs(p)<Math.abs(a.by))&&(a={by:p,line:l})}}return a},ts=(t,e,{sidesX:n=[0,2,1],sidesY:s=[0,2,1],reach:i=5}={})=>{const a=es(t.x,e.x,e.w,n,i),o=es(t.y,e.y,e.h,s,i),d=(a==null?void 0:a.by)??0,l=(o==null?void 0:o.by)??0,p=[];return a&&p.push({x1:a.line.at,x2:a.line.at,y1:Math.min(a.line.from,e.y+l),y2:Math.max(a.line.until,e.y+l+e.h)}),o&&p.push({y1:o.line.at,y2:o.line.at,x1:Math.min(o.line.from,e.x+d),x2:Math.max(o.line.until,e.x+d+e.w)}),{dx:d,dy:l,guides:p}},ns=t=>{const e=Math.min(...t.map(s=>s.x)),n=Math.min(...t.map(s=>s.y));return{x:e,y:n,w:Math.max(...t.map(s=>s.x+s.w))-e,h:Math.max(...t.map(s=>s.y+s.h))-n}},Ei=["none","character","Enter","Escape","Tab","Backspace","Delete","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End","PageUp","PageDown","Insert","next","previous"],Ni=18,ji=t=>{const e=(t.shiftKey?1:0)|(t.ctrlKey?2:0)|(t.altKey?4:0)|(t.metaKey?8:0),n=/^F(\d+)$/.exec(t.key);if(n&&Number(n[1])<=12)return{code:Ni+Number(n[1])-1,character:0,modifiers:e};const s=Ei.indexOf(t.key);return s>1?{code:s,character:0,modifiers:e}:[...t.key].length===1?{code:1,character:t.key.codePointAt(0),modifiers:e}:void 0},Pi=(t,e)=>{const n=Math.pow(2,e)-1,s=new DataView(t),i=e/8;let a=Math.ceil(s.byteLength/4*i);const o=new Uint8ClampedArray(a);let d=0,l=0,p=0;for(let h=0;h<s.byteLength;h+=4){const c=s.getUint8(h+3);if(e===8){o[d++]=c;continue}const _=c/255,f=Math.round(n*_);switch(e){case 1:{l<<=1,l|=f,++p===8&&(p=0,o[d++]=l,l=0);continue}case 2:{l<<=2,l|=f,(p+=2)===8&&(p=0,o[d++]=l,l=0);continue}case 4:{l<<=4,l|=f,(p+=4)===8&&(p=0,o[d++]=l,l=0);continue}}throw new Error("Unsupported bit depth")}return p>0&&(o[d]=l<<8-p),o.buffer},As=t=>{let e=t.toString(16);return e.length===1?"0"+e:e},gn=(t,e=0)=>{let n='"';if(t){const s=new DataView(t);let i=e;for(let a=0;a<s.byteLength;a++){a>0&&i%80===0&&a<s.byteLength-1&&(n+=`"\r
    "`);let o=s.getUint8(a);if(o<128){const d=String.fromCharCode(o);switch(d){case"\r":n+="\\r";break;case`
`:n+="\\n",a<s.byteLength-1&&(n+=`"\r
    "`),i=0;break;case"	":n+="\\t";break;case'"':n+='\\"';break;case"\\":n+="\\\\";break;default:n+=d;break}}else n+=`\\x${As(o)}`,a<s.byteLength-1&&/[0-9A-Fa-f]/.test(String.fromCharCode(s.getUint8(a+1)))&&(n+='""');++i}}else n+="...";return n+'"'},yn=(t,e)=>{let n="";if(t){(!e||e===0)&&(e=30);const s=new DataView(t);for(let i=0;i<s.byteLength;++i){i%e===0&&(i<s.byteLength-1?n+=`\r
    `:n+=`\r
`);let a="0x"+As(s.getUint8(i));i<s.byteLength-1&&(a+=", "),n+=a}}else n="...";return n},ss=(t,e,n,s)=>{let i="";return n?(i=`static const char* ${t}`,s&&(i+=" PROGMEM"),i+=` = ${gn(e,18+t.length)};`,i):(i=`const char* ${t}`,s&&(i+=" PROGMEM"),i+=` = ${gn(e,18+t.length)};`,i)},is=(t,e,n,s,i)=>{let a="";return n?(a=`static const uint8_t ${t}[]`,s&&(a+=" PROGMEM"),a+=` = {${yn(e,i)}};`,a):(a=`const uint8_t ${t}[]`,s&&(a+=" PROGMEM"),a+=` = {${yn(e,i)}};`,a)},sn=t=>!!t&&t!=="C",Ai=t=>sn(t)?".hpp":".h",Li=(t,e)=>sn(t)||e?".cpp":".c",Ls=t=>{const{identifier:e,page:n,outputType:s,arduino:i,separate:a,usage:o,declarations:d,implementation:l}=t,p=sn(s),h=`${e}${Ai(s)}`,c=`${e}${Li(s,i)}`,_=e.toUpperCase()+(p?"_HPP":"_H"),f=e.toUpperCase()+"_IMPLEMENTATION",x=`// Automatically generated by https://codewitch-honey-crisis.github.io/gfx_web/${n}\r
`;let m=x;return a?(m+=`// ${c} goes with this header: add it to your project\r
`,m+=`\r
// USAGE:\r
`,m+=`#if 0\r
`,s==="GFX3"&&(m+=`#include <gfx.hpp>\r
`),m+=`#include "${h}"\r
`):(m+=`// #define ${f} in exactly one\r
`,m+=`// translation unit (${p||i?".cpp":".c/.cpp"} file) before including this header\r
`,m+=`\r
// USAGE:\r
`,m+=`#if 0\r
`,s==="GFX3"&&(m+=`#include <gfx.hpp>\r
`),m+=`#define ${f}\r
`,m+=`#include "${h}"\r
`,m+=`#undef ${f}\r
`),m+=o??"",m+=`#endif\r
`,m+=`#ifndef ${_}\r
`,m+=`#define ${_}\r
`,m+=d,m+=`#endif // ${_}\r
`,a?{header:m,source:`${x}#include "${h}"\r
\r
${l}`,headerName:h,sourceName:c}:(m+=`\r
#ifdef ${f}\r
${l}#endif // ${f}\r
`,{header:m,source:void 0,headerName:h,sourceName:c})},Os=(t,e,n,s,i)=>{const a=s?" GFX_PROGMEM":"";return n?`static const char ${t}[]${a} = ${gn(e,24+t.length)};`:`static const uint8_t ${t}[]${a} = {${yn(e,i)}};`},Oi=t=>t?"gfx::progmem_stream":"gfx::const_buffer_stream",Mi=(t,e,n)=>{const s=`sizeof(${t})${e?" - 1":""}`;return n?`GFX_PROGMEM_ADDRESS(${t}), ${s}`:`${e?`(const uint8_t*)${t}`:t}, ${s}`},Ms=t=>t.type.endsWith("/json")||t.type.endsWith("/xml")||t.type.endsWith("+xml")||t.type.startsWith("text/"),Xt=(t,e)=>t&&t.name&&t.name.toLowerCase().endsWith(e.toLowerCase()),Ri=t=>{const e=t.name.toLowerCase();return e.endsWith(".ttf")||e.endsWith(".otf")},Di=(t,e)=>{let n=1;switch(e){case"scale_1_2":n=.5;break;case"scale_1_4":n=.25;break;case"scale_1_8":n=.125;break;default:return t}return{width:Math.ceil(t.width*n),height:Math.ceil(t.height*n)}},jn=t=>{if(Xt(t,".fon"))return"fon";if(t.type==="image/jpeg")return"jpg";if(t.type==="image/svg+xml")return"svg";if(Xt(t,".tvg"))return"tvg";if(t.type==="image/png")return"png";if(Xt(t,".vlw"))return"vlw";if(Ri(t))return"ttf"},Rs=(t,e,n)=>{switch(t){case"fon":return"Windows 3.1 raster font";case"vlw":return"Processing antialiased raster font";case"ttf":return Xt(e,".otf")?"OpenType vector font":"TrueType vector font";case"jpg":return"JPEG image";case"png":return"PNG image";case"svg":return"Scalable Vector Graphic";case"tvg":return"TinyVG binary vector graphic"}return n?"constant data stream":"constant source data"},Ui={png:{include:"gfx_png_image.hpp",decoder:"png_image_decoder",type:"raster_image",image:!0},jpg:{include:"gfx_jpg_image.hpp",decoder:"jpg_image_decoder",type:"raster_image",image:!0},svg:{include:"gfx_svg_image.hpp",decoder:"svg_image_decoder",type:"vector_image",image:!0},tvg:{include:"gfx_tvg_image.hpp",decoder:"tvg_image_decoder",type:"vector_image",image:!0},fon:{include:"gfx_win_font.hpp",decoder:"win_font_decoder",type:"raster_font",extra:"nullptr, "},vlw:{include:"gfx_vlw_font.hpp",decoder:"vlw_font_decoder",type:"raster_font",extra:""},ttf:{include:"gfx_ttf_font.hpp",decoder:"ttf_font_decoder",type:"vector_font",extra:"0, "}},Fi={pt:72,pc:6,mm:25.4,cm:2.54,in:1},as=t=>{const e=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(px|pt|pc|mm|cm|in|em|ex)?\s*$/i.exec(t??"");if(!e)return 0;const n=Number(e[1]),s=(e[2]??"px").toLowerCase();return n>0?s==="px"?n:s==="em"?n*16:s==="ex"?n*8:n/Fi[s]*96:0},Ds=t=>{const e=new DOMParser().parseFromString(t,"image/svg+xml").documentElement;if(!e||e.localName!=="svg")return;let n=as(e.getAttribute("width")),s=as(e.getAttribute("height"));const i=(e.getAttribute("viewBox")??"").trim().split(/[\s,]+/).map(Number);for(i.length===4&&i[2]>0&&i[3]>0?(n===0&&s===0&&(n=i[2],s=i[3]),n===0&&(n=s*i[2]/i[3]),s===0&&(s=n*i[3]/i[2])):(n===0&&(n=300),s===0&&(s=150));n>32767||s>32767;)n/=2,s/=2;const a=o=>Math.max(1,Math.ceil(o-1/256));return{width:a(n),height:a(s)}},Pn=t=>{const e=new DataView(t);let n=2;for(;n+9<e.byteLength;){if(e.getUint8(n)!==255)return;const s=e.getUint8(n+1);if(s===255){++n;continue}if(s>=192&&s<=207&&s!==196&&s!==200&&s!==204){const i=e.getUint8(n+9);return{width:e.getUint16(n+7),height:e.getUint16(n+5),supported:s<=193&&e.getUint8(n+4)===8&&(i===1||i===3)}}n+=2+e.getUint16(n+2)}},Us=t=>{const e=[],n=t.match(/@font-face\s*\{[^}]*\}/g)??[];let s=!1,i=!1;for(const a of n)for(const o of a.matchAll(/base64\s*,\s*([A-Za-z0-9+/]{6})/g))/^(AAEAA|T1RUT|dHJ1Z|dHRjZ)/.test(o[1])?s=!0:/^d09G/.test(o[1])||(i=!0);return s&&e.push("enable_embedded_fonts"),i&&e.push("enable_embedded_raster_fonts"),/<image\b[^>]*href\s*=\s*["']\s*data:image\//.test(t)&&e.push("enable_embedded_images"),e},zi=(t,e)=>{const n=jn(t),s=[];if(!e)return s;if(n==="jpg"){const i=Pn(e);i&&!i.supported&&s.push(`GFX 3 can't read this JPEG: it only takes baseline files, in gray or color. Save it again without "progressive".`)}else if(n==="svg"){const i=new TextDecoder().decode(e);/<(\w+:)?text\b/.test(i)&&Us(i).every(a=>a==="enable_embedded_images")&&s.push('This SVG has text, but no font that GFX 3 can read. To draw the text, check "Decoder" and give the decoder a fallback_font().')}return s},Gi=t=>{const{identifier:e,fileInfo:n,imageDim:s,exposeStream:i,exposeDecoder:a,arduino:o,contents:d,data:l}=t,p=jn(n),h=Ui[p],c=Ms(n),_=Rs(p,n,!0),f=Oi(o);let x="",m=Os(`${e}_data`,l,c,o)+`\r
\r
`;const g=Mi(`${e}_data`,c,o);if(!h)return x+=`#include <stdint.h>\r
#include "gfx_core.hpp"\r
\r
`,x+=`/// @brief A ${_}\r
`,x+=`extern ${f} ${e};\r
`,m+=`${f} ${e}\r
    (${g});\r
`,{declarations:x,implementation:m,usage:`// use ${e}\r
`};let $=s&&s.width>0&&s.height>0?s:void 0,N=[];if(d&&p==="svg"){const v=new TextDecoder().decode(d);$=Ds(v)??$,N=Us(v)}else d&&p==="jpg"&&($=Pn(d)??$);x+=`#include <stdint.h>\r
#include "gfx_core.hpp"\r
#include "gfx_positioning.hpp"\r
`,x+=`#include "${h.include}"\r
\r
`,h.image&&$&&(x+=`/// @brief The size of ${e} in pixels\r
`,x+=`constexpr gfx::size16 ${e}_dimensions(${$.width}, ${$.height});\r
`),x+=`/// @brief A ${_}. Call ${e}_initialize() before you use it\r
`,x+=`extern gfx::${h.type} ${e};\r
`,x+=`/// @brief Gets ${e} ready to use\r
`,x+=`/// @param alloc where it takes memory from, now and when it's drawn. It must outlive ${e}\r
`,x+=`/// @return gfx::gfx_result::success, or what went wrong\r
`,x+=`gfx::gfx_result ${e}_initialize(gfx::allocator& alloc = gfx::default_allocator());\r
`,a&&(x+=`/// @brief What reads the file, for its settings\r
`,x+=`extern gfx::${h.decoder} ${e}_decoder;\r
`),i&&(x+=`/// @brief A ${_} constant source stream\r
`,x+=`extern ${f} ${e}_stream;\r
`),m+=`${i?"":"static "}${f} ${e}_stream\r
    (${g});\r
`,m+=`static gfx::allocator ${e}_allocator = gfx::default_allocator();\r
`,m+=`${a?"":"static "}gfx::${h.decoder} ${e}_decoder\r
    (${e}_stream, ${h.extra??""}${e}_allocator);\r
`,m+=`gfx::${h.type} ${e}\r
    (${e}_decoder${h.image?`, ${e}_allocator`:""});\r
`,m+=`gfx::gfx_result ${e}_initialize(gfx::allocator& alloc) {\r
`,m+=`    // give back what an earlier call took, to where it came from\r
`,m+=`    ${e}_decoder.deinitialize();\r
`,m+=`    ${e}_allocator = alloc;\r
`;for(const v of N)m+=`    ${e}_decoder.${v}();\r
`;m+=`    return ${e}_decoder.initialize();\r
`,m+=`}\r
`;let E=`if (${e}_initialize() == gfx::gfx_result::success) {\r
`;if(h.image)E+=`    gfx::draw::fast_image(destination, gfx::spoint16(0, 0), ${e});\r
`;else{const v=p==="ttf"?"24":`${e}.size_at(0)`;E+=`    gfx::draw::fast_text(destination, gfx::srect16(destination.bounds()),\r
`,E+=`        gfx::text_info("Hello", ${e}, ${v}), color);\r
`}return E+=`}\r
`,{declarations:x,implementation:m,usage:E}},Bi=t=>{const{identifier:e,fileInfo:n,imageDim:s,fontSetIndex:i,size:a,units:o,exposeStream:d,outputType:l,arduino:p,data:h}=t,c=t.imageScale?t.imageScale:"scale_1_1",_=sn(l),f=Ms(n),x=jn(n),m=x==="ttf"&&a&&!isNaN(a)&&a!=0&&o&&o!==""&&o!=="none",g=x==="fon"||x==="vlw"||x==="jpg"||x==="png"||m,$=x==="svg"||x==="tvg",N=$||x==="jpg"||x==="png",E=Rs(x,n,_),v=s&&s.width>0&&s.height>0?s:void 0,C=q=>`#define ${e.toUpperCase()}_DIMENSIONS {${q.width}, ${q.height}}\r
\r
`,B=h?h.byteLength:n.size;let j="";if(p&&(j+=`#include <Arduino.h>\r
`),(_||!f)&&(j+=`#include <stdint.h>\r
`),_){if(g){const[q,R]={fon:["gfx_win_font.hpp","win_font"],vlw:["gfx_vlw_font.hpp","vlw_font"],jpg:["gfx_jpg_image.hpp","jpg_image"],png:["gfx_png_image.hpp","png_image"],ttf:["gfx_tt_font.hpp","tt_font"]}[x];j+=`#include "${q}"\r
\r
`,v&&N&&(j+=C(x==="jpg"?Di(v,c):v)),j+=`/// @brief A ${E}\r
`,j+=`extern gfx::${R} ${e};\r
`}else j+=`#include "gfx_core.hpp"\r
`,$&&v&&(j+=`#include "gfx_positioning.hpp"\r
\r
`,j+=`const constexpr gfx::sizef ${e}_dimensions(${v.width}, ${v.height});\r
`),j+=`\r
/// @brief A ${E}\r
`,j+=`extern gfx::const_buffer_stream ${e};\r
`;d&&g&&(j+=`/// @brief A ${E} constant source stream\r
`,j+=`extern gfx::const_buffer_stream ${e}_stream;\r
`)}else f&&(j+=`#define ${e.toUpperCase()}_LENGTH (${B})\r
`),N&&v&&(j+=C(v)),j+=`#ifdef __cplusplus\r
extern "C"\r
#else\r
extern\r
#endif\r
`,j+=`/// @brief A ${E}\r
`,j+=f?`const char* ${e};\r
`:`const uint8_t ${e}[];\r
`;let M="";return _?(M+=(f?ss:is)(e+"_data",h,!0,p)+`\r
\r
`,g&&(M+=`${d?"":"static "}gfx::const_buffer_stream ${e}_stream\r
    (${e}_data, sizeof(${e}_data));\r
`),x==="fon"?M+=`gfx::win_font ${e}\r
    (${e}_stream${i?`, ${i}`:""});\r
`:x==="vlw"?M+=`gfx::vlw_font ${e}\r
    (${e}_stream);\r
`:x==="jpg"?M+=`gfx::jpg_image ${e}\r
    (${e}_stream${c!=="scale_1_1"?`, gfx::jpg_scale::${c}`:""});\r
`:x==="png"?M+=`gfx::png_image ${e}\r
    (${e}_stream);\r
`:m?M+=`gfx::tt_font ${e}\r
    (${e}_stream, ${a}, gfx::font_size_units::${o});\r
`:f?M+=`gfx::const_buffer_stream ${e}\r
    ((const uint8_t*)${e}_data, ${B});\r
`:M+=`gfx::const_buffer_stream ${e}\r
    (${e}_data, sizeof(${e}_data));\r
`):M+=(f?ss:is)(e,h,!1,p)+`\r
`,{declarations:j,implementation:M,usage:`// use ${e}\r
`}},Hi=t=>{const e=t.outputType==="GFX3"?Gi({...t,contents:t.contents??t.data}):Bi(t);return Ls({...t,page:"header",...e})},Wi="/uix_web/assets/Poppins-Latin-ygcyosQ5.ttf",Fs={ttf:["font","ttf","font/ttf"],otf:["font","ttf","font/otf"],vlw:["font","vlw",""],fon:["font","fon",""],png:["image","png","image/png"],jpg:["image","jpg","image/jpeg"],jpeg:["image","jpg","image/jpeg"],svg:["image","svg","image/svg+xml"],tvg:["image","tvg",""]},Xi=t=>t.slice(t.lastIndexOf(".")+1).toLowerCase(),zs=t=>Fs[Xi(t)],Vi=Object.keys(Fs).map(t=>`.${t}`).join(","),Gs=t=>["ttf","svg","tvg"].includes(t.format),Ki=t=>`${Gs(t)?"vector":"raster"} ${t.kind}, ${t.file.split(".").pop().toUpperCase()}`,Bs=t=>{var e;return((e=zs(t.file))==null?void 0:e[2])??""};class Yi{constructor(){wt(this,"files",new Map);wt(this,"bitmaps",new Map);wt(this,"urls",new Map)}bytes(e){return this.files.get(e)}put(e,n){this.files.set(e,n),URL.revokeObjectURL(this.urls.get(e)),this.urls.delete(e);for(const s of this.bitmaps.keys())s.startsWith(`${e}:`)&&this.bitmaps.delete(s)}clear(){for(const e of this.urls.values())URL.revokeObjectURL(e);this.files.clear(),this.bitmaps.clear(),this.urls.clear()}url(e){if(this.files.has(e.id))return this.urls.has(e.id)||this.urls.set(e.id,URL.createObjectURL(new Blob([this.files.get(e.id)],{type:Bs(e)}))),this.urls.get(e.id)}bitmap(e){return this.bitmaps.get(`${e.id}:${e.height}:${e.bits}`)}async defaultFont(){if(this.files.has(xn))return;const e=await fetch(Wi);if(!e.ok)throw new Error("The font that comes with the designer couldn't be loaded");this.put(xn,new Uint8Array(await e.arrayBuffer()))}async prepare(e){const n=e.filter(s=>s.kind==="icon"&&!this.bitmap(s)&&this.files.has(s.id));for(const s of n)this.bitmaps.set(`${s.id}:${s.height}:${s.bits}`,await qi(this.url(s),s));return n.length>0}}const be=new Yi,Zi=t=>new Promise((e,n)=>{const s=new Image;s.onload=()=>e(s),s.onerror=()=>n(new Error("The browser can't read this picture")),s.src=t}),bn=t=>({width:Math.max(1,Math.round(t.height*t.ratio)),height:t.height}),qi=async(t,e)=>{const{width:n,height:s}=bn(e),i=document.createElement("canvas");i.width=n,i.height=s;const a=i.getContext("2d",{willReadFrequently:!0}),o=await Zi(t);a.imageSmoothingQuality="high",a.drawImage(o,0,0,n,s);const{data:d}=a.getImageData(0,0,n,s);let l=!0;for(let p=3;p<d.length&&l;p+=4)l=d[p]>250;if(l)for(let p=0;p<d.length;p+=4)d[p+3]=255-Math.round(.299*d[p]+.587*d[p+1]+.114*d[p+2]);return{width:n,height:s,data:new Uint8Array(Pi(d.buffer,e.bits))}},Ji=async t=>{const e=zs(t.name);if(!e)throw new Error(`${t.name}: only fonts (TTF, OTF, VLW, FON) and pictures (PNG, JPEG, SVG, TVG) can be used`);const n=new Uint8Array(await t.arrayBuffer()),s={kind:e[0],format:e[1],file:t.name},i={name:t.name,type:e[2],size:n.length},a=zi(i,n.buffer);if(s.kind==="image"){const o=await Qi(s,n);o&&Object.assign(s,{width:o.width,height:o.height})}return{asset:s,bytes:n,warnings:a}},Qi=async(t,e)=>{if(t.format==="jpg")return Pn(e.buffer);if(t.format==="svg")return Ds(new TextDecoder().decode(e));if(t.format==="png"&&e.length>24){const n=new DataView(e.buffer);return{width:n.getUint32(16),height:n.getUint32(20)}}},ea=t=>t.kind==="image"&&t.format!=="tvg",ta=t=>{let e="";for(let n=0;n<t.length;n+=32768)e+=String.fromCharCode(...t.subarray(n,n+32768));return btoa(e)},na=t=>Uint8Array.from(atob(t),e=>e.charCodeAt(0)),wn=t=>JSON.stringify({uix_designer:t.version,project:t,files:Object.fromEntries(t.assets.filter(e=>be.bytes(e.id)).map(e=>[e.id,ta(be.bytes(e.id))]))},null,1),dn=t=>{var n,s;let e;try{e=JSON.parse(t)}catch{throw new Error("That isn't a designer project")}if(!(e!=null&&e.uix_designer)||!((s=(n=e.project)==null?void 0:n.screens)!=null&&s.length))throw new Error("That isn't a designer project");if(e.uix_designer>mn)throw new Error("That project is from a newer designer than this one");be.clear();for(const[i,a]of Object.entries(e.files??{}))be.put(Number(i),na(a));return{...e.project,version:mn}},sa=[[-1,-1],[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0]],ia=["nwse-resize","ns-resize","nesw-resize","ew-resize","nwse-resize","ns-resize","nesw-resize","ew-resize"],Ht=(t,e,n)=>e>=t.x&&n>=t.y&&e<t.x+t.w&&n<t.y+t.h,aa=({project:t,screenId:e,selection:n,select:s,change:i,insert:a,move:o,tool:d,setTool:l,zoom:p,using:h,scrolls:c,setScrolls:_,pages:f,setPages:x,assetsVersion:m,onProblems:g,onEvent:$,onScreen:N,onOpen:E,onFiles:v,onAsset:C,commands:B})=>{var Ut;const{display:j}=t,M=T.useRef(null),q=T.useRef(null),R=T.useRef(null),[L,ge]=T.useState(null),[we,de]=T.useState(null),[V,ae]=T.useState(null),[se,Ce]=T.useState({}),{module:Le}=_t(j),Ne=T.useCallback(w=>{const{image:y,more:k}=w.draw();return y&&M.current&&M.current.getContext("2d").putImageData(y,0,0),k},[]),ye=T.useRef(j);ye.current=j,T.useEffect(()=>{let w=!1;return de(null),Nn.create(ye.current).then(y=>{w||ge(y)},y=>{w||de(y.message)}),()=>{w=!0,ge(null)}},[Le,j.width,j.height]),T.useEffect(()=>{L&&L.palette(j)},[L,j]);const he=h?t.screens[0].id:e,ve=h?0:n.find(w=>{const y=U(t,w);return y&&y.screen.id===e&&F(y.node).over})??0,re=T.useRef({});re.current={project:t,scrolls:c,onProblems:g,onEvent:$,onScreen:N},T.useEffect(()=>{if(!L)return;const w=L.assets(t.assets,be),{problems:y,sizes:k}=L.sync(t,h?e:he,{live:h,scrolls:h?{}:re.current.scrolls,pages:f,opened:ve});re.current.onProblems({controls:y,assets:w}),Ce(P=>JSON.stringify(P)===JSON.stringify(k)?P:k),Ne(L)},[L,t,he,h,f,ve,m,Ne]);const H=T.useRef(0);T.useEffect(()=>{L&&h&&H.current&&H.current!==e&&L.root(e),H.current=h?e:0},[L,h,e]),T.useEffect(()=>{if(!L||!h)return;let w,y=0,k=0;const P=[];Ae(re.current.project,K=>{K.type==="graph"&&P.push(K)});const G=new Map,D=new Map;Ae(re.current.project,(K,z)=>{G.set(K.id,z),D.set(K.id,K)});const ee=K=>{if(w=requestAnimationFrame(ee),K-k>100){k=K;for(const z of P)L.samples(z.id,61+y,1);++y}Ne(L);for(const z of L.events()){const Z=wi[z.type],$e=D.get(z.id);let le=$e,Y;for(;le&&(Y=le.events[Z],!(Y!=null&&Y.handler||Y!=null&&Y.screen||Y!=null&&Y.open));le=F(le).over?void 0:G.get(le.id))Y=void 0;$e&&!["enter","leave"].includes(Z)&&re.current.onEvent({name:$e.name,type:Z,value:F($e).silent?"":z.value,handler:Y==null?void 0:Y.handler}),Y!=null&&Y.screen&&(L.root(Y.screen),H.current=Y.screen,re.current.onScreen(Y.screen)),Y!=null&&Y.open&&L.open(Y.open)}};return w=requestAnimationFrame(ee),()=>{cancelAnimationFrame(w),L.pointer(0,0,!1,!1)}},[L,h,Ne]);const _e=(w,y)=>{const{x:k,y:P}=ue(w);L==null||L.pointer(Math.max(0,Math.min(j.width-1,k)),Math.max(0,Math.min(j.height-1,P)),y,Ht({x:0,y:0,w:j.width,h:j.height},k,P))},ue=w=>{const y=M.current.getBoundingClientRect();return{x:Math.floor((w.clientX-y.left)*j.width/y.width),y:Math.floor((w.clientY-y.top)*j.height/y.height)}},oe=T.useCallback(w=>{const y=nt(t,w,c),k=se[w];return k?F(U(t,w).node).over?k:{...y,w:k.w,h:k.h}:y},[t,c,se]),pe=t.screens.find(w=>w.id===e)??t.screens[0],je=(w,y,{onlyContainers:k=!1,except:P=[]}={})=>{const G=(D,ee,K)=>{const z=c[D.id]??{x:0,y:0};for(const Z of D.children.toReversed()){if(F(Z).over)continue;const $e=se[Z.id],le={x:ee-z.x+Z.bounds.x,y:K-z.y+Z.bounds.y,w:($e==null?void 0:$e.w)??Z.bounds.w,h:($e==null?void 0:$e.h)??Z.bounds.h};if(P.includes(Z.id)||!Ht(le,w,y))continue;if(F(Z).container)return G(Z,le.x,le.y);const Y=F(Z).pages&&mt(Z,f),te=Y&&js(Z);if(Y&&Ht({...te,x:le.x+te.x,y:le.y+te.y},w,y))return G(Y,le.x+te.x,le.y+te.y);if(!k)return Z}return D};return ve&&!k&&Ht(oe(ve),w,y)?U(t,ve).node:G(pe,0,0)},ze=(w,y)=>{var k,P;(P=(k=w.currentTarget).setPointerCapture)==null||P.call(k,w.pointerId),R.current={...y,start:ue(w),moved:!1}},De=w=>{if(w.button!==0)return;if(q.current.focus({preventScroll:!0}),h)return q.current.setPointerCapture(w.pointerId),_e(w,!0);const y=ue(w);if(d)return ze(w,{kind:"draw",type:d,parent:je(y.x,y.y,{onlyContainers:!0}).id});const k=je(y.x,y.y);if(k.type==="tab_view"&&k.children.length){const ee=oe(k.id),K=k.children.findLast((z,Z)=>y.x-ee.x>=Math.trunc(ee.w*Z/k.children.length));K&&x(z=>z[k.id]===K.id?z:{...z,[k.id]:K.id})}const P=w.ctrlKey||w.metaKey||w.shiftKey;if(k.id===pe.id)return P||s([pe.id]),ze(w,{kind:"marquee",add:P});const G=n.includes(k.id),D=P?G?n.filter(ee=>ee!==k.id):[k.id,...n.filter(ee=>ee!==pe.id)]:G?[k.id,...n.filter(ee=>ee!==k.id)]:[k.id];s(D),D.length&&xt(w,D,P?void 0:k.id)},xt=(w,y,k)=>{var K;const P=[...new Set(y.map(z=>{const Z=U(t,z);return Z&&F(Z.node).inside?Z.parent.id:z}))],G=St(t,P).filter(z=>z!==pe.id&&!Pe(U(t,z).node)),D=(K=U(t,G[0]))==null?void 0:K.parent;if(!D)return;const ee=D.children.filter(z=>!G.includes(z.id)&&!Pe(z)).map(z=>oe(z.id));ze(w,{kind:"move",moving:G,only:k,boxes:Object.fromEntries(G.map(z=>[z,oe(z)])),lines:Qn(ee,oe(D.id))})},ke=(w,y)=>{if(w.stopPropagation(),w.button!==0)return;const k=U(t,n[0]).parent,P=n.filter(D=>D!==pe.id&&!Pe(U(t,D).node)),G=k.children.filter(D=>!P.includes(D.id)&&!Pe(D)).map(D=>oe(D.id));ze(w,{kind:"size",side:y,ids:P,boxes:Object.fromEntries(P.map(D=>[D,oe(D)])),lines:Qn(G,oe(k.id))})},Ie=(w,y)=>{for(const[k,P]of Object.entries(w)){const G=Number(k),D=y.boxes[G],ee=U(t,G).node.bounds;L==null||L.bounds(G,{x:ee.x+P.x-D.x,y:ee.y+P.y-D.y,w:P.w,h:P.h})}L&&Ne(L)},Mt=w=>{if(h)return _e(w,w.buttons===1);const y=R.current;if(!y)return;const k=ue(w),P=k.x-y.start.x,G=k.y-y.start.y;if(!y.moved&&Math.hypot(P,G)*p<4)return;y.moved=!0;const D=w.altKey,ee=Math.max(1,Math.round(8/p));if(y.kind==="marquee"||y.kind==="draw")return y.area={x:Math.min(y.start.x,k.x),y:Math.min(y.start.y,k.y),w:Math.abs(P),h:Math.abs(G)},ae({marquee:y.area});if(y.kind==="move"){const te=ns(Object.values(y.boxes)),u={...te,x:te.x+P,y:te.y+G},b=D?{dx:0,dy:0,guides:[]}:ts(y.lines,u,{reach:ee}),S=Object.fromEntries(y.moving.map(O=>[O,{...y.boxes[O],x:y.boxes[O].x+P+b.dx,y:y.boxes[O].y+G+b.dy}])),I=je(k.x,k.y,{onlyContainers:!0,except:y.moving});Object.assign(y,{dx:P+b.dx,dy:G+b.dy,target:I.id}),Ie(S,y);const A=U(t,y.moving[0]).parent.id;return ae({boxes:S,guides:b.guides,target:I.id!==A?I.id:void 0})}const[K,z]=y.side,Z=y.boxes[y.ids[0]],$e=(te,u,b)=>{const S=Math.max(1,te.w+K*u),I=Math.max(1,te.h+z*b);return{x:K<0?te.x+te.w-S:te.x,y:z<0?te.y+te.h-I:te.y,w:S,h:I}},le=D?{dx:0,dy:0,guides:[]}:ts(y.lines,$e(Z,P,G),{reach:ee,sidesX:K===0?[]:[K<0?0:2],sidesY:z===0?[]:[z<0?0:2]}),Y=Object.fromEntries(y.ids.map(te=>[te,$e(y.boxes[te],P+le.dx,G+le.dy)]));y.to=Y,Ie(Y,y),ae({boxes:Y,guides:le.guides})},Rt=w=>{if(h)return _e(w,!1);const y=R.current;if(R.current=null,ae(null),!!y){if(y.kind==="draw"){const k=y.area&&y.area.w>3&&y.area.h>3?y.area:y.start;a(y.type,y.parent,k),l(null)}else if(y.kind==="marquee"&&y.area){const k=pe.children.filter(P=>{if(Pe(P))return!1;const G=oe(P.id),D=y.area;return G.x<D.x+D.w&&G.y<D.y+D.h&&G.x+G.w>D.x&&G.y+G.h>D.y}).map(P=>P.id);s(y.add?[...new Set([...n.filter(P=>P!==pe.id),...k])]:k.length?k:[pe.id])}else if(y.kind==="move"&&!y.moved&&y.only)s([y.only]);else if(y.kind==="move"&&y.moved)o(y.moving,y.dx,y.dy,y.target);else if(y.kind==="size"&&y.to){const{to:k,boxes:P}=y;i(G=>Object.keys(k).reduce((D,ee)=>{const K=Number(ee),z={x:k[K].x-P[K].x,y:k[K].y-P[K].y};return B.setBounds(D,K,Z=>({x:Z.x+z.x,y:Z.y+z.y,w:k[K].w,h:k[K].h}))},G))}}},gt=()=>R.current?(R.current=null,ae(null),L&&(L.sync(t,e,{scrolls:c,pages:f,opened:ve}),Ne(L)),!0):!1,rn=w=>{if(h||!w.deltaY&&!w.deltaX)return;const y=ue(w);let k=je(y.x,y.y);for(;k&&k.type!=="scroll_panel";)k=U(t,k.id).parent;if(!k)return;const P=ns([{x:0,y:0,w:k.bounds.w,h:k.bounds.h},...k.children.map(Z=>Z.bounds)]),G=J(k,"margin"),D=c[k.id]??{x:0,y:0},ee=w.shiftKey?w.deltaY:w.deltaX,K=w.shiftKey?0:w.deltaY,z={x:Math.round(Math.max(0,Math.min(D.x+ee/p,P.x+P.w+G-k.bounds.w))),y:Math.round(Math.max(0,Math.min(D.y+K/p,P.y+P.h+G-k.bounds.h)))};z.x===D.x&&z.y===D.y||(_({...c,[k.id]:z}),L==null||L.scroll(k.id,z.x,z.y),L&&Ne(L))},yt=(w,y)=>{if(h){const k=ji(w);if(y&&w.key==="Escape"&&w.shiftKey)return q.current.blur();if(!k||w.ctrlKey&&k.code===1)return;w.preventDefault(),w.repeat||L==null||L.key(k.code,k.character,k.modifiers,y)}else if(y){if(w.key==="Escape"&&(gt()||d)){l(null),w.preventDefault();return}B.key(w)}},on=w=>{w.preventDefault();const y=ue(w),k=w.dataTransfer.getData("application/x-uix-control"),P=w.dataTransfer.getData("application/x-uix-asset");k?a(k,je(y.x,y.y,{onlyContainers:!0}).id,y):P?C(Number(P),je(y.x,y.y),y):w.dataTransfer.files.length&&v([...w.dataTransfer.files],{node:je(y.x,y.y),at:y})},rt=T.useMemo(()=>h?[]:n.filter(w=>{var y;return w!==e&&((y=U(t,w))==null?void 0:y.screen.id)===e&&Zn(t,w,f)}),[h,n,t,e,f]),bt=w=>{var y;return((y=V==null?void 0:V.boxes)==null?void 0:y[w])??oe(w)},Ve=w=>({left:w.x*p,top:w.y*p,width:w.w*p,height:w.h*p}),Dt=h?[]:(()=>{const w=[];return Ae({screens:[pe]},y=>!y.visible&&y.id!==pe.id&&!Pe(y)&&Zn(t,y.id,f)&&w.push(y.id)),w})();return r.jsxs("div",{className:"surfaceRoom",children:[we&&r.jsx("p",{className:"error",children:we}),!L&&!we&&r.jsx("div",{className:"surfaceLoading",children:r.jsx(ys,{children:"Getting the display ready"})}),r.jsxs("div",{ref:q,className:`surface${d?" drawing":""}${h?" using":""}`,tabIndex:0,role:"application","aria-label":h?"The screen, being used":"The design surface",style:{width:j.width*p,height:j.height*p},onPointerDown:De,onPointerMove:Mt,onPointerUp:Rt,onPointerCancel:()=>h?L==null?void 0:L.pointer(0,0,!1,!1):gt(),onPointerLeave:w=>h&&w.buttons===0&&(L==null?void 0:L.pointer(0,0,!1,!1)),onKeyDown:w=>yt(w,!0),onKeyUp:w=>h&&yt(w,!1),onWheel:rn,onDoubleClick:w=>{if(!h){const y=ue(w),k=je(y.x,y.y);k.id!==pe.id&&E(k)}},onDragOver:w=>{w.preventDefault(),w.dataTransfer.dropEffect="copy"},onDrop:on,children:[r.jsx("canvas",{ref:M,width:j.width,height:j.height}),Dt.map(w=>r.jsx("div",{className:"hiddenControl",style:Ve(bt(w))},w)),(V==null?void 0:V.target)!==void 0&&r.jsx("div",{className:"dropInto",style:Ve(oe(V.target))}),rt.map((w,y)=>r.jsx("div",{className:y===0?"chosen main":"chosen",style:Ve(bt(w)),children:y===0&&!Pe(U(t,w).node)&&sa.map((k,P)=>r.jsx("span",{className:"grip",style:{left:`${(k[0]+1)*50}%`,top:`${(k[1]+1)*50}%`,cursor:ia[P]},onPointerDown:G=>ke(G,k)},P))},w)),(Ut=V==null?void 0:V.guides)==null?void 0:Ut.map((w,y)=>r.jsx("div",{className:"guide",style:{left:w.x1*p,top:w.y1*p,width:Math.max(1,(w.x2-w.x1)*p),height:Math.max(1,(w.y2-w.y1)*p)}},y)),(V==null?void 0:V.marquee)&&r.jsx("div",{className:"marquee",style:Ve(V.marquee)}),(V==null?void 0:V.boxes)&&rt[0]!==void 0&&V.boxes[rt[0]]&&(()=>{const w=V.boxes[rt[0]];return r.jsxs("output",{className:"sizeTip",style:{left:w.x*p,top:(w.y+w.h)*p+8},children:[w.x,", ",w.y," · ",w.w," × ",w.h]})})()]})]})},rs=(t,e)=>Math.max(e.min??-32768,Math.min(e.max??32767,t)),Qe=({value:t,onChange:e,p:n={},label:s,id:i})=>{const[a,o]=T.useState(String(t));return T.useEffect(()=>{o(d=>Number(d)===t&&d.trim()!==""?d:String(t))},[t]),r.jsx("input",{id:i,type:"number","aria-label":s,value:a,min:n.min,max:n.max,step:"1",onChange:d=>{o(d.target.value);const l=Number(d.target.value);d.target.value.trim()!==""&&Number.isInteger(l)&&l===rs(l,n)&&e(l)},onBlur:()=>{const d=Math.round(Number(a)),l=a.trim()===""||Number.isNaN(d)?t:rs(d,n);o(String(l)),l!==t&&e(l)}})},at=({value:t,onChange:e,check:n,id:s,label:i,placeholder:a,onDoubleClick:o})=>{const[d,l]=T.useState(t),[p,h]=T.useState();T.useEffect(()=>{l(t),h(void 0)},[t]);const c=()=>{if(d===t)return h(void 0);const _=n==null?void 0:n(d);h(_),_||e(d)};return r.jsxs(r.Fragment,{children:[r.jsx("input",{id:s,type:"text","aria-label":i,value:d,placeholder:a,spellCheck:"false",autoComplete:"off","aria-invalid":!!p,onDoubleClick:o,onChange:_=>{l(_.target.value),p&&h(n==null?void 0:n(_.target.value))},onBlur:c,onKeyDown:_=>{_.key==="Enter"&&c(),_.key==="Escape"&&(l(t),h(void 0))}}),p&&r.jsx("span",{className:"error fieldError",role:"alert",children:p})]})},At=({value:t,onChange:e,label:n,alpha:s=!0})=>{const[i,a]=T.useState(t);return T.useEffect(()=>a(t),[t]),r.jsxs("span",{className:"colorField",children:[r.jsx("input",{type:"color","aria-label":n,value:t.slice(0,7),onChange:o=>e(s?o.target.value+t.slice(7):o.target.value)}),r.jsx("input",{type:"text",className:"hex","aria-label":`${n}, in hexadecimal`,value:i,spellCheck:"false",onChange:o=>{a(o.target.value);const d=/^#?([0-9a-f]{6})([0-9a-f]{2})?$/i.exec(o.target.value.trim());d&&e(`#${d[1].toLowerCase()}${s?(d[2]??"ff").toLowerCase():""}`)},onBlur:()=>a(t)}),s&&r.jsx("input",{type:"range",min:"0",max:"255","aria-label":`${n}, how solid`,title:`Opacity ${Math.round(Pt(t)[3]/2.55)}%`,value:Pt(t)[3],onChange:o=>e(Si(t,Number(o.target.value)))})]})},ra=({value:t,onChange:e,label:n,unset:s="Not set",first:i="#808080ff"})=>{const a=t===null?"none":Et(t)?"gradient":"color",o=t===null?i:Et(t)?t.stops[0].color:t,d=p=>e(p==="none"?null:p==="color"?o:{fit:"down",stops:[{at:0,color:o},{at:100,color:"#000000ff"}]}),l=(p,h)=>e({...t,stops:t.stops.map((c,_)=>_===p?{...c,...h}:c).sort((c,_)=>c.at-_.at)});return r.jsxs("span",{className:"paintField",children:[r.jsxs("select",{"aria-label":`${n}, kind`,value:a,onChange:p=>d(p.target.value),children:[s&&r.jsx("option",{value:"none",children:s}),r.jsx("option",{value:"color",children:"Color"}),r.jsx("option",{value:"gradient",children:"Gradient"})]}),a==="color"&&r.jsx(At,{label:n,value:t,onChange:e}),a==="gradient"&&r.jsxs(r.Fragment,{children:[r.jsx("select",{"aria-label":`${n}, direction`,value:t.fit,onChange:p=>e({...t,fit:p.target.value}),children:ws.map(p=>r.jsx("option",{children:p},p))}),t.stops.map((p,h)=>r.jsxs("span",{className:"stop",children:[r.jsx(Qe,{label:`Stop ${h+1}, percent`,value:p.at,p:{min:0,max:100},onChange:c=>l(h,{at:c})}),r.jsx(At,{label:`Stop ${h+1}`,value:p.color,onChange:c=>l(h,{color:c})}),t.stops.length>2&&r.jsx("button",{type:"button",className:"small","aria-label":`Remove stop ${h+1}`,onClick:()=>e({...t,stops:t.stops.filter((c,_)=>_!==h)}),children:"×"})]},h)),t.stops.length<6&&r.jsx("button",{type:"button",className:"small",onClick:()=>e({...t,stops:[...t.stops,{...t.stops.at(-1),at:100}]}),children:"Add a stop"})]})]})},oa=({value:t,onChange:e})=>{const n=(s,i)=>e(t.map((a,o)=>o===s?{...a,...i}:a));return r.jsxs("span",{className:"paintField",children:[t.map((s,i)=>r.jsxs("span",{className:"stop",children:[r.jsx(Qe,{label:`Line ${i+1}, samples`,value:s.samples,p:{min:2,max:2e3},onChange:a=>n(i,{samples:a})}),r.jsx(At,{label:`Line ${i+1}`,value:s.color,onChange:a=>n(i,{color:a})}),r.jsx("button",{type:"button",className:"small","aria-label":`Remove line ${i+1}`,onClick:()=>e(t.filter((a,o)=>o!==i)),children:"×"})]},i)),t.length<4&&r.jsx("button",{type:"button",className:"small",onClick:()=>{var s;return e([...t,{color:"#1e88e5ff",samples:((s=t[0])==null?void 0:s.samples)??61}])},children:"Add a line"})]})},ht=({p:t,value:e,onChange:n,assets:s=[],controls:i=[],check:a,unset:o})=>{const d=T.useId();let l;const p=["paint","color","lines","graph_lines"].includes(t.k)||t.k==="text"&&t.multi;switch(t.k){case"int":l=r.jsx(Qe,{id:d,value:e,p:t,onChange:n});break;case"bool":l=r.jsx("input",{id:d,type:"checkbox",checked:e,onChange:h=>n(h.target.checked)});break;case"text":l=r.jsx("textarea",{id:d,rows:Math.min(4,e.split(`
`).length),value:e,onChange:h=>n(h.target.value)});break;case"lines":l=r.jsx("textarea",{id:d,rows:Math.min(8,e.split(`
`).length+1),value:e,placeholder:"One on each line",onChange:h=>n(h.target.value)});break;case"enum":l=t.n==="text_justify"?r.jsx("span",{className:"justify",role:"radiogroup","aria-label":t.label,children:t.options.map(([h],c)=>r.jsx("button",{type:"button",role:"radio","aria-checked":c===e,"aria-label":h,title:h,onClick:()=>n(c)},c))}):r.jsx("select",{id:d,value:e,onChange:h=>n(Number(h.target.value)),children:t.options.map(([h],c)=>r.jsx("option",{value:c,children:h},c))});break;case"ints":l=r.jsx("span",{className:"parts",children:t.parts.map((h,c)=>r.jsxs("label",{children:[r.jsx("span",{children:h}),r.jsx(Qe,{value:e[c],p:{min:t.min??-32768,max:t.max??32767},onChange:_=>n(e.map((f,x)=>x===c?_:f))})]},h))});break;case"bools":l=r.jsx("span",{className:"parts",children:t.parts.map((h,c)=>r.jsxs("label",{className:"tick",children:[r.jsx("input",{type:"checkbox",checked:e[c],onChange:_=>n(e.map((f,x)=>x===c?_.target.checked:f))}),h]},h))});break;case"character":l=r.jsx("input",{id:d,type:"text",value:e,autoComplete:"off",onChange:h=>n([...h.target.value].at(-1)??"")});break;case"group":l=r.jsx(at,{id:d,value:e,check:a,onChange:n});break;case"control":l=r.jsxs("select",{id:d,value:e,onChange:h=>n(Number(h.target.value)),children:[r.jsx("option",{value:"0",children:t.zero}),i.map(h=>r.jsx("option",{value:h.id,children:h.name},h.id))]});break;case"font":case"icon":case"image":{const h=s.filter(c=>c.kind===t.k);l=r.jsxs("select",{id:d,value:e,onChange:c=>n(Number(c.target.value)),children:[r.jsx("option",{value:"0",children:h.length?"None":"None (add one under Assets)"}),h.map(c=>r.jsxs("option",{value:c.id,children:[c.name,t.k==="icon"?"":Gs(c)?" (vector)":" (raster)"]},c.id))]});break}case"color":l=e===null?r.jsx("button",{type:"button",className:"small",onClick:()=>n("#808080ff"),children:"Set a color"}):r.jsxs(r.Fragment,{children:[r.jsx(At,{label:t.label,value:e,onChange:n}),o!==null&&r.jsx("button",{type:"button",className:"small",onClick:()=>n(null),children:"Reset"})]});break;case"paint":l=r.jsx(ra,{label:t.label,value:e,onChange:n,unset:o});break;case"graph_lines":l=r.jsx(oa,{value:e,onChange:n});break;default:l=null}return r.jsxs("div",{className:p?"field wide":"field",children:[r.jsx("label",{htmlFor:d,children:t.label}),r.jsxs("div",{children:[l,t.zero&&t.k!=="control"&&e===0&&r.jsxs("span",{className:"hint",children:["0: ",t.zero]}),t.hint&&r.jsx("span",{className:"hint",children:t.hint})]})]})},la=({asset:t})=>{const[e,n]=T.useState();return T.useEffect(()=>{if(t.format!=="ttf")return;const s=be.bytes(t.id),i=`designer_font_${t.id}`;if(!s)return;const a=new FontFace(i,s.slice().buffer);let o=!1;return a.load().then(()=>{o||(document.fonts.add(a),n(i))},()=>{}),()=>{o=!0,document.fonts.delete(a)}},[t.id,t.format]),r.jsx("span",{className:"preview fontPreview",style:{fontFamily:e},children:e?"Aa":t.format.toUpperCase()})},ca=({asset:t})=>{if(t.kind==="font")return r.jsx(la,{asset:t});const e=t.format==="tvg"?void 0:be.url(t);return r.jsx("span",{className:"preview",children:e?r.jsx("img",{src:e,alt:"",draggable:!1}):"TVG"})},os=t=>t<1024?`${t} bytes`:`${(t/1024).toFixed(t<10240?1:0)} KB`;let Hs;const da=()=>Hs??(Hs=fetch("/uix_web/icons/icons.json").then(t=>{if(!t.ok)throw new Error;return t.json()}).then(t=>Object.entries(t).flatMap(([e,n])=>Object.entries(n.svg).map(([s,i])=>{var a,o;return{name:s==="solid"?e:`${e}_${s}`,label:n.label,words:`${e} ${n.label} ${((o=(a=n.search)==null?void 0:a.terms)==null?void 0:o.join(" "))??""}`.toLowerCase(),width:i.width,height:i.height,svg:i.raw.replace("<svg ",`<svg width="${i.width}" height="${i.height}" `)}})))),ha=({onPick:t,onClose:e})=>{const n=T.useRef(null),[s,i]=T.useState(),[a,o]=T.useState(!1),[d,l]=T.useState("");T.useEffect(()=>{n.current.showModal(),da().then(i,()=>{Hs=void 0,o(!0)})},[]);const p=T.useMemo(()=>{const h=d.trim().toLowerCase();return(s??[]).filter(c=>c.words.includes(h))},[s,d]);return r.jsxs("dialog",{ref:n,className:"iconPicker",onClose:e,children:[r.jsx("h2",{children:"Add an icon"}),r.jsx("input",{type:"text","aria-label":"Find an icon",placeholder:"Find: bell, arrow, wifi…",value:d,onChange:h=>l(h.target.value),autoFocus:!0}),a?r.jsx("p",{className:"error",children:"The icons couldn't be loaded"}):s?r.jsx("p",{className:"hint",children:p.length===0?"There are none like that":p.length>240?`The first 240 of ${p.length}`:`${p.length} icons`}):r.jsx("p",{className:"hint",children:"Loading…"}),r.jsx("div",{className:"icons",children:p.slice(0,240).map(h=>r.jsx("button",{type:"button",title:h.label,onClick:()=>{t(h),n.current.close()},children:r.jsx("img",{alt:h.label,src:`data:image/svg+xml,${encodeURIComponent(h.svg)}`})},h.name))}),r.jsx("button",{type:"button",onClick:()=>n.current.close(),children:"Close"})]})},ua=({project:t,change:e,onFiles:n,addIcon:s,makeIcon:i,remove:a,errors:o})=>{const d=T.useRef(null),[l,p]=T.useState(!1),h=(c,_,f)=>e(x=>({...x,assets:x.assets.map(m=>m.id===c?{...m,..._}:m)}),f&&`asset${c}${f}`);return r.jsxs("div",{className:"assets",children:[r.jsxs("div",{className:"row",children:[r.jsx("button",{type:"button",className:"small",onClick:()=>d.current.click(),children:"Add files"}),r.jsx("button",{type:"button",className:"small",onClick:()=>p(!0),children:"Add an icon"}),r.jsx("input",{ref:d,type:"file",multiple:!0,hidden:!0,accept:Vi,onChange:c=>{n([...c.target.files]),c.target.value=""}}),r.jsx("span",{className:"hint",children:"Or drop them anywhere here: TTF, OTF, VLW, FON, PNG, JPEG, SVG, TVG. Drag one onto the screen to use it."})]}),r.jsx("ul",{children:t.assets.map(c=>{var _;return r.jsxs("li",{draggable:!0,onDragStart:f=>{var x,m;if((m=(x=f.target).closest)!=null&&m.call(x,"input"))return f.preventDefault();f.dataTransfer.setData("application/x-uix-asset",String(c.id)),f.dataTransfer.effectAllowed="copy"},children:[r.jsx(ca,{asset:c}),r.jsxs("div",{children:[r.jsx(at,{label:"Name",value:c.name,check:f=>Nt(t,f,c.id),onChange:f=>h(c.id,{name:f})}),r.jsx("span",{className:"hint",children:c.kind==="icon"?`icon, ${bn(c).width} × ${c.height}, ${os(Math.ceil(bn(c).width*c.height*c.bits/8))}`:`${Ki(c)}, ${c.width?`${c.width} × ${c.height}, `:""}${os(((_=be.bytes(c.id))==null?void 0:_.length)??0)}`}),c.kind==="icon"&&r.jsxs("span",{className:"row",children:[r.jsxs("label",{className:"inline",children:["Height ",r.jsx(Qe,{value:c.height,p:{min:1,max:512},onChange:f=>h(c.id,{height:f},"h")})]}),r.jsxs("label",{className:"inline",children:["Bits ",r.jsx("select",{value:c.bits,onChange:f=>h(c.id,{bits:Number(f.target.value)}),children:[1,2,4,8].map(f=>r.jsx("option",{children:f},f))})]})]}),o[c.id]&&r.jsxs("span",{className:"error",children:["gfx can't read it (error ",o[c.id],")"]}),r.jsxs("span",{className:"row",children:[ea(c)&&r.jsx("button",{type:"button",className:"small",onClick:()=>i(c),children:"Make an icon of it"}),r.jsx("button",{type:"button",className:"small",onClick:()=>a(c),children:"Remove"})]})]})]},c.id)})}),l&&r.jsx(ha,{onPick:s,onClose:()=>p(!1)})]})};var Se=Uint8Array,Me=Uint16Array,An=Int32Array,Ln=new Se([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),On=new Se([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),ls=new Se([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Ws=function(t,e){for(var n=new Me(31),s=0;s<31;++s)n[s]=e+=1<<t[s-1];for(var i=new An(n[30]),s=1;s<30;++s)for(var a=n[s];a<n[s+1];++a)i[a]=a-n[s]<<5|s;return{b:n,r:i}},Xs=Ws(Ln,2),pa=Xs.b,vn=Xs.r;pa[28]=258,vn[258]=28;var fa=Ws(On,0),cs=fa.r,kn=new Me(32768);for(var ie=0;ie<32768;++ie){var qe=(ie&43690)>>1|(ie&21845)<<1;qe=(qe&52428)>>2|(qe&13107)<<2,qe=(qe&61680)>>4|(qe&3855)<<4,kn[ie]=((qe&65280)>>8|(qe&255)<<8)>>1}var It=function(t,e,n){for(var s=t.length,i=0,a=new Me(e);i<s;++i)t[i]&&++a[t[i]-1];var o=new Me(e);for(i=1;i<e;++i)o[i]=o[i-1]+a[i-1]<<1;var d;if(n){d=new Me(1<<e);var l=15-e;for(i=0;i<s;++i)if(t[i])for(var p=i<<4|t[i],h=e-t[i],c=o[t[i]-1]++<<h,_=c|(1<<h)-1;c<=_;++c)d[kn[c]>>l]=p}else for(d=new Me(s),i=0;i<s;++i)t[i]&&(d[i]=kn[o[t[i]-1]++]>>15-t[i]);return d},it=new Se(288);for(var ie=0;ie<144;++ie)it[ie]=8;for(var ie=144;ie<256;++ie)it[ie]=9;for(var ie=256;ie<280;++ie)it[ie]=7;for(var ie=280;ie<288;++ie)it[ie]=8;var qt=new Se(32);for(var ie=0;ie<32;++ie)qt[ie]=5;var _a=It(it,9,0),ma=It(qt,5,0),Vs=function(t){return(t+7)/8|0},Ks=function(t,e,n){return(n==null||n>t.length)&&(n=t.length),new Se(t.subarray(e,n))},xa=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],ft=function(t,e,n){var s=new Error(e||xa[t]);if(s.code=t,Error.captureStackTrace&&Error.captureStackTrace(s,ft),!n)throw s;return s},We=function(t,e,n){n<<=e&7;var s=e/8|0;t[s]|=n,t[s+1]|=n>>8},$t=function(t,e,n){n<<=e&7;var s=e/8|0;t[s]|=n,t[s+1]|=n>>8,t[s+2]|=n>>16},hn=function(t,e){for(var n=[],s=0;s<t.length;++s)t[s]&&n.push({s,f:t[s]});var i=n.length,a=n.slice();if(i<=1){var o=i&&n[0].s,d=new Se(o+1);return d[o]=1,{t:d,l:1}}n.sort(function(B,j){return B.f-j.f}),n.push({s:-1,f:25001});var l=n[0],p=n[1],h=0,c=1,_=2;for(n[0]={s:-1,f:l.f+p.f,l,r:p};c!=i-1;)l=n[n[h].f<n[_].f?h++:_++],p=n[h!=c&&n[h].f<n[_].f?h++:_++],n[c++]={s:-1,f:l.f+p.f,l,r:p};for(var f=a[0].s,s=1;s<i;++s)a[s].s>f&&(f=a[s].s);var x=new Me(f+1),m=$n(n[c-1],x,0);if(m>e){var s=0,g=0,$=m-e,N=1<<$;for(a.sort(function(j,M){return x[M.s]-x[j.s]||j.f-M.f});s<i;++s){var E=a[s].s;if(x[E]>e)g+=N-(1<<m-x[E]),x[E]=e;else break}for(g>>=$;g>0;){var v=a[s].s;x[v]<e?g-=1<<e-x[v]++-1:++s}for(;s>=0&&g;--s){var C=a[s].s;x[C]==e&&(--x[C],++g)}m=e}return{t:new Se(x),l:m}},$n=function(t,e,n){return t.s==-1?Math.max($n(t.l,e,n+1),$n(t.r,e,n+1)):e[t.s]=n},ds=function(t){for(var e=t.length;e&&!t[--e];);for(var n=new Me(++e),s=0,i=t[0],a=1,o=function(l){n[s++]=l},d=1;d<=e;++d)if(t[d]==i&&d!=e)++a;else{if(!i&&a>2){for(;a>138;a-=138)o(32754);a>2&&(o(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(o(i),--a;a>6;a-=6)o(8304);a>2&&(o(a-3<<5|8208),a=0)}for(;a--;)o(i);a=1,i=t[d]}return{c:n.subarray(0,s),n:e}},Tt=function(t,e){for(var n=0,s=0;s<e.length;++s)n+=t[s]*e[s];return n},Ys=function(t,e,n){var s=n.length,i=Vs(e+2);t[i]=s,t[i+1]=s>>8,t[i+2]=t[i]^255,t[i+3]=t[i+1]^255;for(var a=0;a<s;++a)t[i+a+4]=n[a];return(i+4+s)*8},hs=function(t,e,n,s,i,a,o,d,l,p,h){We(e,h++,n),++i[256];for(var c=hn(i,15),_=c.t,f=c.l,x=hn(a,15),m=x.t,g=x.l,$=ds(_),N=$.c,E=$.n,v=ds(m),C=v.c,B=v.n,j=new Me(19),M=0;M<N.length;++M)++j[N[M]&31];for(var M=0;M<C.length;++M)++j[C[M]&31];for(var q=hn(j,7),R=q.t,L=q.l,ge=19;ge>4&&!R[ls[ge-1]];--ge);var we=p+5<<3,de=Tt(i,it)+Tt(a,qt)+o,V=Tt(i,_)+Tt(a,m)+o+14+3*ge+Tt(j,R)+2*j[16]+3*j[17]+7*j[18];if(l>=0&&we<=de&&we<=V)return Ys(e,h,t.subarray(l,l+p));var ae,se,Ce,Le;if(We(e,h,1+(V<de)),h+=2,V<de){ae=It(_,f,0),se=_,Ce=It(m,g,0),Le=m;var Ne=It(R,L,0);We(e,h,E-257),We(e,h+5,B-1),We(e,h+10,ge-4),h+=14;for(var M=0;M<ge;++M)We(e,h+3*M,R[ls[M]]);h+=3*ge;for(var ye=[N,C],he=0;he<2;++he)for(var ve=ye[he],M=0;M<ve.length;++M){var re=ve[M]&31;We(e,h,Ne[re]),h+=R[re],re>15&&(We(e,h,ve[M]>>5&127),h+=ve[M]>>12)}}else ae=_a,se=it,Ce=ma,Le=qt;for(var M=0;M<d;++M){var H=s[M];if(H>255){var re=H>>18&31;$t(e,h,ae[re+257]),h+=se[re+257],re>7&&(We(e,h,H>>23&31),h+=Ln[re]);var _e=H&31;$t(e,h,Ce[_e]),h+=Le[_e],_e>3&&($t(e,h,H>>5&8191),h+=On[_e])}else $t(e,h,ae[H]),h+=se[H]}return $t(e,h,ae[256]),h+se[256]},ga=new An([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),ya=new Se(0),ba=function(t,e,n,s,i,a){var o=a.z==null?t.length:a.z,d=new Se(s+o+5*(1+Math.ceil(o/7e3))+i),l=d.subarray(s,d.length-i),p=a.l,h=(a.r||0)&7,c=a.w||0;if(e){h&&(l[0]=a.r>>3);for(var _=ga[e-1],f=_>>13,x=_&8191,m=(1<<n)-1,g=a.p||new Me(32768),$=a.h||new Me(m+1),N=Math.ceil(n/3),E=2*N,v=function(Ie){return(t[Ie]^t[Ie+1]<<N^t[Ie+2]<<E)&m},C=new An(25e3),B=new Me(288),j=new Me(32),M=0,q=0,R=a.i||0,L=0,ge=c;R+2<o;++R){var we=v(R),de=R&32767,V=$[we];if(g[de]=V,$[we]=de,c<=R){var ae=o-R;if((M>7e3||L>24576)&&(ae>423||!p)){h=hs(t,l,0,C,B,j,q,L,ge,R-ge,h),L=M=q=0,ge=R;for(var se=0;se<286;++se)B[se]=0;for(var se=0;se<30;++se)j[se]=0}var Ce=2,Le=0,Ne=x,ye=de-V&32767;if(ae>2&&we==v(R-ye))for(var he=Math.min(f,ae)-1,ve=Math.min(32767,R),re=Math.min(258,ae);ye<=ve&&--Ne&&de!=V;){if(t[R+Ce]==t[R+Ce-ye]){for(var H=0;H<re&&t[R+H]==t[R+H-ye];++H);if(H>Ce){if(Ce=H,Le=ye,H>he)break;for(var _e=Math.min(ye,H-2),ue=0,se=0;se<_e;++se){var oe=R-ye+se&32767,pe=g[oe],je=oe-pe&32767;je>ue&&(ue=je,V=oe)}}}de=V,V=g[de],ye+=de-V&32767}if(Le){C[L++]=268435456|vn[Ce]<<18|cs[Le];var ze=vn[Ce]&31,De=cs[Le]&31;q+=Ln[ze]+On[De],++B[257+ze],++j[De],c=R+Ce,++M}else C[L++]=t[R],++B[t[R]]}}for(R=Math.max(R,c);R<o;++R)C[L++]=t[R],++B[t[R]];h=hs(t,l,p,C,B,j,q,L,ge,R-ge,h),p||(a.r=h&7|l[h/8|0]<<3,h-=7,a.h=$,a.p=g,a.i=R)}else{for(var xt=Math.max(o,c+p),R=c;R<xt;R+=65535){var ke=R+65535;ke>=o&&(l[h/8|0]=p,ke=o),h=Ys(l,h+1,t.subarray(R,ke))}a.i=o}return Ks(d,0,s+Vs(h)+i)},wa=function(){for(var t=new Int32Array(256),e=0;e<256;++e){for(var n=e,s=9;--s;)n=(n&1&&-306674912)^n>>>1;t[e]=n}return t}(),va=function(){var t=-1;return{p:function(e){for(var n=t,s=0;s<e.length;++s)n=wa[n&255^e[s]]^n>>>8;t=n},d:function(){return~t}}},ka=function(t,e,n,s,i){if(!i&&(i={l:1},e.dictionary)){var a=e.dictionary.subarray(-32768),o=new Se(a.length+t.length);o.set(a),o.set(t,a.length),t=o,i.w=a.length}return ba(t,e.level==null?6:e.level,e.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(t.length)))*1.5):20:12+e.mem,n,s,i)},Mn=function(t,e){var n={};for(var s in t)n[s]=t[s];for(var s in e)n[s]=e[s];return n},xe=function(t,e,n){for(;n;++e)t[e]=n,n>>>=8},Je=function(t,e,n){for(;n;++e)n-=t[e]=n%256,n/=256};function $a(t,e){return ka(t,e||{},0,0)}var Zs=function(t,e,n,s){for(var i in t){var a=t[i],o=e+i,d=s;Array.isArray(a)&&(d=Mn(s,a[1]),a=a[0]),ArrayBuffer.isView(a)?n[o]=[a,d]:(n[o+="/"]=[new Se(0),d],Zs(a,o,n,s))}},us=typeof TextEncoder<"u"&&new TextEncoder,Ta=typeof TextDecoder<"u"&&new TextDecoder,Sa=0;try{Ta.decode(ya,{stream:!0}),Sa=1}catch{}function Jt(t,e){var n;if(us)return us.encode(t);for(var s=t.length,i=new Se(t.length+(t.length>>1)),a=0,o=function(p){i[a++]=p},n=0;n<s;++n){if(a+5>i.length){var d=new Se(a+8+(s-n<<1));d.set(i),i=d}var l=t.charCodeAt(n);l<128||e?o(l):l<2048?(o(192|l>>6),o(128|l&63)):l>55295&&l<57344?(l=65536+((l&1023)<<10)|t.charCodeAt(++n)&1023,o(240|l>>18),o(128|l>>12&63),o(128|l>>6&63),o(128|l&63)):(o(224|l>>12),o(128|l>>6&63),o(128|l&63))}return Ks(i,0,a)}var qs=function(t){var e=0;if(t)for(var n in t){var s=t[n].length;e+=s+4}return e>65535&&ft(9),e},Tn=function(t,e,n){return Math.max(t,e,n)>4294967295?n<0?20:28:0},ps=function(t,e,n,s,i,a,o,d){var l=s.length,p=d&&d.length,h=n.extra,c=n.size;h&&h[1]&&ft(9),xe(t,e,o>=0?33639248:67324752),e+=4,o>=0&&(t[e++]=20,t[e++]=n.os),t[e]=20,e+=2,t[e++]=n.flag<<1|(a<0&&8),t[e++]=i&&8,t[e++]=n.compression,t[e++]=n.compression>>8;var _=new Date(n.mtime==null?Date.now():n.mtime),f=_.getFullYear()-1980;if((f<0||f>119)&&ft(10),xe(t,e,f<<25|_.getMonth()+1<<21|_.getDate()<<16|_.getHours()<<11|_.getMinutes()<<5|_.getSeconds()>>1),e+=4,a>=0){var x=Tn(c,a,o);if(x){var m=new Se(x-4);h=Mn(h||{},{1:m}),Je(m,0,c),Je(m,8,a),o>=0&&(Je(m,16,o),o=4294967295),c=a=4294967295}xe(t,e,n.crc),xe(t,e+4,a),xe(t,e+8,c)}xe(t,e+12,l),xe(t,e+14,qs(h)),e+=16,o>=0&&(xe(t,e,p),xe(t,e+6,n.attrs),xe(t,e+10,o),e+=14),t.set(s,e),e+=l;for(var g in h){var $=h[g],N=$.length;xe(t,e,+g),xe(t,e+2,N),t.set($,e+4),e+=4+N}return p&&(t.set(d,e),e+=p),e},Ca=function(t,e){return t>65535||e>4294967295?98:22},Ia=function(t,e,n,s,i,a){(s>65535||a>4294967295)&&(xe(t,e,101075792),t[e+4]=44,t[e+12]=t[e+14]=45,Je(t,e+24,s),Je(t,e+32,s),Je(t,e+40,i),Je(t,e+48,a),xe(t,e+56,117853008),Je(t,e+64,e+n),t[e+72]=1,s=65535,i=a=4294967295,e+=76),xe(t,e,101010256),xe(t,e+8,s),xe(t,e+10,s),xe(t,e+12,i),xe(t,e+16,a)};function Ea(t,e){e||(e={});var n=Object.create(null),s=[];Zs(t,"",n,e);var i=0,a=0;for(var o in n){var d=n[o],l=d[0],p=d[1],h=p.level==0?0:8,c=Jt(o),_=c.length,f=p.comment,x=f&&Jt(f),m=x?x.length:0,g=qs(p.extra);_>65535&&ft(11),m>65535&&ft(15);var $=h?$a(l,p):l,N=$.length,E=va();E.p(l),s.push(Mn(p,{size:l.length,crc:E.d(),c:$,f:c,m:x,u:_!=o.length||x&&f.length!=m,o:i,compression:h}));var v=30+_+g+Tn(l.length,N,-1)+N;a+=v+46+_+g+Tn(l.length,N,i)+m,i+=v}for(var C=new Se(a+Ca(s.length,i)),B=i,j=a-i,M=0;M<s.length;++M){var c=s[M];C.set(c.c,ps(C,c.o,c,c.f,c.u,c.c.length,-1)),i=ps(C,i,c,c.f,c.u,c.c.length,c.o,c.m)}return Ia(C,i,0,s.length,j,B),C}const et=`// Generated by the UIX designer: https://codewitch-honey-crisis.github.io/uix_web/designer/
`,Vt=`${et}// It's written again each time, so don't change it here.
`,Na=`// This file is yours. The designer makes it to begin with, and you keep your own when you generate again.
`,st=t=>{let e="";for(const n of new TextEncoder().encode(t))n===10?e+="\\n":n===34||n===92?e+=`\\${String.fromCharCode(n)}`:n===63?e+="\\?":n<32||n>126?e+=`\\${n.toString(8).padStart(3,"0")}`:e+=String.fromCharCode(n);return`"${e}"`},Lt=t=>`uix::uix_pixel(${Pt(t).join(", ")})`,Js=(t,e)=>JSON.stringify(t)===JSON.stringify(e),ut={paint:{name:"on_paint_callback",given:"surface_type& destination, const uix::paint_context& context",pass:"destination, context",unused:"(void)destination, (void)context;"},input:{name:"on_input_callback",given:"const uint8_t* data, size_t size",pass:"data, size",unused:"(void)data, (void)size;"}},Rn=t=>t.replace(/\n$/,"").split(`
`),ja=t=>{const e=new Map,n=new Set,s=[];Ae(t,i=>{for(const o of F(i).props)["font","icon","image"].includes(o.k)&&J(i,o.n)&&n.add(J(i,o.n));const a=F(i);for(const[o,d]of Object.entries(i.events)){if(!d.handler)continue;const l=ut[o]?o:"event",p=e.get(d.handler);p&&p.kind!==l?s.push(`${d.handler}() is used for things that are given different arguments`):p?p.from.push(`${i.name}: ${o}`):e.set(d.handler,{kind:l,from:[`${i.name}: ${o}`]})}a.needsFont&&!J(i,"font")?s.push(`${i.name} has no font, so what's written on it won't show`):(J(i,"text")||J(i,"hint"))&&a.props.some(o=>o.n==="font")&&!J(i,"font")&&s.push(`${i.name} has text and no font, so the text won't show`),i.type==="label"&&J(i,"autosize")&&!J(i,"font_size")&&s.push(`${i.name} is sized to its text, so it needs a font size`)}),Ae(t,i=>{const a=F(i);if(a.pages&&(i.children.length?J(i,"page")>=i.children.length&&s.push(`${i.name} begins with a page that it doesn't have`):s.push(`${i.name} has no pages`)),i.type==="tile_view"){const o=new Map;for(const d of i.children){const l=String(J(d,"place"));o.has(l)&&s.push(`${d.name} and ${o.get(l)} are in the same place on ${i.name}'s grid`),o.set(l,d.name)}}for(const o of a.props)o.most&&J(i,o.n)&&Rn(J(i,o.n)).length>o.most&&s.push(`${i.name} has more than ${o.most} ${o.label.toLowerCase()}. Only the first ${o.most} are used`);i.type==="message_box"&&!J(i,"buttons")&&!J(i,"escapes")&&s.push(`${i.name} has no buttons and escape doesn't close it, so only your code can`),i.type==="radio_button"&&!i.props.group&&s.push(`${i.name} isn't in a group, so choosing it doesn't clear any others`)});for(const[i,a]of nn(t))e.has(i)&&s.push(`${i} is a radio group and a handler. One of them needs another name`),a.filter(o=>o.props.value).length>1&&s.push(`${i} has more than one button that's chosen. Only the last will be`);return Ae(t,i=>{e.has(i.name)&&s.push(`${i.name} is a control and a handler. One of them needs another name`)}),{handlers:e,used:n,problems:s}},Pa=t=>{const{display:e}=t,n=_t(e),s=e.custom.on;let i=`${Vt}//
// What kind of display the screens are for.
#ifndef UI_TYPES_HPP
#define UI_TYPES_HPP
#include <gfx.hpp>
#include <uix.hpp>
`;s&&e.custom.include.trim()&&(i+=`#include "${e.custom.include.trim()}"
`),i+=`
namespace ui {
/// The display's size in pixels
constexpr uint16_t width = ${e.width}, height = ${e.height};
/// One of its pixels
`,i+=`using pixel_type = ${s?e.custom.pixel.trim():n.cpp.replace("$e",e.endian)};
`;let a="nullptr";if(s&&e.custom.palette.trim())i+=`/// The colors that its pixels stand for
using palette_type = ${e.custom.palette.trim()};
inline const palette_type palette${e.custom.instance.trim()?` = ${e.custom.instance.trim()}`:"{}"};
`,a="&palette";else if(!s&&n.colors){const o=In(e);i+=`/// The colors that its pixels stand for
using palette_type = gfx::const_palette<pixel_type, gfx::rgb_pixel<24>>;
`,i+=`inline constexpr gfx::rgb_pixel<24> palette_colors[${o.length}] = {
${o.map(d=>`    gfx::rgb_pixel<24>(${Pt(d).slice(0,3).join(", ")})`).join(`,
`)}};
`,i+=`inline constexpr palette_type palette(palette_colors);
`,a="&palette"}else i+=`/// It has no palette
using palette_type = gfx::palette_none<pixel_type>;
`;return i+=`using display_type = uix::display<pixel_type, palette_type>;
using surface_type = display_type::surface_type;
`,i+=`/// What a display_type is given for its palette
inline const palette_type* display_palette() { return ${a}; }
`,`${i}}  // namespace ui
#endif
`};class Aa{constructor(){wt(this,"text","")}paint(e,n){if(!Et(n))return n===null?"uix::uix_paint()":Lt(n);const s=`${e.replace(/[^A-Za-z0-9]/g,"_")}_stops`;return this.text+=`constexpr uix::uix_stop ${s}[] = {${n.stops.map(i=>`{${i.at===0?"0":i.at===100?"1":`${i.at/100}f`}, ${Lt(i.color)}}`).join(", ")}};
`,`{${s}, uix::gradient_fit::${n.fit}}`}}const La=(t,e)=>{var a;let n="";const s=[];for(const o of Ct){const d=ct.map(l=>{var p;return(p=t.states[l])==null?void 0:p[o.n]});d.every(l=>l!==void 0&&Js(l,d[0]))&&s.push(o.n)}const i=(o,d,l,p)=>{const h=d.k==="paint"?e.paint(`${t.name}_${p}_${d.n}`,l):d.k==="color"?Lt(l):d.k==="ints"?`uix::coord_point(${l.join(", ")})`:String(l);return`${o}${d.n} = ${h};
`};if(s.length){n+=`    for (uix::control_style* style : {${ct.map(o=>`&${t.name}.${o}`).join(", ")}}) {
`;for(const o of Ct)s.includes(o.n)&&(n+=`        ${i("style->",o,t.states.normal[o.n],"all")}`);n+=`    }
`}for(const o of ct)for(const d of Ct){const l=(a=t.states[o])==null?void 0:a[d.n];l!==void 0&&!s.includes(d.n)&&(n+=`    ${i(`${t.name}.${o}.`,d,l,o)}`)}return n},Oa={"text_box.buffer":({n:t,v:e,data:n})=>e?(n.text+=`char ${t}_buffer[${e}];
`,[`${t}.buffer(${t}_buffer);`]):[],"text_box.text":({n:t,v:e})=>e?[`(void)${t}.text(${st(e)});`]:[],"text_box.password":({n:t,v:e})=>{if(!e)return[];const n=e.codePointAt(0);return[`${t}.password(${n>32&&n<127?`'${e==="'"||e==="\\"?"\\":""}${e}'`:`0x${n.toString(16)}`});`]},"keyboard.gap":({n:t,v:e,get:n,data:s})=>{const i=n("margins");return e===4&&i.every(a=>a===4)?[]:(s.text+=`uix::qwerty_layout ${t}_layout;
`,[`${t}_layout.gap = ${e};`,`${t}_layout.margins = uix::smargins16(${i.join(", ")});`,`${t}.layout(${t}_layout);`])},"keyboard.first_page":({n:t,v:e})=>e?[`${t}.state({${e}, uix::keyboard_shift::off, 0});`]:[],"keyboard.target":({n:t,v:e,project:n})=>{var i;const s=e&&((i=U(n,e))==null?void 0:i.node);return s?[`${t}.target(&${s.name});`]:[]},"console.cursor_style":({n:t,v:e,get:n,p:s})=>e||!n("cursor_blinks")?[`${t}.cursor_style(${s.type}::${s.options[e][1]}${n("cursor_blinks")?"":", false"});`]:[],"console.text":({n:t,v:e})=>e?[`(void)${t}.write(${st(bs(e))});`]:[],"message_box.buttons":({n:t,v:e,p:n,data:s})=>e?(s.text+=`constexpr const char* const ${t}_buttons[] = {${Rn(e).slice(0,n.most).map(st).join(", ")}};
`,[`${t}.buttons(${t}_buttons);`]):[],"radio_button.value":({n:t,v:e,get:n})=>e&&!n("group")?[`${t}.value(true);`]:[]},Ma=(t,e,n,s,i)=>{var x;const a=e.name,o=F(e),d=[],l=m=>J(e,m),p=m=>{var g;return`::${(g=t.assets.find($=>$.id===m))==null?void 0:g.name}`};if(!n&&!Pe(e)){const m=e.bounds;d.push(`${a}.bounds(uix::srect16(${m.x}, ${m.y}, ${m.x+m.w-1}, ${m.y+m.h-1}));`)}if(e.theme){const m=t.themes.find(g=>g.id===e.theme);(e.theme<0||m)&&d.push(`${a}.theme(&${e.theme===-1?"uix::default_theme":e.theme===-2?"uix::light_theme":m.name});`)}for(const m of o.props){const g=l(m.n),$=`${a}${m.list&&e.type==="drop_down"?".items()":""}.${m.cpp??m.n}`,N=Oa[`${e.type}.${m.n}`];if(N){d.push(...N({n:a,v:g,p:m,get:l,data:i,project:t}));continue}if(m.part||(m.auto?e.props[m.n]===void 0:Js(g,m.d)))continue;const E=v=>d.push(`${$}(${v});`);switch(m.k){case"int":E(g);break;case"bool":m.cache?d.push(`${a}.cache_allocator(&alloc);`):E(g);break;case"enum":E(`${m.type}::${m.options[g][1]}`);break;case"ints":E(m.n==="margins"?`uix::smargins16(${g.join(", ")})`:g.join(", "));break;case"bools":E(g.join(", "));break;case"text":if(m.checked){const v=o.props.find(C=>C.n===m.checked);d.push(`(void)${$}(${st(g)}, ${v.type}::${v.options[l(m.checked)][1]});`)}else E(st(g));break;case"lines":{i.text+=`constexpr const char* const ${a}_rows[] = {${Rn(g).map(st).join(", ")}};
`,E(`${a}_rows`);break}case"font":E(p(g));break;case"image":E(`&${p(g)}`);break;case"icon":E(e.type==="icon_box"?p(g):`${p(g)}, uix::icon_side::${["left","right","top","bottom"][l("icon_side")]}, ${l("icon_gap")}`);break;case"color":E(Lt(g));break;case"paint":E(s.paint(`${a}_${m.n}`,g));break;case"graph_lines":g.length&&d.push(`${a}.lines({${g.map((v,C)=>`&${a}_line${C+1}`).join(", ")}});`);break}}!e.visible&&!Pe(e)&&d.push(`${a}.visible(false);`),e.enabled||d.push(`${a}.enabled(false);`);const h=e.children.filter(m=>!F(m).over);h.length&&d.push(`${a}.${o.pages==="tab_page"?"pages":o.pages?"tiles":"controls"}({${h.map(m=>`&${m.name}`).join(", ")}});`);const c=o.pages&&l("page");c&&h[c]&&d.push(o.pages==="tab_page"?`${a}.selected(${c}, false);`:`${a}.current(${h[c].name}, false);`);for(const[m,g]of Object.entries(ut))(x=e.events[m])!=null&&x.handler&&d.push(`${a}.${g.name}([](${g.given}, void*) { ${e.events[m].handler}(${g.pass}); });`);const _=m=>{var g;return m.open?(g=U(t,m.open))==null?void 0:g.node:void 0},f=Object.entries(e.events).filter(([m,g])=>!ut[m]&&(g.handler||g.screen||_(g)));if(f.length){d.push(`${a}.on_event_callback([](const uix::event& e, uix::control_base&, void*) {`,"    switch (e.type) {");for(const[m,g]of f){const $=t.screens.find(N=>N.id===g.screen);d.push(`        case uix::event_type::${m}:`),g.handler&&d.push(`            ${g.handler}(e);`),$&&d.push(`            show(${$.name});`),_(g)&&d.push(`            if (showing_on != nullptr) (void)${_(g).name}.open(*showing_on);`),d.push("            return true;")}d.push("        default:","            return false;","    }","});")}return d.map(m=>`    ${m}
`).join("")},Ra=[24,16,8,4],Qs=t=>`uix::${t.type}<surface_type${t.type==="console"&&J(t,"depth")?`, ${Ra[J(t,"depth")]}`:""}>`,Da=t=>`${Qs(t)} ${t.name}${t.type==="tab_page"?`(${st(J(t,"title"))})`:""};
`,Ua=(t,{handlers:e,used:n})=>{var m;const s=new Aa,i={text:""},a=[];Ae(t,(g,$)=>a.push({node:g,isScreen:!$}));const o=t.themes.map(g=>La(g,s)||""),d=t.screens.map(g=>{const $=[],N=E=>{E.children.forEach(N);const v=Ma(t,E,E===g,s,i);v&&$.push(v)};return N(g),{screen:g,text:$.join(`
`)}}),l=[...nn(t)],p=a.map(g=>g.node).filter(g=>g.type==="graph"),h=g=>p.flatMap($=>J($,"lines").map((N,E)=>g($,N,E))).join("");let c=`${Vt}//
// The screens, and what's on them. Call ui::initialize() before you use any of it.
#ifndef UI_HPP
#define UI_HPP
#include "ui_types.hpp"

namespace ui {
`;c+=`/// Sets up every screen, and shows the first one, ${t.screens[0].name}
/// @param display the display. It has to have its buffers already
/// @param alloc where fonts and pictures take their memory from. It has to last as long as they do
`,c+=`/// @return uix::uix_result::success, or what went wrong: a font or picture that couldn't be read, usually
uix::uix_result initialize(display_type& display, gfx::allocator& alloc = gfx::default_allocator());
`,c+=`/// Goes to a screen
/// @param screen one of the screens below
void show(uix::panel<surface_type>& screen);
`,t.themes.length&&(c+=`
// ---- themes ----
${t.themes.map(g=>`extern uix::control_theme ${g.name};
`).join("")}`),l.length&&(c+=`
// ---- radio groups ----
${l.map(([g])=>`extern uix::radio_group ${g};
`).join("")}`);for(const g of t.screens){c+=`
// ---- ${g.name} ----
extern uix::panel<surface_type> ${g.name};
`;const $=N=>N.children.map(E=>{const v=E.type==="graph"?J(E,"lines").map((C,B)=>`extern uix::graph_line ${E.name}_line${B+1};
`).join(""):"";return`extern ${Qs(E)} ${E.name};
${v}${$(E)}`}).join("");c+=$(g)}c+=`}  // namespace ui
#endif
`;let _=`${Vt}#include "ui.hpp"

${e.size?`#include "ui_events.hpp"
`:""}${t.assets.filter(g=>n.has(g.id)).map(g=>`#include "assets/${g.name}.hpp"
`).join("")}
namespace ui {
`;_+=`static display_type* showing_on = nullptr;
`,(s.text||i.text)&&(_+=`
namespace {
${s.text}${i.text}}  // namespace
`),t.themes.length&&(_+=`
${t.themes.map(g=>`uix::control_theme ${g.name} = uix::${g.base==="light"?"light_theme":"default_theme"};
`).join("")}`),h(()=>"x")&&(_+=`
${h((g,$,N)=>`static int16_t ${g.name}_samples${N+1}[${$.samples}];
uix::graph_line ${g.name}_line${N+1}(${g.name}_samples${N+1}, ${$.samples}, ${Lt($.color)});
`)}`),_+=`
${a.map(({node:g})=>Da(g)).join("")}`,l.length&&(_+=`
${l.map(([g])=>`uix::radio_group ${g};
`).join("")}`);for(const{screen:g,text:$}of d)_+=`
static void make_${g.name}(gfx::allocator& alloc) {
    (void)alloc;
${$}}
`;_+=`
uix::uix_result initialize(display_type& display, gfx::allocator& alloc) {
`;const f=t.assets.filter(g=>n.has(g.id)&&g.kind!=="icon");if(f.length){_+=`    uix::uix_result result;
`;for(const g of f)_+=`    if ((result = ::${g.name}_initialize(alloc)) != uix::uix_result::success) return result;
`}_+=o.join("");for(const{screen:g}of d)_+=`    make_${g.name}(alloc);
`;for(const[g,$]of l){const N=$.findLastIndex(E=>E.props.value);_+=`    ${g}.buttons({${$.map(E=>`&${E.name}`).join(", ")}});
${N<0?"":`    ${g}.selected(${N});
`}`}_+=`    showing_on = &display;
    display.root(${t.screens[0].name});
    return uix::uix_result::success;
}
`,_+=`void show(uix::panel<surface_type>& screen) {
    if (showing_on != nullptr) showing_on->root(screen);
}
}  // namespace ui
`;const x=[{path:"ui_types.hpp",text:Pa(t)},{path:"ui.hpp",text:c},{path:"ui.cpp",text:_}];if(e.size){const g=(E,v)=>ut[v.kind]?`void ${E}(${ut[v.kind].given})`:`void ${E}(const uix::event& e)`;let $=`${Vt}//
// What ui.cpp calls when something happens. They're written in ui_events.cpp, which is yours.
#ifndef UI_EVENTS_HPP
#define UI_EVENTS_HPP
#include "ui.hpp"

namespace ui {
`,N=`${Na}// If you add a handler in the designer, copy its declaration here from ui_events.hpp.
#include "ui_events.hpp"

namespace ui {
`;for(const[E,v]of e)$+=`/// ${v.from.join(", ")}
${g(E,v)};
`,N+=`// ${v.from.join(", ")}
${g(E,v)} {
    ${((m=ut[v.kind])==null?void 0:m.unused)??"(void)e;"}
}
`;x.push({path:"ui_events.hpp",text:`${$}}  // namespace ui
#endif
`},{path:"ui_events.cpp",text:`${N}}  // namespace ui
`,yours:!0})}return x},Fa=(t,e,n)=>{const s=be.bitmap(t);if(!s)throw new Error(`${t.name} hasn't been drawn yet`);const i=`gfx::${e?"progmem_bitmap":"const_bitmap"}<gfx::alpha_pixel<${t.bits}>>`;let a=`#include <stdint.h>
#include "gfx_pixel.hpp"
#include "gfx_bitmap.hpp"

`;a+=`/// @brief ${t.file}, a ${s.width}x${s.height} icon
extern const ${i} ${t.name};
`;let o=`${Os(`${t.name}_data`,n?void 0:s.data.slice().buffer,!1,e,Math.max(1,Math.ceil(s.width*t.bits/8)))}
`;return o+=`const ${i} ${t.name}
    ({${s.width}, ${s.height}}, ${e?`GFX_PROGMEM_ADDRESS(${t.name}_data)`:`${t.name}_data`});
`,Ls({identifier:t.name,page:"header",outputType:"GFX3",arduino:e,separate:!0,declarations:a,implementation:o,usage:`// gfx::draw::fast_icon(destination, gfx::spoint16(0, 0), ${t.name}, color);
`})},za=(t,{arduino:e=!1,preview:n=!1}={})=>t.assets.flatMap(s=>{const i=be.bytes(s.id);if(!i)throw new Error(`The file for ${s.name} is missing`);let a;if(s.kind==="icon")a=Fa(s,e,n);else{const d=i.slice().buffer;a=Hi({identifier:s.name,fileInfo:{name:s.file,type:Bs(s),size:i.length},outputType:"GFX3",separate:!0,arduino:e,contents:d,data:n?void 0:d})}const o=d=>d.replaceAll(`\r
`,`
`);return[{path:`assets/${a.headerName}`,text:o(a.header)},{path:`assets/${a.sourceName}`,text:o(a.source)}]}),fs="2.3.0",Ga=`${et}//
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
`,Ba=(t,e)=>`${et}#include "ui_display.hpp"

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
`,Ha=`// This file is yours. The designer makes it to begin with, and you keep your own when you generate again.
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
`,Wa=t=>`# This file is yours. The designer makes it to begin with, and you keep your own when you generate again.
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
        GIT_TAG ${fs}
        GIT_SHALLOW ON
        FIND_PACKAGE_ARGS ${fs}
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
`,Xa={id:"desktop",label:"Windows and Linux",folder:"src",generate:(t,e)=>[{path:"src/ui_display.hpp",text:Ga},{path:"src/ui_display.cpp",text:Ba(t.target.options.scale??1,`"${e}"`)},{path:"src/main.cpp",text:Ha,yours:!0},{path:"CMakeLists.txt",text:Wa(e),yours:!0}],readme:t=>`It needs CMake 3.24 or later, git, and a C++17 compiler: Visual Studio, GCC or Clang. On Linux it needs X11's headers too (\`libx11-dev\`).

\`\`\`
cmake -S . -B build
cmake --build build --config Release
\`\`\`

The program is \`build/Release/${t}.exe\` with Visual Studio, and \`build/${t}\` elsewhere.
`},Wt=["CONFIG_SPIRAM=y","CONFIG_SPIRAM_MODE_OCT=y","CONFIG_SPIRAM_SPEED_80M=y","CONFIG_SPIRAM_XIP_FROM_PSRAM=y","CONFIG_SPIRAM_USE_MALLOC=y"],_s=["CONFIG_SPIRAM=y","CONFIG_SPIRAM_MODE_QUAD=y","CONFIG_SPIRAM_USE_MALLOC=y"],Xe=t=>`CONFIG_ESPTOOLPY_FLASHSIZE_${t}MB=y`,me="codewitch-honey-crisis",tt={pio:[`${me}/htcw_esp_lcd_touch_gt911`],idf:{"espressif/esp_lcd_touch_gt911":"^1.2.0~1"}},Qt=[{id:"ttgo-t1",label:"LilyGO TTGO T-Display, 240x135",define:"TTGO_T1",width:240,height:135,chip:"esp32",pioBoard:"ttgo-t1",pio:[`${me}/htcw_ttgo_power`],idf:{[`${me}/htcw_ttgo_power`]:"^0.1.3"},sdkconfig:[Xe(4)]},{id:"cyd",label:"Cheap Yellow Display 2432S028, 320x240",define:"CYD_2432S028",width:320,height:240,chip:"esp32",pioBoard:"esp32dev",pio:[`${me}/htcw_esp_lcd_panel_ili9341`,`${me}/htcw_esp_lcd_touch_xpt2046`],idf:{[`${me}/esp_lcd_touch_xpt2046`]:"^0.2.0","espressif/esp_lcd_ili9341":"^2.0.2"},sdkconfig:[Xe(4)]},{id:"m5stack-core2",label:"M5Stack Core2, 320x240",define:"M5STACK_CORE2",width:320,height:240,chip:"esp32",pioBoard:"m5stack-core2",pio:[`${me}/htcw_esp_lcd_touch_ft6x36`,`${me}/htcw_esp_lcd_panel_ili9342`,`${me}/htcw_m5_stack_core2_power`],idf:{[`${me}/htcw_m5_stack_core2_power`]:"^0.1.4",[`${me}/htcw_esp_lcd_touch_ft6x36`]:"^0.1.2",[`${me}/htcw_esp_lcd_panel_ili9342`]:"^0.2.5"},sdkconfig:[..._s,Xe(16)]},{id:"matouch-35",label:'MaTouch 3.5" parallel, 480x320',define:"MATOUCH_ESP_DISPLAY_PARALLEL_35",width:480,height:320,endian:"little",chip:"esp32s3",pioBoard:"esp32-s3-devkitc-1",pio:[`${me}/htcw_esp_lcd_panel_ili9488`,`${me}/htcw_esp_lcd_touch_ft6x36`],idf:{"cfscn/esp_lcd_touch_ft6x36":"^1.0.8",[`${me}/esp_lcd_panel_ili9488`]:"^0.1.1"},sdkconfig:[..._s,Xe(16)]},{id:"matouch-4",label:'MaTouch 4" parallel, 480x480',define:"MATOUCH_ESP_DISPLAY_PARALLEL_4",width:480,height:480,chip:"esp32s3",pioBoard:"esp32-s3-devkitc-1",pioPsram:"opi",pio:[`${me}/htcw_esp_lcd_st7701`,...tt.pio,`${me}/htcw_esp_lcd_panel_io_additions`],idf:{...tt.idf,"espressif/esp_lcd_panel_io_additions":"^1.0.1","espressif/esp_lcd_st7701":"^2.0.2"},sdkconfig:[...Wt,Xe(16)]},{id:"matouch-43",label:'MaTouch 4.3" parallel, 800x480',define:"MATOUCH_ESP_DISPLAY_PARALLEL_43",width:800,height:480,chip:"esp32s3",pioBoard:"esp32-s3-devkitc-1",pioPsram:"opi",...tt,sdkconfig:[...Wt,Xe(16)]},{id:"matouch-7",label:'MaTouch 7" parallel, 1024x600',define:"MATOUCH_ESP_DISPLAY_PARALLEL_7",width:1024,height:600,chip:"esp32s3",pioBoard:"esp32-s3-devkitc-1",pioPsram:"opi",...tt,sdkconfig:[...Wt,Xe(16)]},{id:"waveshare-s3-43",label:'Waveshare ESP32-S3 4.3", 800x480',define:"WAVESHARE_S3_43_DEVKIT",width:800,height:480,chip:"esp32s3",pioBoard:"esp32-s3-devkitc-1",pioPsram:"opi",...tt,sdkconfig:[...Wt,Xe(8)]},{id:"waveshare-p4-86",label:"Waveshare ESP32-P4 Smart 86 Box, 720x720",define:"WAVESHARE_P4_SMART86BOX",width:720,height:720,endian:"little",chip:"esp32p4",pioBoard:"esp32-p4",pioPlatform:"https://github.com/pioarduino/platform-espressif32/releases/download/stable/platform-espressif32.zip",pio:[`${me}/htcw_esp_lcd_st7703`,...tt.pio],idf:{...tt.idf,[`${me}/htcw_esp_lcd_st7703`]:"^0.1.5"},sdkconfig:["CONFIG_ESP32P4_SELECTS_REV_LESS_V3=y","CONFIG_ESP32P4_REV_MIN_1=y","CONFIG_ESP_DEFAULT_CPU_FREQ_MHZ_360=y","CONFIG_IDF_EXPERIMENTAL_FEATURES=y","CONFIG_SPIRAM=y","CONFIG_SPIRAM_MODE_HEX=y","CONFIG_SPIRAM_SPEED_200M=y","CONFIG_SPIRAM_USE_MALLOC=y","CONFIG_ESPTOOLPY_FLASHMODE_QIO=y","CONFIG_ESPTOOLPY_FLASHFREQ_80M=y",Xe(32)]},{id:"custom",label:"Another panel (custom_panel.h)",custom:!0,chip:"esp32",pioBoard:"esp32dev",pio:[],idf:{},sdkconfig:[]}],Kt=t=>Qt.find(e=>e.id===t.board)??Qt[1],ei="^0.16.0",ti="^2.3.0",Va=`${et}//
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
`,Ka=`${et}#include "ui_display.hpp"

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
`,Ya=`// This file is yours. The designer makes it to begin with, and you keep your own when you generate again.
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
`,Za=t=>`// This file is yours: what the panel is, and which pins it's on.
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
#define LCD_BIT_DEPTH ${_t(t.display).bits}${t.display.endian==="little"?`
#define LCD_DATA_ENDIAN_LITTLE 1`:""}
#define LCD_CLOCK_HZ (40 * 1000 * 1000)
#endif // CUSTOM_PANEL_H
`,qa=(t,e)=>`${e?`CONFIG_IDF_TARGET="${t.chip}"
`:""}CONFIG_COMPILER_OPTIMIZATION_PERF=y
CONFIG_FREERTOS_HZ=1000
${t.chip==="esp32p4"?"":`CONFIG_ESP_DEFAULT_CPU_FREQ_MHZ_240=y
`}${t.chip==="esp32p4"&&!e?`CONFIG_PARTITION_TABLE_CUSTOM=y
CONFIG_PARTITION_TABLE_CUSTOM_FILENAME="partitions.csv"`:"CONFIG_PARTITION_TABLE_SINGLE_APP_LARGE=y"}
${t.sdkconfig.map(n=>`${n}
`).join("")}`,Yt="This file is yours. The designer makes it to begin with, and you keep your own when you generate again.",Ja=(t,e)=>`; ${Yt}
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
    codewitch-honey-crisis/htcw_uix@${ti}
    codewitch-honey-crisis/htcw_esp_panel@${ei}
${e.pio.map(n=>`    ${n}
`).join("")}`,ot=t=>t.build==="idf",Qa={id:"espidf",label:"ESP-IDF (ESP32)",folderOf:t=>ot(t)?"main":"src",problems:t=>{const e=Kt(t.target.options),n=t.display,s=[];return e.custom||((n.width!==e.width||n.height!==e.height)&&s.push(`${e.label.replace(/,[^,]*$/,"")} is ${e.width}x${e.height}, and the display here is ${n.width}x${n.height}`),n.format!=="rgb16"||n.custom.on?s.push(`${e.label.replace(/,[^,]*$/,"")} has 16-bit color (RGB565)`):n.endian!==(e.endian??"big")&&s.push(`${e.label.replace(/,[^,]*$/,"")} is ${e.endian??"big"} endian`)),s},generate:(t,e)=>{const{options:n}=t.target,s=Kt(n),i=ot(n),a=i?"main":"src",o=[{path:`${a}/ui_display.hpp`,text:Va},{path:`${a}/ui_display.cpp`,text:Ka},{path:`${a}/main.cpp`,text:Ya,yours:!0},{path:"sdkconfig.defaults",text:qa(s,i),yours:!0}],d=p=>`# ${Yt}
cmake_minimum_required(VERSION 3.16.0)
include($ENV{IDF_PATH}/tools/cmake/project.cmake)
${p}project(${e})
`,l=`# ${Yt}
file(GLOB SOURCES CONFIGURE_DEPENDS "\${CMAKE_CURRENT_LIST_DIR}/*.cpp" "\${CMAKE_CURRENT_LIST_DIR}/assets/*.cpp")
idf_component_register(SRCS \${SOURCES} INCLUDE_DIRS ".")
`;if(s.custom&&o.push({path:i?"main/custom_panel.h":"include/custom_panel.h",text:Za(t),yours:!0}),i){const p={"codewitch-honey-crisis/htcw_uix":ti,"codewitch-honey-crisis/htcw_esp_panel":ei,...s.idf};o.push({path:"CMakeLists.txt",text:d(s.custom?"":`# which board it is, for htcw_esp_panel
idf_build_set_property(COMPILE_DEFINITIONS "${s.define}" APPEND)
`),yours:!0},{path:"main/CMakeLists.txt",text:l.replace("CONFIGURE_DEPENDS ",""),yours:!0},{path:"main/idf_component.yml",text:`# ${Yt}
dependencies:
  idf: ">=5.0.0"
${Object.entries(p).map(([h,c])=>`  ${h}: "${c}"
`).join("")}`,yours:!0})}else o.push({path:"platformio.ini",text:Ja(t,s),yours:!0},{path:"CMakeLists.txt",text:d(""),yours:!0},{path:"src/CMakeLists.txt",text:l.replace("CONFIGURE_DEPENDS ",""),yours:!0}),s.chip==="esp32p4"&&o.push({path:"partitions.csv",text:`# Name,   Type, SubType, Offset,  Size, Flags
nvs,      data, nvs,     0x9000,  0x6000,
phy_init, data, phy,     0xf000,  0x1000,
factory,  app,  factory, 0x10000, 0x600000,
`,yours:!0});return o},readme:(t,e)=>{const n=Kt(e),s=n.custom?`First, put your panel's settings in \`${ot(e)?"main":"include"}/custom_panel.h\`. The [panel generator](https://codewitch-honey-crisis.github.io/htcw_esp_panel/) makes one. If its driver is in a library of its own, add that to ${ot(e)?"`main/idf_component.yml`":"`platformio.ini`"}. If the chip isn't an ESP32, change ${ot(e)?"`CONFIG_IDF_TARGET` in `sdkconfig.defaults`":"`board` in `platformio.ini`"}.

`:"";return ot(e)?`${s}It needs the ESP-IDF, 5.0 or later. Its chip is in \`sdkconfig.defaults\` already.

\`\`\`
idf.py build flash monitor
\`\`\`
`:`${s}Open the folder in PlatformIO, or:

\`\`\`
pio run -t upload -t monitor
\`\`\`

If you change \`sdkconfig.defaults\`, delete \`sdkconfig.${n.id}\`, as PlatformIO keeps it otherwise.
`}},er="^2.3.0",Sn=[{id:"esp32",label:"ESP32",esp:!0,pioBoard:"esp32dev",host:"VSPI_HOST",pins:{sclk:18,mosi:23,miso:19,cs:5,dc:21,rst:22,bl:-1,touch:-1}},{id:"esp32s3",label:"ESP32-S3",esp:!0,pioBoard:"esp32-s3-devkitc-1",host:"SPI3_HOST",pins:{sclk:12,mosi:11,miso:13,cs:10,dc:9,rst:8,bl:-1,touch:-1}},{id:"esp32c3",label:"ESP32-C3",esp:!0,pioBoard:"esp32-c3-devkitm-1",host:"SPI2_HOST",pins:{sclk:4,mosi:6,miso:5,cs:7,dc:2,rst:3,bl:-1,touch:-1}},{id:"rp2040",label:"RP2040 (Pico)",pioBoard:"rpipico",host:"0",pins:{sclk:18,mosi:19,miso:16,cs:17,dc:20,rst:21,bl:22,touch:15}},{id:"rp2350",label:"RP2350 (Pico 2)",pioBoard:"rpipico2",host:"0",pins:{sclk:18,mosi:19,miso:16,cs:17,dc:20,rst:21,bl:22,touch:15}}],tr=[["lovyan","LovyanGFX"],["tft_espi","TFT_eSPI"]],en=t=>Sn.find(e=>e.id===t.chip)??Sn[0],Ot=t=>t.build==="arduino",Cn=t=>t.graphics==="tft_espi",ni=t=>{const e=en(t.target.options),{width:n,height:s}=t.display,i=Math.min(n,s),a=Math.max(n,s),o={w:i,h:a,turned:n>s,chip:e,host:e.host,clock:4e7,invert:!1,offsetX:0,offsetY:0,offsetRotation:0,...e.pins};if(e.id==="esp32"&&i===240&&a===320)return{...o,is:"a Cheap Yellow Display (ESP32-2432S028) with an ILI9341",driver:"ILI9341",host:"HSPI_HOST",sclk:14,mosi:13,miso:12,cs:15,dc:2,rst:-1,bl:21,offsetRotation:2,cyd:!0};if(e.id==="esp32"&&i===135&&a===240)return{...o,is:"a LilyGO TTGO T-Display",driver:"ST7789",invert:!0,offsetX:52,offsetY:40,sclk:18,mosi:19,miso:-1,cs:5,dc:16,rst:23,bl:4,ttgo:!0};const d=i===240&&a===320?"ILI9341":i<=240&&a<=320?"ST7789":"ST7796";return{...o,is:`an ${d} on SPI`,driver:d,invert:d==="ST7789"}},an="This file is yours. The designer makes it to begin with, and you keep your own when you generate again.",si=(t,e)=>`// ${an}
//
// What the display is, and which pins it's on. Everything that depends on your board is in here.
// As it is, it's for ${t.is}. ${t.cyd||t.ttgo?"For anything else, change it.":"The pins are only an example, so put yours."}${t.cyd?`
// (Some of these, usually the ones with two USB sockets, have an ST7789 instead${e?": ST7789_DRIVER, with TFT_RGB_ORDER as TFT_BGR":": Panel_ST7789, with an offset_rotation of 0, and 2 for the touch panel"}.)`:""}
`,nr=t=>{const e=ni(t),{chip:n}=e,s=e.cyd?{x:[300,3900],y:[3700,200],sclk:25,mosi:32,miso:39,cs:33,host:-1,shared:!1,why:"  // (-1: it's on pins of its own, in software)"}:e.touch>=0?{x:[300,3900],y:[3900,300],sclk:e.sclk,mosi:e.mosi,miso:e.miso,cs:e.touch,host:e.host,shared:!0,why:""}:void 0;return`${si(e)}//
// LovyanGFX has settings for many boards already. To use one of those, take out the class below, and
// include it instead. It has to be called LGFX, as all of LovyanGFX's own are:
//
${n.esp?`//   #define LGFX_AUTODETECT                                                     // finds out which it is: M5Stack, TTGO,
//   #include <LGFX_AUTODETECT.hpp>                                              // Cheap Yellow Display and more
//   #include <lgfx_user/LGFX_Waveshare_ESP32S3_Touch_LCD_43.h>                  // Waveshare ESP32-S3 4.3"
//   #include <lgfx_user/LGFX_ESP32S3_RGB_MakerfabsParallelTFTwithTouch43.h>     // MaTouch 4.3"
//
// The rest are`:"// They're"} in https://github.com/lovyan03/LovyanGFX/tree/master/src/lgfx_user
// Some displays are wide to begin with, as those of 800x480 are, so they need a UI_DISPLAY_ROTATION of 0.
#ifndef DISPLAY_CONFIG_HPP
#define DISPLAY_CONFIG_HPP
#define LGFX_USE_V1
#include <LovyanGFX.hpp>

/// How the display's turned: 0 to 3, by quarter turns. It has to come out at ${t.display.width} by ${t.display.height}
#define UI_DISPLAY_ROTATION ${e.turned?1:0}
/// The backlight, from 0 to 255
#define UI_DISPLAY_BRIGHTNESS 200

class LGFX : public lgfx::LGFX_Device {
    lgfx::Bus_SPI m_bus;
    lgfx::Panel_${e.driver} m_panel;  // the driver chip. There are more, in LovyanGFX's src/lgfx/v1/panel
${e.bl>=0?"":`    // (if a pin turns the backlight on, take out the // here and below)
    // `}${e.bl>=0?"    ":""}lgfx::Light_PWM m_light;
${s?"":`    // (and here, if there's a touch panel. Touch_FT5x06, Touch_GT911 and Touch_CST816S are for I2C)
    // `}${s?"    ":""}lgfx::Touch_XPT2046 m_touch;

   public:
    LGFX() {
        {
            auto c = m_bus.config();
            c.spi_host = ${e.host};
            c.freq_write = ${e.clock};
            c.freq_read = 16000000;
${n.esp?`            c.dma_channel = SPI_DMA_CH_AUTO;
`:""}            c.pin_sclk = ${e.sclk};
            c.pin_mosi = ${e.mosi};
            c.pin_miso = ${e.miso};  // -1 if there isn't one
            c.pin_dc = ${e.dc};
            m_bus.config(c);
            m_panel.setBus(&m_bus);
        }
        {
            auto c = m_panel.config();
            c.pin_cs = ${e.cs};
            c.pin_rst = ${e.rst};
            c.panel_width = ${e.w};    // before it's turned
            c.panel_height = ${e.h};
            c.offset_x = ${e.offsetX};  // where the glass begins in the chip's memory, if the picture's shifted
            c.offset_y = ${e.offsetY};
            c.offset_rotation = ${e.offsetRotation};
            c.invert = ${e.invert};     // turn this around if it looks like a negative
            c.rgb_order = false;  // and this if red and blue are swapped
            c.readable = false;
            c.bus_shared = ${!!(s!=null&&s.shared)};  // whether anything else is on the same SPI bus: touch, or an SD card
            m_panel.config(c);
        }
${e.bl>=0?`        {
            auto c = m_light.config();
            c.pin_bl = ${e.bl};
            c.invert = false;
            m_light.config(c);
            m_panel.setLight(&m_light);
        }
`:`        // {
        //     auto c = m_light.config();
        //     c.pin_bl = 4;
        //     m_light.config(c);
        //     m_panel.setLight(&m_light);
        // }
`}${s?`        {
            auto c = m_touch.config();
            c.x_min = ${s.x[0]};  // what it reads at each edge. A minimum can be more than its maximum
            c.x_max = ${s.x[1]};
            c.y_min = ${s.y[0]};
            c.y_max = ${s.y[1]};
            c.pin_int = -1;
            c.bus_shared = ${s.shared};
            c.spi_host = ${s.host};${s.why}
            c.pin_sclk = ${s.sclk};
            c.pin_mosi = ${s.mosi};
            c.pin_miso = ${s.miso};
            c.pin_cs = ${s.cs};
            m_touch.config(c);
            m_panel.setTouch(&m_touch);
        }
`:`        // {
        //     auto c = m_touch.config();
        //     c.x_min = 300, c.x_max = 3900, c.y_min = 3900, c.y_max = 300;
        //     c.bus_shared = true;  // and set bus_shared for the panel too, above
        //     c.spi_host = ${e.host};
        //     c.pin_sclk = ${e.sclk}, c.pin_mosi = ${e.mosi}, c.pin_miso = ${e.miso}, c.pin_cs = 1;
        //     m_touch.config(c);
        //     m_panel.setTouch(&m_touch);
        // }
`}        setPanel(&m_panel);
    }
};
#endif
`},sr=t=>{const e=ni(t),{chip:n}=e,s=e.driver!=="ILI9341",i=[],a=(l,p,h)=>i.push(`#define ${l}${p===void 0?"":` ${p}`}${h?`  // ${h}`:""}`),o=(l,p,h)=>p>=0||l==="TFT_RST"?a(l,p,h):i.push(`// #define ${l} 0${h?`  // ${h}`:""}`);a("USER_SETUP_ID",0),a(e.cyd?"ILI9341_2_DRIVER":`${e.driver}_DRIVER`,void 0,"the driver chip. TFT_eSPI's own User_Setup.h lists them all"),s&&(a("TFT_WIDTH",e.w,"before it's turned"),a("TFT_HEIGHT",e.h)),e.ttgo&&a("CGRAM_OFFSET",void 0,"the glass doesn't begin where the chip's memory does"),i.push("// #define TFT_INVERSION_ON   // if it looks like a negative","// #define TFT_RGB_ORDER TFT_BGR  // or TFT_RGB, if red and blue are swapped",""),(e.cyd||n.id==="esp32s3")&&a("USE_HSPI_PORT",void 0,e.cyd?"which of the chip's two SPI ports it's on":"the other one doesn't work with every version of Espressif's core"),o("TFT_SCLK",e.sclk),o("TFT_MOSI",e.mosi),o("TFT_MISO",e.miso,e.miso<0?"if it has one":void 0),o("TFT_CS",e.cs),o("TFT_DC",e.dc),o("TFT_RST",e.rst,e.rst<0?"-1: it's reset along with the chip":void 0),o("TFT_BL",e.bl,e.bl<0?"if a pin turns the backlight on":"the backlight"),i.push(e.bl>=0?"#define TFT_BACKLIGHT_ON HIGH":"// #define TFT_BACKLIGHT_ON HIGH","",`#define SPI_FREQUENCY ${e.clock}`,"#define SPI_READ_FREQUENCY 16000000","#define SPI_TOUCH_FREQUENCY 2500000","","// An XPT2046 touch panel that's on the same SPI pins as the display only needs this. ui_touch.cpp reads it"),i.push(e.touch>=0?`#define TOUCH_CS ${e.touch}`:"// #define TOUCH_CS 1","","// One that's on pins of its own needs these instead. X and Y are as the screen is when it's turned: what's","// read at each edge. A minimum can be more than its maximum");const d=[["UI_TOUCH_SCLK",25],["UI_TOUCH_MOSI",32],["UI_TOUCH_MISO",39],["UI_TOUCH_CS",33],["UI_TOUCH_SWAP_XY",e.turned?0:1],["UI_TOUCH_X_MIN",e.turned?200:3800],["UI_TOUCH_X_MAX",e.turned?3700:240],["UI_TOUCH_Y_MIN",e.turned?240:200],["UI_TOUCH_Y_MAX",e.turned?3800:3700]];for(const[l,p]of d)i.push(`${e.cyd?"":"// "}#define ${l} ${p}`);return`${si(e,!0)}${Ot(t.target.options)?`//
// **Copy this over the User_Setup.h that's in the TFT_eSPI library's own folder**, and again each time
// that you change it. The library can't see what's in a sketch. This folder is only where yours is kept.
`:`//
// TFT_eSPI finds it here by itself, so there's nothing to change in the library.
`}#ifndef UI_TFT_SETUP
#define UI_TFT_SETUP  // (so that ui_display.cpp can tell that it was this one that was used)

/// How the display's turned: 0 to 3, by quarter turns. It has to come out at ${t.display.width} by ${t.display.height}
#define UI_DISPLAY_ROTATION ${e.turned?1:0}

${i.join(`
`)}
#endif
`},ir=t=>`${et}//
// The display, through ${t?"TFT_eSPI":"LovyanGFX"}.
#ifndef UI_DISPLAY_HPP
#define UI_DISPLAY_HPP
#include "ui_types.hpp"

/// The display
extern ui::display_type lcd;
/// Turns the panel on, and gets the display ready to use. Call it from setup()
/// @return false if the panel isn't the size that the screens were designed for
bool ui_display_initialize();
/// Draws what has to be drawn, and reads the touch panel. Call it from loop()
void ui_display_update();
${t?`/// Reads the touch panel. It's in ui_touch.cpp, which is yours
/// @param x receives where it's touched, in pixels from the left, as the display is turned
/// @param y receives how far down that is
/// @return true if it's being touched
bool ui_touch_read(int* x, int* y);
/// Gets the touch panel ready
void ui_touch_initialize();
`:""}#endif
`,ii=`void ui_display_update() {
    (void)lcd.update();
    // there's nothing to hurry for when nothing's moving, and other tasks have to run now and then
    if (lcd.state() == uix::update_state::idle) delay(1);
    else yield();
}
`,ai=t=>`static_assert(ui::pixel_type::bit_depth == 16, "This needs 16-bit color: change it in the designer, under Display");

ui::display_type lcd({ui::width, ui::height}, ui::display_palette());
static gfx::font_glyph_cache glyphs;
static gfx::static_draw_cache<4096> scratch;
// a tenth of the display at a time, if that isn't a lot
static constexpr size_t tenth = (size_t(ui::width) * ui::height * 2 / 10 + 3) & ~size_t(3);
static constexpr size_t buffer_size = tenth > 32768 ? 32768 : tenth;
alignas(4) static uint8_t buffer1[buffer_size]${t>1?", buffer2[buffer_size]":""};
`,ar=`${et}#include <Arduino.h>

#include "ui_display.hpp"
#include "display_config.hpp"

${ai(2)}
static LGFX panel;
static bool last_piece = false;

// Begins sending a piece. The next one's drawn while it goes
static void flush(const uix::flush_info& info, void*) {
    // (what's 16 bits and big endian is swapped, to LovyanGFX)
    using panel_pixel = gfx::helpers::conditional_t<ui::pixel_type::byte_order == gfx::endian::big, lgfx::swap565_t, lgfx::rgb565_t>;
    if (panel.getStartCount() == 0) panel.startWrite();
    panel.pushImageDMA(info.bounds.x1, info.bounds.y1, info.bounds.width(), info.bounds.height(), static_cast<const panel_pixel*>(info.data));
    last_piece = info.last;
}
static bool flushed(void*) {
    if (panel.dmaBusy()) return false;
    // (between frames, other things can have the bus)
    if (last_piece) panel.endWrite();
    return true;
}
static uix::pointer_input touch([](uix::pointer_data& data, void*) {
    lgfx::touch_point_t points[UIX_CONTACTS];
    const int count = panel.getTouch(points, UIX_CONTACTS);
    for (int i = 0; i < count; ++i) data.add(int(points[i].x), int(points[i].y));
});

bool ui_display_initialize() {
    if (!panel.init()) return false;
    panel.setRotation(UI_DISPLAY_ROTATION);
    panel.setBrightness(UI_DISPLAY_BRIGHTNESS);
    if (panel.width() != ui::width || panel.height() != ui::height) return false;
    lcd.on_flush_callback(flush);
    lcd.on_flush_poll_callback(flushed);
    lcd.glyph_cache(&glyphs);
    lcd.draw_cache(&scratch);
    if (panel.touch() != nullptr) {
        touch.release_delay(30);  // (some touch panels lose sight of a finger now and then)
        lcd.add(touch);
    }
    return lcd.buffers(uix::update_mode::partial, buffer_size, buffer1, buffer2) == uix::uix_result::success;
}
${ii}`,rr=t=>`${et}#include <Arduino.h>

#include "ui_display.hpp"
// (after uix, as it defines a lot of names)
#include <TFT_eSPI.h>

#ifndef UI_TFT_SETUP
#error "TFT_eSPI hasn't been set up for this display. ${t?"Copy User_Setup.h from this sketch's TFT_eSPI folder over the one in the TFT_eSPI library's folder":"It should have found include/tft_setup.h. Is -Iinclude still in platformio.ini, under build_flags?"}"
#endif
${ai(1)}
// (ui_touch.cpp uses it too)
TFT_eSPI ui_tft;

static void flush(const uix::flush_info& info, void*) {
    const int width = info.bounds.width(), height = info.bounds.height();
    ui_tft.startWrite();
    ui_tft.setAddrWindow(info.bounds.x1, info.bounds.y1, width, height);
    ui_tft.pushPixels(info.data, uint32_t(width) * height);
    ui_tft.endWrite();
    lcd.flush_complete();
}
static uix::pointer_input touch([](uix::pointer_data& data, void*) {
    int x, y;
    if (ui_touch_read(&x, &y)) data.add(x, y);
});

bool ui_display_initialize() {
    ui_tft.init();
    ui_tft.setRotation(UI_DISPLAY_ROTATION);
    // (the panel takes the high byte first. What's big endian is that way already)
    ui_tft.setSwapBytes(ui::pixel_type::byte_order != gfx::endian::big);
    if (ui_tft.width() != ui::width || ui_tft.height() != ui::height) return false;
    ui_touch_initialize();
    lcd.on_flush_callback(flush);
    lcd.glyph_cache(&glyphs);
    lcd.draw_cache(&scratch);
    touch.release_delay(30);  // (some touch panels lose sight of a finger now and then)
    lcd.add(touch);
    return lcd.buffers(uix::update_mode::partial, buffer_size, buffer1) == uix::uix_result::success;
}
${ii}`,or=t=>`// ${an}
//
// Where the screen's being touched. TFT_eSPI only knows an XPT2046 that's on the display's own SPI pins.
// This reads that, or one on pins of its own. Which it is comes from ${t}.
//
// For any other touch panel, include its library, and have it fill in x and y here.
#include <Arduino.h>

#include "ui_display.hpp"
#include <TFT_eSPI.h>

extern TFT_eSPI ui_tft;

#if defined(TOUCH_CS)
void ui_touch_initialize() {
    // What TFT_eSPI's Touch_calibrate example says, for your panel and the way that it's turned:
    // static uint16_t calibration[5] = {275, 3620, 264, 3532, 1};
    // ui_tft.setTouch(calibration);
}
bool ui_touch_read(int* x, int* y) {
    uint16_t tx, ty;
    if (!ui_tft.getTouch(&tx, &ty)) return false;
    *x = tx;
    *y = ty;
    return true;
}
#elif defined(UI_TOUCH_CS)
// Asks it for one thing, and gives back its 12 bits
static int ask(uint8_t what) {
    for (int bit = 7; bit >= 0; --bit) {
        digitalWrite(UI_TOUCH_MOSI, (what >> bit) & 1);
        digitalWrite(UI_TOUCH_SCLK, HIGH);
        digitalWrite(UI_TOUCH_SCLK, LOW);
    }
    int value = 0;
    for (int bit = 0; bit < 16; ++bit) {
        digitalWrite(UI_TOUCH_SCLK, HIGH);
        value = (value << 1) | digitalRead(UI_TOUCH_MISO);
        digitalWrite(UI_TOUCH_SCLK, LOW);
    }
    // (they begin a bit late, and there are three left over)
    return (value >> 3) & 4095;
}
static int middle(int a, int b, int c) { return a > b ? (b > c ? b : a > c ? c : a) : (a > c ? a : b > c ? c : b); }
static int on_screen(int value, int low, int high, int size) {
    const long at = long(value - low) * (size - 1) / (high - low);
    return at < 0 ? 0 : at >= size ? size - 1 : int(at);
}
void ui_touch_initialize() {
    pinMode(UI_TOUCH_CS, OUTPUT);
    digitalWrite(UI_TOUCH_CS, HIGH);
    pinMode(UI_TOUCH_SCLK, OUTPUT);
    digitalWrite(UI_TOUCH_SCLK, LOW);
    pinMode(UI_TOUCH_MOSI, OUTPUT);
    pinMode(UI_TOUCH_MISO, INPUT);
}
bool ui_touch_read(int* x, int* y) {
    digitalWrite(UI_TOUCH_CS, LOW);
    const int z1 = ask(0xB1), z2 = ask(0xC1);
    const bool touched = z1 + 4095 - z2 > 400;
    int across[3] = {}, down[3] = {};
    if (touched) {
        (void)ask(0x91);  // (the first is never much good)
        for (int i = 0; i < 3; ++i) {
            across[i] = ask(0xD1);
            down[i] = ask(0x91);
        }
    }
    (void)ask(0xD0);  // it rests until the next time
    digitalWrite(UI_TOUCH_CS, HIGH);
    if (!touched) return false;
    const int a = middle(across[0], across[1], across[2]), b = middle(down[0], down[1], down[2]);
    *x = on_screen(UI_TOUCH_SWAP_XY ? b : a, UI_TOUCH_X_MIN, UI_TOUCH_X_MAX, ui::width);
    *y = on_screen(UI_TOUCH_SWAP_XY ? a : b, UI_TOUCH_Y_MIN, UI_TOUCH_Y_MAX, ui::height);
    return true;
}
#else
void ui_touch_initialize() {}
bool ui_touch_read(int*, int*) { return false; }
#endif
`,ms=(t,e)=>`// ${an}
#include <Arduino.h>

#include "${t}ui.hpp"
#include "${t}ui_display.hpp"

#ifdef ESP32
// fonts and shapes can take more of the stack than loop() has to begin with
SET_LOOP_TASK_STACK_SIZE(16 * 1024);
#endif

static void stop(const char* why) {
    for (;;) {
        Serial.println(why);
        delay(2000);
    }
}
void setup() {
    Serial.begin(115200);
    if (!ui_display_initialize()) stop("The display wouldn't start, or it's another size. Look at ${e}");
    if (ui::initialize(lcd) != uix::uix_result::success) stop("A font or a picture couldn't be read");
}
void loop() {
    ui_display_update();
    // whatever else has to be done goes here, as long as it doesn't take long
}
`,lr=(t,e)=>`; ${an}
[env:${t.id}]
${t.esp?`; (this one has version 3.3 of Espressif's Arduino core)
platform = espressif32@^8.0.0`:"platform = https://github.com/maxgerhardt/platform-raspberrypi.git"}
board = ${t.pioBoard}
framework = arduino
${t.esp?`monitor_filters = esp32_exception_decoder
; most of 4 MB of flash, as a big font or picture doesn't fit in what there is otherwise
board_build.partitions = huge_app.csv
`:`board_build.core = earlephilhower
`}monitor_speed = 115200
${t.id==="esp32s3"&&!e?`; for a board with PSRAM, which the big parallel panels need. (It's qio_opi if it has 8 MB, and qio_qspi for most others)
; board_build.arduino.memory_type = qio_opi
; build_flags = -DBOARD_HAS_PSRAM
`:""}${e?`; (so that TFT_eSPI finds include/tft_setup.h)
build_flags = -Iinclude
`:""}lib_deps =
    codewitch-honey-crisis/htcw_uix@${er}
    ${e?"bodmer/TFT_eSPI@^2.5.43":"lovyan03/LovyanGFX@^1.2.0"}
`,xs=t=>Cn(t)?Ot(t)?"TFT_eSPI/User_Setup.h":"include/tft_setup.h":"src/display_config.hpp",cr={id:"arduino",label:"Arduino (ESP32, Raspberry Pi Pico)",folder:"src",arduino:!0,problems:t=>{const e=t.display;return e.format!=="rgb16"||e.custom.on?["LovyanGFX and TFT_eSPI are given 16-bit color (RGB565) here, so the display has to have that"]:[]},generate:(t,e)=>{const{options:n}=t.target,s=en(n),i=Cn(n),a=Ot(n),o=xs(n),d=[{path:o,text:i?sr(t):nr(t),yours:!0},{path:"src/ui_display.hpp",text:ir(i)},{path:"src/ui_display.cpp",text:i?rr(a):ar}];return i&&d.push({path:"src/ui_touch.cpp",text:or(o),yours:!0}),a?d.push({path:`${e}.ino`,text:ms("src/",o),yours:!0}):d.push({path:"src/main.cpp",text:ms("",o),yours:!0},{path:"platformio.ini",text:lr(s,i),yours:!0}),d},readme:(t,e)=>{const n=en(e),s=Cn(e),a=`First, put your display's pins in \`${xs(e)}\`. It says in there what it's set up for now.

`;return Ot(e)?`${a}Then, in the Arduino IDE:

1. In the Boards Manager, install ${n.esp?"**esp32** by Espressif, 3.0 or later. (Before that, it isn't C++17.)":"**Raspberry Pi Pico/RP2040/RP2350** by Earle F. Philhower. Its [installation page](https://github.com/earlephilhower/arduino-pico#installation) has the address to add under Preferences. Arduino's own Mbed one won't do."}
2. In the Library Manager, install **${s?"TFT_eSPI":"LovyanGFX"}** and **htcw_uix**, along with what that needs. If htcw_uix isn't there, or is older than 2.3.0, copy these into your sketchbook's \`libraries\` folder: [htcw_uix](https://github.com/codewitch-honey-crisis/uix), [htcw_gfx](https://github.com/codewitch-honey-crisis/gfx), [htcw_ml](https://github.com/codewitch-honey-crisis/htcw_ml), [htcw_io](https://github.com/codewitch-honey-crisis/htcw_io) and [htcw_bits](https://github.com/codewitch-honey-crisis/htcw_bits).
${s?"3. Copy `TFT_eSPI/User_Setup.h` over the one in `libraries/TFT_eSPI`. The library can't see what's in a sketch, so do this again whenever you change it, and when the library's updated.\n4.":"3."} Open \`${t}.ino\`. Keep its folder's name the same as its own. Choose your board${n.esp?", and under Tools, for the Partition Scheme, choose Huge APP if the sketch is too big":""}. Upload it.
`:`${a}Then open the folder in PlatformIO, or:

\`\`\`
pio run -t upload -t monitor
\`\`\`
`}},ri=t=>/^[A-Za-z][A-Za-z0-9_]*$/.test(t)&&t!=="test"?void 0:"Letters, digits and underscores, beginning with a letter",oi={id:"none",label:"None (only the UI files)",folder:"",generate:()=>[],readme:()=>`There's nothing here for any platform. Add these files to a project that has [uix](https://github.com/codewitch-honey-crisis/uix) 2.3 or later, and give \`ui::initialize()\` your display:

\`\`\`cpp
#include "ui.hpp"

static ui::display_type lcd({ui::width, ui::height}, ui::display_palette());
// ...give it its buffers and a flush callback, and then
ui::initialize(lcd);
for (;;) lcd.update();
\`\`\`
`},li=[oi,Xa,cr,Qa],dr=["Zephyr"],ci=t=>li.find(e=>e.id===t.target.id)??oi,Dn=(t,{preview:e=!1}={})=>{var h,c;const n=ci(t),{options:s}=t.target,i=ja(t),a=[...i.problems,...((h=n.problems)==null?void 0:h.call(n,t))??[]],o=((c=n.folderOf)==null?void 0:c.call(n,s))??n.folder,d=_=>({..._,path:o?`${o}/${_.path}`:_.path}),l=[...Ua(t,i).map(d),...za(t,{arduino:n.arduino,preview:e}).map(d),...n.generate(t,t.name)],p=l.filter(_=>_.yours).map(_=>_.path);return l.push({path:"README.md",text:`# ${t.name}

Made with the [UIX designer](https://codewitch-honey-crisis.github.io/uix_web/designer/). To change it there, open \`${t.name}.uix.json\`.

${n.readme(t.name,s)}
## When you change the design

Choose Download, and then "Download only the changes". Unzip that over this folder. It leaves out the files that are yours to change:

${p.map(_=>`- \`${_}\``).join(`
`)||"- (there are none)"}

Everything else is written again each time. If you name a new event handler in the designer, write it in \`ui_events.cpp\` yourself. If you change the platform or the board, download the whole project again.
`,yours:!0}),{files:l,problems:a}},hr=(t,{update:e=!1}={})=>{const{files:n,problems:s}=Dn(t),i={};for(const a of n)(!e||!a.yours)&&(i[`${t.name}/${a.path}`]=Jt(a.text));return i[`${t.name}/${t.name}.uix.json`]=Jt(wn(t)),{bytes:Ea(i,{level:6}),problems:s}},ur=[[128,64],[135,240],[240,135],[240,240],[240,320],[320,240],[480,320],[480,480],[720,720],[800,480],[1024,600],[200,200],[296,128],[400,300]],di=({project:t,change:e})=>{const{display:n,target:s}=t,i=_t(n),a=Kt(s.options),o=(f,x)=>e(m=>({...m,display:{...m.display,...f}}),x&&`display:${x}`),d=f=>e(x=>({...x,target:{...x.target,options:{...x.target.options,...f}}})),l=(f,x)=>o({custom:{...n.custom,...f}},x),p=(f,x=t.target)=>e(m=>{const g=Qt.find(N=>N.id===f),$={...m,target:{...x,options:{...x.options,board:f}}};return g.custom?$:{...$,display:{...m.display,width:g.width,height:g.height,format:"rgb16",endian:g.endian??"big",custom:{...m.display.custom,on:!1}}}}),h=i.colors&&i.colors<=16?In(n).slice(0,Math.max(2,Math.min(n.palette.length||2,i.colors))):[],c={width:n.height,height:n.width},_=(f,x,m,g)=>r.jsxs("div",{className:"field wide",children:[r.jsx("label",{htmlFor:`c${x}`,children:f}),r.jsxs("div",{children:[r.jsx("input",{id:`c${x}`,type:"text",spellCheck:"false",value:n.custom[x],placeholder:m,onChange:$=>l({[x]:$.target.value},x)}),g&&r.jsx("span",{className:"hint",children:g})]})]});return r.jsxs("div",{className:"properties",children:[r.jsx("h2",{children:"Project"}),r.jsxs("section",{children:[r.jsx("h3",{children:"Platform"}),r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:"target",children:"Code for"}),r.jsx("div",{children:r.jsxs("select",{id:"target",value:ci(t).id,onChange:f=>{const x={...s,id:f.target.value};x.id==="espidf"&&s.id!=="espidf"?p(a.id,x):e(m=>({...m,target:x}))},children:[li.map(f=>r.jsx("option",{value:f.id,children:f.label},f.id)),dr.map(f=>r.jsxs("option",{disabled:!0,children:[f," (not yet)"]},f))]})})]}),s.id==="espidf"&&r.jsxs(r.Fragment,{children:[r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:"board",children:"Board"}),r.jsx("div",{children:r.jsx("select",{id:"board",value:a.id,onChange:f=>p(f.target.value),children:Qt.map(f=>r.jsx("option",{value:f.id,children:f.label},f.id))})})]}),r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:"build",children:"Built with"}),r.jsx("div",{children:r.jsxs("select",{id:"build",value:s.options.build==="idf"?"idf":"pio",onChange:f=>d({build:f.target.value}),children:[r.jsx("option",{value:"pio",children:"PlatformIO"}),r.jsx("option",{value:"idf",children:"idf.py"})]})})]})]}),s.id==="arduino"&&r.jsxs(r.Fragment,{children:[r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:"graphics",children:"Display library"}),r.jsx("div",{children:r.jsx("select",{id:"graphics",value:s.options.graphics??"lovyan",onChange:f=>d({graphics:f.target.value}),children:tr.map(([f,x])=>r.jsx("option",{value:f,children:x},f))})})]}),r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:"chip",children:"Chip"}),r.jsx("div",{children:r.jsx("select",{id:"chip",value:en(s.options).id,onChange:f=>d({chip:f.target.value}),children:Sn.map(f=>r.jsx("option",{value:f.id,children:f.label},f.id))})})]}),r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:"arduinoBuild",children:"Built with"}),r.jsxs("div",{children:[r.jsxs("select",{id:"arduinoBuild",value:Ot(s.options)?"arduino":"pio",onChange:f=>d({build:f.target.value}),children:[r.jsx("option",{value:"pio",children:"PlatformIO"}),r.jsx("option",{value:"arduino",children:"Arduino IDE"})]}),r.jsx("span",{className:"hint",children:"The pins are in a file of yours. The README says which"})]})]})]}),s.id==="desktop"&&r.jsx(ht,{p:{k:"int",label:"Window scale",min:1,max:8,hint:"How many of the PC's pixels each one is"},value:s.options.scale??1,onChange:f=>d({scale:f})})]}),r.jsxs("section",{children:[r.jsx("h3",{children:"Display"}),r.jsxs("div",{className:"field wide",children:[r.jsx("span",{className:"label",children:"Size"}),r.jsxs("div",{className:"parts four",children:[r.jsxs("label",{children:[r.jsx("span",{children:"Width"}),r.jsx(Qe,{value:n.width,p:{min:8,max:2048},onChange:f=>o({width:f},"w")})]}),r.jsxs("label",{children:[r.jsx("span",{children:"Height"}),r.jsx(Qe,{value:n.height,p:{min:8,max:2048},onChange:f=>o({height:f},"h")})]}),r.jsx("button",{type:"button",className:"small",onClick:()=>o(c),children:"Turn"})]})]}),r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:"sizes",children:"Common sizes"}),r.jsx("div",{children:r.jsxs("select",{id:"sizes",value:"",onChange:f=>{const[x,m]=f.target.value.split("x").map(Number);o({width:x,height:m})},children:[r.jsx("option",{value:"",disabled:!0,children:"Choose…"}),ur.map(([f,x])=>r.jsxs("option",{value:`${f}x${x}`,children:[f," × ",x]},`${f}x${x}`))]})})]}),r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:"format",children:n.custom.on?"Drawn here as":"Pixels"}),r.jsx("div",{children:r.jsx("select",{id:"format",value:i.id,onChange:f=>o({format:f.target.value}),children:pn.map(f=>r.jsx("option",{value:f.id,children:f.label},f.id))})})]}),i.cpp.includes("$e")&&!n.custom.on&&r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:"endian",children:"Byte order"}),r.jsx("div",{children:r.jsxs("select",{id:"endian",value:n.endian,onChange:f=>o({endian:f.target.value}),children:[r.jsx("option",{value:"big",children:"Big endian (most panels)"}),r.jsx("option",{value:"little",children:"Little endian"})]})})]})]}),r.jsxs("section",{children:[r.jsx("h3",{children:"Palette, for e-paper and the like"}),r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:"palettes",children:"Begin with"}),r.jsx("div",{children:r.jsxs("select",{id:"palettes",value:"",onChange:f=>{const x=Fn[Number(f.target.value)];o({format:x.format,palette:x.colors})},children:[r.jsx("option",{value:"",disabled:!0,children:"Choose…"}),Fn.map((f,x)=>r.jsx("option",{value:x,children:f.name},f.name))]})})]}),h.length>0&&r.jsx("ol",{className:"palette",start:"0",children:h.map((f,x)=>r.jsxs("li",{children:[r.jsx(At,{alpha:!1,label:`Color ${x}`,value:f,onChange:m=>o({palette:h.map((g,$)=>$===x?m:g)},`c${x}`)}),h.length>2&&x===h.length-1&&r.jsx("button",{type:"button",className:"small","aria-label":`Remove color ${x}`,onClick:()=>o({palette:h.slice(0,-1)}),children:"×"})]},x))}),h.length>0&&h.length<i.colors&&r.jsx("button",{type:"button",className:"small",onClick:()=>o({palette:[...h,"#808080"]}),children:"Add a color"}),i.colors>16&&r.jsx("p",{className:"hint",children:"It begins as black and white. To use more, choose types of your own, below."})]}),r.jsxs("section",{children:[r.jsx("h3",{children:"Types of your own"}),r.jsx(ht,{p:{k:"bool",label:"Use my own",hint:"A pixel_type and palette_type that you write. The browser can't compile them, so it draws with the kind of pixel above"},value:n.custom.on,onChange:f=>l({on:f})}),n.custom.on&&r.jsxs(r.Fragment,{children:[_("pixel_type","pixel","gfx::indexed_pixel<2>"),_("palette_type","palette","my_epaper_palette","Leave it empty if there's none"),n.custom.palette&&_("The palette is made with","instance","palette_type(my_colors)","Leave it empty if it's made with nothing"),_("Header to include","include","my_palette.hpp","One of yours, that has them in it")]})]})]})},hi=({title:t,onClose:e,children:n})=>{const s=T.useRef(null);return T.useEffect(()=>{s.current.open||s.current.showModal()},[]),r.jsxs("dialog",{ref:s,className:"projectDialog","aria-label":t,onClose:e,children:[r.jsx("h1",{children:t}),n]})},pr=({first:t,onCreate:e,onClose:n})=>{const[s,i]=T.useState(vs);return r.jsxs(hi,{title:"New project",onClose:n,children:[r.jsxs("p",{className:"hint",children:["You can change all of this later, under Project settings.",!t&&" This takes the place of the project that's open, so save that first if you want it."]}),r.jsxs("div",{className:"properties scrolling",children:[r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:"newName",children:"Name"}),r.jsx("div",{children:r.jsx(at,{id:"newName",value:s.name,check:ri,onChange:a=>i(o=>({...o,name:a}))})})]}),r.jsx(di,{project:s,change:a=>i(a)})]}),r.jsxs("div",{className:"buttons",children:[r.jsx("button",{type:"button",onClick:n,children:"Cancel"}),r.jsx("button",{type:"button",className:"primary",onClick:()=>e(s),children:"Create project"})]})]})},fr=({project:t,problems:e,onDownload:n,onClose:s})=>{const i=T.useMemo(()=>{try{return Dn(t,{preview:!0}).files.filter(a=>a.yours&&a.path!=="README.md").map(a=>a.path)}catch{return[]}},[t]);return r.jsxs(hi,{title:"Download",onClose:s,children:[e>0&&r.jsxs("p",{className:"error",children:[e===1?"There's a problem":`There are ${e} problems`," with this project. See Problems, at the bottom of the window."]}),r.jsxs("section",{children:[r.jsx("h2",{children:"The first time"}),r.jsx("p",{children:"Everything: a whole project, ready to build."}),r.jsx("button",{type:"button",className:"primary",onClick:()=>n(!1),children:"Download the whole project"})]}),r.jsxs("section",{children:[r.jsx("h2",{children:"After you've changed the design"}),r.jsx("p",{children:"Only what the designer writes. Unzip it over the folder that you have already, and your own code isn't touched."}),i.length>0&&r.jsxs("p",{className:"hint",children:["It leaves these out, as they're yours: ",i.map((a,o)=>r.jsxs("span",{children:[o>0&&", ",r.jsx("code",{children:a})]},a)),". If you've named a new event handler since, write it in ",r.jsx("code",{children:"ui_events.cpp"})," yourself."]}),r.jsx("button",{type:"button",onClick:()=>n(!0),children:"Download only the changes"})]}),r.jsx("div",{className:"buttons",children:r.jsx("button",{type:"button",onClick:s,children:"Cancel"})})]})},lt=(...t)=>`#${t.map(e=>e.toString(16).padStart(2,"0")).join("")}ff`,Ge=(t,e,n,s,i,a,o)=>({background:lt(...t),border:lt(...e),foreground:lt(...n),accent:lt(...s),"handle.background":lt(...i),"handle.border":lt(...s),border_width:a,radius:o,"handle.border_width":a+1,"handle.radius":255,track_radius:255,shadow_color:"#00000000","shadow.offset":[0,2],"shadow.blur":6,"shadow.spread":0,"shadow.inset":!1}),_r={dark:{normal:Ge([44,50,60],[84,94,110],[240,244,248],[33,150,243],[250,250,250],1,6),pressed:Ge([25,103,170],[33,150,243],[255,255,255],[66,170,255],[200,228,255],1,6),disabled:Ge([32,35,41],[52,57,66],[104,112,124],[72,82,94],[112,120,132],1,6),focused:Ge([50,60,74],[255,202,40],[255,255,255],[66,170,255],[255,236,179],2,6),hovered:Ge([56,64,76],[110,124,144],[255,255,255],[66,170,255],[255,255,255],1,6)},light:{normal:Ge([228,232,238],[176,184,196],[28,32,38],[25,118,210],[255,255,255],1,6),pressed:Ge([173,210,247],[25,118,210],[10,14,20],[13,92,172],[236,246,255],1,6),disabled:Ge([240,242,245],[214,219,226],[160,168,178],[190,198,208],[248,249,251],1,6),focused:Ge([236,240,246],[230,81,0],[10,14,20],[13,92,172],[255,243,224],2,6),hovered:Ge([218,225,234],[140,152,170],[10,14,20],[13,92,172],[255,255,255],1,6)}},mr=({project:t,change:e})=>{const[n,s]=T.useState(0),[i,a]=T.useState("all"),o=t.themes.find(c=>c.id===n)??t.themes[0],d=()=>{s(t.nextId),e(c=>({...c,nextId:c.nextId+1,themes:[...c.themes,{id:c.nextId,name:dt(c,"my_theme"),base:"dark",states:{}}]}))},l=(c,_)=>e(f=>({...f,themes:f.themes.map(x=>x.id===o.id?c(x):x)}),_&&`theme${o.id}:${i}:${_}`),p=i==="all"?ct:[i],h=(c,_)=>l(f=>{const x={...f.states};for(const m of p)x[m]={...x[m]},_===void 0?delete x[m][c]:x[m][c]=_;return{...f,states:x}},c);return r.jsxs("div",{className:"properties",children:[r.jsx("h2",{children:"Themes"}),r.jsx("p",{className:"hint",children:"How controls look in each state. Give one to a screen, and everything on it has it."}),r.jsxs("div",{className:"row",children:[t.themes.length>0&&r.jsx("select",{"aria-label":"Theme",value:o.id,onChange:c=>s(Number(c.target.value)),children:t.themes.map(c=>r.jsx("option",{value:c.id,children:c.name},c.id))}),r.jsx("button",{type:"button",className:"small",onClick:d,children:"New theme"}),o&&r.jsx("button",{type:"button",className:"small",onClick:()=>e(c=>({...jt(c,"theme",o.id),themes:c.themes.filter(_=>_.id!==o.id)})),children:"Delete"})]}),o&&r.jsxs(r.Fragment,{children:[r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:"themeName",children:"Name"}),r.jsx("div",{children:r.jsx(at,{id:"themeName",value:o.name,check:c=>Nt(t,c,o.id),onChange:c=>l(_=>({..._,name:c}))})})]}),r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:"themeBase",children:"Begins as"}),r.jsx("div",{children:r.jsxs("select",{id:"themeBase",value:o.base,onChange:c=>l(_=>({..._,base:c.target.value})),children:[r.jsx("option",{value:"dark",children:"Dark"}),r.jsx("option",{value:"light",children:"Light"})]})})]}),r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:"themeState",children:"State"}),r.jsx("div",{children:r.jsxs("select",{id:"themeState",value:i,onChange:c=>a(c.target.value),children:[r.jsx("option",{value:"all",children:"All of them"}),ct.map(c=>r.jsx("option",{value:c,children:c},c))]})})]}),[...new Set(Ct.map(c=>c.cat))].map(c=>r.jsxs("section",{children:[r.jsx("h3",{children:c}),Ct.filter(_=>_.cat===c).map(_=>{const f=p.map(N=>{var E;return(E=o.states[N])==null?void 0:E[_.n]}),x=f[0],m=f.some(N=>N!==void 0),g=f.some(N=>JSON.stringify(N)!==JSON.stringify(x)),$=_r[o.base][p[0]][_.n];return r.jsx("div",{className:m?"themed set":"themed",children:m?r.jsxs(r.Fragment,{children:[r.jsx(ht,{p:{..._,hint:g?"Different in some states":void 0},value:x??$,unset:null,onChange:N=>h(_.n,N)}),r.jsxs("button",{type:"button",className:"small",onClick:()=>h(_.n,void 0),children:["Reset ",_.label.toLowerCase()]})]}):r.jsxs("div",{className:"field",children:[r.jsx("span",{className:"label",children:_.label}),r.jsx("div",{children:r.jsx("button",{type:"button",className:"small",onClick:()=>h(_.n,$),children:"Change"})})]})},_.n)})]},c))]})]})},xr=t=>[...new Set(t.map(e=>e.cat))],gr=t=>{const e=t.replaceAll("_"," ");return e[0].toUpperCase()+e.slice(1)},ui=(t,e)=>{const n=[];return Ae(t,s=>e(s)&&n.push(s)),n},yr=({project:t,view:e,pages:n,change:s,select:i})=>{const a=mt(e,n),o=e.children.indexOf(a),d=()=>{const l=ki(t,e.id);s(()=>l.project),i([l.id])};return r.jsxs("section",{children:[r.jsx("h3",{children:e.type==="tab_view"?"Pages":"Tiles"}),r.jsxs("div",{className:"row",children:[e.children.map(l=>r.jsx("button",{type:"button",className:"small","aria-pressed":l===a,onClick:()=>i([l.id]),children:l.name},l.id)),r.jsx("button",{type:"button",className:"small",disabled:e.children.length>254,onClick:d,children:"Add one"})]}),e.children.length>1&&r.jsxs("div",{className:"row",children:[r.jsxs("button",{type:"button",className:"small",disabled:o<1,onClick:()=>s(l=>Jn(l,a.id,-1)),children:["Move ",a.name," earlier"]}),r.jsx("button",{type:"button",className:"small",disabled:o>e.children.length-2,onClick:()=>s(l=>Jn(l,a.id,1)),children:"Later"})]})]})},br=({project:t,nodes:e,screenId:n,change:s,commands:i,measured:a,pages:o,select:d})=>{var E;const[l]=e,p=l.id===n,h=e.length>1,c=e.map(v=>v.id),_=F(l).props.filter(v=>e.every(C=>F(C).props.some(B=>B.n===v.n&&B.k===v.k))&&!(p&&v.n==="framed")),f=(v,C)=>s(B=>i.update(B,c,v),`${c}:${C}`),x=v=>C=>v==="value"&&C===!0&&e.every(B=>B.type==="radio_button")?s(B=>$i(B,l.id)):f(B=>({...B,props:{...B.props,[v]:C}}),v),m=v=>C=>f(B=>({...B,bounds:{...B.bounds,[v]:C}}),v),g=v=>v===""||nn(t).has(v)?void 0:Nt(t,v),$=h?void 0:F(l).pages?l:F(l).inside?(E=U(t,l.id))==null?void 0:E.parent:void 0,N=e.some(Pe);return r.jsxs("div",{className:"properties",children:[r.jsx("h2",{children:h?`${e.length} controls`:p?"Screen":F(l).label}),!h&&r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:"controlName",children:"Name"}),r.jsx("div",{children:r.jsx(at,{id:"controlName",value:l.name,check:v=>Nt(t,v,l.id),onChange:v=>f(C=>({...C,name:v}))})})]}),$&&r.jsx(yr,{project:t,view:$,pages:o,change:s,select:d}),!p&&!N&&r.jsxs("div",{className:"field wide",children:[r.jsx("span",{className:"label",children:"Position and size"}),r.jsx("div",{className:"parts four",children:[["x","Left"],["y","Top"],["w","Width"],["h","Height"]].map(([v,C])=>{var B;return r.jsxs("label",{children:[r.jsx("span",{children:C}),r.jsx(Qe,{value:((B=a==null?void 0:a[l.id])==null?void 0:B[v])??l.bounds[v],p:v==="w"||v==="h"?{min:1,max:32767}:{},onChange:m(v)})]},v)})})]}),xr(_).map(v=>r.jsxs("section",{children:[r.jsx("h3",{children:v}),_.filter(C=>C.cat===v).map(C=>r.jsx(ht,{p:C,value:J(l,C.n),assets:t.assets,onChange:x(C.n),check:g,controls:C.k==="control"?ui(t,B=>C.of.includes(B.type)):void 0,unset:C.unset??(C.n==="background"?"See-through":"From the theme")},`${l.id}${C.n}`))]},v)),r.jsxs("section",{children:[r.jsx("h3",{children:"State"}),r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:"controlTheme",children:"Theme"}),r.jsx("div",{children:r.jsxs("select",{id:"controlTheme",value:l.theme,onChange:v=>f(C=>({...C,theme:Number(v.target.value)})),children:[r.jsx("option",{value:"0",children:p?"None (dark)":"From what it's in"}),r.jsx("option",{value:"-1",children:"Dark"}),r.jsx("option",{value:"-2",children:"Light"}),t.themes.map(v=>r.jsx("option",{value:v.id,children:v.name},v.id))]})})]}),!p&&r.jsxs(r.Fragment,{children:[!N&&r.jsx(ht,{p:{k:"bool",label:"Visible"},value:l.visible,onChange:v=>f(C=>({...C,visible:v}))}),r.jsx(ht,{p:{k:"bool",label:"Enabled"},value:l.enabled,onChange:v=>f(C=>({...C,enabled:v}))})]})]})]})},wr=({project:t,node:e,change:n,commands:s})=>{const{events:i}=F(e),a=ui(t,l=>F(l).over),o=(l,p)=>n(h=>s.update(h,[e.id],c=>{const _={...c.events,[l]:{handler:"",screen:0,...c.events[l],...p}};return!_[l].handler&&!_[l].screen&&!_[l].open&&delete _[l],{...c,events:_}})),d=l=>l===""?void 0:/^[A-Za-z_][A-Za-z0-9_]*$/.test(l)?Nt(t,l):"Use letters, digits and underscores";return r.jsxs("div",{className:"properties",children:[r.jsx("h2",{children:e.name}),i.length===0?r.jsx("p",{className:"hint",children:"It only shows something, so it has no events."}):r.jsxs("p",{className:"hint",children:["Name a function, and it's made in ",r.jsx("code",{children:"ui_events.cpp"}),". Double-click for the usual name."]}),i.map(l=>{var p,h,c;return r.jsxs("section",{children:[r.jsx("h3",{children:gr(l)}),r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:`h${l}`,children:"Handler"}),r.jsx("div",{children:r.jsx(at,{id:`h${l}`,value:((p=e.events[l])==null?void 0:p.handler)??"",placeholder:_n(e,l),check:d,onChange:_=>o(l,{handler:_}),onDoubleClick:()=>{var _;(_=e.events[l])!=null&&_.handler||o(l,{handler:_n(e,l)})}})})]}),!["paint","input","focus","blur"].includes(l)&&!l.startsWith("key")&&r.jsxs(r.Fragment,{children:[r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:`s${l}`,children:"Go to"}),r.jsx("div",{children:r.jsxs("select",{id:`s${l}`,value:((h=e.events[l])==null?void 0:h.screen)??0,onChange:_=>o(l,{screen:Number(_.target.value)}),children:[r.jsx("option",{value:"0",children:"Stay here"}),t.screens.map(_=>r.jsx("option",{value:_.id,children:_.name},_.id))]})})]}),a.length>0&&r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:`o${l}`,children:"Open"}),r.jsx("div",{children:r.jsxs("select",{id:`o${l}`,value:((c=e.events[l])==null?void 0:c.open)??0,onChange:_=>o(l,{open:Number(_.target.value)}),children:[r.jsx("option",{value:"0",children:"Nothing"}),a.map(_=>r.jsx("option",{value:_.id,children:_.name},_.id))]})})]})]})]},l)})]})},vr=()=>new Promise((t,e)=>{const n=indexedDB.open("uix_designer",1);n.onupgradeneeded=()=>n.result.createObjectStore("projects"),n.onsuccess=()=>t(n.result),n.onerror=()=>e(n.error)}),pi=async(t,e)=>{const n=await vr();try{return await new Promise((s,i)=>{const a=n.transaction("projects",t),o=e(a.objectStore("projects"));a.oncomplete=()=>s(o.result),a.onerror=()=>i(a.error)})}finally{n.close()}},kr=t=>pi("readwrite",e=>e.put(t,"last")),$r=()=>pi("readonly",t=>t.get("last")),Tr=(t,e)=>{switch(e.type){case"change":{const n=qn(e.change(t.present));return n===t.present?t:{past:e.key!==void 0&&e.key===t.key&&e.at-t.at<1e3?t.past:[...t.past.slice(-200),t.present],present:n,future:[],key:e.key,at:e.at}}case"undo":return t.past.length?{past:t.past.slice(0,-1),present:t.past.at(-1),future:[t.present,...t.future]}:t;case"redo":return t.future.length?{past:[...t.past,t.present],present:t.future[0],future:t.future.slice(1)}:t;case"open":return{past:[],present:qn(e.project),future:[]};default:return t}},Sr=t=>{const[e,n]=T.useReducer(Tr,void 0,()=>({past:[],present:t(),future:[]})),s=T.useCallback((i,a)=>n({type:"change",change:i,key:a,at:performance.now()}),[]);return{project:e.present,change:s,canUndo:e.past.length>0,canRedo:e.future.length>0,undo:T.useCallback(()=>n({type:"undo"}),[]),redo:T.useCallback(()=>n({type:"redo"}),[]),open:T.useCallback(i=>n({type:"open",project:i}),[])}},Cr=T.lazy(()=>Fe(()=>import("./CodePanel-oY9KgpgF.js"),__vite__mapDeps([0,1,2,3]))),gs=(t,e,n)=>{const s=URL.createObjectURL(new Blob([e],{type:n})),i=document.createElement("a");i.href=s,i.download=t,i.click(),setTimeout(()=>URL.revokeObjectURL(s),1e3)},Ir=(t,e)=>{const n=Ps(t,U(t,e).node.children.map(s=>s.id));return{...n,screens:n.screens.filter(s=>s.id!==e)}},Er=[.5,1,1.5,2,3,4,6],un=({tabs:t,value:e,onChange:n,label:s})=>r.jsx("div",{className:"tabs",role:"tablist","aria-label":s,children:t.map(([i,a])=>r.jsx("button",{type:"button",role:"tab","aria-selected":i===e,onClick:()=>n(i),children:a},i))}),fi=({node:t,screenId:e,selection:n,select:s})=>r.jsxs("li",{children:[r.jsxs("button",{type:"button","aria-current":n.includes(t.id)?"true":void 0,onClick:i=>s(i.ctrlKey||i.metaKey?[t.id,...n.filter(a=>a!==t.id&&a!==e)]:[t.id]),children:[t.name,r.jsxs("span",{className:"hint",children:[t.id===e?"screen":F(t).label.toLowerCase(),t.visible?"":", hidden"]})]}),t.children.length>0&&r.jsx("ul",{children:t.children.map(i=>r.jsx(fi,{node:i,screenId:e,selection:n,select:s},i.id))})]}),Nr=()=>{const{project:t,change:e,undo:n,redo:s,canUndo:i,canRedo:a,open:o}=Sr(vs),[d,l]=T.useState(),[p,h]=T.useState(!1),[c,_]=T.useState(0),[f,x]=T.useState(2),[m,g]=T.useState([2]),[$,N]=T.useState(null),[E,v]=T.useState(2),[C,B]=T.useState(!1),[j,M]=T.useState({}),[q,R]=T.useState({}),[L,ge]=T.useState(0),[we,de]=T.useState("properties"),[V,ae]=T.useState("assets"),[se,Ce]=T.useState({controls:{},assets:{}}),[Le,Ne]=T.useState([]),[ye,he]=T.useState(),ve=T.useRef([]),re=T.useRef(null),H=t.screens.find(u=>u.id===f)??t.screens[0],_e=T.useMemo(()=>{const u=m.map(b=>U(t,b)).filter(b=>b&&b.screen.id===H.id).map(b=>b.node);return u.length?u:[H]},[t,m,H]),ue=T.useCallback(u=>{g(u),de(b=>b==="events"&&u.length===1?b:b==="events"||b==="properties"?"properties":u[0]===void 0?b:"properties")},[]),oe=T.useCallback(u=>{x(u),g([u]),R({})},[]);T.useEffect(()=>M(u=>vi(t,m,u)),[t,m]);const pe=T.useCallback(u=>{o(u),_(b=>b+1),oe(u.screens[0].id),M({}),B(!1)},[o,oe]);T.useEffect(()=>{let u=!1;return(async()=>{try{const b=await $r();b&&!u?pe(dn(b)):u||l("first")}catch{}try{await be.defaultFont()}catch(b){he(b.message)}u||h(!0)})(),()=>{u=!0}},[pe]),T.useEffect(()=>{if(!p)return;const u=setTimeout(()=>kr(wn(t)).catch(()=>he("This browser won't keep your work. Save the project to a file")),800);return()=>clearTimeout(u)},[t,p]),T.useEffect(()=>{p&&be.prepare(t.assets).then(u=>u&&ge(b=>b+1),u=>he(u.message))},[t.assets,p]),T.useEffect(()=>{if(!ye)return;const u=setTimeout(()=>he(void 0),8e3);return()=>clearTimeout(u)},[ye]);const je=T.useCallback((u,b,S,I)=>{const A=zt(t,b,u,j);if(A===void 0)return;const O=nt(t,A,q),W=q[A]??{x:0,y:0},Q=F({type:u}).size,fe=Zt(t,u,{x:S.x-O.x+W.x,y:S.y-O.y+W.y,w:S.w??Q[0],h:S.h??Q[1]},A);return Object.assign(fe.props,I),e(ne=>pt(ne,A,fe)),ue([fe.id]),fe},[t,q,j,e,ue]),ze=u=>{const{container:b,pages:S}=F(_e[0]),I=U(t,zt(t,b||S?_e[0].id:H.id,u,j)).node,A=nt(t,I.id,q),[O,W]=F({type:u}).size,Q=I.children.length%6*8;je(u,I.id,{x:Math.round(A.x+Math.max(0,(A.w-O)/2))+Q,y:Math.round(A.y+Math.max(0,(A.h-W)/2))+Q})},De=(u,b,S)=>Be(u,b,I=>({...I,bounds:S(I.bounds)})),xt=T.useCallback((u,b,S,I)=>e(A=>{const O=U(A,u[0]).parent.id;if(I===void 0||I===O)return u.reduce((ne,Ee)=>De(ne,Ee,X=>({...X,x:X.x+b,y:X.y+S})),A);const W=nt(A,I,q),Q=q[I]??{x:0,y:0},fe=u.map(ne=>{const Ee=nt(A,ne,q),X=U(A,ne).node;return{...X,bounds:{...X.bounds,x:Ee.x+b-W.x+Q.x,y:Ee.y+S-W.y+Q.y}}});return Be(Is(A,u),I,ne=>({...ne,children:[...ne.children,...fe]}))}),[e,q]),ke=_e.filter(u=>u.id!==H.id),Ie=ke.filter(u=>!Pe(u)),Mt=()=>{if(ke.length){const u=U(t,ke[0].id).parent.id;e(b=>Ps(b,St(b,ke.map(S=>S.id)))),ue([u])}},Rt=()=>{ve.current=St(t,ke.map(u=>u.id)).map(u=>U(t,u).node)},gt=(u=ve.current)=>{var W;if(!u.length)return;const b=_e[0],S=u.includes(b)?((W=U(t,b.id).parent)==null?void 0:W.id)??H.id:b.id,I=new Map;for(const Q of u){const fe=zt(t,S,Q.type,j);fe!==void 0&&I.set(fe,[...I.get(fe)??[],Q])}if(!I.size)return he(`Select a ${F({type:F(u[0]).inside}).label.toLowerCase()} to paste that in`);let A=t;const O=[];for(const[Q,fe]of I){const ne=Ti(A,Q,fe,8,8);A=ne.project,O.push(...ne.ids)}e(()=>A),ue(O)},rn=(u,b,S)=>e(I=>(S?Ie.map(A=>A.id):St(I,Ie.map(A=>A.id))).reduce((A,O)=>De(A,O,W=>S?{...W,w:Math.max(1,W.w+u),h:Math.max(1,W.h+b)}:{...W,x:W.x+u,y:W.y+b}),I),`nudge${S}${m}`),yt=u=>e(b=>Ie.reduce((S,I)=>{const{parent:A}=U(S,I.id),O=U(S,I.id).node,W=A.children.filter(Q=>Q.id!==I.id);return Be(S,A.id,Q=>({...Q,children:u?[...W,O]:[O,...W]}))},b)),on=u=>e(b=>{const S=Ie.map(X=>({id:X.id,...nt(b,X.id)})),[I]=S,A={left:X=>[I.x-X.x,0],center:X=>[Math.round(I.x+I.w/2-X.x-X.w/2),0],right:X=>[I.x+I.w-X.x-X.w,0],top:X=>[0,I.y-X.y],middle:X=>[0,Math.round(I.y+I.h/2-X.y-X.h/2)],bottom:X=>[0,I.y+I.h-X.y-X.h]}[u];if(A)return S.reduce((X,Te)=>De(X,Te.id,Ke=>({...Ke,x:Ke.x+A(Te)[0],y:Ke.y+A(Te)[1]})),b);if(u==="width"||u==="height")return S.reduce((X,Te)=>De(X,Te.id,Ke=>u==="width"?{...Ke,w:I.w}:{...Ke,h:I.h}),b);const[O,W]=u==="across"?["x","w"]:["y","h"],Q=S.toSorted((X,Te)=>X[O]-Te[O]),fe=Q.at(-1),ne=(fe[O]+fe[W]-Q[0][O]-Q.reduce((X,Te)=>X+Te[W],0))/(Q.length-1);let Ee=Q[0][O];return Q.reduce((X,Te)=>{const Ke=Math.round(Ee)-Te[O];return Ee+=Te[W]+ne,De(X,Te.id,Un=>({...Un,[O]:Un[O]+Ke}))},b)}),rt=u=>{const b=u.ctrlKey||u.metaKey,S={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[u.key],I=u.key.toLowerCase(),A=O=>{u.preventDefault(),O()};if(S&&Ie.length)return A(()=>{const O=b?8:1;rn(S[0]*O,S[1]*O,u.shiftKey)});if(u.key==="Delete"||u.key==="Backspace")return A(Mt);if(u.key==="Escape"&&ke.length)return A(()=>ue([U(t,ke[0].id).parent.id]));if(b&&I==="c")return A(Rt);if(b&&I==="x")return A(()=>{Rt(),Mt()});if(b&&I==="v")return A(()=>gt());if(b&&I==="d")return A(()=>gt(St(t,ke.map(O=>O.id)).map(O=>U(t,O).node)));if(b&&I==="a")return A(()=>{const O=H.children.filter(W=>!Pe(W));ue(O.length?O.map(W=>W.id):[H.id])})};T.useEffect(()=>{const u=b=>{var I,A;if(!(b.ctrlKey||b.metaKey)||(A=(I=b.target).closest)!=null&&A.call(I,"input, textarea, .using"))return;const S=b.key.toLowerCase();(S==="z"||S==="y")&&(b.preventDefault(),(S==="y"||b.shiftKey?s:n)())};return window.addEventListener("keydown",u),()=>window.removeEventListener("keydown",u)},[n,s]);const bt=T.useCallback((u,b)=>{const S={...u,id:t.nextId,name:dt(t,Kn(u.name??u.file.replace(/\.[^.]*$/,"")))};return be.put(S.id,b),e(I=>({...I,nextId:Math.max(I.nextId,S.id+1),assets:[...I.assets,S]})),S},[t,e]),Ve=async(u,b)=>{const S=[];let I=t;const A=[];for(const O of u)try{if(O.name.endsWith(".uix.json")){pe(dn(await O.text()));return}const{asset:W,bytes:Q,warnings:fe}=await Ji(O);S.push(...fe.map(Ee=>`${O.name}: ${Ee}`));const ne={...W,id:I.nextId,name:dt(I,Kn(O.name.replace(/\.[^.]*$/,"")))};be.put(ne.id,Q),I={...I,nextId:ne.id+1,assets:[...I.assets,ne]},A.push(ne)}catch(W){S.push(W.message)}A.length&&(e(O=>({...O,nextId:Math.max(O.nextId,I.nextId),assets:[...O.assets,...A]})),b?A.forEach((O,W)=>Dt(O,b.node,{x:b.at.x+W*8,y:b.at.y+W*8})):ae("assets")),S.length&&he(S.join(". "))},Dt=(u,b,S)=>{const I=F(b).props.find(ne=>ne.k===u.kind);if(I)return e(ne=>Be(ne,b.id,Ee=>({...Ee,props:{...Ee.props,[I.n]:u.id}})));if(u.kind==="font")return;const A=u.kind==="icon"?"icon_box":"image_box",O=zt(t,b.id,A,j),W=u.kind==="icon"?Math.round(u.height*u.ratio):u.width??80,Q=u.height??80,fe=Math.min(1,t.display.width/W,t.display.height/Q);e(ne=>{const Ee=nt(ne,O,q),X=q[O]??{x:0,y:0},Te=Zt(ne,A,{x:S.x-Ee.x+X.x,y:S.y-Ee.y+X.y,w:Math.max(1,Math.round(W*fe)),h:Math.max(1,Math.round(Q*fe))});return Te.props[u.kind]=u.id,pt(ne,O,Te)})},Ut=u=>bt({kind:"icon",format:u.format,file:u.file,name:`${u.name}_icon`,height:Math.min(32,u.height??32),bits:4,ratio:(u.width??1)/(u.height??1)},be.bytes(u.id)),w=u=>bt({kind:"icon",format:"svg",file:`${u.name}.svg`,name:`${u.name}_icon`,height:24,bits:4,ratio:u.width/u.height},new TextEncoder().encode(u.svg)),y=u=>e(b=>({...jt(b,u.kind,u.id),assets:b.assets.filter(S=>S.id!==u.id)})),k=T.useMemo(()=>{if(!p)return[];try{return Dn(t,{preview:!0}).problems}catch(u){return[u.message]}},[t,p,L]),P=[...Object.entries(se.controls).map(([u,b])=>{var S;return{id:Number(u),text:`${(S=U(t,Number(u)))==null?void 0:S.node.name}: ${b}`}}),...Object.keys(se.assets).map(u=>{var b;return{text:`gfx can't read ${(b=t.assets.find(S=>S.id===Number(u)))==null?void 0:b.file}`}}),...k.map(u=>({text:u}))],G=async u=>{try{await be.prepare(t.assets);const{bytes:b}=hr(t,{update:u});gs(`${t.name}${u?"_changes":""}.zip`,b,"application/zip"),P.length&&(ae("problems"),he("It's been downloaded, but there are problems with it"))}catch(b){he(b.message)}},D=T.useCallback(u=>Ce(b=>JSON.stringify(b)===JSON.stringify(u)?b:u),[]),ee=T.useCallback(u=>Ne(b=>[{...u,at:performance.now()},...b].slice(0,200)),[]),K=T.useCallback(u=>{x(u),g([u])},[]),z=()=>{const u=t.nextId,b=dt(t,"screen1");e(S=>({...S,nextId:u+1,screens:[...S.screens,ks(u,b)]})),oe(u)},Z=()=>{const u=t.screens.filter(b=>b.id!==H.id);e(b=>jt(Ir(b,H.id),"screen",H.id)),oe(u[0].id)},$e=u=>{var S;const[b]=F(u).events;b&&!((S=u.events[b])!=null&&S.handler)&&e(I=>Be(I,u.id,A=>({...A,events:{...A.events,[b]:{screen:0,...A.events[b],handler:_n(u,b)}}}))),g([u.id]),de("events")},le={key:rt,setBounds:De,update:Cs},Y=ke.length>1,te=(u,b,S=2)=>r.jsx("button",{type:"button",disabled:Ie.length<S,onClick:()=>on(u),children:b},u);return r.jsxs("div",{className:"designer",onDragOver:u=>{u.dataTransfer.types.includes("Files")&&u.preventDefault()},onDrop:u=>{!u.defaultPrevented&&u.dataTransfer.files.length&&(u.preventDefault(),Ve([...u.dataTransfer.files]))},children:[r.jsxs("header",{children:[r.jsx("a",{href:"/uix_web/index.html",children:r.jsx("img",{src:xi,alt:"UIX home"})}),r.jsx("div",{className:"projectName",children:r.jsx(at,{label:"Project name",value:t.name,check:ri,onChange:u=>e(b=>({...b,name:u}))})}),r.jsx("button",{type:"button",onClick:()=>l("new"),children:"New"}),r.jsx("button",{type:"button",onClick:()=>re.current.click(),children:"Open"}),r.jsx("button",{type:"button",onClick:()=>gs(`${t.name}.uix.json`,wn(t),"application/json"),children:"Save"}),r.jsx("input",{ref:re,type:"file",hidden:!0,accept:".json",onChange:async u=>{const[b]=u.target.files;if(u.target.value="",b)try{pe(dn(await b.text()))}catch(S){he(S.message)}}}),r.jsx("button",{type:"button",disabled:C,onClick:()=>de("project"),title:"The platform, the size of the display, and its pixels",children:"Project settings"}),r.jsx("span",{className:"gap"}),r.jsx("button",{type:"button",disabled:!i||C,onClick:n,children:"Undo"}),r.jsx("button",{type:"button",disabled:!a||C,onClick:s,children:"Redo"}),r.jsxs("label",{className:"inline",children:["Zoom ",r.jsx("select",{value:E,onChange:u=>v(Number(u.target.value)),children:Er.map(u=>r.jsxs("option",{value:u,children:[u*100,"%"]},u))})]}),r.jsx("button",{type:"button",className:C?"try on":"try","aria-pressed":C,onClick:()=>{B(!C),N(null),Ne([]),ae(C?"assets":"events")},children:C?"Stop":"Try it"}),r.jsx("span",{className:"gap"}),r.jsx("button",{type:"button",className:"primary",onClick:()=>l("download"),children:"Download"})]}),r.jsxs("aside",{className:"left",inert:C,children:[r.jsx("h2",{children:"Controls"}),bi.map(u=>r.jsxs("section",{children:[r.jsx("h3",{children:u}),r.jsx("div",{className:"toolbox",children:En.filter(b=>b.group===u).map(b=>r.jsx("button",{type:"button",draggable:!0,"aria-pressed":$===b.type,title:"Drag it to the screen, or click and draw it. Double-click puts one in the middle",onDragStart:S=>{S.dataTransfer.setData("application/x-uix-control",b.type),S.dataTransfer.effectAllowed="copy"},onClick:S=>S.detail===0?ze(b.type):S.detail===1&&N($===b.type?null:b.type),onDoubleClick:()=>{N(null),ze(b.type)},children:b.label},b.type))})]},u)),r.jsx("h2",{children:"Outline"}),r.jsx("ul",{className:"outline",children:r.jsx(fi,{node:H,screenId:H.id,selection:m,select:ue})})]}),r.jsxs("main",{children:[r.jsxs("div",{className:"screens",children:[r.jsx(un,{label:"Screens",tabs:t.screens.map(u=>[u.id,u.name]),value:H.id,onChange:oe}),r.jsx("button",{type:"button",className:"small",disabled:C,onClick:z,children:"Add a screen"}),t.screens.length>1&&r.jsxs("button",{type:"button",className:"small",disabled:C,onClick:Z,children:["Remove ",H.name]})]}),r.jsxs("div",{className:"arrange",role:"toolbar","aria-label":"Arrange",inert:C,children:[r.jsx("span",{children:"Align"}),[["left","Left"],["center","Center"],["right","Right"],["top","Top"],["middle","Middle"],["bottom","Bottom"]].map(([u,b])=>te(u,b)),r.jsx("span",{children:"Same"}),te("width","Width"),te("height","Height"),r.jsx("span",{children:"Space"}),te("across","Across",3),te("down","Down",3),r.jsx("span",{children:"Bring"}),r.jsx("button",{type:"button",disabled:!Ie.length,onClick:()=>yt(!0),children:"To front"}),r.jsx("button",{type:"button",disabled:!Ie.length,onClick:()=>yt(!1),children:"To back"})]}),!p&&r.jsx("div",{className:"surfaceRoom",children:r.jsx(ys,{children:"Opening your project"})}),p&&r.jsx(aa,{project:t,screenId:H.id,selection:m,select:ue,change:e,insert:je,move:xt,tool:$,setTool:N,zoom:E,using:C,scrolls:q,setScrolls:R,pages:j,setPages:M,assetsVersion:L,onProblems:D,onEvent:ee,onScreen:K,commands:le,onOpen:$e,onFiles:Ve,onAsset:(u,b,S)=>Dt(t.assets.find(I=>I.id===u),b,S)},c),r.jsx("p",{className:"status hint",children:C?"You're using it: the mouse is a finger, and the keyboard works. Shift+Escape gives the keyboard back.":$?"Draw it on the screen, or click for its usual size. Escape forgets it.":Y?`${ke.length} selected. They line up with ${_e[0].name}, the first.`:"Hold Alt while you drag to stop it snapping. Arrow keys move, and with Shift they resize."})]}),r.jsxs("aside",{className:"right",inert:C,children:[r.jsx(un,{label:"Settings",tabs:[["properties","Properties"],["events","Events"],["themes","Themes"],["project","Project"]],value:we,onChange:de}),we==="properties"&&r.jsx(br,{project:t,nodes:_e,screenId:H.id,change:e,commands:le,pages:j,select:ue}),we==="events"&&r.jsx(wr,{project:t,node:_e[0],change:e,commands:le},_e[0].id),we==="themes"&&r.jsx(mr,{project:t,change:e}),we==="project"&&!d&&r.jsx(di,{project:t,change:e})]}),r.jsxs("footer",{children:[r.jsx(un,{label:"More",tabs:[["assets","Assets"],["code","Code"],["events","What happened"],["problems",P.length?`Problems (${P.length})`:"Problems"]],value:V,onChange:ae}),V==="assets"&&p&&r.jsx(ua,{project:t,change:e,makeIcon:Ut,addIcon:w,errors:se.assets,remove:y,onFiles:u=>Ve(u)}),V==="code"&&p&&r.jsx(T.Suspense,{fallback:r.jsx("p",{className:"hint",children:"Loading…"}),children:r.jsx(Cr,{project:t,version:L})}),V==="events"&&(Le.length?r.jsx("ol",{className:"log",children:Le.map(u=>r.jsxs("li",{children:[r.jsx("b",{children:u.name})," ",u.type,["value_changed","release"].includes(u.type)?` ${u.value}`:"",u.handler&&r.jsxs("code",{children:[u.handler,"()"]})]},`${u.at}${u.name}${u.type}`))}):r.jsx("p",{className:"hint",children:'Choose "Try it" and use the screen. What each control sends shows here.'})),V==="problems"&&(P.length?r.jsx("ul",{className:"log",children:P.map((u,b)=>r.jsxs("li",{children:[u.id?r.jsx("button",{type:"button",className:"small",onClick:()=>{const S=U(t,u.id);S&&(x(S.screen.id),g([u.id]),de("properties"))},children:"Show"}):null," ",u.text]},b))}):r.jsx("p",{className:"hint",children:"There are none."}))]}),(d==="new"||d==="first")&&r.jsx(pr,{first:d==="first",onClose:()=>l(void 0),onCreate:async u=>{l(void 0),be.clear();try{await be.defaultFont()}catch(b){he(b.message)}pe(u)}}),d==="download"&&r.jsx(fr,{project:t,problems:P.length,onClose:()=>l(void 0),onDownload:u=>{l(void 0),G(u)}}),ye&&r.jsxs("div",{className:"notice",role:"status",children:[ye,r.jsx("button",{type:"button",className:"small",onClick:()=>he(void 0),children:"Close"})]})]})},Ar=Object.freeze(Object.defineProperty({__proto__:null,default:Nr},Symbol.toStringTag,{value:"Module"}));export{Ar as D,Dn as g};
