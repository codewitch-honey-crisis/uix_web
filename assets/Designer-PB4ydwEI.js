const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/CodePanel-DxxGzzAn.js","assets/main-DojmdJgE.js","assets/main-kdV_vO75.css","assets/CodeBlock-CcWw9k_q.js"])))=>i.map(i=>d[i]);
var ii=Object.defineProperty;var ai=(e,t,n)=>t in e?ii(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var yt=(e,t,n)=>ai(e,typeof t!="symbol"?t+"":t,n);import{_ as Ue,r as S,j as r,L as hs,l as ri}from"./main-DojmdJgE.js";const dn=[{id:"rgb16",label:"16-bit color (RGB565)",module:"rgb16",bits:16,cpp:"gfx::rgb_pixel<16, gfx::endian::$e>"},{id:"rgb18",label:"18-bit color (RGB666)",module:"rgb18",bits:24,cpp:"gfx::rgb666_pixel<gfx::endian::$e>"},{id:"rgb24",label:"24-bit color (RGB888)",module:"rgb24",bits:24,cpp:"gfx::rgb_pixel<24, gfx::endian::$e>"},{id:"rgb8",label:"8-bit color (RGB332)",module:"rgb8",bits:8,cpp:"gfx::rgb_pixel<8>"},{id:"gsc8",label:"8-bit gray",module:"gsc8",bits:8,cpp:"gfx::gsc_pixel<8>"},{id:"gsc4",label:"4-bit gray",module:"gsc4",bits:4,cpp:"gfx::gsc_pixel<4>"},{id:"gsc2",label:"2-bit gray",module:"gsc2",bits:2,cpp:"gfx::gsc_pixel<2>"},{id:"gsc1",label:"Black and white, 1-bit",module:"gsc1",bits:1,cpp:"gfx::gsc_pixel<1>"},{id:"indexed1",label:"Palette, 2 colors",module:"indexed4",bits:1,colors:2,cpp:"gfx::indexed_pixel<1>"},{id:"indexed2",label:"Palette, 4 colors",module:"indexed4",bits:2,colors:4,cpp:"gfx::indexed_pixel<2>"},{id:"indexed4",label:"Palette, 16 colors",module:"indexed4",bits:4,colors:16,cpp:"gfx::indexed_pixel<4>"},{id:"indexed8",label:"Palette, 256 colors",module:"indexed8",bits:8,colors:256,cpp:"gfx::indexed_pixel<8>"}],ft=e=>dn.find(t=>t.id===e.format)??dn[0],Mn=[{name:"Black, white",format:"indexed1",colors:["#000000","#ffffff"]},{name:"Black, white, red e-paper",format:"indexed2",colors:["#000000","#ffffff","#c8202a"]},{name:"Black, white, yellow e-paper",format:"indexed2",colors:["#000000","#ffffff","#e6b800"]},{name:"Black, white, yellow, red e-paper",format:"indexed2",colors:["#000000","#ffffff","#e6b800","#c8202a"]},{name:"Seven color e-paper",format:"indexed4",colors:["#000000","#ffffff","#2f8f4e","#2f4fa8","#c03a2b","#e8c93a","#d9762b"]},{name:"Six color e-paper",format:"indexed4",colors:["#000000","#ffffff","#e8c93a","#c03a2b","#2f4fa8","#2f8f4e"]}],kn=e=>{const{colors:t}=ft(e);if(!t)return[];const n=e.palette.length?e.palette:["#000000","#ffffff"];return Array.from({length:t},(s,i)=>n[i]??n[0])},oi=["top_left","top_center","top_right","center_left","center","center_right","bottom_left","bottom_center","bottom_right"],un=e=>e.map(t=>[t.replaceAll("_"," "),t]),Me=(e,t,n,s,i,a)=>({n:e,k:"enum",label:t,type:n,options:un(s),d:i,...a}),ce=[{n:"text",k:"text",label:"Text",d:"",cat:"Text"},{n:"font",k:"font",label:"Font",d:0,cat:"Text"},{n:"font_size",k:"int",label:"Font size",d:0,min:0,max:500,cat:"Text",zero:"fits the control"},Me("text_justify","Alignment","uix::text_justify",oi,4,{cat:"Text"})],On=Me("text_orientation","Direction","uix::text_orientation",["horizontal","vertical_up","vertical_down"],0,{cat:"Text"}),Ft={n:"margins",k:"ints",label:"Margins",parts:["left","top","right","bottom"],d:[0,0,0,0],cat:"Text"},Dn=[{n:"icon",k:"icon",label:"Icon",d:0,cat:"Icon"},Me("icon_side","Side of the text","uix::icon_side",["left","right","top","bottom"],0,{cat:"Icon",part:!0}),{n:"icon_gap",k:"int",label:"Gap",d:4,min:0,max:200,cat:"Icon",part:!0}],wt=[{n:"range",k:"ints",label:"Range",parts:["minimum","maximum"],d:[0,100],cat:"Value"},{n:"step",k:"int",label:"Step",d:1,min:1,max:1e9,cat:"Value"},{n:"value",k:"int",label:"Value",d:0,min:-2e9,max:2e9,cat:"Value"}],vt=Me("orientation","Direction","uix::uix_orientation",["horizontal","vertical"],0,{cat:"Layout"}),Rn={n:"angles",k:"ints",label:"Angles",parts:["start","sweep"],d:[135,270],cat:"Look",angle:!0},Fn={n:"cache",k:"bool",label:"Keep what's drawn",d:!1,cat:"Memory",cache:!0,hint:"Faster, for a copy of it in memory"},Ye=[{n:"background",k:"paint",label:"Background",d:null,cat:"Look"},{n:"framed",k:"bool",label:"Framed",d:!1,cat:"Look",hint:"Drawn as a box, in its theme"}],Un={n:"box_size",k:"int",label:"Box size",d:0,min:0,max:500,cat:"Look",zero:"goes with the font"},an=[{n:"font",k:"font",label:"Font",d:0,cat:"Text",list:!0},{n:"list_font_size",cpp:"font_size",k:"int",label:"Font size",d:16,min:1,max:200,cat:"Text",list:!0},{n:"row_height",k:"int",label:"Row height",d:0,min:0,max:500,cat:"Layout",list:!0,zero:"from the font"},{n:"items",k:"lines",label:"Rows",d:"",cat:"Value",list:!0}],zn=["none","character","word"],Bn={n:"page",k:"int",label:"First shown",d:0,min:0,max:254,cat:"Value",part:!0,hint:"Which page it begins with, from 0"},De=["click","press","release"],Ve=["value_changed","press","release"],Fe=["focus","blur","key_press","key_release"],$n=[{type:"label",label:"Label",group:"Common",size:[100,24],props:[...ce,On,Me("text_wrap","Wrap","uix::text_wrap",zn,0,{cat:"Text"}),Ft,...Dn,{n:"color",k:"paint",label:"Color",d:null,cat:"Look"},{n:"background",k:"paint",label:"Background",d:null,cat:"Look"},{n:"autosize",k:"bool",label:"Size to the text",d:!1,cat:"Layout",hint:"The control is as big as its text. It needs a font size"}],events:[...De],start:{text:"$name",font_size:16,text_justify:3}},{type:"button",label:"Button",group:"Common",size:[100,36],container:!0,props:[...ce,On,{...Ft,d:[6,3,6,3]},...Dn],events:[...De,...Fe],start:{text:"$name",font_size:16}},{type:"slider",label:"Slider",group:"Common",size:[140,28],props:[...wt,vt],events:[...Ve,...Fe]},{type:"switch_control",label:"Switch",base:"switch",group:"Common",size:[56,28],props:[{n:"value",k:"bool",label:"On",d:!1,cat:"Value"},vt],events:[...Ve,...Fe]},{type:"progress_bar",label:"Progress bar",group:"Common",size:[140,16],props:[...wt,vt],events:[],start:{value:50}},{type:"knob",label:"Knob",group:"Common",size:[72,72],props:[...wt,Rn],events:[...Ve,...Fe]},{type:"gauge",label:"Gauge",group:"Common",size:[96,96],props:[...wt,Rn,Me("pointer","Pointer","uix::gauge_pointer",["arc","needle","both"],0,{cat:"Look"}),{n:"marks",k:"int",label:"Marks",d:0,min:0,max:255,cat:"Look"},{n:"line_width",k:"int",label:"Line width",d:0,min:0,max:200,cat:"Look",zero:"a tenth of the gauge"}],events:[],start:{value:50}},{type:"check_box",label:"Check box",group:"Input",size:[130,28],props:[...ce.slice(0,3),Un,{n:"value",k:"bool",label:"Ticked",d:!1,cat:"Value"}],events:[...Ve,...Fe],start:{text:"$name",font_size:16}},{type:"radio_button",label:"Radio button",group:"Input",size:[130,28],props:[...ce.slice(0,3),Un,{n:"group",k:"group",label:"Group",d:"",cat:"Value",part:!0,hint:"Choosing one clears the others in its group"},{n:"value",k:"bool",label:"Chosen",d:!1,cat:"Value"}],events:[...Ve,...Fe],start:{text:"$name",font_size:16}},{type:"spin_box",label:"Spin box",group:"Input",size:[130,36],needsFont:!0,props:[ce[1],{...ce[2],zero:"half of the height"},...wt,{n:"decimals",k:"int",label:"Decimals",d:0,min:0,max:9,cat:"Value",hint:"Where the point's drawn. The value is a whole number still"}],events:[...Ve,...Fe]},{type:"text_box",label:"Text box",group:"Input",size:[160,34],silent:!0,props:[{n:"buffer",k:"int",label:"Fixed buffer",d:0,min:0,max:65535,cat:"Memory",zero:"memory that grows",hint:"In bytes, with the terminator"},ce[1],{...ce[2],d:16,min:1},{n:"multiline",k:"bool",label:"Several lines",d:!1,cat:"Text"},{...ce[3],auto:e=>e.props.multiline?0:3},Me("text_wrap","Wrap","uix::text_wrap",zn,0,{cat:"Text",auto:e=>e.props.multiline?2:0}),{...Ft,d:[8,6,8,6]},{n:"hint",k:"text",label:"Hint",d:"",cat:"Text"},{n:"password",k:"character",label:"Password",d:"",cat:"Value",hint:"What's drawn for each character, such as *"},{n:"accepted",k:"text",label:"Accepts only",d:"",cat:"Value",hint:"The characters that can be typed. Empty is any"},{n:"max_length",k:"int",label:"Longest",d:0,min:0,max:1e6,cat:"Value",zero:"as long as there's room for"},{n:"read_only",k:"bool",label:"Read-only",d:!1,cat:"Value"},{...ce[0],cat:"Value"}],events:["value_changed","press","release",...Fe],start:{hint:"$name"}},{type:"keyboard",label:"Keyboard",group:"Input",size:[300,120],needsFont:!0,props:[ce[1],{...ce[2],zero:"goes with the keys"},{...Ft,label:"Space around",d:[4,4,4,4],cat:"Layout",part:!0},{n:"gap",k:"int",label:"Space between",d:4,min:0,max:100,cat:"Layout"},{n:"first_page",k:"enum",label:"Begins with",options:[["letters"],["digits"],["symbols"]],d:0,cat:"Layout"},{n:"target",k:"control",label:"Types into",of:["text_box","console"],d:0,cat:"Value",zero:"Whatever has the focus"},Ye[0]],events:["press","release"]},{type:"list",label:"List",group:"Lists",size:[120,100],props:[...an,{n:"margin",k:"int",label:"Margin",d:8,min:0,max:200,cat:"Layout"},{n:"lines",k:"bool",label:"Lines between rows",d:!0,cat:"Look"},{n:"selectable",k:"bool",label:"Selectable",d:!1,cat:"Value"},{n:"selected",k:"int",label:"Selected row",d:-1,min:-1,max:1e6,cat:"Value"}],events:[...Ve,"click",...Fe],start:{items:`First
Second
Third`,selectable:!0}},{type:"drop_down",label:"Drop-down",group:"Lists",size:[130,32],props:[...an,{n:"hint",k:"text",label:"Hint",d:"",cat:"Text"},{n:"rows",k:"int",label:"Rows shown",d:5,min:1,max:255,cat:"Layout"},{n:"selected",k:"int",label:"Selected row",d:-1,min:-1,max:1e6,cat:"Value"}],events:[...Ve,...Fe],start:{items:`First
Second
Third`,hint:"Choose"}},{type:"roller",label:"Roller",group:"Lists",size:[90,110],props:[...an.map(e=>e.n==="row_height"?{...e,zero:"twice the font"}:e),{n:"selected",k:"int",label:"Chosen row",d:0,min:0,max:1e6,cat:"Value"}],events:[...Ve,...Fe],start:{items:`First
Second
Third`}},{type:"panel",label:"Panel",group:"Containers",size:[140,100],container:!0,props:Ye,events:[...De],start:{framed:!0}},{type:"scroll_panel",label:"Scroll panel",group:"Containers",size:[140,100],container:!0,scrolls:!0,props:[...Ye,{n:"margin",k:"int",label:"Margin",d:0,min:0,max:500,cat:"Layout",hint:"Space after what's in it"},{n:"scroll_ways",k:"bools",label:"Scrolls",parts:["across","down"],d:[!0,!0],cat:"Layout"}],events:[...De],start:{framed:!0}},{type:"tab_view",label:"Tab view",group:"Containers",size:[200,140],pages:"tab_page",needsFont:!0,props:[ce[1],{...ce[2],d:16,min:1,zero:void 0},{n:"bar_height",k:"int",label:"Tabs' height",d:0,min:0,max:500,cat:"Layout",zero:"from the font"},{n:"at_bottom",k:"bool",label:"Tabs at the bottom",d:!1,cat:"Layout"},Bn,...Ye],events:["value_changed"]},{type:"tab_page",label:"Tab page",base:"page",inside:"tab_view",container:!0,size:[1,1],props:[{n:"title",k:"text",label:"On its tab",d:"",cat:"Text",part:!0},...Ye],events:[...De],start:{title:"$name"}},{type:"tile_view",label:"Tile view",group:"Containers",size:[200,140],pages:"tile",props:[Bn,{n:"focusable",k:"bool",label:"Takes the focus",d:!0,cat:"Value",hint:"So that the arrow keys go from tile to tile"},...Ye],events:["value_changed","focus","blur"]},{type:"tile",label:"Tile",inside:"tile_view",container:!0,size:[1,1],props:[{n:"place",k:"ints",label:"Place on the grid",parts:["column","row"],d:[0,0],min:0,max:255,cat:"Layout"},...Ye],events:[...De],start:{}},{type:"message_box",label:"Message box",group:"Over the screen",size:[1,1],over:!0,needsFont:!0,props:[ce[1],{...ce[1],n:"title_font",label:"Title's font",zero:"the same"},{...ce[2],d:16,min:8,zero:void 0},{n:"title",k:"text",label:"Title",d:"",cat:"Text"},ce[0],{n:"buttons",k:"lines",label:"Buttons",d:"",cat:"Value",most:3,hint:"Up to three. The first has the focus when it opens"},{n:"escapes",k:"bool",label:"Escape closes it",d:!0,cat:"Value"},{n:"box_width",k:"int",label:"Width",d:0,min:0,max:32767,cat:"Layout",zero:"from the display and the font"},{...Ye[0],label:"Over the screen",unset:"Half-clear black"}],events:["value_changed"],start:{title:"$name",text:"What it says",buttons:`Cancel
OK`}},{type:"image_box",label:"Image",group:"Pictures",size:[80,80],props:[{n:"image",k:"image",label:"Image",d:0,cat:"Look"},Me("fit","Fit","uix::image_fit",["contain","cover","none"],0,{cat:"Look"}),Me("rotation","Rotation","uix::rotation",["none","rotate90","rotate180","rotate270"],0,{cat:"Look"}),{n:"background_color",k:"color",label:"Background",d:null,cat:"Look"},Fn],events:[...De]},{type:"icon_box",label:"Icon",group:"Pictures",size:[40,40],props:[{n:"icon",k:"icon",label:"Icon",d:0,cat:"Look"},Me("rotation","Rotation","uix::rotation",["none","rotate90","rotate180","rotate270"],0,{cat:"Look"}),{n:"color",k:"paint",label:"Color",d:null,cat:"Look"}],events:[...De]},{type:"painter",label:"Painter",group:"Pictures",size:[80,80],props:[{n:"opaque",k:"bool",label:"Paints every pixel",d:!1,cat:"Look"}],events:["paint",...De]},{type:"graph",label:"Graph",group:"Data",size:[160,90],props:[{n:"range",k:"ints",label:"Range",parts:["minimum","maximum"],d:[0,100],cat:"Value"},{n:"line_width",k:"int",label:"Line width",d:0,min:0,max:50,cat:"Look",zero:"from the height"},{n:"grid",k:"ints",label:"Grid",parts:["across","down"],d:[10,10],cat:"Look"},{n:"grid_color",k:"color",label:"Grid color",d:null,cat:"Look"},{n:"background_color",k:"color",label:"Background",d:null,cat:"Look"},{n:"lines",k:"graph_lines",label:"Lines",d:[],cat:"Value"},Fn],events:[],start:{lines:[{color:"#00c853ff",samples:61},{color:"#ffa000ff",samples:61}]}},{type:"battery",label:"Battery",group:"Data",size:[46,22],props:[{n:"level",k:"int",label:"Level",d:100,min:0,max:100,cat:"Value"},{n:"low_level",k:"int",label:"Low at",d:15,min:0,max:100,cat:"Value"},{n:"low_color",k:"color",label:"Color when low",d:null,cat:"Look"},{n:"charging",k:"bool",label:"Charging",d:!1,cat:"Value"},vt],events:[],start:{level:70}},{type:"qr_code",label:"QR code",group:"Data",size:[90,90],props:[{n:"correction",k:"enum",label:"Error correction",type:"uix::qr_correction",options:un(["low","medium","quartile","high"]),d:1,cat:"Value",part:!0},{n:"text",k:"text",label:"Text",d:"",cat:"Value",checked:"correction"},{n:"color",k:"color",label:"Color",d:null,cat:"Look"},{n:"background_color",k:"color",label:"Background",d:null,cat:"Look"}],events:[...De],start:{text:"https://example.com"}},{type:"barcode",label:"Barcode",group:"Data",size:[140,50],props:[{n:"type",k:"enum",label:"Kind",type:"uix::barcode_type",options:un(["code128","ean13"]),d:0,cat:"Value",part:!0},{n:"text",k:"text",label:"Text",d:"",cat:"Value",checked:"type"},vt,{n:"color",k:"color",label:"Color",d:null,cat:"Look"},{n:"background_color",k:"color",label:"Background",d:null,cat:"Look"}],events:[...De],start:{text:"UIX-2"}},{type:"console",label:"Console",group:"Data",size:[200,110],props:[ce[1],{...ce[2],d:16,zero:"the largest that its grid fits at"},{n:"grid",k:"ints",label:"Grid",parts:["columns","rows"],d:[0,0],min:0,max:1e3,cat:"Layout",hint:"0 is as many as fit"},{n:"history",k:"int",label:"History",d:0,min:0,max:1e4,cat:"Memory",hint:"Lines to scroll back to"},{n:"depth",k:"enum",label:"Colors kept",options:[["24-bit"],["16-bit"],["256"],["16"]],d:0,cat:"Memory",part:!0,hint:"Fewer take less memory. They're all drawn here"},{n:"foreground_color",k:"color",label:"Text color",d:null,cat:"Look"},{n:"background_color",k:"color",label:"Background",d:null,cat:"Look"},{n:"bold_is_bright",k:"bool",label:"Bold is bright",d:!0,cat:"Look"},{n:"ice_colors",k:"bool",label:"iCE colors",d:!1,cat:"Look",hint:"Bright backgrounds in place of blinking"},{n:"draws_boxes",k:"bool",label:"UIX draws boxes",d:!0,cat:"Look",hint:"Lines and blocks. Turn it off to take them from the font"},{n:"cursor_visible",k:"bool",label:"Shows the cursor",d:!0,cat:"Cursor"},{n:"cursor_blinks",k:"bool",label:"Blinks",d:!0,cat:"Cursor",part:!0},Me("cursor_style","Shape","uix::console_cursor",["block","underline","bar"],0,{cat:"Cursor"}),Me("dialect","Behaves as","uix::console_dialect",["vt102","ansi_sys"],0,{cat:"Terminal"}),{n:"newline_returns",k:"bool",label:"Newline returns",d:!1,cat:"Terminal",hint:"For lines that end in only \\n"},{n:"follow",k:"bool",label:"Follows the cursor",d:!0,cat:"Terminal"},{n:"local_echo",k:"bool",label:"Local echo",d:!1,cat:"Terminal"},{...ce[0],label:"Begins with",hint:"\\e is an escape character: \\e[1;32m is green"},Me("encoding","Encoding","uix::text_encoding",["utf8","latin1","cp437","cp1252"],0,{cat:"Terminal"})],events:["input",...De,"focus","blur"],start:{text:`\\e[1;32mReady\\e[0m
> `}}],li=new Map($n.map(e=>[e.type,e])),U=e=>li.get(e.type),ci=[...new Set($n.map(e=>e.group).filter(Boolean))],Ie=e=>!!(U(e).inside||U(e).over),ps=e=>e.replace(/\\e/g,"\x1B").replace(/\r?\n/g,`\r
`),J=(e,t)=>{const n=U(e).props.find(s=>s.n===t);return n&&(e.props[t]===void 0?n.auto?n.auto(e):n.d:e.props[t])},di=["press","move","release","cancel","click","value_changed","enter","leave","focus","blur","key_press","key_release"],lt=["normal","pressed","disabled","focused","hovered"],Ct=[{n:"background",k:"paint",label:"Background",cat:"Box"},{n:"border",k:"paint",label:"Border",cat:"Box"},{n:"border_width",k:"int",label:"Border width",min:0,max:255,cat:"Box"},{n:"radius",k:"int",label:"Corner radius",min:0,max:255,cat:"Box"},{n:"foreground",k:"paint",label:"Text and icons",cat:"Colors"},{n:"accent",k:"paint",label:"Accent",cat:"Colors"},{n:"handle.background",k:"paint",label:"Handle",cat:"Handle"},{n:"handle.border",k:"paint",label:"Handle border",cat:"Handle"},{n:"handle.border_width",k:"int",label:"Handle border width",min:0,max:255,cat:"Handle"},{n:"handle.radius",k:"int",label:"Handle radius",min:0,max:255,cat:"Handle"},{n:"track_radius",k:"int",label:"Track radius",min:0,max:255,cat:"Handle"},{n:"shadow_color",k:"color",label:"Shadow color",cat:"Shadow"},{n:"shadow.offset",k:"ints",label:"Shadow offset",parts:["x","y"],d:[0,2],cat:"Shadow"},{n:"shadow.blur",k:"int",label:"Shadow blur",min:0,max:100,d:6,cat:"Shadow"},{n:"shadow.spread",k:"int",label:"Shadow spread",min:-100,max:100,d:0,cat:"Shadow"},{n:"shadow.inset",k:"bool",label:"Shadow inside",d:!1,cat:"Shadow"}],fs=["across","down","diagonal","outward"],Tt=e=>e!==null&&typeof e=="object",hn=(e,t)=>`on_${e.name}_${t==="value_changed"?"changed":t}`,pn=2,fn=1,ms=()=>({version:pn,name:"my_ui",nextId:10,display:{width:320,height:240,format:"rgb16",endian:"big",palette:[],custom:{on:!1,pixel:"",palette:"",instance:"",include:""}},target:{id:"desktop",options:{}},assets:[{id:fn,name:"poppins",kind:"font",format:"ttf",file:"Poppins-Latin.ttf"}],themes:[],screens:[_s(2,"main_screen")]}),_s=(e,t)=>({id:e,type:"panel",name:t,theme:0,visible:!0,enabled:!0,bounds:{x:0,y:0,w:0,h:0},props:{background:"#101216ff"},events:{},children:[]}),xs=new Set("alignas alignof and and_eq asm auto bitand bitor bool break case catch char char16_t char32_t class compl const constexpr const_cast continue decltype default delete do double dynamic_cast else enum explicit export extern false float for friend goto if inline int long mutable namespace new noexcept not not_eq nullptr operator or or_eq private protected public register reinterpret_cast return short signed sizeof static static_assert static_cast struct switch template this thread_local throw true try typedef typeid typename union unsigned using virtual void volatile wchar_t while xor xor_eq main setup loop Arduino uix gfx ui std pixel_type palette_type display_type surface_type palette width height initialize show showing INPUT OUTPUT HIGH LOW abs access atoi bind bsearch ceil clock close connect cos dup erf exit exp fabs fork free gamma getenv index j0 j1 jn labs link listen lcd log malloc open pause pipe pow printf puts qsort raise rand read recv remove rename rindex round select send shutdown signal sin sleep socket sqrt stderr stdin stdout strdup sync system tan time tolower toupper truncate unlink wait write y0 y1 yn".split(" ")),Nt=(e,t,n)=>{if(!/^[A-Za-z][A-Za-z0-9_]*$/.test(t))return"Use letters, digits and underscores, and begin with a letter";if(xs.has(t)||t.includes("__"))return`C++ or uix uses "${t}" already`;if(Qt(e,n).has(t.toLowerCase()))return`Something else is called "${t}"`},Qt=(e,t)=>{const n=new Set;Pe(e,s=>{s.id!==t&&n.add(s.name.toLowerCase()),s.props.group&&n.add(s.props.group.toLowerCase())});for(const s of[e.assets,e.themes])for(const i of s)i.id!==t&&n.add(i.name.toLowerCase());return n},Gn=e=>{let t=e.normalize("NFKD").replace(/[^\w]+/g,"_").replace(/_+/g,"_").replace(/^_+|_+$/g,"").toLowerCase();return(!t||!/^[a-z]/.test(t))&&(t=`item_${t}`),t.slice(0,48).replace(/_+$/,"")},ct=(e,t)=>{const n=Qt(e);let s=t.replace(/\d+$/,"")||t;if(!n.has(t.toLowerCase())&&!xs.has(t))return t;for(let i=1;;++i)if(!n.has((s+i).toLowerCase()))return s+i},gs=(e,t)=>{const n=U({type:t}).base??t,s=Qt(e);for(let i=1;;++i)if(!s.has(n+i))return n+i},Pe=(e,t)=>{const n=(s,i,a)=>{t(s,i,a);for(const o of s.children)n(o,s,a)};for(const s of e.screens)n(s,null,s)},F=(e,t)=>{let n;return Pe(e,(s,i,a)=>{s.id===t&&(n={node:s,parent:i,screen:a})}),n},bs=(e,t,n)=>{if(e.id===t)return n(e);let s=!1;const i=e.children.map(a=>{const o=bs(a,t,n);return s||(s=o!==a),o});return s?{...e,children:i}:e},Ge=(e,t,n)=>({...e,screens:e.screens.map(s=>bs(s,t,n))}),ys=(e,t,n)=>t.reduce((s,i)=>Ge(s,i,n),e),ws=(e,t)=>{const n=new Set(t),s=i=>({...i,children:i.children.filter(a=>!n.has(a.id)).map(s)});return{...e,screens:e.screens.map(s)}},St=(e,t)=>{const n=new Set(t),s=[];return Pe(e,(i,a)=>{if(n.has(i.id)){for(let o=a;o;o=F(e,o.id).parent)if(n.has(o.id))return;s.push(i.id)}}),s},tt=(e,t,n={})=>{const s=[];for(let l=F(e,t);l!=null&&l.parent;l=F(e,l.parent.id))s.push(l);if(!s.length)return{x:0,y:0,w:e.display.width,h:e.display.height};const{w:i,h:a}=s[0].node.bounds;let o=0,u=0;for(const{node:l,parent:p}of s){const d=n[p.id];o+=l.bounds.x-((d==null?void 0:d.x)??0),u+=l.bounds.y-((d==null?void 0:d.y)??0)}return{x:o,y:u,w:i,h:a}},Yt=(e,t,n,s)=>{var d,c,f;const i=U({type:t}),a=gs(e,t),o={};for(const[m,x]of Object.entries(i.start??{}))o[m]=x==="$name"?a:structuredClone(x);i.props.some(m=>m.n==="font")&&(o.font=((d=e.assets.find(m=>m.kind==="font"))==null?void 0:d.id)??0);const u=(c=F(e,s))==null?void 0:c.node;t==="radio_button"&&(o.group=((f=u==null?void 0:u.children.find(m=>m.type===t&&m.props.group))==null?void 0:f.props.group)??ct(e,"options1")),t==="tile"&&u&&(o.place=ks(u));const l={id:e.nextId,type:t,name:a,theme:0,visible:!0,enabled:!0,bounds:{x:0,y:0,w:i.size[0],h:i.size[1],...n},props:o,events:{},children:[]};if(!i.pages)return l;let p=ht(e,e.screens[0].id,l);for(let m=0;m<2;++m)p=ht(p,l.id,Yt(p,i.pages,{},l.id));return F(p,l.id).node},vs=e=>Math.max(e.id,...e.children.map(vs)),ht=(e,t,n)=>({...Ge(e,t,s=>({...s,children:[...s.children,n]})),nextId:Math.max(e.nextId,vs(n)+1)}),ks=e=>{for(let t=0;;++t)if(!e.children.some(n=>{const[s,i]=J(n,"place");return s===t&&i===0}))return[t,0]},Vn=(e,t,n)=>{const{inside:s,over:i}=U({type:n}),a=U(t);return i?e.screens.some(o=>o.id===t.id):a.pages?a.pages===n:!s&&!!a.container},mt=(e,t={})=>e.children.find(n=>n.id===t[e.id])??e.children[J(e,"page")]??e.children[0],Ut=(e,t,n,s)=>{for(let i=F(e,t);i;i=i.parent&&F(e,i.parent.id)){if(Vn(e,i.node,n))return i.node.id;const a=U(i.node).pages&&mt(i.node,s);if(a&&Vn(e,a,n))return a.id}},Wn=(e,t,n)=>{for(let s=F(e,t);s!=null&&s.parent;s=F(e,s.parent.id))if(U(s.parent).pages&&mt(s.parent,n)!==s.node)return!1;return!0},ui=(e,t,n)=>{let s=n;for(const i of t)for(let a=F(e,i);a!=null&&a.parent;a=F(e,a.parent.id))U(a.parent).pages&&mt(a.parent,s)!==a.node&&(s={...s,[a.parent.id]:a.node.id});return s},$s=e=>{const{w:t,h:n}=e.bounds;if(e.type!=="tab_view")return{x:0,y:0,w:t,h:n};const s=Math.min(n,J(e,"bar_height")||Math.floor(J(e,"font_size")*9/4));return{x:0,y:J(e,"at_bottom")?0:s,w:t,h:n-s}},Hn=e=>{const{width:t,height:n}=e.display,s=(o,u)=>u&&Object.keys(u).some(l=>u[l]!==o.bounds[l])?{...o,bounds:u}:o,i=o=>{const u=U(o).pages&&$s(o),l=o.children.map(p=>i(s(p,U(p).over?{x:0,y:0,w:t,h:n}:u)));return l.some((p,d)=>p!==o.children[d])?{...o,children:l}:o},a=e.screens.map(i);return a.some((o,u)=>o!==e.screens[u])?{...e,screens:a}:e},hi=(e,t)=>{const n=Yt(e,U(F(e,t).node).pages,{},t);return{project:ht(e,t,n),id:n.id}},Kn=(e,t,n)=>{const{node:s,parent:i}=F(e,t),a=i.children.indexOf(s),o=i.children.toSpliced(a,1);return o.splice(Math.max(0,a+n),0,s),Ge(e,i.id,u=>({...u,children:o}))},en=e=>{const t=new Map;return Pe(e,n=>{n.type==="radio_button"&&n.props.group&&t.set(n.props.group,[...t.get(n.props.group)??[],n])}),t},pi=(e,t)=>{const{group:n}=F(e,t).node.props,s=n?en(e).get(n).filter(i=>i.id!==t&&i.props.value).map(i=>i.id):[];return Ge(ys(e,s,i=>({...i,props:{...i.props,value:!1}})),t,i=>({...i,props:{...i.props,value:!0}}))},fi=(e,t,n,s=0,i=0)=>{let a=e;const o=new Map,u=new Map,l=(d,c,f,m)=>{const{children:x,..._}=structuredClone(d),g=Qt(a).has(d.name.toLowerCase()),$={..._,id:a.nextId,name:g?gs(a,d.type):d.name,bounds:{...d.bounds,x:d.bounds.x+f,y:d.bounds.y+m},children:[]},{group:E}=$.props;E&&c!==t?(u.has(E)||u.set(E,ct(a,E)),$.props.group=u.get(E)):E&&($.props.value=!1);const N=F(a,c).node;$.type==="tile"&&N.children.some(v=>String(J(v,"place"))===String(J($,"place")))&&($.props.place=ks(N)),a=ht(a,c,$),o.set(d.id,$.id);for(const v of x)l(v,$.id,0,0);return $.id},p=n.map(d=>l(d,t,s,i));for(const d of o.values())a=Ge(a,d,c=>o.has(c.props.target)?{...c,props:{...c.props,target:o.get(c.props.target)}}:c);return{project:a,ids:p}},Ss=(e,t)=>{const n=[];for(const s of t)Pe({screens:[F(e,s).node]},i=>n.push(i.id));return n.reduce((s,i)=>Et(Et(s,"open",i),"control",i),ws(e,t))},Et=(e,t,n)=>{const s=i=>{const a={...i.props};for(const u of U(i).props)u.k===t&&a[u.n]===n&&(a[u.n]=0);const o=Object.fromEntries(Object.entries(i.events).map(([u,l])=>[u,(t==="screen"||t==="open")&&l[t]===n?{...l,[t]:0}:l]));return{...i,theme:t==="theme"&&i.theme===n?0:i.theme,props:a,events:o,children:i.children.map(s)}};return{...e,screens:e.screens.map(s)}},At=e=>[1,3,5,7].map(t=>t<e.length?parseInt(e.slice(t,t+2),16):255),zt=e=>{const[t,n,s,i]=At(e);return(t<<24|n<<16|s<<8|i)>>>0},mi=(e,t)=>e.slice(0,7)+Math.max(0,Math.min(255,Math.round(t))).toString(16).padStart(2,"0"),_i=Object.assign({"./wasm/uix_gsc1.js":()=>Ue(()=>import("./uix_gsc1-DTppxht5.js"),[]),"./wasm/uix_gsc2.js":()=>Ue(()=>import("./uix_gsc2-BiNRP4Gy.js"),[]),"./wasm/uix_gsc4.js":()=>Ue(()=>import("./uix_gsc4-CeStY5Xd.js"),[]),"./wasm/uix_gsc8.js":()=>Ue(()=>import("./uix_gsc8-Bdnl0zJD.js"),[]),"./wasm/uix_indexed4.js":()=>Ue(()=>import("./uix_indexed4-CtVOcC0M.js"),[]),"./wasm/uix_indexed8.js":()=>Ue(()=>import("./uix_indexed8-CX0RlniY.js"),[]),"./wasm/uix_rgb16.js":()=>Ue(()=>import("./uix_rgb16-CHxu4uRR.js"),[]),"./wasm/uix_rgb18.js":()=>Ue(()=>import("./uix_rgb18-DRoJhe3R.js"),[]),"./wasm/uix_rgb24.js":()=>Ue(()=>import("./uix_rgb24-DomEkRLe.js"),[]),"./wasm/uix_rgb8.js":()=>Ue(()=>import("./uix_rgb8-DNrCPt9I.js"),[])}),rn=new Map,xi=e=>{if(!rn.has(e)){const t=_i[`./wasm/uix_${e}.js`];if(!t)return Promise.reject(new Error(`There's no wasm module for ${e}. Run build-web.ps1`));rn.set(e,t().then(n=>n.default()))}return rn.get(e)};class Sn{static async create(t){const n=new Sn;if(n.m=await xi(ft(t).module),!n.m._uix_add_page)throw new Error("The WebAssembly is older than the designer. Run build-web.ps1");return n.scratch=n.m._malloc(65536),n.scratchSize=65536,n.sent=new Set,n.width=t.width,n.height=t.height,n.pixels=n.m._uix_start(t.width,t.height),n.palette(t),n}palette(t){kn(t).forEach((n,s)=>this.m._uix_palette(s,zt(n)))}put(...t){const n=t.map(a=>typeof a=="string"?new TextEncoder().encode(a.replaceAll("\0","")+"\0"):a),s=n.reduce((a,o)=>a+(o.length+7&-8),0);s>this.scratchSize&&(this.m._free(this.scratch),this.scratch=this.m._malloc(s),this.scratchSize=s);let i=this.scratch;return n.map(a=>{const o=i;return this.m.HEAPU8.set(a,o),i+=a.length+7&-8,o})}draw(){const t=this.m._uix_update();return{image:t&1?new ImageData(new Uint8ClampedArray(this.m.HEAPU8.buffer,this.pixels,this.width*this.height*4).slice(),this.width,this.height):void 0,more:(t&2)!==0}}assets(t,n){const s={};for(const i of t)if(i.kind==="icon"){const a=n.bitmap(i),o=`${i.id}:${i.height}:${i.bits}`;if(!a||this.sent.has(o))continue;const[u]=this.put(a.data);this.m._uix_icon(i.id,a.width,a.height,i.bits,u,a.data.length);for(const l of this.sent)typeof l=="string"&&l.startsWith(`${i.id}:`)&&this.sent.delete(l);this.sent.add(o)}else if(!this.sent.has(i.id)){const a=n.bytes(i.id);if(!a)continue;const[o,u]=this.put(i.format,a),l=(i.kind==="font"?this.m._uix_font:this.m._uix_image)(i.id,o,u,a.length);l===0?this.sent.add(i.id):s[i.id]=l}return s}paint(t,n,s,i){const a=i===null?[]:Tt(i)?i.stops:[{at:0,color:i}],o=new Uint8Array(new Uint32Array(a.map(c=>zt(c.color))).buffer),u=new Uint8Array(new Int32Array(a.map(c=>Math.round(c.at*10))).buffer),[l,p,d]=this.put(s,o,u);t(...n,l,a.length,Tt(i)?fs.indexOf(i.fit):0,p,d)}themes(t){for(const n of t)this.m._uix_theme(n.id,n.base==="light"?1:0),lt.forEach((s,i)=>{for(const[a,o]of Object.entries(n.states[s]??{}))if(["background","border","foreground","accent","handle.background","handle.border"].includes(a))this.paint(this.m._uix_style_paint,[n.id,i],a,o);else{const[u]=this.put(a),[l,p]=Array.isArray(o)?o:[a==="shadow_color"?zt(o):Number(o),0];this.m._uix_style(n.id,i,u,l,p)}})}set(t,n){const s=J(t,n.n),i=t.id;if(n.auto&&t.props[n.n]===void 0)return 1;const a=(o,u=0,l=0,p=0)=>this.m._uix_number(i,this.put(n.n)[0],o,u,l,p);switch(n.k){case"int":case"enum":return a(s);case"bool":return n.cache?1:a(s?1:0);case"ints":return a(...s);case"bools":return a(...s.map(Number));case"text":return this.m._uix_text(i,...this.put(n.n,t.type==="console"?ps(s):s));case"lines":case"group":return this.m._uix_text(i,...this.put(n.n,s));case"character":return a(s.codePointAt(0)??0);case"control":return 1;case"font":case"icon":case"image":return s?this.m._uix_asset(i,this.put(n.n)[0],s):1;case"color":if(s===null)return 1;case"paint":return s===null?1:this.paint(this.m._uix_paint_value,[i],n.n,s);case"graph_lines":{const o=new Uint8Array(new Uint32Array(s.map(c=>zt(c.color))).buffer),u=new Uint8Array(new Int32Array(s.map(c=>c.samples)).buffer),[l,p,d]=this.put(n.n,o,u);return this.m._uix_paint_value(i,l,s.length,0,p,d),this.m._uix_samples(i,0,Math.max(0,...s.map(c=>c.samples)))}}return 0}bounds(t,n){this.m._uix_bounds(t,n.x,n.y,n.w,n.h)}boundsOf(t){const n=this.m._uix_get_bounds(t)>>2,[s,i,a,o]=this.m.HEAP32.subarray(n,n+4);return{x:s,y:i,w:a,h:o}}sync(t,n,{live:s=!1,scrolls:i={},pages:a={},opened:o=0}={}){this.m._uix_clear(),this.themes(t.themes);const u={},l={},p=new Set,d=(c,f)=>{var g;const m=f===0;p.add(c.id),this.m._uix_add(c.id,this.put(c.type)[0],f),!m&&!Ie(c)&&this.bounds(c.id,c.bounds),this.m._uix_use_theme(c.id,c.theme);for(const $ of U(c).props)c.type==="scroll_panel"&&m&&$.n==="framed"||this.set(c,$)===-1&&(u[c.id]=$.k==="text"?`${U(c).label} can't hold that text`:`The ${$.k} couldn't be read`);this.m._uix_finish(c.id),U(c).inside&&this.m._uix_add_page(c.id,f),(g=c.events.input)!=null&&g.handler&&this.m._uix_number(c.id,this.put("input")[0],1,0,0,0);const[x,_]=this.put("visible","enabled");!c.visible&&s&&!Ie(c)&&this.m._uix_number(c.id,x,0,0,0,0),c.enabled||this.m._uix_number(c.id,_,0,0,0,0),c.type==="label"&&J(c,"autosize")&&(l[c.id]=this.boundsOf(c.id));for(const $ of c.children)d($,c.id)};for(const c of t.screens)(s||c.id===n)&&d(c,0);Pe(t,c=>{!s&&!p.has(c.id)||(U(c).pages&&c.children.length&&this.m._uix_page(c.id,mt(c,s?{}:a).id),c.props.target&&this.m._uix_number(c.id,this.put("target")[0],c.props.target,0,0,0))}),this.m._uix_root(n),o&&(this.open(o),l[o]=this.boundsOf(o));for(const[c,f]of Object.entries(i))this.m._uix_scroll(Number(c),f.x,f.y);return{problems:u,sizes:l}}open(t){this.m._uix_open(t,1)}root(t){this.m._uix_root(t)}scroll(t,n,s){this.m._uix_scroll(t,n,s)}pointer(t,n,s,i){this.m._uix_pointer(t,n,s?1:0,i?1:0)}key(t,n,s,i){this.m._uix_key(t,n,s,i?1:0)}samples(t,n,s){this.m._uix_samples(t,n,s)}events(){const t=this.m._uix_event_count();if(t===0)return[];const n=this.m._uix_events()>>2,s=Array.from({length:t},(i,a)=>({id:this.m.HEAP32[n+a*3],type:this.m.HEAP32[n+a*3+1],value:this.m.HEAP32[n+a*3+2]}));return this.m._uix_events_clear(),s}}const Ze=8,Bt=(e,t)=>[e,e+t/2,e+t],Xn=(e,t)=>{const n=[],s=[],i=(a,o,u,l)=>a.push({at:o,from:u,until:l});for(const a of e){for(const o of Bt(a.x,a.w))i(n,o,a.y,a.y+a.h);for(const o of Bt(a.y,a.h))i(s,o,a.x,a.x+a.w);n.push({at:a.x-Ze,from:a.y,until:a.y+a.h,side:2},{at:a.x+a.w+Ze,from:a.y,until:a.y+a.h,side:0}),s.push({at:a.y-Ze,from:a.x,until:a.x+a.w,side:2},{at:a.y+a.h+Ze,from:a.x,until:a.x+a.w,side:0})}for(const a of Bt(t.x,t.w))i(n,a,t.y,t.y+t.h);for(const a of Bt(t.y,t.h))i(s,a,t.x,t.x+t.w);return n.push({at:t.x+Ze,from:t.y,until:t.y+t.h,side:0},{at:t.x+t.w-Ze,from:t.y,until:t.y+t.h,side:2}),s.push({at:t.y+Ze,from:t.x,until:t.x+t.w,side:0},{at:t.y+t.h-Ze,from:t.x,until:t.x+t.w,side:2}),{x:n,y:s}},Yn=(e,t,n,s,i)=>{let a;for(const o of s){const u=t+n*o/2;for(const l of e){if(l.side!==void 0&&l.side!==o)continue;const p=l.at-u;Math.abs(p)<=i&&Number.isInteger(p)&&(!a||Math.abs(p)<Math.abs(a.by))&&(a={by:p,line:l})}}return a},Zn=(e,t,{sidesX:n=[0,2,1],sidesY:s=[0,2,1],reach:i=5}={})=>{const a=Yn(e.x,t.x,t.w,n,i),o=Yn(e.y,t.y,t.h,s,i),u=(a==null?void 0:a.by)??0,l=(o==null?void 0:o.by)??0,p=[];return a&&p.push({x1:a.line.at,x2:a.line.at,y1:Math.min(a.line.from,t.y+l),y2:Math.max(a.line.until,t.y+l+t.h)}),o&&p.push({y1:o.line.at,y2:o.line.at,x1:Math.min(o.line.from,t.x+u),x2:Math.max(o.line.until,t.x+u+t.w)}),{dx:u,dy:l,guides:p}},qn=e=>{const t=Math.min(...e.map(s=>s.x)),n=Math.min(...e.map(s=>s.y));return{x:t,y:n,w:Math.max(...e.map(s=>s.x+s.w))-t,h:Math.max(...e.map(s=>s.y+s.h))-n}},gi=["none","character","Enter","Escape","Tab","Backspace","Delete","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End","PageUp","PageDown","Insert","next","previous"],bi=18,yi=e=>{const t=(e.shiftKey?1:0)|(e.ctrlKey?2:0)|(e.altKey?4:0)|(e.metaKey?8:0),n=/^F(\d+)$/.exec(e.key);if(n&&Number(n[1])<=12)return{code:bi+Number(n[1])-1,character:0,modifiers:t};const s=gi.indexOf(e.key);return s>1?{code:s,character:0,modifiers:t}:[...e.key].length===1?{code:1,character:e.key.codePointAt(0),modifiers:t}:void 0},wi=(e,t)=>{const n=Math.pow(2,t)-1,s=new DataView(e),i=t/8;let a=Math.ceil(s.byteLength/4*i);const o=new Uint8ClampedArray(a);let u=0,l=0,p=0;for(let d=0;d<s.byteLength;d+=4){const c=s.getUint8(d+3);if(t===8){o[u++]=c;continue}const f=c/255,m=Math.round(n*f);switch(t){case 1:{l<<=1,l|=m,++p===8&&(p=0,o[u++]=l,l=0);continue}case 2:{l<<=2,l|=m,(p+=2)===8&&(p=0,o[u++]=l,l=0);continue}case 4:{l<<=4,l|=m,(p+=4)===8&&(p=0,o[u++]=l,l=0);continue}}throw new Error("Unsupported bit depth")}return p>0&&(o[u]=l<<8-p),o.buffer},Cs=e=>{let t=e.toString(16);return t.length===1?"0"+t:t},mn=(e,t=0)=>{let n='"';if(e){const s=new DataView(e);let i=t;for(let a=0;a<s.byteLength;a++){a>0&&i%80===0&&a<s.byteLength-1&&(n+=`"\r
    "`);let o=s.getUint8(a);if(o<128){const u=String.fromCharCode(o);switch(u){case"\r":n+="\\r";break;case`
`:n+="\\n",a<s.byteLength-1&&(n+=`"\r
    "`),i=0;break;case"	":n+="\\t";break;case'"':n+='\\"';break;case"\\":n+="\\\\";break;default:n+=u;break}}else n+=`\\x${Cs(o)}`,a<s.byteLength-1&&/[0-9A-Fa-f]/.test(String.fromCharCode(s.getUint8(a+1)))&&(n+='""');++i}}else n+="...";return n+'"'},_n=(e,t)=>{let n="";if(e){(!t||t===0)&&(t=30);const s=new DataView(e);for(let i=0;i<s.byteLength;++i){i%t===0&&(i<s.byteLength-1?n+=`\r
    `:n+=`\r
`);let a="0x"+Cs(s.getUint8(i));i<s.byteLength-1&&(a+=", "),n+=a}}else n="...";return n},Jn=(e,t,n,s)=>{let i="";return n?(i=`static const char* ${e}`,s&&(i+=" PROGMEM"),i+=` = ${mn(t,18+e.length)};`,i):(i=`const char* ${e}`,s&&(i+=" PROGMEM"),i+=` = ${mn(t,18+e.length)};`,i)},Qn=(e,t,n,s,i)=>{let a="";return n?(a=`static const uint8_t ${e}[]`,s&&(a+=" PROGMEM"),a+=` = {${_n(t,i)}};`,a):(a=`const uint8_t ${e}[]`,s&&(a+=" PROGMEM"),a+=` = {${_n(t,i)}};`,a)},tn=e=>!!e&&e!=="C",vi=e=>tn(e)?".hpp":".h",ki=(e,t)=>tn(e)||t?".cpp":".c",js=e=>{const{identifier:t,page:n,outputType:s,arduino:i,separate:a,usage:o,declarations:u,implementation:l}=e,p=tn(s),d=`${t}${vi(s)}`,c=`${t}${ki(s,i)}`,f=t.toUpperCase()+(p?"_HPP":"_H"),m=t.toUpperCase()+"_IMPLEMENTATION",x=`// Automatically generated by https://codewitch-honey-crisis.github.io/gfx_web/${n}\r
`;let _=x;return a?(_+=`// ${c} goes with this header: add it to your project\r
`,_+=`\r
// USAGE:\r
`,_+=`#if 0\r
`,s==="GFX3"&&(_+=`#include <gfx.hpp>\r
`),_+=`#include "${d}"\r
`):(_+=`// #define ${m} in exactly one\r
`,_+=`// translation unit (${p||i?".cpp":".c/.cpp"} file) before including this header\r
`,_+=`\r
// USAGE:\r
`,_+=`#if 0\r
`,s==="GFX3"&&(_+=`#include <gfx.hpp>\r
`),_+=`#define ${m}\r
`,_+=`#include "${d}"\r
`,_+=`#undef ${m}\r
`),_+=o??"",_+=`#endif\r
`,_+=`#ifndef ${f}\r
`,_+=`#define ${f}\r
`,_+=u,_+=`#endif // ${f}\r
`,a?{header:_,source:`${x}#include "${d}"\r
\r
${l}`,headerName:d,sourceName:c}:(_+=`\r
#ifdef ${m}\r
${l}#endif // ${m}\r
`,{header:_,source:void 0,headerName:d,sourceName:c})},Ts=(e,t,n,s,i)=>{const a=s?" GFX_PROGMEM":"";return n?`static const char ${e}[]${a} = ${mn(t,24+e.length)};`:`static const uint8_t ${e}[]${a} = {${_n(t,i)}};`},$i=e=>e?"gfx::progmem_stream":"gfx::const_buffer_stream",Si=(e,t,n)=>{const s=`sizeof(${e})${t?" - 1":""}`;return n?`GFX_PROGMEM_ADDRESS(${e}), ${s}`:`${t?`(const uint8_t*)${e}`:e}, ${s}`},Ns=e=>e.type.endsWith("/json")||e.type.endsWith("/xml")||e.type.endsWith("+xml")||e.type.startsWith("text/"),Wt=(e,t)=>e&&e.name&&e.name.toLowerCase().endsWith(t.toLowerCase()),Ci=e=>{const t=e.name.toLowerCase();return t.endsWith(".ttf")||t.endsWith(".otf")},ji=(e,t)=>{let n=1;switch(t){case"scale_1_2":n=.5;break;case"scale_1_4":n=.25;break;case"scale_1_8":n=.125;break;default:return e}return{width:Math.ceil(e.width*n),height:Math.ceil(e.height*n)}},Cn=e=>{if(Wt(e,".fon"))return"fon";if(e.type==="image/jpeg")return"jpg";if(e.type==="image/svg+xml")return"svg";if(Wt(e,".tvg"))return"tvg";if(e.type==="image/png")return"png";if(Wt(e,".vlw"))return"vlw";if(Ci(e))return"ttf"},Es=(e,t,n)=>{switch(e){case"fon":return"Windows 3.1 raster font";case"vlw":return"Processing antialiased raster font";case"ttf":return Wt(t,".otf")?"OpenType vector font":"TrueType vector font";case"jpg":return"JPEG image";case"png":return"PNG image";case"svg":return"Scalable Vector Graphic";case"tvg":return"TinyVG binary vector graphic"}return n?"constant data stream":"constant source data"},Ti={png:{include:"gfx_png_image.hpp",decoder:"png_image_decoder",type:"raster_image",image:!0},jpg:{include:"gfx_jpg_image.hpp",decoder:"jpg_image_decoder",type:"raster_image",image:!0},svg:{include:"gfx_svg_image.hpp",decoder:"svg_image_decoder",type:"vector_image",image:!0},tvg:{include:"gfx_tvg_image.hpp",decoder:"tvg_image_decoder",type:"vector_image",image:!0},fon:{include:"gfx_win_font.hpp",decoder:"win_font_decoder",type:"raster_font",extra:"nullptr, "},vlw:{include:"gfx_vlw_font.hpp",decoder:"vlw_font_decoder",type:"raster_font",extra:""},ttf:{include:"gfx_ttf_font.hpp",decoder:"ttf_font_decoder",type:"vector_font",extra:"0, "}},Ni={pt:72,pc:6,mm:25.4,cm:2.54,in:1},es=e=>{const t=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(px|pt|pc|mm|cm|in|em|ex)?\s*$/i.exec(e??"");if(!t)return 0;const n=Number(t[1]),s=(t[2]??"px").toLowerCase();return n>0?s==="px"?n:s==="em"?n*16:s==="ex"?n*8:n/Ni[s]*96:0},As=e=>{const t=new DOMParser().parseFromString(e,"image/svg+xml").documentElement;if(!t||t.localName!=="svg")return;let n=es(t.getAttribute("width")),s=es(t.getAttribute("height"));const i=(t.getAttribute("viewBox")??"").trim().split(/[\s,]+/).map(Number);for(i.length===4&&i[2]>0&&i[3]>0?(n===0&&s===0&&(n=i[2],s=i[3]),n===0&&(n=s*i[2]/i[3]),s===0&&(s=n*i[3]/i[2])):(n===0&&(n=300),s===0&&(s=150));n>32767||s>32767;)n/=2,s/=2;const a=o=>Math.max(1,Math.ceil(o-1/256));return{width:a(n),height:a(s)}},jn=e=>{const t=new DataView(e);let n=2;for(;n+9<t.byteLength;){if(t.getUint8(n)!==255)return;const s=t.getUint8(n+1);if(s===255){++n;continue}if(s>=192&&s<=207&&s!==196&&s!==200&&s!==204){const i=t.getUint8(n+9);return{width:t.getUint16(n+7),height:t.getUint16(n+5),supported:s<=193&&t.getUint8(n+4)===8&&(i===1||i===3)}}n+=2+t.getUint16(n+2)}},Is=e=>{const t=[],n=e.match(/@font-face\s*\{[^}]*\}/g)??[];let s=!1,i=!1;for(const a of n)for(const o of a.matchAll(/base64\s*,\s*([A-Za-z0-9+/]{6})/g))/^(AAEAA|T1RUT|dHJ1Z|dHRjZ)/.test(o[1])?s=!0:/^d09G/.test(o[1])||(i=!0);return s&&t.push("enable_embedded_fonts"),i&&t.push("enable_embedded_raster_fonts"),/<image\b[^>]*href\s*=\s*["']\s*data:image\//.test(e)&&t.push("enable_embedded_images"),t},Ei=(e,t)=>{const n=Cn(e),s=[];if(!t)return s;if(n==="jpg"){const i=jn(t);i&&!i.supported&&s.push(`GFX 3 can't read this JPEG: it only takes baseline files, in gray or color. Save it again without "progressive".`)}else if(n==="svg"){const i=new TextDecoder().decode(t);/<(\w+:)?text\b/.test(i)&&Is(i).every(a=>a==="enable_embedded_images")&&s.push('This SVG has text, but no font that GFX 3 can read. To draw the text, check "Decoder" and give the decoder a fallback_font().')}return s},Ai=e=>{const{identifier:t,fileInfo:n,imageDim:s,exposeStream:i,exposeDecoder:a,arduino:o,contents:u,data:l}=e,p=Cn(n),d=Ti[p],c=Ns(n),f=Es(p,n,!0),m=$i(o);let x="",_=Ts(`${t}_data`,l,c,o)+`\r
\r
`;const g=Si(`${t}_data`,c,o);if(!d)return x+=`#include <stdint.h>\r
#include "gfx_core.hpp"\r
\r
`,x+=`/// @brief A ${f}\r
`,x+=`extern ${m} ${t};\r
`,_+=`${m} ${t}\r
    (${g});\r
`,{declarations:x,implementation:_,usage:`// use ${t}\r
`};let $=s&&s.width>0&&s.height>0?s:void 0,E=[];if(u&&p==="svg"){const v=new TextDecoder().decode(u);$=As(v)??$,E=Is(v)}else u&&p==="jpg"&&($=jn(u)??$);x+=`#include <stdint.h>\r
#include "gfx_core.hpp"\r
#include "gfx_positioning.hpp"\r
`,x+=`#include "${d.include}"\r
\r
`,d.image&&$&&(x+=`/// @brief The size of ${t} in pixels\r
`,x+=`constexpr gfx::size16 ${t}_dimensions(${$.width}, ${$.height});\r
`),x+=`/// @brief A ${f}. Call ${t}_initialize() before you use it\r
`,x+=`extern gfx::${d.type} ${t};\r
`,x+=`/// @brief Gets ${t} ready to use\r
`,x+=`/// @param alloc where it takes memory from, now and when it's drawn. It must outlive ${t}\r
`,x+=`/// @return gfx::gfx_result::success, or what went wrong\r
`,x+=`gfx::gfx_result ${t}_initialize(gfx::allocator& alloc = gfx::default_allocator());\r
`,a&&(x+=`/// @brief What reads the file, for its settings\r
`,x+=`extern gfx::${d.decoder} ${t}_decoder;\r
`),i&&(x+=`/// @brief A ${f} constant source stream\r
`,x+=`extern ${m} ${t}_stream;\r
`),_+=`${i?"":"static "}${m} ${t}_stream\r
    (${g});\r
`,_+=`static gfx::allocator ${t}_allocator = gfx::default_allocator();\r
`,_+=`${a?"":"static "}gfx::${d.decoder} ${t}_decoder\r
    (${t}_stream, ${d.extra??""}${t}_allocator);\r
`,_+=`gfx::${d.type} ${t}\r
    (${t}_decoder${d.image?`, ${t}_allocator`:""});\r
`,_+=`gfx::gfx_result ${t}_initialize(gfx::allocator& alloc) {\r
`,_+=`    // give back what an earlier call took, to where it came from\r
`,_+=`    ${t}_decoder.deinitialize();\r
`,_+=`    ${t}_allocator = alloc;\r
`;for(const v of E)_+=`    ${t}_decoder.${v}();\r
`;_+=`    return ${t}_decoder.initialize();\r
`,_+=`}\r
`;let N=`if (${t}_initialize() == gfx::gfx_result::success) {\r
`;if(d.image)N+=`    gfx::draw::fast_image(destination, gfx::spoint16(0, 0), ${t});\r
`;else{const v=p==="ttf"?"24":`${t}.size_at(0)`;N+=`    gfx::draw::fast_text(destination, gfx::srect16(destination.bounds()),\r
`,N+=`        gfx::text_info("Hello", ${t}, ${v}), color);\r
`}return N+=`}\r
`,{declarations:x,implementation:_,usage:N}},Ii=e=>{const{identifier:t,fileInfo:n,imageDim:s,fontSetIndex:i,size:a,units:o,exposeStream:u,outputType:l,arduino:p,data:d}=e,c=e.imageScale?e.imageScale:"scale_1_1",f=tn(l),m=Ns(n),x=Cn(n),_=x==="ttf"&&a&&!isNaN(a)&&a!=0&&o&&o!==""&&o!=="none",g=x==="fon"||x==="vlw"||x==="jpg"||x==="png"||_,$=x==="svg"||x==="tvg",E=$||x==="jpg"||x==="png",N=Es(x,n,f),v=s&&s.width>0&&s.height>0?s:void 0,j=q=>`#define ${t.toUpperCase()}_DIMENSIONS {${q.width}, ${q.height}}\r
\r
`,G=d?d.byteLength:n.size;let A="";if(p&&(A+=`#include <Arduino.h>\r
`),(f||!m)&&(A+=`#include <stdint.h>\r
`),f){if(g){const[q,D]={fon:["gfx_win_font.hpp","win_font"],vlw:["gfx_vlw_font.hpp","vlw_font"],jpg:["gfx_jpg_image.hpp","jpg_image"],png:["gfx_png_image.hpp","png_image"],ttf:["gfx_tt_font.hpp","tt_font"]}[x];A+=`#include "${q}"\r
\r
`,v&&E&&(A+=j(x==="jpg"?ji(v,c):v)),A+=`/// @brief A ${N}\r
`,A+=`extern gfx::${D} ${t};\r
`}else A+=`#include "gfx_core.hpp"\r
`,$&&v&&(A+=`#include "gfx_positioning.hpp"\r
\r
`,A+=`const constexpr gfx::sizef ${t}_dimensions(${v.width}, ${v.height});\r
`),A+=`\r
/// @brief A ${N}\r
`,A+=`extern gfx::const_buffer_stream ${t};\r
`;u&&g&&(A+=`/// @brief A ${N} constant source stream\r
`,A+=`extern gfx::const_buffer_stream ${t}_stream;\r
`)}else m&&(A+=`#define ${t.toUpperCase()}_LENGTH (${G})\r
`),E&&v&&(A+=j(v)),A+=`#ifdef __cplusplus\r
extern "C"\r
#else\r
extern\r
#endif\r
`,A+=`/// @brief A ${N}\r
`,A+=m?`const char* ${t};\r
`:`const uint8_t ${t}[];\r
`;let O="";return f?(O+=(m?Jn:Qn)(t+"_data",d,!0,p)+`\r
\r
`,g&&(O+=`${u?"":"static "}gfx::const_buffer_stream ${t}_stream\r
    (${t}_data, sizeof(${t}_data));\r
`),x==="fon"?O+=`gfx::win_font ${t}\r
    (${t}_stream${i?`, ${i}`:""});\r
`:x==="vlw"?O+=`gfx::vlw_font ${t}\r
    (${t}_stream);\r
`:x==="jpg"?O+=`gfx::jpg_image ${t}\r
    (${t}_stream${c!=="scale_1_1"?`, gfx::jpg_scale::${c}`:""});\r
`:x==="png"?O+=`gfx::png_image ${t}\r
    (${t}_stream);\r
`:_?O+=`gfx::tt_font ${t}\r
    (${t}_stream, ${a}, gfx::font_size_units::${o});\r
`:m?O+=`gfx::const_buffer_stream ${t}\r
    ((const uint8_t*)${t}_data, ${G});\r
`:O+=`gfx::const_buffer_stream ${t}\r
    (${t}_data, sizeof(${t}_data));\r
`):O+=(m?Jn:Qn)(t,d,!1,p)+`\r
`,{declarations:A,implementation:O,usage:`// use ${t}\r
`}},Pi=e=>{const t=e.outputType==="GFX3"?Ai({...e,contents:e.contents??e.data}):Ii(e);return js({...e,page:"header",...t})},Li="/uix_web/assets/Poppins-Latin-ygcyosQ5.ttf",Ps={ttf:["font","ttf","font/ttf"],otf:["font","ttf","font/otf"],vlw:["font","vlw",""],fon:["font","fon",""],png:["image","png","image/png"],jpg:["image","jpg","image/jpeg"],jpeg:["image","jpg","image/jpeg"],svg:["image","svg","image/svg+xml"],tvg:["image","tvg",""]},Mi=e=>e.slice(e.lastIndexOf(".")+1).toLowerCase(),Ls=e=>Ps[Mi(e)],Oi=Object.keys(Ps).map(e=>`.${e}`).join(","),Ms=e=>["ttf","svg","tvg"].includes(e.format),Di=e=>`${Ms(e)?"vector":"raster"} ${e.kind}, ${e.file.split(".").pop().toUpperCase()}`,Os=e=>{var t;return((t=Ls(e.file))==null?void 0:t[2])??""};class Ri{constructor(){yt(this,"files",new Map);yt(this,"bitmaps",new Map);yt(this,"urls",new Map)}bytes(t){return this.files.get(t)}put(t,n){this.files.set(t,n),URL.revokeObjectURL(this.urls.get(t)),this.urls.delete(t);for(const s of this.bitmaps.keys())s.startsWith(`${t}:`)&&this.bitmaps.delete(s)}clear(){for(const t of this.urls.values())URL.revokeObjectURL(t);this.files.clear(),this.bitmaps.clear(),this.urls.clear()}url(t){if(this.files.has(t.id))return this.urls.has(t.id)||this.urls.set(t.id,URL.createObjectURL(new Blob([this.files.get(t.id)],{type:Os(t)}))),this.urls.get(t.id)}bitmap(t){return this.bitmaps.get(`${t.id}:${t.height}:${t.bits}`)}async defaultFont(){if(this.files.has(fn))return;const t=await fetch(Li);if(!t.ok)throw new Error("The font that comes with the designer couldn't be loaded");this.put(fn,new Uint8Array(await t.arrayBuffer()))}async prepare(t){const n=t.filter(s=>s.kind==="icon"&&!this.bitmap(s)&&this.files.has(s.id));for(const s of n)this.bitmaps.set(`${s.id}:${s.height}:${s.bits}`,await Ui(this.url(s),s));return n.length>0}}const ye=new Ri,Fi=e=>new Promise((t,n)=>{const s=new Image;s.onload=()=>t(s),s.onerror=()=>n(new Error("The browser can't read this picture")),s.src=e}),xn=e=>({width:Math.max(1,Math.round(e.height*e.ratio)),height:e.height}),Ui=async(e,t)=>{const{width:n,height:s}=xn(t),i=document.createElement("canvas");i.width=n,i.height=s;const a=i.getContext("2d",{willReadFrequently:!0}),o=await Fi(e);a.imageSmoothingQuality="high",a.drawImage(o,0,0,n,s);const{data:u}=a.getImageData(0,0,n,s);let l=!0;for(let p=3;p<u.length&&l;p+=4)l=u[p]>250;if(l)for(let p=0;p<u.length;p+=4)u[p+3]=255-Math.round(.299*u[p]+.587*u[p+1]+.114*u[p+2]);return{width:n,height:s,data:new Uint8Array(wi(u.buffer,t.bits))}},zi=async e=>{const t=Ls(e.name);if(!t)throw new Error(`${e.name}: only fonts (TTF, OTF, VLW, FON) and pictures (PNG, JPEG, SVG, TVG) can be used`);const n=new Uint8Array(await e.arrayBuffer()),s={kind:t[0],format:t[1],file:e.name},i={name:e.name,type:t[2],size:n.length},a=Ei(i,n.buffer);if(s.kind==="image"){const o=await Bi(s,n);o&&Object.assign(s,{width:o.width,height:o.height})}return{asset:s,bytes:n,warnings:a}},Bi=async(e,t)=>{if(e.format==="jpg")return jn(t.buffer);if(e.format==="svg")return As(new TextDecoder().decode(t));if(e.format==="png"&&t.length>24){const n=new DataView(t.buffer);return{width:n.getUint32(16),height:n.getUint32(20)}}},Gi=e=>e.kind==="image"&&e.format!=="tvg",Vi=e=>{let t="";for(let n=0;n<e.length;n+=32768)t+=String.fromCharCode(...e.subarray(n,n+32768));return btoa(t)},Wi=e=>Uint8Array.from(atob(e),t=>t.charCodeAt(0)),gn=e=>JSON.stringify({uix_designer:e.version,project:e,files:Object.fromEntries(e.assets.filter(t=>ye.bytes(t.id)).map(t=>[t.id,Vi(ye.bytes(t.id))]))},null,1),on=e=>{var n,s;let t;try{t=JSON.parse(e)}catch{throw new Error("That isn't a designer project")}if(!(t!=null&&t.uix_designer)||!((s=(n=t.project)==null?void 0:n.screens)!=null&&s.length))throw new Error("That isn't a designer project");if(t.uix_designer>pn)throw new Error("That project is from a newer designer than this one");ye.clear();for(const[i,a]of Object.entries(t.files??{}))ye.put(Number(i),Wi(a));return{...t.project,version:pn}},Hi=[[-1,-1],[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0]],Ki=["nwse-resize","ns-resize","nesw-resize","ew-resize","nwse-resize","ns-resize","nesw-resize","ew-resize"],Gt=(e,t,n)=>t>=e.x&&n>=e.y&&t<e.x+e.w&&n<e.y+e.h,Xi=({project:e,screenId:t,selection:n,select:s,change:i,insert:a,move:o,tool:u,setTool:l,zoom:p,using:d,scrolls:c,setScrolls:f,pages:m,setPages:x,assetsVersion:_,onProblems:g,onEvent:$,onScreen:E,onOpen:N,onFiles:v,onAsset:j,commands:G})=>{var Rt;const{display:A}=e,O=S.useRef(null),q=S.useRef(null),D=S.useRef(null),[L,ge]=S.useState(null),[we,de]=S.useState(null),[K,ae]=S.useState(null),[se,je]=S.useState({}),{module:Le}=ft(A),Ee=S.useCallback(w=>{const{image:b,more:k}=w.draw();return b&&O.current&&O.current.getContext("2d").putImageData(b,0,0),k},[]),be=S.useRef(A);be.current=A,S.useEffect(()=>{let w=!1;return de(null),Sn.create(be.current).then(b=>{w||ge(b)},b=>{w||de(b.message)}),()=>{w=!0,ge(null)}},[Le,A.width,A.height]),S.useEffect(()=>{L&&L.palette(A)},[L,A]);const ue=d?e.screens[0].id:t,ve=d?0:n.find(w=>{const b=F(e,w);return b&&b.screen.id===t&&U(b.node).over})??0,re=S.useRef({});re.current={project:e,scrolls:c,onProblems:g,onEvent:$,onScreen:E},S.useEffect(()=>{if(!L)return;const w=L.assets(e.assets,ye),{problems:b,sizes:k}=L.sync(e,d?t:ue,{live:d,scrolls:d?{}:re.current.scrolls,pages:m,opened:ve});re.current.onProblems({controls:b,assets:w}),je(I=>JSON.stringify(I)===JSON.stringify(k)?I:k),Ee(L)},[L,e,ue,d,m,ve,_,Ee]);const V=S.useRef(0);S.useEffect(()=>{L&&d&&V.current&&V.current!==t&&L.root(t),V.current=d?t:0},[L,d,t]),S.useEffect(()=>{if(!L||!d)return;let w,b=0,k=0;const I=[];Pe(re.current.project,X=>{X.type==="graph"&&I.push(X)});const B=new Map,R=new Map;Pe(re.current.project,(X,z)=>{B.set(X.id,z),R.set(X.id,X)});const ee=X=>{if(w=requestAnimationFrame(ee),X-k>100){k=X;for(const z of I)L.samples(z.id,61+b,1);++b}Ee(L);for(const z of L.events()){const Z=di[z.type],$e=R.get(z.id);let le=$e,Y;for(;le&&(Y=le.events[Z],!(Y!=null&&Y.handler||Y!=null&&Y.screen||Y!=null&&Y.open));le=U(le).over?void 0:B.get(le.id))Y=void 0;$e&&!["enter","leave"].includes(Z)&&re.current.onEvent({name:$e.name,type:Z,value:U($e).silent?"":z.value,handler:Y==null?void 0:Y.handler}),Y!=null&&Y.screen&&(L.root(Y.screen),V.current=Y.screen,re.current.onScreen(Y.screen)),Y!=null&&Y.open&&L.open(Y.open)}};return w=requestAnimationFrame(ee),()=>{cancelAnimationFrame(w),L.pointer(0,0,!1,!1)}},[L,d,Ee]);const me=(w,b)=>{const{x:k,y:I}=he(w);L==null||L.pointer(Math.max(0,Math.min(A.width-1,k)),Math.max(0,Math.min(A.height-1,I)),b,Gt({x:0,y:0,w:A.width,h:A.height},k,I))},he=w=>{const b=O.current.getBoundingClientRect();return{x:Math.floor((w.clientX-b.left)*A.width/b.width),y:Math.floor((w.clientY-b.top)*A.height/b.height)}},oe=S.useCallback(w=>{const b=tt(e,w,c),k=se[w];return k?U(F(e,w).node).over?k:{...b,w:k.w,h:k.h}:b},[e,c,se]),pe=e.screens.find(w=>w.id===t)??e.screens[0],Ae=(w,b,{onlyContainers:k=!1,except:I=[]}={})=>{const B=(R,ee,X)=>{const z=c[R.id]??{x:0,y:0};for(const Z of R.children.toReversed()){if(U(Z).over)continue;const $e=se[Z.id],le={x:ee-z.x+Z.bounds.x,y:X-z.y+Z.bounds.y,w:($e==null?void 0:$e.w)??Z.bounds.w,h:($e==null?void 0:$e.h)??Z.bounds.h};if(I.includes(Z.id)||!Gt(le,w,b))continue;if(U(Z).container)return B(Z,le.x,le.y);const Y=U(Z).pages&&mt(Z,m),te=Y&&$s(Z);if(Y&&Gt({...te,x:le.x+te.x,y:le.y+te.y},w,b))return B(Y,le.x+te.x,le.y+te.y);if(!k)return Z}return R};return ve&&!k&&Gt(oe(ve),w,b)?F(e,ve).node:B(pe,0,0)},ze=(w,b)=>{var k,I;(I=(k=w.currentTarget).setPointerCapture)==null||I.call(k,w.pointerId),D.current={...b,start:he(w),moved:!1}},Re=w=>{if(w.button!==0)return;if(q.current.focus({preventScroll:!0}),d)return q.current.setPointerCapture(w.pointerId),me(w,!0);const b=he(w);if(u)return ze(w,{kind:"draw",type:u,parent:Ae(b.x,b.y,{onlyContainers:!0}).id});const k=Ae(b.x,b.y);if(k.type==="tab_view"&&k.children.length){const ee=oe(k.id),X=k.children.findLast((z,Z)=>b.x-ee.x>=Math.trunc(ee.w*Z/k.children.length));X&&x(z=>z[k.id]===X.id?z:{...z,[k.id]:X.id})}const I=w.ctrlKey||w.metaKey||w.shiftKey;if(k.id===pe.id)return I||s([pe.id]),ze(w,{kind:"marquee",add:I});const B=n.includes(k.id),R=I?B?n.filter(ee=>ee!==k.id):[k.id,...n.filter(ee=>ee!==pe.id)]:B?[k.id,...n.filter(ee=>ee!==k.id)]:[k.id];s(R),R.length&&_t(w,R,I?void 0:k.id)},_t=(w,b,k)=>{var X;const I=[...new Set(b.map(z=>{const Z=F(e,z);return Z&&U(Z.node).inside?Z.parent.id:z}))],B=St(e,I).filter(z=>z!==pe.id&&!Ie(F(e,z).node)),R=(X=F(e,B[0]))==null?void 0:X.parent;if(!R)return;const ee=R.children.filter(z=>!B.includes(z.id)&&!Ie(z)).map(z=>oe(z.id));ze(w,{kind:"move",moving:B,only:k,boxes:Object.fromEntries(B.map(z=>[z,oe(z)])),lines:Xn(ee,oe(R.id))})},ke=(w,b)=>{if(w.stopPropagation(),w.button!==0)return;const k=F(e,n[0]).parent,I=n.filter(R=>R!==pe.id&&!Ie(F(e,R).node)),B=k.children.filter(R=>!I.includes(R.id)&&!Ie(R)).map(R=>oe(R.id));ze(w,{kind:"size",side:b,ids:I,boxes:Object.fromEntries(I.map(R=>[R,oe(R)])),lines:Xn(B,oe(k.id))})},Te=(w,b)=>{for(const[k,I]of Object.entries(w)){const B=Number(k),R=b.boxes[B],ee=F(e,B).node.bounds;L==null||L.bounds(B,{x:ee.x+I.x-R.x,y:ee.y+I.y-R.y,w:I.w,h:I.h})}L&&Ee(L)},Mt=w=>{if(d)return me(w,w.buttons===1);const b=D.current;if(!b)return;const k=he(w),I=k.x-b.start.x,B=k.y-b.start.y;if(!b.moved&&Math.hypot(I,B)*p<4)return;b.moved=!0;const R=w.altKey,ee=Math.max(1,Math.round(8/p));if(b.kind==="marquee"||b.kind==="draw")return b.area={x:Math.min(b.start.x,k.x),y:Math.min(b.start.y,k.y),w:Math.abs(I),h:Math.abs(B)},ae({marquee:b.area});if(b.kind==="move"){const te=qn(Object.values(b.boxes)),h={...te,x:te.x+I,y:te.y+B},y=R?{dx:0,dy:0,guides:[]}:Zn(b.lines,h,{reach:ee}),C=Object.fromEntries(b.moving.map(M=>[M,{...b.boxes[M],x:b.boxes[M].x+I+y.dx,y:b.boxes[M].y+B+y.dy}])),T=Ae(k.x,k.y,{onlyContainers:!0,except:b.moving});Object.assign(b,{dx:I+y.dx,dy:B+y.dy,target:T.id}),Te(C,b);const P=F(e,b.moving[0]).parent.id;return ae({boxes:C,guides:y.guides,target:T.id!==P?T.id:void 0})}const[X,z]=b.side,Z=b.boxes[b.ids[0]],$e=(te,h,y)=>{const C=Math.max(1,te.w+X*h),T=Math.max(1,te.h+z*y);return{x:X<0?te.x+te.w-C:te.x,y:z<0?te.y+te.h-T:te.y,w:C,h:T}},le=R?{dx:0,dy:0,guides:[]}:Zn(b.lines,$e(Z,I,B),{reach:ee,sidesX:X===0?[]:[X<0?0:2],sidesY:z===0?[]:[z<0?0:2]}),Y=Object.fromEntries(b.ids.map(te=>[te,$e(b.boxes[te],I+le.dx,B+le.dy)]));b.to=Y,Te(Y,b),ae({boxes:Y,guides:le.guides})},Ot=w=>{if(d)return me(w,!1);const b=D.current;if(D.current=null,ae(null),!!b){if(b.kind==="draw"){const k=b.area&&b.area.w>3&&b.area.h>3?b.area:b.start;a(b.type,b.parent,k),l(null)}else if(b.kind==="marquee"&&b.area){const k=pe.children.filter(I=>{if(Ie(I))return!1;const B=oe(I.id),R=b.area;return B.x<R.x+R.w&&B.y<R.y+R.h&&B.x+B.w>R.x&&B.y+B.h>R.y}).map(I=>I.id);s(b.add?[...new Set([...n.filter(I=>I!==pe.id),...k])]:k.length?k:[pe.id])}else if(b.kind==="move"&&!b.moved&&b.only)s([b.only]);else if(b.kind==="move"&&b.moved)o(b.moving,b.dx,b.dy,b.target);else if(b.kind==="size"&&b.to){const{to:k,boxes:I}=b;i(B=>Object.keys(k).reduce((R,ee)=>{const X=Number(ee),z={x:k[X].x-I[X].x,y:k[X].y-I[X].y};return G.setBounds(R,X,Z=>({x:Z.x+z.x,y:Z.y+z.y,w:k[X].w,h:k[X].h}))},B))}}},xt=()=>D.current?(D.current=null,ae(null),L&&(L.sync(e,t,{scrolls:c,pages:m,opened:ve}),Ee(L)),!0):!1,nn=w=>{if(d||!w.deltaY&&!w.deltaX)return;const b=he(w);let k=Ae(b.x,b.y);for(;k&&k.type!=="scroll_panel";)k=F(e,k.id).parent;if(!k)return;const I=qn([{x:0,y:0,w:k.bounds.w,h:k.bounds.h},...k.children.map(Z=>Z.bounds)]),B=J(k,"margin"),R=c[k.id]??{x:0,y:0},ee=w.shiftKey?w.deltaY:w.deltaX,X=w.shiftKey?0:w.deltaY,z={x:Math.round(Math.max(0,Math.min(R.x+ee/p,I.x+I.w+B-k.bounds.w))),y:Math.round(Math.max(0,Math.min(R.y+X/p,I.y+I.h+B-k.bounds.h)))};z.x===R.x&&z.y===R.y||(f({...c,[k.id]:z}),L==null||L.scroll(k.id,z.x,z.y),L&&Ee(L))},gt=(w,b)=>{if(d){const k=yi(w);if(b&&w.key==="Escape"&&w.shiftKey)return q.current.blur();if(!k||w.ctrlKey&&k.code===1)return;w.preventDefault(),w.repeat||L==null||L.key(k.code,k.character,k.modifiers,b)}else if(b){if(w.key==="Escape"&&(xt()||u)){l(null),w.preventDefault();return}G.key(w)}},sn=w=>{w.preventDefault();const b=he(w),k=w.dataTransfer.getData("application/x-uix-control"),I=w.dataTransfer.getData("application/x-uix-asset");k?a(k,Ae(b.x,b.y,{onlyContainers:!0}).id,b):I?j(Number(I),Ae(b.x,b.y),b):w.dataTransfer.files.length&&v([...w.dataTransfer.files],{node:Ae(b.x,b.y),at:b})},at=S.useMemo(()=>d?[]:n.filter(w=>{var b;return w!==t&&((b=F(e,w))==null?void 0:b.screen.id)===t&&Wn(e,w,m)}),[d,n,e,t,m]),bt=w=>{var b;return((b=K==null?void 0:K.boxes)==null?void 0:b[w])??oe(w)},Ke=w=>({left:w.x*p,top:w.y*p,width:w.w*p,height:w.h*p}),Dt=d?[]:(()=>{const w=[];return Pe({screens:[pe]},b=>!b.visible&&b.id!==pe.id&&!Ie(b)&&Wn(e,b.id,m)&&w.push(b.id)),w})();return r.jsxs("div",{className:"surfaceRoom",children:[we&&r.jsx("p",{className:"error",children:we}),!L&&!we&&r.jsx("div",{className:"surfaceLoading",children:r.jsx(hs,{children:"Getting the display ready"})}),r.jsxs("div",{ref:q,className:`surface${u?" drawing":""}${d?" using":""}`,tabIndex:0,role:"application","aria-label":d?"The screen, being used":"The design surface",style:{width:A.width*p,height:A.height*p},onPointerDown:Re,onPointerMove:Mt,onPointerUp:Ot,onPointerCancel:()=>d?L==null?void 0:L.pointer(0,0,!1,!1):xt(),onPointerLeave:w=>d&&w.buttons===0&&(L==null?void 0:L.pointer(0,0,!1,!1)),onKeyDown:w=>gt(w,!0),onKeyUp:w=>d&&gt(w,!1),onWheel:nn,onDoubleClick:w=>{if(!d){const b=he(w),k=Ae(b.x,b.y);k.id!==pe.id&&N(k)}},onDragOver:w=>{w.preventDefault(),w.dataTransfer.dropEffect="copy"},onDrop:sn,children:[r.jsx("canvas",{ref:O,width:A.width,height:A.height}),Dt.map(w=>r.jsx("div",{className:"hiddenControl",style:Ke(bt(w))},w)),(K==null?void 0:K.target)!==void 0&&r.jsx("div",{className:"dropInto",style:Ke(oe(K.target))}),at.map((w,b)=>r.jsx("div",{className:b===0?"chosen main":"chosen",style:Ke(bt(w)),children:b===0&&!Ie(F(e,w).node)&&Hi.map((k,I)=>r.jsx("span",{className:"grip",style:{left:`${(k[0]+1)*50}%`,top:`${(k[1]+1)*50}%`,cursor:Ki[I]},onPointerDown:B=>ke(B,k)},I))},w)),(Rt=K==null?void 0:K.guides)==null?void 0:Rt.map((w,b)=>r.jsx("div",{className:"guide",style:{left:w.x1*p,top:w.y1*p,width:Math.max(1,(w.x2-w.x1)*p),height:Math.max(1,(w.y2-w.y1)*p)}},b)),(K==null?void 0:K.marquee)&&r.jsx("div",{className:"marquee",style:Ke(K.marquee)}),(K==null?void 0:K.boxes)&&at[0]!==void 0&&K.boxes[at[0]]&&(()=>{const w=K.boxes[at[0]];return r.jsxs("output",{className:"sizeTip",style:{left:w.x*p,top:(w.y+w.h)*p+8},children:[w.x,", ",w.y," · ",w.w," × ",w.h]})})()]})]})},ts=(e,t)=>Math.max(t.min??-32768,Math.min(t.max??32767,e)),Qe=({value:e,onChange:t,p:n={},label:s,id:i})=>{const[a,o]=S.useState(String(e));return S.useEffect(()=>{o(u=>Number(u)===e&&u.trim()!==""?u:String(e))},[e]),r.jsx("input",{id:i,type:"number","aria-label":s,value:a,min:n.min,max:n.max,step:"1",onChange:u=>{o(u.target.value);const l=Number(u.target.value);u.target.value.trim()!==""&&Number.isInteger(l)&&l===ts(l,n)&&t(l)},onBlur:()=>{const u=Math.round(Number(a)),l=a.trim()===""||Number.isNaN(u)?e:ts(u,n);o(String(l)),l!==e&&t(l)}})},it=({value:e,onChange:t,check:n,id:s,label:i,placeholder:a,onDoubleClick:o})=>{const[u,l]=S.useState(e),[p,d]=S.useState();S.useEffect(()=>{l(e),d(void 0)},[e]);const c=()=>{if(u===e)return d(void 0);const f=n==null?void 0:n(u);d(f),f||t(u)};return r.jsxs(r.Fragment,{children:[r.jsx("input",{id:s,type:"text","aria-label":i,value:u,placeholder:a,spellCheck:"false",autoComplete:"off","aria-invalid":!!p,onDoubleClick:o,onChange:f=>{l(f.target.value),p&&d(n==null?void 0:n(f.target.value))},onBlur:c,onKeyDown:f=>{f.key==="Enter"&&c(),f.key==="Escape"&&(l(e),d(void 0))}}),p&&r.jsx("span",{className:"error fieldError",role:"alert",children:p})]})},It=({value:e,onChange:t,label:n,alpha:s=!0})=>{const[i,a]=S.useState(e);return S.useEffect(()=>a(e),[e]),r.jsxs("span",{className:"colorField",children:[r.jsx("input",{type:"color","aria-label":n,value:e.slice(0,7),onChange:o=>t(s?o.target.value+e.slice(7):o.target.value)}),r.jsx("input",{type:"text",className:"hex","aria-label":`${n}, in hexadecimal`,value:i,spellCheck:"false",onChange:o=>{a(o.target.value);const u=/^#?([0-9a-f]{6})([0-9a-f]{2})?$/i.exec(o.target.value.trim());u&&t(`#${u[1].toLowerCase()}${s?(u[2]??"ff").toLowerCase():""}`)},onBlur:()=>a(e)}),s&&r.jsx("input",{type:"range",min:"0",max:"255","aria-label":`${n}, how solid`,title:`Opacity ${Math.round(At(e)[3]/2.55)}%`,value:At(e)[3],onChange:o=>t(mi(e,Number(o.target.value)))})]})},Yi=({value:e,onChange:t,label:n,unset:s="Not set",first:i="#808080ff"})=>{const a=e===null?"none":Tt(e)?"gradient":"color",o=e===null?i:Tt(e)?e.stops[0].color:e,u=p=>t(p==="none"?null:p==="color"?o:{fit:"down",stops:[{at:0,color:o},{at:100,color:"#000000ff"}]}),l=(p,d)=>t({...e,stops:e.stops.map((c,f)=>f===p?{...c,...d}:c).sort((c,f)=>c.at-f.at)});return r.jsxs("span",{className:"paintField",children:[r.jsxs("select",{"aria-label":`${n}, kind`,value:a,onChange:p=>u(p.target.value),children:[s&&r.jsx("option",{value:"none",children:s}),r.jsx("option",{value:"color",children:"Color"}),r.jsx("option",{value:"gradient",children:"Gradient"})]}),a==="color"&&r.jsx(It,{label:n,value:e,onChange:t}),a==="gradient"&&r.jsxs(r.Fragment,{children:[r.jsx("select",{"aria-label":`${n}, direction`,value:e.fit,onChange:p=>t({...e,fit:p.target.value}),children:fs.map(p=>r.jsx("option",{children:p},p))}),e.stops.map((p,d)=>r.jsxs("span",{className:"stop",children:[r.jsx(Qe,{label:`Stop ${d+1}, percent`,value:p.at,p:{min:0,max:100},onChange:c=>l(d,{at:c})}),r.jsx(It,{label:`Stop ${d+1}`,value:p.color,onChange:c=>l(d,{color:c})}),e.stops.length>2&&r.jsx("button",{type:"button",className:"small","aria-label":`Remove stop ${d+1}`,onClick:()=>t({...e,stops:e.stops.filter((c,f)=>f!==d)}),children:"×"})]},d)),e.stops.length<6&&r.jsx("button",{type:"button",className:"small",onClick:()=>t({...e,stops:[...e.stops,{...e.stops.at(-1),at:100}]}),children:"Add a stop"})]})]})},Zi=({value:e,onChange:t})=>{const n=(s,i)=>t(e.map((a,o)=>o===s?{...a,...i}:a));return r.jsxs("span",{className:"paintField",children:[e.map((s,i)=>r.jsxs("span",{className:"stop",children:[r.jsx(Qe,{label:`Line ${i+1}, samples`,value:s.samples,p:{min:2,max:2e3},onChange:a=>n(i,{samples:a})}),r.jsx(It,{label:`Line ${i+1}`,value:s.color,onChange:a=>n(i,{color:a})}),r.jsx("button",{type:"button",className:"small","aria-label":`Remove line ${i+1}`,onClick:()=>t(e.filter((a,o)=>o!==i)),children:"×"})]},i)),e.length<4&&r.jsx("button",{type:"button",className:"small",onClick:()=>{var s;return t([...e,{color:"#1e88e5ff",samples:((s=e[0])==null?void 0:s.samples)??61}])},children:"Add a line"})]})},dt=({p:e,value:t,onChange:n,assets:s=[],controls:i=[],check:a,unset:o})=>{const u=S.useId();let l;const p=["paint","color","lines","graph_lines"].includes(e.k)||e.k==="text"&&e.multi;switch(e.k){case"int":l=r.jsx(Qe,{id:u,value:t,p:e,onChange:n});break;case"bool":l=r.jsx("input",{id:u,type:"checkbox",checked:t,onChange:d=>n(d.target.checked)});break;case"text":l=r.jsx("textarea",{id:u,rows:Math.min(4,t.split(`
`).length),value:t,onChange:d=>n(d.target.value)});break;case"lines":l=r.jsx("textarea",{id:u,rows:Math.min(8,t.split(`
`).length+1),value:t,placeholder:"One on each line",onChange:d=>n(d.target.value)});break;case"enum":l=e.n==="text_justify"?r.jsx("span",{className:"justify",role:"radiogroup","aria-label":e.label,children:e.options.map(([d],c)=>r.jsx("button",{type:"button",role:"radio","aria-checked":c===t,"aria-label":d,title:d,onClick:()=>n(c)},c))}):r.jsx("select",{id:u,value:t,onChange:d=>n(Number(d.target.value)),children:e.options.map(([d],c)=>r.jsx("option",{value:c,children:d},c))});break;case"ints":l=r.jsx("span",{className:"parts",children:e.parts.map((d,c)=>r.jsxs("label",{children:[r.jsx("span",{children:d}),r.jsx(Qe,{value:t[c],p:{min:e.min??-32768,max:e.max??32767},onChange:f=>n(t.map((m,x)=>x===c?f:m))})]},d))});break;case"bools":l=r.jsx("span",{className:"parts",children:e.parts.map((d,c)=>r.jsxs("label",{className:"tick",children:[r.jsx("input",{type:"checkbox",checked:t[c],onChange:f=>n(t.map((m,x)=>x===c?f.target.checked:m))}),d]},d))});break;case"character":l=r.jsx("input",{id:u,type:"text",value:t,autoComplete:"off",onChange:d=>n([...d.target.value].at(-1)??"")});break;case"group":l=r.jsx(it,{id:u,value:t,check:a,onChange:n});break;case"control":l=r.jsxs("select",{id:u,value:t,onChange:d=>n(Number(d.target.value)),children:[r.jsx("option",{value:"0",children:e.zero}),i.map(d=>r.jsx("option",{value:d.id,children:d.name},d.id))]});break;case"font":case"icon":case"image":{const d=s.filter(c=>c.kind===e.k);l=r.jsxs("select",{id:u,value:t,onChange:c=>n(Number(c.target.value)),children:[r.jsx("option",{value:"0",children:d.length?"None":"None (add one under Assets)"}),d.map(c=>r.jsxs("option",{value:c.id,children:[c.name,e.k==="icon"?"":Ms(c)?" (vector)":" (raster)"]},c.id))]});break}case"color":l=t===null?r.jsx("button",{type:"button",className:"small",onClick:()=>n("#808080ff"),children:"Set a color"}):r.jsxs(r.Fragment,{children:[r.jsx(It,{label:e.label,value:t,onChange:n}),o!==null&&r.jsx("button",{type:"button",className:"small",onClick:()=>n(null),children:"Reset"})]});break;case"paint":l=r.jsx(Yi,{label:e.label,value:t,onChange:n,unset:o});break;case"graph_lines":l=r.jsx(Zi,{value:t,onChange:n});break;default:l=null}return r.jsxs("div",{className:p?"field wide":"field",children:[r.jsx("label",{htmlFor:u,children:e.label}),r.jsxs("div",{children:[l,e.zero&&e.k!=="control"&&t===0&&r.jsxs("span",{className:"hint",children:["0: ",e.zero]}),e.hint&&r.jsx("span",{className:"hint",children:e.hint})]})]})},qi=({asset:e})=>{const[t,n]=S.useState();return S.useEffect(()=>{if(e.format!=="ttf")return;const s=ye.bytes(e.id),i=`designer_font_${e.id}`;if(!s)return;const a=new FontFace(i,s.slice().buffer);let o=!1;return a.load().then(()=>{o||(document.fonts.add(a),n(i))},()=>{}),()=>{o=!0,document.fonts.delete(a)}},[e.id,e.format]),r.jsx("span",{className:"preview fontPreview",style:{fontFamily:t},children:t?"Aa":e.format.toUpperCase()})},Ji=({asset:e})=>{if(e.kind==="font")return r.jsx(qi,{asset:e});const t=e.format==="tvg"?void 0:ye.url(e);return r.jsx("span",{className:"preview",children:t?r.jsx("img",{src:t,alt:"",draggable:!1}):"TVG"})},ns=e=>e<1024?`${e} bytes`:`${(e/1024).toFixed(e<10240?1:0)} KB`;let Ds;const Qi=()=>Ds??(Ds=fetch("/uix_web/icons/icons.json").then(e=>{if(!e.ok)throw new Error;return e.json()}).then(e=>Object.entries(e).flatMap(([t,n])=>Object.entries(n.svg).map(([s,i])=>{var a,o;return{name:s==="solid"?t:`${t}_${s}`,label:n.label,words:`${t} ${n.label} ${((o=(a=n.search)==null?void 0:a.terms)==null?void 0:o.join(" "))??""}`.toLowerCase(),width:i.width,height:i.height,svg:i.raw.replace("<svg ",`<svg width="${i.width}" height="${i.height}" `)}})))),ea=({onPick:e,onClose:t})=>{const n=S.useRef(null),[s,i]=S.useState(),[a,o]=S.useState(!1),[u,l]=S.useState("");S.useEffect(()=>{n.current.showModal(),Qi().then(i,()=>{Ds=void 0,o(!0)})},[]);const p=S.useMemo(()=>{const d=u.trim().toLowerCase();return(s??[]).filter(c=>c.words.includes(d))},[s,u]);return r.jsxs("dialog",{ref:n,className:"iconPicker",onClose:t,children:[r.jsx("h2",{children:"Add an icon"}),r.jsx("input",{type:"text","aria-label":"Find an icon",placeholder:"Find: bell, arrow, wifi…",value:u,onChange:d=>l(d.target.value),autoFocus:!0}),a?r.jsx("p",{className:"error",children:"The icons couldn't be loaded"}):s?r.jsx("p",{className:"hint",children:p.length===0?"There are none like that":p.length>240?`The first 240 of ${p.length}`:`${p.length} icons`}):r.jsx("p",{className:"hint",children:"Loading…"}),r.jsx("div",{className:"icons",children:p.slice(0,240).map(d=>r.jsx("button",{type:"button",title:d.label,onClick:()=>{e(d),n.current.close()},children:r.jsx("img",{alt:d.label,src:`data:image/svg+xml,${encodeURIComponent(d.svg)}`})},d.name))}),r.jsx("button",{type:"button",onClick:()=>n.current.close(),children:"Close"})]})},ta=({project:e,change:t,onFiles:n,addIcon:s,makeIcon:i,remove:a,errors:o})=>{const u=S.useRef(null),[l,p]=S.useState(!1),d=(c,f,m)=>t(x=>({...x,assets:x.assets.map(_=>_.id===c?{..._,...f}:_)}),m&&`asset${c}${m}`);return r.jsxs("div",{className:"assets",children:[r.jsxs("div",{className:"row",children:[r.jsx("button",{type:"button",className:"small",onClick:()=>u.current.click(),children:"Add files"}),r.jsx("button",{type:"button",className:"small",onClick:()=>p(!0),children:"Add an icon"}),r.jsx("input",{ref:u,type:"file",multiple:!0,hidden:!0,accept:Oi,onChange:c=>{n([...c.target.files]),c.target.value=""}}),r.jsx("span",{className:"hint",children:"Or drop them anywhere here: TTF, OTF, VLW, FON, PNG, JPEG, SVG, TVG. Drag one onto the screen to use it."})]}),r.jsx("ul",{children:e.assets.map(c=>{var f;return r.jsxs("li",{draggable:!0,onDragStart:m=>{var x,_;if((_=(x=m.target).closest)!=null&&_.call(x,"input"))return m.preventDefault();m.dataTransfer.setData("application/x-uix-asset",String(c.id)),m.dataTransfer.effectAllowed="copy"},children:[r.jsx(Ji,{asset:c}),r.jsxs("div",{children:[r.jsx(it,{label:"Name",value:c.name,check:m=>Nt(e,m,c.id),onChange:m=>d(c.id,{name:m})}),r.jsx("span",{className:"hint",children:c.kind==="icon"?`icon, ${xn(c).width} × ${c.height}, ${ns(Math.ceil(xn(c).width*c.height*c.bits/8))}`:`${Di(c)}, ${c.width?`${c.width} × ${c.height}, `:""}${ns(((f=ye.bytes(c.id))==null?void 0:f.length)??0)}`}),c.kind==="icon"&&r.jsxs("span",{className:"row",children:[r.jsxs("label",{className:"inline",children:["Height ",r.jsx(Qe,{value:c.height,p:{min:1,max:512},onChange:m=>d(c.id,{height:m},"h")})]}),r.jsxs("label",{className:"inline",children:["Bits ",r.jsx("select",{value:c.bits,onChange:m=>d(c.id,{bits:Number(m.target.value)}),children:[1,2,4,8].map(m=>r.jsx("option",{children:m},m))})]})]}),o[c.id]&&r.jsxs("span",{className:"error",children:["gfx can't read it (error ",o[c.id],")"]}),r.jsxs("span",{className:"row",children:[Gi(c)&&r.jsx("button",{type:"button",className:"small",onClick:()=>i(c),children:"Make an icon of it"}),r.jsx("button",{type:"button",className:"small",onClick:()=>a(c),children:"Remove"})]})]})]},c.id)})}),l&&r.jsx(ea,{onPick:s,onClose:()=>p(!1)})]})};var Ce=Uint8Array,Oe=Uint16Array,Tn=Int32Array,Nn=new Ce([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),En=new Ce([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),ss=new Ce([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Rs=function(e,t){for(var n=new Oe(31),s=0;s<31;++s)n[s]=t+=1<<e[s-1];for(var i=new Tn(n[30]),s=1;s<30;++s)for(var a=n[s];a<n[s+1];++a)i[a]=a-n[s]<<5|s;return{b:n,r:i}},Fs=Rs(Nn,2),na=Fs.b,bn=Fs.r;na[28]=258,bn[258]=28;var sa=Rs(En,0),is=sa.r,yn=new Oe(32768);for(var ie=0;ie<32768;++ie){var qe=(ie&43690)>>1|(ie&21845)<<1;qe=(qe&52428)>>2|(qe&13107)<<2,qe=(qe&61680)>>4|(qe&3855)<<4,yn[ie]=((qe&65280)>>8|(qe&255)<<8)>>1}var jt=function(e,t,n){for(var s=e.length,i=0,a=new Oe(t);i<s;++i)e[i]&&++a[e[i]-1];var o=new Oe(t);for(i=1;i<t;++i)o[i]=o[i-1]+a[i-1]<<1;var u;if(n){u=new Oe(1<<t);var l=15-t;for(i=0;i<s;++i)if(e[i])for(var p=i<<4|e[i],d=t-e[i],c=o[e[i]-1]++<<d,f=c|(1<<d)-1;c<=f;++c)u[yn[c]>>l]=p}else for(u=new Oe(s),i=0;i<s;++i)e[i]&&(u[i]=yn[o[e[i]-1]++]>>15-e[i]);return u},st=new Ce(288);for(var ie=0;ie<144;++ie)st[ie]=8;for(var ie=144;ie<256;++ie)st[ie]=9;for(var ie=256;ie<280;++ie)st[ie]=7;for(var ie=280;ie<288;++ie)st[ie]=8;var Zt=new Ce(32);for(var ie=0;ie<32;++ie)Zt[ie]=5;var ia=jt(st,9,0),aa=jt(Zt,5,0),Us=function(e){return(e+7)/8|0},zs=function(e,t,n){return(n==null||n>e.length)&&(n=e.length),new Ce(e.subarray(t,n))},ra=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],pt=function(e,t,n){var s=new Error(t||ra[e]);if(s.code=e,Error.captureStackTrace&&Error.captureStackTrace(s,pt),!n)throw s;return s},We=function(e,t,n){n<<=t&7;var s=t/8|0;e[s]|=n,e[s+1]|=n>>8},kt=function(e,t,n){n<<=t&7;var s=t/8|0;e[s]|=n,e[s+1]|=n>>8,e[s+2]|=n>>16},ln=function(e,t){for(var n=[],s=0;s<e.length;++s)e[s]&&n.push({s,f:e[s]});var i=n.length,a=n.slice();if(i<=1){var o=i&&n[0].s,u=new Ce(o+1);return u[o]=1,{t:u,l:1}}n.sort(function(G,A){return G.f-A.f}),n.push({s:-1,f:25001});var l=n[0],p=n[1],d=0,c=1,f=2;for(n[0]={s:-1,f:l.f+p.f,l,r:p};c!=i-1;)l=n[n[d].f<n[f].f?d++:f++],p=n[d!=c&&n[d].f<n[f].f?d++:f++],n[c++]={s:-1,f:l.f+p.f,l,r:p};for(var m=a[0].s,s=1;s<i;++s)a[s].s>m&&(m=a[s].s);var x=new Oe(m+1),_=wn(n[c-1],x,0);if(_>t){var s=0,g=0,$=_-t,E=1<<$;for(a.sort(function(A,O){return x[O.s]-x[A.s]||A.f-O.f});s<i;++s){var N=a[s].s;if(x[N]>t)g+=E-(1<<_-x[N]),x[N]=t;else break}for(g>>=$;g>0;){var v=a[s].s;x[v]<t?g-=1<<t-x[v]++-1:++s}for(;s>=0&&g;--s){var j=a[s].s;x[j]==t&&(--x[j],++g)}_=t}return{t:new Ce(x),l:_}},wn=function(e,t,n){return e.s==-1?Math.max(wn(e.l,t,n+1),wn(e.r,t,n+1)):t[e.s]=n},as=function(e){for(var t=e.length;t&&!e[--t];);for(var n=new Oe(++t),s=0,i=e[0],a=1,o=function(l){n[s++]=l},u=1;u<=t;++u)if(e[u]==i&&u!=t)++a;else{if(!i&&a>2){for(;a>138;a-=138)o(32754);a>2&&(o(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(o(i),--a;a>6;a-=6)o(8304);a>2&&(o(a-3<<5|8208),a=0)}for(;a--;)o(i);a=1,i=e[u]}return{c:n.subarray(0,s),n:t}},$t=function(e,t){for(var n=0,s=0;s<t.length;++s)n+=e[s]*t[s];return n},Bs=function(e,t,n){var s=n.length,i=Us(t+2);e[i]=s,e[i+1]=s>>8,e[i+2]=e[i]^255,e[i+3]=e[i+1]^255;for(var a=0;a<s;++a)e[i+a+4]=n[a];return(i+4+s)*8},rs=function(e,t,n,s,i,a,o,u,l,p,d){We(t,d++,n),++i[256];for(var c=ln(i,15),f=c.t,m=c.l,x=ln(a,15),_=x.t,g=x.l,$=as(f),E=$.c,N=$.n,v=as(_),j=v.c,G=v.n,A=new Oe(19),O=0;O<E.length;++O)++A[E[O]&31];for(var O=0;O<j.length;++O)++A[j[O]&31];for(var q=ln(A,7),D=q.t,L=q.l,ge=19;ge>4&&!D[ss[ge-1]];--ge);var we=p+5<<3,de=$t(i,st)+$t(a,Zt)+o,K=$t(i,f)+$t(a,_)+o+14+3*ge+$t(A,D)+2*A[16]+3*A[17]+7*A[18];if(l>=0&&we<=de&&we<=K)return Bs(t,d,e.subarray(l,l+p));var ae,se,je,Le;if(We(t,d,1+(K<de)),d+=2,K<de){ae=jt(f,m,0),se=f,je=jt(_,g,0),Le=_;var Ee=jt(D,L,0);We(t,d,N-257),We(t,d+5,G-1),We(t,d+10,ge-4),d+=14;for(var O=0;O<ge;++O)We(t,d+3*O,D[ss[O]]);d+=3*ge;for(var be=[E,j],ue=0;ue<2;++ue)for(var ve=be[ue],O=0;O<ve.length;++O){var re=ve[O]&31;We(t,d,Ee[re]),d+=D[re],re>15&&(We(t,d,ve[O]>>5&127),d+=ve[O]>>12)}}else ae=ia,se=st,je=aa,Le=Zt;for(var O=0;O<u;++O){var V=s[O];if(V>255){var re=V>>18&31;kt(t,d,ae[re+257]),d+=se[re+257],re>7&&(We(t,d,V>>23&31),d+=Nn[re]);var me=V&31;kt(t,d,je[me]),d+=Le[me],me>3&&(kt(t,d,V>>5&8191),d+=En[me])}else kt(t,d,ae[V]),d+=se[V]}return kt(t,d,ae[256]),d+se[256]},oa=new Tn([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),la=new Ce(0),ca=function(e,t,n,s,i,a){var o=a.z==null?e.length:a.z,u=new Ce(s+o+5*(1+Math.ceil(o/7e3))+i),l=u.subarray(s,u.length-i),p=a.l,d=(a.r||0)&7,c=a.w||0;if(t){d&&(l[0]=a.r>>3);for(var f=oa[t-1],m=f>>13,x=f&8191,_=(1<<n)-1,g=a.p||new Oe(32768),$=a.h||new Oe(_+1),E=Math.ceil(n/3),N=2*E,v=function(Te){return(e[Te]^e[Te+1]<<E^e[Te+2]<<N)&_},j=new Tn(25e3),G=new Oe(288),A=new Oe(32),O=0,q=0,D=a.i||0,L=0,ge=c;D+2<o;++D){var we=v(D),de=D&32767,K=$[we];if(g[de]=K,$[we]=de,c<=D){var ae=o-D;if((O>7e3||L>24576)&&(ae>423||!p)){d=rs(e,l,0,j,G,A,q,L,ge,D-ge,d),L=O=q=0,ge=D;for(var se=0;se<286;++se)G[se]=0;for(var se=0;se<30;++se)A[se]=0}var je=2,Le=0,Ee=x,be=de-K&32767;if(ae>2&&we==v(D-be))for(var ue=Math.min(m,ae)-1,ve=Math.min(32767,D),re=Math.min(258,ae);be<=ve&&--Ee&&de!=K;){if(e[D+je]==e[D+je-be]){for(var V=0;V<re&&e[D+V]==e[D+V-be];++V);if(V>je){if(je=V,Le=be,V>ue)break;for(var me=Math.min(be,V-2),he=0,se=0;se<me;++se){var oe=D-be+se&32767,pe=g[oe],Ae=oe-pe&32767;Ae>he&&(he=Ae,K=oe)}}}de=K,K=g[de],be+=de-K&32767}if(Le){j[L++]=268435456|bn[je]<<18|is[Le];var ze=bn[je]&31,Re=is[Le]&31;q+=Nn[ze]+En[Re],++G[257+ze],++A[Re],c=D+je,++O}else j[L++]=e[D],++G[e[D]]}}for(D=Math.max(D,c);D<o;++D)j[L++]=e[D],++G[e[D]];d=rs(e,l,p,j,G,A,q,L,ge,D-ge,d),p||(a.r=d&7|l[d/8|0]<<3,d-=7,a.h=$,a.p=g,a.i=D)}else{for(var _t=Math.max(o,c+p),D=c;D<_t;D+=65535){var ke=D+65535;ke>=o&&(l[d/8|0]=p,ke=o),d=Bs(l,d+1,e.subarray(D,ke))}a.i=o}return zs(u,0,s+Us(d)+i)},da=function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var n=t,s=9;--s;)n=(n&1&&-306674912)^n>>>1;e[t]=n}return e}(),ua=function(){var e=-1;return{p:function(t){for(var n=e,s=0;s<t.length;++s)n=da[n&255^t[s]]^n>>>8;e=n},d:function(){return~e}}},ha=function(e,t,n,s,i){if(!i&&(i={l:1},t.dictionary)){var a=t.dictionary.subarray(-32768),o=new Ce(a.length+e.length);o.set(a),o.set(e,a.length),e=o,i.w=a.length}return ca(e,t.level==null?6:t.level,t.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,n,s,i)},An=function(e,t){var n={};for(var s in e)n[s]=e[s];for(var s in t)n[s]=t[s];return n},xe=function(e,t,n){for(;n;++t)e[t]=n,n>>>=8},Je=function(e,t,n){for(;n;++t)n-=e[t]=n%256,n/=256};function pa(e,t){return ha(e,t||{},0,0)}var Gs=function(e,t,n,s){for(var i in e){var a=e[i],o=t+i,u=s;Array.isArray(a)&&(u=An(s,a[1]),a=a[0]),ArrayBuffer.isView(a)?n[o]=[a,u]:(n[o+="/"]=[new Ce(0),u],Gs(a,o,n,s))}},os=typeof TextEncoder<"u"&&new TextEncoder,fa=typeof TextDecoder<"u"&&new TextDecoder,ma=0;try{fa.decode(la,{stream:!0}),ma=1}catch{}function qt(e,t){var n;if(os)return os.encode(e);for(var s=e.length,i=new Ce(e.length+(e.length>>1)),a=0,o=function(p){i[a++]=p},n=0;n<s;++n){if(a+5>i.length){var u=new Ce(a+8+(s-n<<1));u.set(i),i=u}var l=e.charCodeAt(n);l<128||t?o(l):l<2048?(o(192|l>>6),o(128|l&63)):l>55295&&l<57344?(l=65536+((l&1023)<<10)|e.charCodeAt(++n)&1023,o(240|l>>18),o(128|l>>12&63),o(128|l>>6&63),o(128|l&63)):(o(224|l>>12),o(128|l>>6&63),o(128|l&63))}return zs(i,0,a)}var Vs=function(e){var t=0;if(e)for(var n in e){var s=e[n].length;t+=s+4}return t>65535&&pt(9),t},vn=function(e,t,n){return Math.max(e,t,n)>4294967295?n<0?20:28:0},ls=function(e,t,n,s,i,a,o,u){var l=s.length,p=u&&u.length,d=n.extra,c=n.size;d&&d[1]&&pt(9),xe(e,t,o>=0?33639248:67324752),t+=4,o>=0&&(e[t++]=20,e[t++]=n.os),e[t]=20,t+=2,e[t++]=n.flag<<1|(a<0&&8),e[t++]=i&&8,e[t++]=n.compression,e[t++]=n.compression>>8;var f=new Date(n.mtime==null?Date.now():n.mtime),m=f.getFullYear()-1980;if((m<0||m>119)&&pt(10),xe(e,t,m<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),t+=4,a>=0){var x=vn(c,a,o);if(x){var _=new Ce(x-4);d=An(d||{},{1:_}),Je(_,0,c),Je(_,8,a),o>=0&&(Je(_,16,o),o=4294967295),c=a=4294967295}xe(e,t,n.crc),xe(e,t+4,a),xe(e,t+8,c)}xe(e,t+12,l),xe(e,t+14,Vs(d)),t+=16,o>=0&&(xe(e,t,p),xe(e,t+6,n.attrs),xe(e,t+10,o),t+=14),e.set(s,t),t+=l;for(var g in d){var $=d[g],E=$.length;xe(e,t,+g),xe(e,t+2,E),e.set($,t+4),t+=4+E}return p&&(e.set(u,t),t+=p),t},_a=function(e,t){return e>65535||t>4294967295?98:22},xa=function(e,t,n,s,i,a){(s>65535||a>4294967295)&&(xe(e,t,101075792),e[t+4]=44,e[t+12]=e[t+14]=45,Je(e,t+24,s),Je(e,t+32,s),Je(e,t+40,i),Je(e,t+48,a),xe(e,t+56,117853008),Je(e,t+64,t+n),e[t+72]=1,s=65535,i=a=4294967295,t+=76),xe(e,t,101010256),xe(e,t+8,s),xe(e,t+10,s),xe(e,t+12,i),xe(e,t+16,a)};function ga(e,t){t||(t={});var n=Object.create(null),s=[];Gs(e,"",n,t);var i=0,a=0;for(var o in n){var u=n[o],l=u[0],p=u[1],d=p.level==0?0:8,c=qt(o),f=c.length,m=p.comment,x=m&&qt(m),_=x?x.length:0,g=Vs(p.extra);f>65535&&pt(11),_>65535&&pt(15);var $=d?pa(l,p):l,E=$.length,N=ua();N.p(l),s.push(An(p,{size:l.length,crc:N.d(),c:$,f:c,m:x,u:f!=o.length||x&&m.length!=_,o:i,compression:d}));var v=30+f+g+vn(l.length,E,-1)+E;a+=v+46+f+g+vn(l.length,E,i)+_,i+=v}for(var j=new Ce(a+_a(s.length,i)),G=i,A=a-i,O=0;O<s.length;++O){var c=s[O];j.set(c.c,ls(j,c.o,c,c.f,c.u,c.c.length,-1)),i=ls(j,i,c,c.f,c.u,c.c.length,c.o,c.m)}return xa(j,i,0,s.length,A,G),j}const Lt=`// Generated by the UIX designer: https://codewitch-honey-crisis.github.io/uix_web/designer/
`,Ht=`${Lt}// It's written again each time, so don't change it here.
`,ba=`// This file is yours. The designer makes it to begin with, and you keep your own when you generate again.
`,nt=e=>{let t="";for(const n of new TextEncoder().encode(e))n===10?t+="\\n":n===34||n===92?t+=`\\${String.fromCharCode(n)}`:n===63?t+="\\?":n<32||n>126?t+=`\\${n.toString(8).padStart(3,"0")}`:t+=String.fromCharCode(n);return`"${t}"`},Pt=e=>`uix::uix_pixel(${At(e).join(", ")})`,Ws=(e,t)=>JSON.stringify(e)===JSON.stringify(t),ut={paint:{name:"on_paint_callback",given:"surface_type& destination, const uix::paint_context& context",pass:"destination, context",unused:"(void)destination, (void)context;"},input:{name:"on_input_callback",given:"const uint8_t* data, size_t size",pass:"data, size",unused:"(void)data, (void)size;"}},In=e=>e.replace(/\n$/,"").split(`
`),ya=e=>{const t=new Map,n=new Set,s=[];Pe(e,i=>{for(const o of U(i).props)["font","icon","image"].includes(o.k)&&J(i,o.n)&&n.add(J(i,o.n));const a=U(i);for(const[o,u]of Object.entries(i.events)){if(!u.handler)continue;const l=ut[o]?o:"event",p=t.get(u.handler);p&&p.kind!==l?s.push(`${u.handler}() is used for things that are given different arguments`):p?p.from.push(`${i.name}: ${o}`):t.set(u.handler,{kind:l,from:[`${i.name}: ${o}`]})}a.needsFont&&!J(i,"font")?s.push(`${i.name} has no font, so what's written on it won't show`):(J(i,"text")||J(i,"hint"))&&a.props.some(o=>o.n==="font")&&!J(i,"font")&&s.push(`${i.name} has text and no font, so the text won't show`),i.type==="label"&&J(i,"autosize")&&!J(i,"font_size")&&s.push(`${i.name} is sized to its text, so it needs a font size`)}),Pe(e,i=>{const a=U(i);if(a.pages&&(i.children.length?J(i,"page")>=i.children.length&&s.push(`${i.name} begins with a page that it doesn't have`):s.push(`${i.name} has no pages`)),i.type==="tile_view"){const o=new Map;for(const u of i.children){const l=String(J(u,"place"));o.has(l)&&s.push(`${u.name} and ${o.get(l)} are in the same place on ${i.name}'s grid`),o.set(l,u.name)}}for(const o of a.props)o.most&&J(i,o.n)&&In(J(i,o.n)).length>o.most&&s.push(`${i.name} has more than ${o.most} ${o.label.toLowerCase()}. Only the first ${o.most} are used`);i.type==="message_box"&&!J(i,"buttons")&&!J(i,"escapes")&&s.push(`${i.name} has no buttons and escape doesn't close it, so only your code can`),i.type==="radio_button"&&!i.props.group&&s.push(`${i.name} isn't in a group, so choosing it doesn't clear any others`)});for(const[i,a]of en(e))t.has(i)&&s.push(`${i} is a radio group and a handler. One of them needs another name`),a.filter(o=>o.props.value).length>1&&s.push(`${i} has more than one button that's chosen. Only the last will be`);return Pe(e,i=>{t.has(i.name)&&s.push(`${i.name} is a control and a handler. One of them needs another name`)}),{handlers:t,used:n,problems:s}},wa=e=>{const{display:t}=e,n=ft(t),s=t.custom.on;let i=`${Ht}//
// What kind of display the screens are for.
#ifndef UI_TYPES_HPP
#define UI_TYPES_HPP
#include <gfx.hpp>
#include <uix.hpp>
`;s&&t.custom.include.trim()&&(i+=`#include "${t.custom.include.trim()}"
`),i+=`
namespace ui {
/// The display's size in pixels
constexpr uint16_t width = ${t.width}, height = ${t.height};
/// One of its pixels
`,i+=`using pixel_type = ${s?t.custom.pixel.trim():n.cpp.replace("$e",t.endian)};
`;let a="nullptr";if(s&&t.custom.palette.trim())i+=`/// The colors that its pixels stand for
using palette_type = ${t.custom.palette.trim()};
inline const palette_type palette${t.custom.instance.trim()?` = ${t.custom.instance.trim()}`:"{}"};
`,a="&palette";else if(!s&&n.colors){const o=kn(t);i+=`/// The colors that its pixels stand for
using palette_type = gfx::const_palette<pixel_type, gfx::rgb_pixel<24>>;
`,i+=`inline constexpr gfx::rgb_pixel<24> palette_colors[${o.length}] = {
${o.map(u=>`    gfx::rgb_pixel<24>(${At(u).slice(0,3).join(", ")})`).join(`,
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
`};class va{constructor(){yt(this,"text","")}paint(t,n){if(!Tt(n))return n===null?"uix::uix_paint()":Pt(n);const s=`${t.replace(/[^A-Za-z0-9]/g,"_")}_stops`;return this.text+=`constexpr uix::uix_stop ${s}[] = {${n.stops.map(i=>`{${i.at===0?"0":i.at===100?"1":`${i.at/100}f`}, ${Pt(i.color)}}`).join(", ")}};
`,`{${s}, uix::gradient_fit::${n.fit}}`}}const ka=(e,t)=>{var a;let n="";const s=[];for(const o of Ct){const u=lt.map(l=>{var p;return(p=e.states[l])==null?void 0:p[o.n]});u.every(l=>l!==void 0&&Ws(l,u[0]))&&s.push(o.n)}const i=(o,u,l,p)=>{const d=u.k==="paint"?t.paint(`${e.name}_${p}_${u.n}`,l):u.k==="color"?Pt(l):u.k==="ints"?`uix::coord_point(${l.join(", ")})`:String(l);return`${o}${u.n} = ${d};
`};if(s.length){n+=`    for (uix::control_style* style : {${lt.map(o=>`&${e.name}.${o}`).join(", ")}}) {
`;for(const o of Ct)s.includes(o.n)&&(n+=`        ${i("style->",o,e.states.normal[o.n],"all")}`);n+=`    }
`}for(const o of lt)for(const u of Ct){const l=(a=e.states[o])==null?void 0:a[u.n];l!==void 0&&!s.includes(u.n)&&(n+=`    ${i(`${e.name}.${o}.`,u,l,o)}`)}return n},$a={"text_box.buffer":({n:e,v:t,data:n})=>t?(n.text+=`char ${e}_buffer[${t}];
`,[`${e}.buffer(${e}_buffer);`]):[],"text_box.text":({n:e,v:t})=>t?[`(void)${e}.text(${nt(t)});`]:[],"text_box.password":({n:e,v:t})=>{if(!t)return[];const n=t.codePointAt(0);return[`${e}.password(${n>32&&n<127?`'${t==="'"||t==="\\"?"\\":""}${t}'`:`0x${n.toString(16)}`});`]},"keyboard.gap":({n:e,v:t,get:n,data:s})=>{const i=n("margins");return t===4&&i.every(a=>a===4)?[]:(s.text+=`uix::qwerty_layout ${e}_layout;
`,[`${e}_layout.gap = ${t};`,`${e}_layout.margins = uix::smargins16(${i.join(", ")});`,`${e}.layout(${e}_layout);`])},"keyboard.first_page":({n:e,v:t})=>t?[`${e}.state({${t}, uix::keyboard_shift::off, 0});`]:[],"keyboard.target":({n:e,v:t,project:n})=>{var i;const s=t&&((i=F(n,t))==null?void 0:i.node);return s?[`${e}.target(&${s.name});`]:[]},"console.cursor_style":({n:e,v:t,get:n,p:s})=>t||!n("cursor_blinks")?[`${e}.cursor_style(${s.type}::${s.options[t][1]}${n("cursor_blinks")?"":", false"});`]:[],"console.text":({n:e,v:t})=>t?[`(void)${e}.write(${nt(ps(t))});`]:[],"message_box.buttons":({n:e,v:t,p:n,data:s})=>t?(s.text+=`constexpr const char* const ${e}_buttons[] = {${In(t).slice(0,n.most).map(nt).join(", ")}};
`,[`${e}.buttons(${e}_buttons);`]):[],"radio_button.value":({n:e,v:t,get:n})=>t&&!n("group")?[`${e}.value(true);`]:[]},Sa=(e,t,n,s,i)=>{var x;const a=t.name,o=U(t),u=[],l=_=>J(t,_),p=_=>{var g;return`::${(g=e.assets.find($=>$.id===_))==null?void 0:g.name}`};if(!n&&!Ie(t)){const _=t.bounds;u.push(`${a}.bounds(uix::srect16(${_.x}, ${_.y}, ${_.x+_.w-1}, ${_.y+_.h-1}));`)}if(t.theme){const _=e.themes.find(g=>g.id===t.theme);(t.theme<0||_)&&u.push(`${a}.theme(&${t.theme===-1?"uix::default_theme":t.theme===-2?"uix::light_theme":_.name});`)}for(const _ of o.props){const g=l(_.n),$=`${a}${_.list&&t.type==="drop_down"?".items()":""}.${_.cpp??_.n}`,E=$a[`${t.type}.${_.n}`];if(E){u.push(...E({n:a,v:g,p:_,get:l,data:i,project:e}));continue}if(_.part||(_.auto?t.props[_.n]===void 0:Ws(g,_.d)))continue;const N=v=>u.push(`${$}(${v});`);switch(_.k){case"int":N(g);break;case"bool":_.cache?u.push(`${a}.cache_allocator(&alloc);`):N(g);break;case"enum":N(`${_.type}::${_.options[g][1]}`);break;case"ints":N(_.n==="margins"?`uix::smargins16(${g.join(", ")})`:g.join(", "));break;case"bools":N(g.join(", "));break;case"text":if(_.checked){const v=o.props.find(j=>j.n===_.checked);u.push(`(void)${$}(${nt(g)}, ${v.type}::${v.options[l(_.checked)][1]});`)}else N(nt(g));break;case"lines":{i.text+=`constexpr const char* const ${a}_rows[] = {${In(g).map(nt).join(", ")}};
`,N(`${a}_rows`);break}case"font":N(p(g));break;case"image":N(`&${p(g)}`);break;case"icon":N(t.type==="icon_box"?p(g):`${p(g)}, uix::icon_side::${["left","right","top","bottom"][l("icon_side")]}, ${l("icon_gap")}`);break;case"color":N(Pt(g));break;case"paint":N(s.paint(`${a}_${_.n}`,g));break;case"graph_lines":g.length&&u.push(`${a}.lines({${g.map((v,j)=>`&${a}_line${j+1}`).join(", ")}});`);break}}!t.visible&&!Ie(t)&&u.push(`${a}.visible(false);`),t.enabled||u.push(`${a}.enabled(false);`);const d=t.children.filter(_=>!U(_).over);d.length&&u.push(`${a}.${o.pages==="tab_page"?"pages":o.pages?"tiles":"controls"}({${d.map(_=>`&${_.name}`).join(", ")}});`);const c=o.pages&&l("page");c&&d[c]&&u.push(o.pages==="tab_page"?`${a}.selected(${c}, false);`:`${a}.current(${d[c].name}, false);`);for(const[_,g]of Object.entries(ut))(x=t.events[_])!=null&&x.handler&&u.push(`${a}.${g.name}([](${g.given}, void*) { ${t.events[_].handler}(${g.pass}); });`);const f=_=>{var g;return _.open?(g=F(e,_.open))==null?void 0:g.node:void 0},m=Object.entries(t.events).filter(([_,g])=>!ut[_]&&(g.handler||g.screen||f(g)));if(m.length){u.push(`${a}.on_event_callback([](const uix::event& e, uix::control_base&, void*) {`,"    switch (e.type) {");for(const[_,g]of m){const $=e.screens.find(E=>E.id===g.screen);u.push(`        case uix::event_type::${_}:`),g.handler&&u.push(`            ${g.handler}(e);`),$&&u.push(`            show(${$.name});`),f(g)&&u.push(`            if (showing_on != nullptr) (void)${f(g).name}.open(*showing_on);`),u.push("            return true;")}u.push("        default:","            return false;","    }","});")}return u.map(_=>`    ${_}
`).join("")},Ca=[24,16,8,4],Hs=e=>`uix::${e.type}<surface_type${e.type==="console"&&J(e,"depth")?`, ${Ca[J(e,"depth")]}`:""}>`,ja=e=>`${Hs(e)} ${e.name}${e.type==="tab_page"?`(${nt(J(e,"title"))})`:""};
`,Ta=(e,{handlers:t,used:n})=>{var _;const s=new va,i={text:""},a=[];Pe(e,(g,$)=>a.push({node:g,isScreen:!$}));const o=e.themes.map(g=>ka(g,s)||""),u=e.screens.map(g=>{const $=[],E=N=>{N.children.forEach(E);const v=Sa(e,N,N===g,s,i);v&&$.push(v)};return E(g),{screen:g,text:$.join(`
`)}}),l=[...en(e)],p=a.map(g=>g.node).filter(g=>g.type==="graph"),d=g=>p.flatMap($=>J($,"lines").map((E,N)=>g($,E,N))).join("");let c=`${Ht}//
// The screens, and what's on them. Call ui::initialize() before you use any of it.
#ifndef UI_HPP
#define UI_HPP
#include "ui_types.hpp"

namespace ui {
`;c+=`/// Sets up every screen, and shows the first one, ${e.screens[0].name}
/// @param display the display. It has to have its buffers already
/// @param alloc where fonts and pictures take their memory from. It has to last as long as they do
`,c+=`/// @return uix::uix_result::success, or what went wrong: a font or picture that couldn't be read, usually
uix::uix_result initialize(display_type& display, gfx::allocator& alloc = gfx::default_allocator());
`,c+=`/// Goes to a screen
/// @param screen one of the screens below
void show(uix::panel<surface_type>& screen);
`,e.themes.length&&(c+=`
// ---- themes ----
${e.themes.map(g=>`extern uix::control_theme ${g.name};
`).join("")}`),l.length&&(c+=`
// ---- radio groups ----
${l.map(([g])=>`extern uix::radio_group ${g};
`).join("")}`);for(const g of e.screens){c+=`
// ---- ${g.name} ----
extern uix::panel<surface_type> ${g.name};
`;const $=E=>E.children.map(N=>{const v=N.type==="graph"?J(N,"lines").map((j,G)=>`extern uix::graph_line ${N.name}_line${G+1};
`).join(""):"";return`extern ${Hs(N)} ${N.name};
${v}${$(N)}`}).join("");c+=$(g)}c+=`}  // namespace ui
#endif
`;let f=`${Ht}#include "ui.hpp"

${t.size?`#include "ui_events.hpp"
`:""}${e.assets.filter(g=>n.has(g.id)).map(g=>`#include "assets/${g.name}.hpp"
`).join("")}
namespace ui {
`;f+=`static display_type* showing_on = nullptr;
`,(s.text||i.text)&&(f+=`
namespace {
${s.text}${i.text}}  // namespace
`),e.themes.length&&(f+=`
${e.themes.map(g=>`uix::control_theme ${g.name} = uix::${g.base==="light"?"light_theme":"default_theme"};
`).join("")}`),d(()=>"x")&&(f+=`
${d((g,$,E)=>`static int16_t ${g.name}_samples${E+1}[${$.samples}];
uix::graph_line ${g.name}_line${E+1}(${g.name}_samples${E+1}, ${$.samples}, ${Pt($.color)});
`)}`),f+=`
${a.map(({node:g})=>ja(g)).join("")}`,l.length&&(f+=`
${l.map(([g])=>`uix::radio_group ${g};
`).join("")}`);for(const{screen:g,text:$}of u)f+=`
static void make_${g.name}(gfx::allocator& alloc) {
    (void)alloc;
${$}}
`;f+=`
uix::uix_result initialize(display_type& display, gfx::allocator& alloc) {
`;const m=e.assets.filter(g=>n.has(g.id)&&g.kind!=="icon");if(m.length){f+=`    uix::uix_result result;
`;for(const g of m)f+=`    if ((result = ::${g.name}_initialize(alloc)) != uix::uix_result::success) return result;
`}f+=o.join("");for(const{screen:g}of u)f+=`    make_${g.name}(alloc);
`;for(const[g,$]of l){const E=$.findLastIndex(N=>N.props.value);f+=`    ${g}.buttons({${$.map(N=>`&${N.name}`).join(", ")}});
${E<0?"":`    ${g}.selected(${E});
`}`}f+=`    showing_on = &display;
    display.root(${e.screens[0].name});
    return uix::uix_result::success;
}
`,f+=`void show(uix::panel<surface_type>& screen) {
    if (showing_on != nullptr) showing_on->root(screen);
}
}  // namespace ui
`;const x=[{path:"ui_types.hpp",text:wa(e)},{path:"ui.hpp",text:c},{path:"ui.cpp",text:f}];if(t.size){const g=(N,v)=>ut[v.kind]?`void ${N}(${ut[v.kind].given})`:`void ${N}(const uix::event& e)`;let $=`${Ht}//
// What ui.cpp calls when something happens. They're written in ui_events.cpp, which is yours.
#ifndef UI_EVENTS_HPP
#define UI_EVENTS_HPP
#include "ui.hpp"

namespace ui {
`,E=`${ba}// If you add a handler in the designer, copy its declaration here from ui_events.hpp.
#include "ui_events.hpp"

namespace ui {
`;for(const[N,v]of t)$+=`/// ${v.from.join(", ")}
${g(N,v)};
`,E+=`// ${v.from.join(", ")}
${g(N,v)} {
    ${((_=ut[v.kind])==null?void 0:_.unused)??"(void)e;"}
}
`;x.push({path:"ui_events.hpp",text:`${$}}  // namespace ui
#endif
`},{path:"ui_events.cpp",text:`${E}}  // namespace ui
`,yours:!0})}return x},Na=(e,t,n)=>{const s=ye.bitmap(e);if(!s)throw new Error(`${e.name} hasn't been drawn yet`);const i=`gfx::${t?"progmem_bitmap":"const_bitmap"}<gfx::alpha_pixel<${e.bits}>>`;let a=`#include <stdint.h>
#include "gfx_pixel.hpp"
#include "gfx_bitmap.hpp"

`;a+=`/// @brief ${e.file}, a ${s.width}x${s.height} icon
extern const ${i} ${e.name};
`;let o=`${Ts(`${e.name}_data`,n?void 0:s.data.slice().buffer,!1,t,Math.max(1,Math.ceil(s.width*e.bits/8)))}
`;return o+=`const ${i} ${e.name}
    ({${s.width}, ${s.height}}, ${t?`GFX_PROGMEM_ADDRESS(${e.name}_data)`:`${e.name}_data`});
`,js({identifier:e.name,page:"header",outputType:"GFX3",arduino:t,separate:!0,declarations:a,implementation:o,usage:`// gfx::draw::fast_icon(destination, gfx::spoint16(0, 0), ${e.name}, color);
`})},Ea=(e,{arduino:t=!1,preview:n=!1}={})=>e.assets.flatMap(s=>{const i=ye.bytes(s.id);if(!i)throw new Error(`The file for ${s.name} is missing`);let a;if(s.kind==="icon")a=Na(s,t,n);else{const u=i.slice().buffer;a=Pi({identifier:s.name,fileInfo:{name:s.file,type:Os(s),size:i.length},outputType:"GFX3",separate:!0,arduino:t,contents:u,data:n?void 0:u})}const o=u=>u.replaceAll(`\r
`,`
`);return[{path:`assets/${a.headerName}`,text:o(a.header)},{path:`assets/${a.sourceName}`,text:o(a.source)}]}),cs="2.3.0",Aa=`${Lt}//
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
`,Ia=(e,t)=>`${Lt}#include "ui_display.hpp"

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
static constexpr int scale = ${e};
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
    window = CreateWindowW(kind.lpszClassName, L${t}, style, CW_USEDEFAULT, CW_USEDEFAULT, r.right - r.left, r.bottom - r.top, nullptr, nullptr, kind.hInstance, nullptr);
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
    XStoreName(server, window, ${t});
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
`,Pa=`// This file is yours. The designer makes it to begin with, and you keep your own when you generate again.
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
`,La=e=>`# This file is yours. The designer makes it to begin with, and you keep your own when you generate again.
cmake_minimum_required(VERSION 3.24)
project(${e} LANGUAGES C CXX)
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
        GIT_TAG ${cs}
        GIT_SHALLOW ON
        FIND_PACKAGE_ARGS ${cs}
    )
    FetchContent_MakeAvailable(htcw_uix)
endif()

file(GLOB SOURCES CONFIGURE_DEPENDS "src/*.cpp" "src/*.hpp" "src/assets/*.cpp" "src/assets/*.hpp")
add_executable(${e} \${SOURCES})
target_link_libraries(${e} PRIVATE htcw_uix)
if(WIN32)
    target_link_libraries(${e} PRIVATE user32 gdi32)
    target_compile_definitions(${e} PRIVATE UNICODE _UNICODE)
else()
    find_package(X11 REQUIRED)
    target_link_libraries(${e} PRIVATE X11::X11)
endif()
`,Ma={id:"desktop",label:"Windows and Linux",folder:"src",generate:(e,t)=>[{path:"src/ui_display.hpp",text:Aa},{path:"src/ui_display.cpp",text:Ia(e.target.options.scale??1,`"${t}"`)},{path:"src/main.cpp",text:Pa,yours:!0},{path:"CMakeLists.txt",text:La(t),yours:!0}],readme:e=>`It needs CMake 3.24 or later, git, and a C++17 compiler: Visual Studio, GCC or Clang. On Linux it needs X11's headers too (\`libx11-dev\`).

\`\`\`
cmake -S . -B build
cmake --build build --config Release
\`\`\`

The program is \`build/Release/${e}.exe\` with Visual Studio, and \`build/${e}\` elsewhere.
`},Vt=["CONFIG_SPIRAM=y","CONFIG_SPIRAM_MODE_OCT=y","CONFIG_SPIRAM_SPEED_80M=y","CONFIG_SPIRAM_XIP_FROM_PSRAM=y","CONFIG_SPIRAM_USE_MALLOC=y"],ds=["CONFIG_SPIRAM=y","CONFIG_SPIRAM_MODE_QUAD=y","CONFIG_SPIRAM_USE_MALLOC=y"],He=e=>`CONFIG_ESPTOOLPY_FLASHSIZE_${e}MB=y`,_e="codewitch-honey-crisis",et={pio:[`${_e}/htcw_esp_lcd_touch_gt911`],idf:{"espressif/esp_lcd_touch_gt911":"^1.2.0~1"}},Jt=[{id:"ttgo-t1",label:"LilyGO TTGO T-Display, 240x135",define:"TTGO_T1",width:240,height:135,chip:"esp32",pioBoard:"ttgo-t1",pio:[`${_e}/htcw_ttgo_power`],idf:{[`${_e}/htcw_ttgo_power`]:"^0.1.3"},sdkconfig:[He(4)]},{id:"cyd",label:"Cheap Yellow Display 2432S028, 320x240",define:"CYD_2432S028",width:320,height:240,chip:"esp32",pioBoard:"esp32dev",pio:[`${_e}/htcw_esp_lcd_panel_ili9341`,`${_e}/htcw_esp_lcd_touch_xpt2046`],idf:{[`${_e}/esp_lcd_touch_xpt2046`]:"^0.2.0","espressif/esp_lcd_ili9341":"^2.0.2"},sdkconfig:[He(4)]},{id:"m5stack-core2",label:"M5Stack Core2, 320x240",define:"M5STACK_CORE2",width:320,height:240,chip:"esp32",pioBoard:"m5stack-core2",pio:[`${_e}/htcw_esp_lcd_touch_ft6x36`,`${_e}/htcw_esp_lcd_panel_ili9342`,`${_e}/htcw_m5_stack_core2_power`],idf:{[`${_e}/htcw_m5_stack_core2_power`]:"^0.1.4",[`${_e}/htcw_esp_lcd_touch_ft6x36`]:"^0.1.2",[`${_e}/htcw_esp_lcd_panel_ili9342`]:"^0.2.5"},sdkconfig:[...ds,He(16)]},{id:"matouch-35",label:'MaTouch 3.5" parallel, 480x320',define:"MATOUCH_ESP_DISPLAY_PARALLEL_35",width:480,height:320,endian:"little",chip:"esp32s3",pioBoard:"esp32-s3-devkitc-1",pio:[`${_e}/htcw_esp_lcd_panel_ili9488`,`${_e}/htcw_esp_lcd_touch_ft6x36`],idf:{"cfscn/esp_lcd_touch_ft6x36":"^1.0.8",[`${_e}/esp_lcd_panel_ili9488`]:"^0.1.1"},sdkconfig:[...ds,He(16)]},{id:"matouch-4",label:'MaTouch 4" parallel, 480x480',define:"MATOUCH_ESP_DISPLAY_PARALLEL_4",width:480,height:480,chip:"esp32s3",pioBoard:"esp32-s3-devkitc-1",pioPsram:"opi",pio:[`${_e}/htcw_esp_lcd_st7701`,...et.pio,`${_e}/htcw_esp_lcd_panel_io_additions`],idf:{...et.idf,"espressif/esp_lcd_panel_io_additions":"^1.0.1","espressif/esp_lcd_st7701":"^2.0.2"},sdkconfig:[...Vt,He(16)]},{id:"matouch-43",label:'MaTouch 4.3" parallel, 800x480',define:"MATOUCH_ESP_DISPLAY_PARALLEL_43",width:800,height:480,chip:"esp32s3",pioBoard:"esp32-s3-devkitc-1",pioPsram:"opi",...et,sdkconfig:[...Vt,He(16)]},{id:"matouch-7",label:'MaTouch 7" parallel, 1024x600',define:"MATOUCH_ESP_DISPLAY_PARALLEL_7",width:1024,height:600,chip:"esp32s3",pioBoard:"esp32-s3-devkitc-1",pioPsram:"opi",...et,sdkconfig:[...Vt,He(16)]},{id:"waveshare-s3-43",label:'Waveshare ESP32-S3 4.3", 800x480',define:"WAVESHARE_S3_43_DEVKIT",width:800,height:480,chip:"esp32s3",pioBoard:"esp32-s3-devkitc-1",pioPsram:"opi",...et,sdkconfig:[...Vt,He(8)]},{id:"waveshare-p4-86",label:"Waveshare ESP32-P4 Smart 86 Box, 720x720",define:"WAVESHARE_P4_SMART86BOX",width:720,height:720,endian:"little",chip:"esp32p4",pioBoard:"esp32-p4",pioPlatform:"https://github.com/pioarduino/platform-espressif32/releases/download/stable/platform-espressif32.zip",pio:[`${_e}/htcw_esp_lcd_st7703`,...et.pio],idf:{...et.idf,[`${_e}/htcw_esp_lcd_st7703`]:"^0.1.5"},sdkconfig:["CONFIG_ESP32P4_SELECTS_REV_LESS_V3=y","CONFIG_ESP32P4_REV_MIN_1=y","CONFIG_ESP_DEFAULT_CPU_FREQ_MHZ_360=y","CONFIG_IDF_EXPERIMENTAL_FEATURES=y","CONFIG_SPIRAM=y","CONFIG_SPIRAM_MODE_HEX=y","CONFIG_SPIRAM_SPEED_200M=y","CONFIG_SPIRAM_USE_MALLOC=y","CONFIG_ESPTOOLPY_FLASHMODE_QIO=y","CONFIG_ESPTOOLPY_FLASHFREQ_80M=y",He(32)]},{id:"custom",label:"Another panel (custom_panel.h)",custom:!0,chip:"esp32",pioBoard:"esp32dev",pio:[],idf:{},sdkconfig:[]}],Kt=e=>Jt.find(t=>t.id===e.board)??Jt[1],Ks="^0.15.0",Xs="^2.3.0",Oa=`${Lt}//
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
`,Da=`${Lt}#include "ui_display.hpp"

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
`,Ra=`// This file is yours. The designer makes it to begin with, and you keep your own when you generate again.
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
`,Fa=e=>`// This file is yours: what the panel is, and which pins it's on.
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
#define LCD_HRES ${Math.min(e.display.width,e.display.height)}
#define LCD_VRES ${Math.max(e.display.width,e.display.height)}
#define LCD_SWAP_XY ${e.display.width>e.display.height?1:0}
#define LCD_COLOR_SPACE LCD_COLOR_RGB
#define LCD_BIT_DEPTH ${ft(e.display).bits}${e.display.endian==="little"?`
#define LCD_DATA_ENDIAN_LITTLE 1`:""}
#define LCD_CLOCK_HZ (40 * 1000 * 1000)
#endif // CUSTOM_PANEL_H
`,Ua=(e,t)=>`${t?`CONFIG_IDF_TARGET="${e.chip}"
`:""}CONFIG_COMPILER_OPTIMIZATION_PERF=y
CONFIG_FREERTOS_HZ=1000
${e.chip==="esp32p4"?"":`CONFIG_ESP_DEFAULT_CPU_FREQ_MHZ_240=y
`}${e.chip==="esp32p4"&&!t?`CONFIG_PARTITION_TABLE_CUSTOM=y
CONFIG_PARTITION_TABLE_CUSTOM_FILENAME="partitions.csv"`:"CONFIG_PARTITION_TABLE_SINGLE_APP_LARGE=y"}
${e.sdkconfig.map(n=>`${n}
`).join("")}`,Xt="This file is yours. The designer makes it to begin with, and you keep your own when you generate again.",za=(e,t)=>`; ${Xt}
[env:${t.id}]
platform = ${t.pioPlatform??"espressif32"}
board = ${t.pioBoard}
framework = espidf
monitor_speed = 115200
upload_speed = 921600
monitor_filters = esp32_exception_decoder
${t.pioPsram?`board_build.psram_type = ${t.pioPsram}
`:""}${t.chip==="esp32p4"?`board_build.partitions = partitions.csv
`:""}build_unflags = -std=gnu++11 -std=gnu++14
build_flags = -std=gnu++17
${t.custom?"    -Iinclude":`    -D${t.define}`}
lib_ldf_mode = deep
lib_deps =
    codewitch-honey-crisis/htcw_uix@${Xs}
    codewitch-honey-crisis/htcw_esp_panel@${Ks}
${t.pio.map(n=>`    ${n}
`).join("")}`,rt=e=>e.build==="idf",Ba={id:"espidf",label:"ESP-IDF (ESP32)",folderOf:e=>rt(e)?"main":"src",problems:e=>{const t=Kt(e.target.options),n=e.display,s=[];return t.custom||((n.width!==t.width||n.height!==t.height)&&s.push(`${t.label.replace(/,[^,]*$/,"")} is ${t.width}x${t.height}, and the display here is ${n.width}x${n.height}`),n.format!=="rgb16"||n.custom.on?s.push(`${t.label.replace(/,[^,]*$/,"")} has 16-bit color (RGB565)`):n.endian!==(t.endian??"big")&&s.push(`${t.label.replace(/,[^,]*$/,"")} is ${t.endian??"big"} endian`)),s},generate:(e,t)=>{const{options:n}=e.target,s=Kt(n),i=rt(n),a=i?"main":"src",o=[{path:`${a}/ui_display.hpp`,text:Oa},{path:`${a}/ui_display.cpp`,text:Da},{path:`${a}/main.cpp`,text:Ra,yours:!0},{path:"sdkconfig.defaults",text:Ua(s,i),yours:!0}],u=p=>`# ${Xt}
cmake_minimum_required(VERSION 3.16.0)
include($ENV{IDF_PATH}/tools/cmake/project.cmake)
${p}project(${t})
`,l=`# ${Xt}
file(GLOB SOURCES CONFIGURE_DEPENDS "\${CMAKE_CURRENT_LIST_DIR}/*.cpp" "\${CMAKE_CURRENT_LIST_DIR}/assets/*.cpp")
idf_component_register(SRCS \${SOURCES} INCLUDE_DIRS ".")
`;if(s.custom&&o.push({path:i?"main/custom_panel.h":"include/custom_panel.h",text:Fa(e),yours:!0}),i){const p={"codewitch-honey-crisis/htcw_uix":Xs,"codewitch-honey-crisis/htcw_esp_panel":Ks,...s.idf};o.push({path:"CMakeLists.txt",text:u(s.custom?"":`# which board it is, for htcw_esp_panel
idf_build_set_property(COMPILE_DEFINITIONS "${s.define}" APPEND)
`),yours:!0},{path:"main/CMakeLists.txt",text:l.replace("CONFIGURE_DEPENDS ",""),yours:!0},{path:"main/idf_component.yml",text:`# ${Xt}
dependencies:
  idf: ">=5.0.0"
${Object.entries(p).map(([d,c])=>`  ${d}: "${c}"
`).join("")}`,yours:!0})}else o.push({path:"platformio.ini",text:za(e,s),yours:!0},{path:"CMakeLists.txt",text:u(""),yours:!0},{path:"src/CMakeLists.txt",text:l.replace("CONFIGURE_DEPENDS ",""),yours:!0}),s.chip==="esp32p4"&&o.push({path:"partitions.csv",text:`# Name,   Type, SubType, Offset,  Size, Flags
nvs,      data, nvs,     0x9000,  0x6000,
phy_init, data, phy,     0xf000,  0x1000,
factory,  app,  factory, 0x10000, 0x600000,
`,yours:!0});return o},readme:(e,t)=>{const n=Kt(t),s=n.custom?`First, put your panel's settings in \`${rt(t)?"main":"include"}/custom_panel.h\`. The [panel generator](https://codewitch-honey-crisis.github.io/htcw_esp_panel/) makes one. If its driver is in a library of its own, add that to ${rt(t)?"`main/idf_component.yml`":"`platformio.ini`"}. If the chip isn't an ESP32, change ${rt(t)?"`CONFIG_IDF_TARGET` in `sdkconfig.defaults`":"`board` in `platformio.ini`"}.

`:"";return rt(t)?`${s}It needs the ESP-IDF, 5.0 or later. Its chip is in \`sdkconfig.defaults\` already.

\`\`\`
idf.py build flash monitor
\`\`\`
`:`${s}Open the folder in PlatformIO, or:

\`\`\`
pio run -t upload -t monitor
\`\`\`

If you change \`sdkconfig.defaults\`, delete \`sdkconfig.${n.id}\`, as PlatformIO keeps it otherwise.
`}},Ys=e=>/^[A-Za-z][A-Za-z0-9_]*$/.test(e)&&e!=="test"?void 0:"Letters, digits and underscores, beginning with a letter",Zs={id:"none",label:"None (only the UI files)",folder:"",generate:()=>[],readme:()=>`There's nothing here for any platform. Add these files to a project that has [uix](https://github.com/codewitch-honey-crisis/uix) 2.3 or later, and give \`ui::initialize()\` your display:

\`\`\`cpp
#include "ui.hpp"

static ui::display_type lcd({ui::width, ui::height}, ui::display_palette());
// ...give it its buffers and a flush callback, and then
ui::initialize(lcd);
for (;;) lcd.update();
\`\`\`
`},qs=[Zs,Ma,Ba],Ga=["Arduino","Zephyr"],Js=e=>qs.find(t=>t.id===e.target.id)??Zs,Pn=(e,{preview:t=!1}={})=>{var d,c;const n=Js(e),{options:s}=e.target,i=ya(e),a=[...i.problems,...((d=n.problems)==null?void 0:d.call(n,e))??[]],o=((c=n.folderOf)==null?void 0:c.call(n,s))??n.folder,u=f=>({...f,path:o?`${o}/${f.path}`:f.path}),l=[...Ta(e,i).map(u),...Ea(e,{arduino:n.arduino,preview:t}).map(u),...n.generate(e,e.name)],p=l.filter(f=>f.yours).map(f=>f.path);return l.push({path:"README.md",text:`# ${e.name}

Made with the [UIX designer](https://codewitch-honey-crisis.github.io/uix_web/designer/). To change it there, open \`${e.name}.uix.json\`.

${n.readme(e.name,s)}
## When you change the design

Choose Download, and then "Download only the changes". Unzip that over this folder. It leaves out the files that are yours to change:

${p.map(f=>`- \`${f}\``).join(`
`)||"- (there are none)"}

Everything else is written again each time. If you name a new event handler in the designer, write it in \`ui_events.cpp\` yourself. If you change the platform or the board, download the whole project again.
`,yours:!0}),{files:l,problems:a}},Va=(e,{update:t=!1}={})=>{const{files:n,problems:s}=Pn(e),i={};for(const a of n)(!t||!a.yours)&&(i[`${e.name}/${a.path}`]=qt(a.text));return i[`${e.name}/${e.name}.uix.json`]=qt(gn(e)),{bytes:ga(i,{level:6}),problems:s}},Wa=[[128,64],[135,240],[240,135],[240,240],[240,320],[320,240],[480,320],[480,480],[720,720],[800,480],[1024,600],[200,200],[296,128],[400,300]],Qs=({project:e,change:t})=>{const{display:n,target:s}=e,i=ft(n),a=Kt(s.options),o=(m,x)=>t(_=>({..._,display:{..._.display,...m}}),x&&`display:${x}`),u=m=>t(x=>({...x,target:{...x.target,options:{...x.target.options,...m}}})),l=(m,x)=>o({custom:{...n.custom,...m}},x),p=(m,x=e.target)=>t(_=>{const g=Jt.find(E=>E.id===m),$={..._,target:{...x,options:{...x.options,board:m}}};return g.custom?$:{...$,display:{..._.display,width:g.width,height:g.height,format:"rgb16",endian:g.endian??"big",custom:{..._.display.custom,on:!1}}}}),d=i.colors&&i.colors<=16?kn(n).slice(0,Math.max(2,Math.min(n.palette.length||2,i.colors))):[],c={width:n.height,height:n.width},f=(m,x,_,g)=>r.jsxs("div",{className:"field wide",children:[r.jsx("label",{htmlFor:`c${x}`,children:m}),r.jsxs("div",{children:[r.jsx("input",{id:`c${x}`,type:"text",spellCheck:"false",value:n.custom[x],placeholder:_,onChange:$=>l({[x]:$.target.value},x)}),g&&r.jsx("span",{className:"hint",children:g})]})]});return r.jsxs("div",{className:"properties",children:[r.jsx("h2",{children:"Project"}),r.jsxs("section",{children:[r.jsx("h3",{children:"Platform"}),r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:"target",children:"Code for"}),r.jsx("div",{children:r.jsxs("select",{id:"target",value:Js(e).id,onChange:m=>{const x={...s,id:m.target.value};x.id==="espidf"&&s.id!=="espidf"?p(a.id,x):t(_=>({..._,target:x}))},children:[qs.map(m=>r.jsx("option",{value:m.id,children:m.label},m.id)),Ga.map(m=>r.jsxs("option",{disabled:!0,children:[m," (not yet)"]},m))]})})]}),s.id==="espidf"&&r.jsxs(r.Fragment,{children:[r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:"board",children:"Board"}),r.jsx("div",{children:r.jsx("select",{id:"board",value:a.id,onChange:m=>p(m.target.value),children:Jt.map(m=>r.jsx("option",{value:m.id,children:m.label},m.id))})})]}),r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:"build",children:"Built with"}),r.jsx("div",{children:r.jsxs("select",{id:"build",value:s.options.build??"pio",onChange:m=>u({build:m.target.value}),children:[r.jsx("option",{value:"pio",children:"PlatformIO"}),r.jsx("option",{value:"idf",children:"idf.py"})]})})]})]}),s.id==="desktop"&&r.jsx(dt,{p:{k:"int",label:"Window scale",min:1,max:8,hint:"How many of the PC's pixels each one is"},value:s.options.scale??1,onChange:m=>u({scale:m})})]}),r.jsxs("section",{children:[r.jsx("h3",{children:"Display"}),r.jsxs("div",{className:"field wide",children:[r.jsx("span",{className:"label",children:"Size"}),r.jsxs("div",{className:"parts four",children:[r.jsxs("label",{children:[r.jsx("span",{children:"Width"}),r.jsx(Qe,{value:n.width,p:{min:8,max:2048},onChange:m=>o({width:m},"w")})]}),r.jsxs("label",{children:[r.jsx("span",{children:"Height"}),r.jsx(Qe,{value:n.height,p:{min:8,max:2048},onChange:m=>o({height:m},"h")})]}),r.jsx("button",{type:"button",className:"small",onClick:()=>o(c),children:"Turn"})]})]}),r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:"sizes",children:"Common sizes"}),r.jsx("div",{children:r.jsxs("select",{id:"sizes",value:"",onChange:m=>{const[x,_]=m.target.value.split("x").map(Number);o({width:x,height:_})},children:[r.jsx("option",{value:"",disabled:!0,children:"Choose…"}),Wa.map(([m,x])=>r.jsxs("option",{value:`${m}x${x}`,children:[m," × ",x]},`${m}x${x}`))]})})]}),r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:"format",children:n.custom.on?"Drawn here as":"Pixels"}),r.jsx("div",{children:r.jsx("select",{id:"format",value:i.id,onChange:m=>o({format:m.target.value}),children:dn.map(m=>r.jsx("option",{value:m.id,children:m.label},m.id))})})]}),i.cpp.includes("$e")&&!n.custom.on&&r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:"endian",children:"Byte order"}),r.jsx("div",{children:r.jsxs("select",{id:"endian",value:n.endian,onChange:m=>o({endian:m.target.value}),children:[r.jsx("option",{value:"big",children:"Big endian (most panels)"}),r.jsx("option",{value:"little",children:"Little endian"})]})})]})]}),r.jsxs("section",{children:[r.jsx("h3",{children:"Palette, for e-paper and the like"}),r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:"palettes",children:"Begin with"}),r.jsx("div",{children:r.jsxs("select",{id:"palettes",value:"",onChange:m=>{const x=Mn[Number(m.target.value)];o({format:x.format,palette:x.colors})},children:[r.jsx("option",{value:"",disabled:!0,children:"Choose…"}),Mn.map((m,x)=>r.jsx("option",{value:x,children:m.name},m.name))]})})]}),d.length>0&&r.jsx("ol",{className:"palette",start:"0",children:d.map((m,x)=>r.jsxs("li",{children:[r.jsx(It,{alpha:!1,label:`Color ${x}`,value:m,onChange:_=>o({palette:d.map((g,$)=>$===x?_:g)},`c${x}`)}),d.length>2&&x===d.length-1&&r.jsx("button",{type:"button",className:"small","aria-label":`Remove color ${x}`,onClick:()=>o({palette:d.slice(0,-1)}),children:"×"})]},x))}),d.length>0&&d.length<i.colors&&r.jsx("button",{type:"button",className:"small",onClick:()=>o({palette:[...d,"#808080"]}),children:"Add a color"}),i.colors>16&&r.jsx("p",{className:"hint",children:"It begins as black and white. To use more, choose types of your own, below."})]}),r.jsxs("section",{children:[r.jsx("h3",{children:"Types of your own"}),r.jsx(dt,{p:{k:"bool",label:"Use my own",hint:"A pixel_type and palette_type that you write. The browser can't compile them, so it draws with the kind of pixel above"},value:n.custom.on,onChange:m=>l({on:m})}),n.custom.on&&r.jsxs(r.Fragment,{children:[f("pixel_type","pixel","gfx::indexed_pixel<2>"),f("palette_type","palette","my_epaper_palette","Leave it empty if there's none"),n.custom.palette&&f("The palette is made with","instance","palette_type(my_colors)","Leave it empty if it's made with nothing"),f("Header to include","include","my_palette.hpp","One of yours, that has them in it")]})]})]})},ei=({title:e,onClose:t,children:n})=>{const s=S.useRef(null);return S.useEffect(()=>{s.current.open||s.current.showModal()},[]),r.jsxs("dialog",{ref:s,className:"projectDialog","aria-label":e,onClose:t,children:[r.jsx("h1",{children:e}),n]})},Ha=({first:e,onCreate:t,onClose:n})=>{const[s,i]=S.useState(ms);return r.jsxs(ei,{title:"New project",onClose:n,children:[r.jsxs("p",{className:"hint",children:["You can change all of this later, under Project settings.",!e&&" This takes the place of the project that's open, so save that first if you want it."]}),r.jsxs("div",{className:"properties scrolling",children:[r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:"newName",children:"Name"}),r.jsx("div",{children:r.jsx(it,{id:"newName",value:s.name,check:Ys,onChange:a=>i(o=>({...o,name:a}))})})]}),r.jsx(Qs,{project:s,change:a=>i(a)})]}),r.jsxs("div",{className:"buttons",children:[r.jsx("button",{type:"button",onClick:n,children:"Cancel"}),r.jsx("button",{type:"button",className:"primary",onClick:()=>t(s),children:"Create project"})]})]})},Ka=({project:e,problems:t,onDownload:n,onClose:s})=>{const i=S.useMemo(()=>{try{return Pn(e,{preview:!0}).files.filter(a=>a.yours&&a.path!=="README.md").map(a=>a.path)}catch{return[]}},[e]);return r.jsxs(ei,{title:"Download",onClose:s,children:[t>0&&r.jsxs("p",{className:"error",children:[t===1?"There's a problem":`There are ${t} problems`," with this project. See Problems, at the bottom of the window."]}),r.jsxs("section",{children:[r.jsx("h2",{children:"The first time"}),r.jsx("p",{children:"Everything: a whole project, ready to build."}),r.jsx("button",{type:"button",className:"primary",onClick:()=>n(!1),children:"Download the whole project"})]}),r.jsxs("section",{children:[r.jsx("h2",{children:"After you've changed the design"}),r.jsx("p",{children:"Only what the designer writes. Unzip it over the folder that you have already, and your own code isn't touched."}),i.length>0&&r.jsxs("p",{className:"hint",children:["It leaves these out, as they're yours: ",i.map((a,o)=>r.jsxs("span",{children:[o>0&&", ",r.jsx("code",{children:a})]},a)),". If you've named a new event handler since, write it in ",r.jsx("code",{children:"ui_events.cpp"})," yourself."]}),r.jsx("button",{type:"button",onClick:()=>n(!0),children:"Download only the changes"})]}),r.jsx("div",{className:"buttons",children:r.jsx("button",{type:"button",onClick:s,children:"Cancel"})})]})},ot=(...e)=>`#${e.map(t=>t.toString(16).padStart(2,"0")).join("")}ff`,Be=(e,t,n,s,i,a,o)=>({background:ot(...e),border:ot(...t),foreground:ot(...n),accent:ot(...s),"handle.background":ot(...i),"handle.border":ot(...s),border_width:a,radius:o,"handle.border_width":a+1,"handle.radius":255,track_radius:255,shadow_color:"#00000000","shadow.offset":[0,2],"shadow.blur":6,"shadow.spread":0,"shadow.inset":!1}),Xa={dark:{normal:Be([44,50,60],[84,94,110],[240,244,248],[33,150,243],[250,250,250],1,6),pressed:Be([25,103,170],[33,150,243],[255,255,255],[66,170,255],[200,228,255],1,6),disabled:Be([32,35,41],[52,57,66],[104,112,124],[72,82,94],[112,120,132],1,6),focused:Be([50,60,74],[255,202,40],[255,255,255],[66,170,255],[255,236,179],2,6),hovered:Be([56,64,76],[110,124,144],[255,255,255],[66,170,255],[255,255,255],1,6)},light:{normal:Be([228,232,238],[176,184,196],[28,32,38],[25,118,210],[255,255,255],1,6),pressed:Be([173,210,247],[25,118,210],[10,14,20],[13,92,172],[236,246,255],1,6),disabled:Be([240,242,245],[214,219,226],[160,168,178],[190,198,208],[248,249,251],1,6),focused:Be([236,240,246],[230,81,0],[10,14,20],[13,92,172],[255,243,224],2,6),hovered:Be([218,225,234],[140,152,170],[10,14,20],[13,92,172],[255,255,255],1,6)}},Ya=({project:e,change:t})=>{const[n,s]=S.useState(0),[i,a]=S.useState("all"),o=e.themes.find(c=>c.id===n)??e.themes[0],u=()=>{s(e.nextId),t(c=>({...c,nextId:c.nextId+1,themes:[...c.themes,{id:c.nextId,name:ct(c,"my_theme"),base:"dark",states:{}}]}))},l=(c,f)=>t(m=>({...m,themes:m.themes.map(x=>x.id===o.id?c(x):x)}),f&&`theme${o.id}:${i}:${f}`),p=i==="all"?lt:[i],d=(c,f)=>l(m=>{const x={...m.states};for(const _ of p)x[_]={...x[_]},f===void 0?delete x[_][c]:x[_][c]=f;return{...m,states:x}},c);return r.jsxs("div",{className:"properties",children:[r.jsx("h2",{children:"Themes"}),r.jsx("p",{className:"hint",children:"How controls look in each state. Give one to a screen, and everything on it has it."}),r.jsxs("div",{className:"row",children:[e.themes.length>0&&r.jsx("select",{"aria-label":"Theme",value:o.id,onChange:c=>s(Number(c.target.value)),children:e.themes.map(c=>r.jsx("option",{value:c.id,children:c.name},c.id))}),r.jsx("button",{type:"button",className:"small",onClick:u,children:"New theme"}),o&&r.jsx("button",{type:"button",className:"small",onClick:()=>t(c=>({...Et(c,"theme",o.id),themes:c.themes.filter(f=>f.id!==o.id)})),children:"Delete"})]}),o&&r.jsxs(r.Fragment,{children:[r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:"themeName",children:"Name"}),r.jsx("div",{children:r.jsx(it,{id:"themeName",value:o.name,check:c=>Nt(e,c,o.id),onChange:c=>l(f=>({...f,name:c}))})})]}),r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:"themeBase",children:"Begins as"}),r.jsx("div",{children:r.jsxs("select",{id:"themeBase",value:o.base,onChange:c=>l(f=>({...f,base:c.target.value})),children:[r.jsx("option",{value:"dark",children:"Dark"}),r.jsx("option",{value:"light",children:"Light"})]})})]}),r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:"themeState",children:"State"}),r.jsx("div",{children:r.jsxs("select",{id:"themeState",value:i,onChange:c=>a(c.target.value),children:[r.jsx("option",{value:"all",children:"All of them"}),lt.map(c=>r.jsx("option",{value:c,children:c},c))]})})]}),[...new Set(Ct.map(c=>c.cat))].map(c=>r.jsxs("section",{children:[r.jsx("h3",{children:c}),Ct.filter(f=>f.cat===c).map(f=>{const m=p.map(E=>{var N;return(N=o.states[E])==null?void 0:N[f.n]}),x=m[0],_=m.some(E=>E!==void 0),g=m.some(E=>JSON.stringify(E)!==JSON.stringify(x)),$=Xa[o.base][p[0]][f.n];return r.jsx("div",{className:_?"themed set":"themed",children:_?r.jsxs(r.Fragment,{children:[r.jsx(dt,{p:{...f,hint:g?"Different in some states":void 0},value:x??$,unset:null,onChange:E=>d(f.n,E)}),r.jsxs("button",{type:"button",className:"small",onClick:()=>d(f.n,void 0),children:["Reset ",f.label.toLowerCase()]})]}):r.jsxs("div",{className:"field",children:[r.jsx("span",{className:"label",children:f.label}),r.jsx("div",{children:r.jsx("button",{type:"button",className:"small",onClick:()=>d(f.n,$),children:"Change"})})]})},f.n)})]},c))]})]})},Za=e=>[...new Set(e.map(t=>t.cat))],qa=e=>{const t=e.replaceAll("_"," ");return t[0].toUpperCase()+t.slice(1)},ti=(e,t)=>{const n=[];return Pe(e,s=>t(s)&&n.push(s)),n},Ja=({project:e,view:t,pages:n,change:s,select:i})=>{const a=mt(t,n),o=t.children.indexOf(a),u=()=>{const l=hi(e,t.id);s(()=>l.project),i([l.id])};return r.jsxs("section",{children:[r.jsx("h3",{children:t.type==="tab_view"?"Pages":"Tiles"}),r.jsxs("div",{className:"row",children:[t.children.map(l=>r.jsx("button",{type:"button",className:"small","aria-pressed":l===a,onClick:()=>i([l.id]),children:l.name},l.id)),r.jsx("button",{type:"button",className:"small",disabled:t.children.length>254,onClick:u,children:"Add one"})]}),t.children.length>1&&r.jsxs("div",{className:"row",children:[r.jsxs("button",{type:"button",className:"small",disabled:o<1,onClick:()=>s(l=>Kn(l,a.id,-1)),children:["Move ",a.name," earlier"]}),r.jsx("button",{type:"button",className:"small",disabled:o>t.children.length-2,onClick:()=>s(l=>Kn(l,a.id,1)),children:"Later"})]})]})},Qa=({project:e,nodes:t,screenId:n,change:s,commands:i,measured:a,pages:o,select:u})=>{var N;const[l]=t,p=l.id===n,d=t.length>1,c=t.map(v=>v.id),f=U(l).props.filter(v=>t.every(j=>U(j).props.some(G=>G.n===v.n&&G.k===v.k))&&!(p&&v.n==="framed")),m=(v,j)=>s(G=>i.update(G,c,v),`${c}:${j}`),x=v=>j=>v==="value"&&j===!0&&t.every(G=>G.type==="radio_button")?s(G=>pi(G,l.id)):m(G=>({...G,props:{...G.props,[v]:j}}),v),_=v=>j=>m(G=>({...G,bounds:{...G.bounds,[v]:j}}),v),g=v=>v===""||en(e).has(v)?void 0:Nt(e,v),$=d?void 0:U(l).pages?l:U(l).inside?(N=F(e,l.id))==null?void 0:N.parent:void 0,E=t.some(Ie);return r.jsxs("div",{className:"properties",children:[r.jsx("h2",{children:d?`${t.length} controls`:p?"Screen":U(l).label}),!d&&r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:"controlName",children:"Name"}),r.jsx("div",{children:r.jsx(it,{id:"controlName",value:l.name,check:v=>Nt(e,v,l.id),onChange:v=>m(j=>({...j,name:v}))})})]}),$&&r.jsx(Ja,{project:e,view:$,pages:o,change:s,select:u}),!p&&!E&&r.jsxs("div",{className:"field wide",children:[r.jsx("span",{className:"label",children:"Position and size"}),r.jsx("div",{className:"parts four",children:[["x","Left"],["y","Top"],["w","Width"],["h","Height"]].map(([v,j])=>{var G;return r.jsxs("label",{children:[r.jsx("span",{children:j}),r.jsx(Qe,{value:((G=a==null?void 0:a[l.id])==null?void 0:G[v])??l.bounds[v],p:v==="w"||v==="h"?{min:1,max:32767}:{},onChange:_(v)})]},v)})})]}),Za(f).map(v=>r.jsxs("section",{children:[r.jsx("h3",{children:v}),f.filter(j=>j.cat===v).map(j=>r.jsx(dt,{p:j,value:J(l,j.n),assets:e.assets,onChange:x(j.n),check:g,controls:j.k==="control"?ti(e,G=>j.of.includes(G.type)):void 0,unset:j.unset??(j.n==="background"?"See-through":"From the theme")},`${l.id}${j.n}`))]},v)),r.jsxs("section",{children:[r.jsx("h3",{children:"State"}),r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:"controlTheme",children:"Theme"}),r.jsx("div",{children:r.jsxs("select",{id:"controlTheme",value:l.theme,onChange:v=>m(j=>({...j,theme:Number(v.target.value)})),children:[r.jsx("option",{value:"0",children:p?"None (dark)":"From what it's in"}),r.jsx("option",{value:"-1",children:"Dark"}),r.jsx("option",{value:"-2",children:"Light"}),e.themes.map(v=>r.jsx("option",{value:v.id,children:v.name},v.id))]})})]}),!p&&r.jsxs(r.Fragment,{children:[!E&&r.jsx(dt,{p:{k:"bool",label:"Visible"},value:l.visible,onChange:v=>m(j=>({...j,visible:v}))}),r.jsx(dt,{p:{k:"bool",label:"Enabled"},value:l.enabled,onChange:v=>m(j=>({...j,enabled:v}))})]})]})]})},er=({project:e,node:t,change:n,commands:s})=>{const{events:i}=U(t),a=ti(e,l=>U(l).over),o=(l,p)=>n(d=>s.update(d,[t.id],c=>{const f={...c.events,[l]:{handler:"",screen:0,...c.events[l],...p}};return!f[l].handler&&!f[l].screen&&!f[l].open&&delete f[l],{...c,events:f}})),u=l=>l===""?void 0:/^[A-Za-z_][A-Za-z0-9_]*$/.test(l)?Nt(e,l):"Use letters, digits and underscores";return r.jsxs("div",{className:"properties",children:[r.jsx("h2",{children:t.name}),i.length===0?r.jsx("p",{className:"hint",children:"It only shows something, so it has no events."}):r.jsxs("p",{className:"hint",children:["Name a function, and it's made in ",r.jsx("code",{children:"ui_events.cpp"}),". Double-click for the usual name."]}),i.map(l=>{var p,d,c;return r.jsxs("section",{children:[r.jsx("h3",{children:qa(l)}),r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:`h${l}`,children:"Handler"}),r.jsx("div",{children:r.jsx(it,{id:`h${l}`,value:((p=t.events[l])==null?void 0:p.handler)??"",placeholder:hn(t,l),check:u,onChange:f=>o(l,{handler:f}),onDoubleClick:()=>{var f;(f=t.events[l])!=null&&f.handler||o(l,{handler:hn(t,l)})}})})]}),!["paint","input","focus","blur"].includes(l)&&!l.startsWith("key")&&r.jsxs(r.Fragment,{children:[r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:`s${l}`,children:"Go to"}),r.jsx("div",{children:r.jsxs("select",{id:`s${l}`,value:((d=t.events[l])==null?void 0:d.screen)??0,onChange:f=>o(l,{screen:Number(f.target.value)}),children:[r.jsx("option",{value:"0",children:"Stay here"}),e.screens.map(f=>r.jsx("option",{value:f.id,children:f.name},f.id))]})})]}),a.length>0&&r.jsxs("div",{className:"field",children:[r.jsx("label",{htmlFor:`o${l}`,children:"Open"}),r.jsx("div",{children:r.jsxs("select",{id:`o${l}`,value:((c=t.events[l])==null?void 0:c.open)??0,onChange:f=>o(l,{open:Number(f.target.value)}),children:[r.jsx("option",{value:"0",children:"Nothing"}),a.map(f=>r.jsx("option",{value:f.id,children:f.name},f.id))]})})]})]})]},l)})]})},tr=()=>new Promise((e,t)=>{const n=indexedDB.open("uix_designer",1);n.onupgradeneeded=()=>n.result.createObjectStore("projects"),n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)}),ni=async(e,t)=>{const n=await tr();try{return await new Promise((s,i)=>{const a=n.transaction("projects",e),o=t(a.objectStore("projects"));a.oncomplete=()=>s(o.result),a.onerror=()=>i(a.error)})}finally{n.close()}},nr=e=>ni("readwrite",t=>t.put(e,"last")),sr=()=>ni("readonly",e=>e.get("last")),ir=(e,t)=>{switch(t.type){case"change":{const n=Hn(t.change(e.present));return n===e.present?e:{past:t.key!==void 0&&t.key===e.key&&t.at-e.at<1e3?e.past:[...e.past.slice(-200),e.present],present:n,future:[],key:t.key,at:t.at}}case"undo":return e.past.length?{past:e.past.slice(0,-1),present:e.past.at(-1),future:[e.present,...e.future]}:e;case"redo":return e.future.length?{past:[...e.past,e.present],present:e.future[0],future:e.future.slice(1)}:e;case"open":return{past:[],present:Hn(t.project),future:[]};default:return e}},ar=e=>{const[t,n]=S.useReducer(ir,void 0,()=>({past:[],present:e(),future:[]})),s=S.useCallback((i,a)=>n({type:"change",change:i,key:a,at:performance.now()}),[]);return{project:t.present,change:s,canUndo:t.past.length>0,canRedo:t.future.length>0,undo:S.useCallback(()=>n({type:"undo"}),[]),redo:S.useCallback(()=>n({type:"redo"}),[]),open:S.useCallback(i=>n({type:"open",project:i}),[])}},rr=S.lazy(()=>Ue(()=>import("./CodePanel-DxxGzzAn.js"),__vite__mapDeps([0,1,2,3]))),us=(e,t,n)=>{const s=URL.createObjectURL(new Blob([t],{type:n})),i=document.createElement("a");i.href=s,i.download=e,i.click(),setTimeout(()=>URL.revokeObjectURL(s),1e3)},or=(e,t)=>{const n=Ss(e,F(e,t).node.children.map(s=>s.id));return{...n,screens:n.screens.filter(s=>s.id!==t)}},lr=[.5,1,1.5,2,3,4,6],cn=({tabs:e,value:t,onChange:n,label:s})=>r.jsx("div",{className:"tabs",role:"tablist","aria-label":s,children:e.map(([i,a])=>r.jsx("button",{type:"button",role:"tab","aria-selected":i===t,onClick:()=>n(i),children:a},i))}),si=({node:e,screenId:t,selection:n,select:s})=>r.jsxs("li",{children:[r.jsxs("button",{type:"button","aria-current":n.includes(e.id)?"true":void 0,onClick:i=>s(i.ctrlKey||i.metaKey?[e.id,...n.filter(a=>a!==e.id&&a!==t)]:[e.id]),children:[e.name,r.jsxs("span",{className:"hint",children:[e.id===t?"screen":U(e).label.toLowerCase(),e.visible?"":", hidden"]})]}),e.children.length>0&&r.jsx("ul",{children:e.children.map(i=>r.jsx(si,{node:i,screenId:t,selection:n,select:s},i.id))})]}),cr=()=>{const{project:e,change:t,undo:n,redo:s,canUndo:i,canRedo:a,open:o}=ar(ms),[u,l]=S.useState(),[p,d]=S.useState(!1),[c,f]=S.useState(0),[m,x]=S.useState(2),[_,g]=S.useState([2]),[$,E]=S.useState(null),[N,v]=S.useState(2),[j,G]=S.useState(!1),[A,O]=S.useState({}),[q,D]=S.useState({}),[L,ge]=S.useState(0),[we,de]=S.useState("properties"),[K,ae]=S.useState("assets"),[se,je]=S.useState({controls:{},assets:{}}),[Le,Ee]=S.useState([]),[be,ue]=S.useState(),ve=S.useRef([]),re=S.useRef(null),V=e.screens.find(h=>h.id===m)??e.screens[0],me=S.useMemo(()=>{const h=_.map(y=>F(e,y)).filter(y=>y&&y.screen.id===V.id).map(y=>y.node);return h.length?h:[V]},[e,_,V]),he=S.useCallback(h=>{g(h),de(y=>y==="events"&&h.length===1?y:y==="events"||y==="properties"?"properties":h[0]===void 0?y:"properties")},[]),oe=S.useCallback(h=>{x(h),g([h]),D({})},[]);S.useEffect(()=>O(h=>ui(e,_,h)),[e,_]);const pe=S.useCallback(h=>{o(h),f(y=>y+1),oe(h.screens[0].id),O({}),G(!1)},[o,oe]);S.useEffect(()=>{let h=!1;return(async()=>{try{const y=await sr();y&&!h?pe(on(y)):h||l("first")}catch{}try{await ye.defaultFont()}catch(y){ue(y.message)}h||d(!0)})(),()=>{h=!0}},[pe]),S.useEffect(()=>{if(!p)return;const h=setTimeout(()=>nr(gn(e)).catch(()=>ue("This browser won't keep your work. Save the project to a file")),800);return()=>clearTimeout(h)},[e,p]),S.useEffect(()=>{p&&ye.prepare(e.assets).then(h=>h&&ge(y=>y+1),h=>ue(h.message))},[e.assets,p]),S.useEffect(()=>{if(!be)return;const h=setTimeout(()=>ue(void 0),8e3);return()=>clearTimeout(h)},[be]);const Ae=S.useCallback((h,y,C,T)=>{const P=Ut(e,y,h,A);if(P===void 0)return;const M=tt(e,P,q),W=q[P]??{x:0,y:0},Q=U({type:h}).size,fe=Yt(e,h,{x:C.x-M.x+W.x,y:C.y-M.y+W.y,w:C.w??Q[0],h:C.h??Q[1]},P);return Object.assign(fe.props,T),t(ne=>ht(ne,P,fe)),he([fe.id]),fe},[e,q,A,t,he]),ze=h=>{const{container:y,pages:C}=U(me[0]),T=F(e,Ut(e,y||C?me[0].id:V.id,h,A)).node,P=tt(e,T.id,q),[M,W]=U({type:h}).size,Q=T.children.length%6*8;Ae(h,T.id,{x:Math.round(P.x+Math.max(0,(P.w-M)/2))+Q,y:Math.round(P.y+Math.max(0,(P.h-W)/2))+Q})},Re=(h,y,C)=>Ge(h,y,T=>({...T,bounds:C(T.bounds)})),_t=S.useCallback((h,y,C,T)=>t(P=>{const M=F(P,h[0]).parent.id;if(T===void 0||T===M)return h.reduce((ne,Ne)=>Re(ne,Ne,H=>({...H,x:H.x+y,y:H.y+C})),P);const W=tt(P,T,q),Q=q[T]??{x:0,y:0},fe=h.map(ne=>{const Ne=tt(P,ne,q),H=F(P,ne).node;return{...H,bounds:{...H.bounds,x:Ne.x+y-W.x+Q.x,y:Ne.y+C-W.y+Q.y}}});return Ge(ws(P,h),T,ne=>({...ne,children:[...ne.children,...fe]}))}),[t,q]),ke=me.filter(h=>h.id!==V.id),Te=ke.filter(h=>!Ie(h)),Mt=()=>{if(ke.length){const h=F(e,ke[0].id).parent.id;t(y=>Ss(y,St(y,ke.map(C=>C.id)))),he([h])}},Ot=()=>{ve.current=St(e,ke.map(h=>h.id)).map(h=>F(e,h).node)},xt=(h=ve.current)=>{var W;if(!h.length)return;const y=me[0],C=h.includes(y)?((W=F(e,y.id).parent)==null?void 0:W.id)??V.id:y.id,T=new Map;for(const Q of h){const fe=Ut(e,C,Q.type,A);fe!==void 0&&T.set(fe,[...T.get(fe)??[],Q])}if(!T.size)return ue(`Select a ${U({type:U(h[0]).inside}).label.toLowerCase()} to paste that in`);let P=e;const M=[];for(const[Q,fe]of T){const ne=fi(P,Q,fe,8,8);P=ne.project,M.push(...ne.ids)}t(()=>P),he(M)},nn=(h,y,C)=>t(T=>(C?Te.map(P=>P.id):St(T,Te.map(P=>P.id))).reduce((P,M)=>Re(P,M,W=>C?{...W,w:Math.max(1,W.w+h),h:Math.max(1,W.h+y)}:{...W,x:W.x+h,y:W.y+y}),T),`nudge${C}${_}`),gt=h=>t(y=>Te.reduce((C,T)=>{const{parent:P}=F(C,T.id),M=F(C,T.id).node,W=P.children.filter(Q=>Q.id!==T.id);return Ge(C,P.id,Q=>({...Q,children:h?[...W,M]:[M,...W]}))},y)),sn=h=>t(y=>{const C=Te.map(H=>({id:H.id,...tt(y,H.id)})),[T]=C,P={left:H=>[T.x-H.x,0],center:H=>[Math.round(T.x+T.w/2-H.x-H.w/2),0],right:H=>[T.x+T.w-H.x-H.w,0],top:H=>[0,T.y-H.y],middle:H=>[0,Math.round(T.y+T.h/2-H.y-H.h/2)],bottom:H=>[0,T.y+T.h-H.y-H.h]}[h];if(P)return C.reduce((H,Se)=>Re(H,Se.id,Xe=>({...Xe,x:Xe.x+P(Se)[0],y:Xe.y+P(Se)[1]})),y);if(h==="width"||h==="height")return C.reduce((H,Se)=>Re(H,Se.id,Xe=>h==="width"?{...Xe,w:T.w}:{...Xe,h:T.h}),y);const[M,W]=h==="across"?["x","w"]:["y","h"],Q=C.toSorted((H,Se)=>H[M]-Se[M]),fe=Q.at(-1),ne=(fe[M]+fe[W]-Q[0][M]-Q.reduce((H,Se)=>H+Se[W],0))/(Q.length-1);let Ne=Q[0][M];return Q.reduce((H,Se)=>{const Xe=Math.round(Ne)-Se[M];return Ne+=Se[W]+ne,Re(H,Se.id,Ln=>({...Ln,[M]:Ln[M]+Xe}))},y)}),at=h=>{const y=h.ctrlKey||h.metaKey,C={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[h.key],T=h.key.toLowerCase(),P=M=>{h.preventDefault(),M()};if(C&&Te.length)return P(()=>{const M=y?8:1;nn(C[0]*M,C[1]*M,h.shiftKey)});if(h.key==="Delete"||h.key==="Backspace")return P(Mt);if(h.key==="Escape"&&ke.length)return P(()=>he([F(e,ke[0].id).parent.id]));if(y&&T==="c")return P(Ot);if(y&&T==="x")return P(()=>{Ot(),Mt()});if(y&&T==="v")return P(()=>xt());if(y&&T==="d")return P(()=>xt(St(e,ke.map(M=>M.id)).map(M=>F(e,M).node)));if(y&&T==="a")return P(()=>{const M=V.children.filter(W=>!Ie(W));he(M.length?M.map(W=>W.id):[V.id])})};S.useEffect(()=>{const h=y=>{var T,P;if(!(y.ctrlKey||y.metaKey)||(P=(T=y.target).closest)!=null&&P.call(T,"input, textarea, .using"))return;const C=y.key.toLowerCase();(C==="z"||C==="y")&&(y.preventDefault(),(C==="y"||y.shiftKey?s:n)())};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[n,s]);const bt=S.useCallback((h,y)=>{const C={...h,id:e.nextId,name:ct(e,Gn(h.name??h.file.replace(/\.[^.]*$/,"")))};return ye.put(C.id,y),t(T=>({...T,nextId:Math.max(T.nextId,C.id+1),assets:[...T.assets,C]})),C},[e,t]),Ke=async(h,y)=>{const C=[];let T=e;const P=[];for(const M of h)try{if(M.name.endsWith(".uix.json")){pe(on(await M.text()));return}const{asset:W,bytes:Q,warnings:fe}=await zi(M);C.push(...fe.map(Ne=>`${M.name}: ${Ne}`));const ne={...W,id:T.nextId,name:ct(T,Gn(M.name.replace(/\.[^.]*$/,"")))};ye.put(ne.id,Q),T={...T,nextId:ne.id+1,assets:[...T.assets,ne]},P.push(ne)}catch(W){C.push(W.message)}P.length&&(t(M=>({...M,nextId:Math.max(M.nextId,T.nextId),assets:[...M.assets,...P]})),y?P.forEach((M,W)=>Dt(M,y.node,{x:y.at.x+W*8,y:y.at.y+W*8})):ae("assets")),C.length&&ue(C.join(". "))},Dt=(h,y,C)=>{const T=U(y).props.find(ne=>ne.k===h.kind);if(T)return t(ne=>Ge(ne,y.id,Ne=>({...Ne,props:{...Ne.props,[T.n]:h.id}})));if(h.kind==="font")return;const P=h.kind==="icon"?"icon_box":"image_box",M=Ut(e,y.id,P,A),W=h.kind==="icon"?Math.round(h.height*h.ratio):h.width??80,Q=h.height??80,fe=Math.min(1,e.display.width/W,e.display.height/Q);t(ne=>{const Ne=tt(ne,M,q),H=q[M]??{x:0,y:0},Se=Yt(ne,P,{x:C.x-Ne.x+H.x,y:C.y-Ne.y+H.y,w:Math.max(1,Math.round(W*fe)),h:Math.max(1,Math.round(Q*fe))});return Se.props[h.kind]=h.id,ht(ne,M,Se)})},Rt=h=>bt({kind:"icon",format:h.format,file:h.file,name:`${h.name}_icon`,height:Math.min(32,h.height??32),bits:4,ratio:(h.width??1)/(h.height??1)},ye.bytes(h.id)),w=h=>bt({kind:"icon",format:"svg",file:`${h.name}.svg`,name:`${h.name}_icon`,height:24,bits:4,ratio:h.width/h.height},new TextEncoder().encode(h.svg)),b=h=>t(y=>({...Et(y,h.kind,h.id),assets:y.assets.filter(C=>C.id!==h.id)})),k=S.useMemo(()=>{if(!p)return[];try{return Pn(e,{preview:!0}).problems}catch(h){return[h.message]}},[e,p,L]),I=[...Object.entries(se.controls).map(([h,y])=>{var C;return{id:Number(h),text:`${(C=F(e,Number(h)))==null?void 0:C.node.name}: ${y}`}}),...Object.keys(se.assets).map(h=>{var y;return{text:`gfx can't read ${(y=e.assets.find(C=>C.id===Number(h)))==null?void 0:y.file}`}}),...k.map(h=>({text:h}))],B=async h=>{try{await ye.prepare(e.assets);const{bytes:y}=Va(e,{update:h});us(`${e.name}${h?"_changes":""}.zip`,y,"application/zip"),I.length&&(ae("problems"),ue("It's been downloaded, but there are problems with it"))}catch(y){ue(y.message)}},R=S.useCallback(h=>je(y=>JSON.stringify(y)===JSON.stringify(h)?y:h),[]),ee=S.useCallback(h=>Ee(y=>[{...h,at:performance.now()},...y].slice(0,200)),[]),X=S.useCallback(h=>{x(h),g([h])},[]),z=()=>{const h=e.nextId,y=ct(e,"screen1");t(C=>({...C,nextId:h+1,screens:[...C.screens,_s(h,y)]})),oe(h)},Z=()=>{const h=e.screens.filter(y=>y.id!==V.id);t(y=>Et(or(y,V.id),"screen",V.id)),oe(h[0].id)},$e=h=>{var C;const[y]=U(h).events;y&&!((C=h.events[y])!=null&&C.handler)&&t(T=>Ge(T,h.id,P=>({...P,events:{...P.events,[y]:{screen:0,...P.events[y],handler:hn(h,y)}}}))),g([h.id]),de("events")},le={key:at,setBounds:Re,update:ys},Y=ke.length>1,te=(h,y,C=2)=>r.jsx("button",{type:"button",disabled:Te.length<C,onClick:()=>sn(h),children:y},h);return r.jsxs("div",{className:"designer",onDragOver:h=>{h.dataTransfer.types.includes("Files")&&h.preventDefault()},onDrop:h=>{!h.defaultPrevented&&h.dataTransfer.files.length&&(h.preventDefault(),Ke([...h.dataTransfer.files]))},children:[r.jsxs("header",{children:[r.jsx("a",{href:"/uix_web/index.html",children:r.jsx("img",{src:ri,alt:"UIX home"})}),r.jsx("div",{className:"projectName",children:r.jsx(it,{label:"Project name",value:e.name,check:Ys,onChange:h=>t(y=>({...y,name:h}))})}),r.jsx("button",{type:"button",onClick:()=>l("new"),children:"New"}),r.jsx("button",{type:"button",onClick:()=>re.current.click(),children:"Open"}),r.jsx("button",{type:"button",onClick:()=>us(`${e.name}.uix.json`,gn(e),"application/json"),children:"Save"}),r.jsx("input",{ref:re,type:"file",hidden:!0,accept:".json",onChange:async h=>{const[y]=h.target.files;if(h.target.value="",y)try{pe(on(await y.text()))}catch(C){ue(C.message)}}}),r.jsx("button",{type:"button",disabled:j,onClick:()=>de("project"),title:"The platform, the size of the display, and its pixels",children:"Project settings"}),r.jsx("span",{className:"gap"}),r.jsx("button",{type:"button",disabled:!i||j,onClick:n,children:"Undo"}),r.jsx("button",{type:"button",disabled:!a||j,onClick:s,children:"Redo"}),r.jsxs("label",{className:"inline",children:["Zoom ",r.jsx("select",{value:N,onChange:h=>v(Number(h.target.value)),children:lr.map(h=>r.jsxs("option",{value:h,children:[h*100,"%"]},h))})]}),r.jsx("button",{type:"button",className:j?"try on":"try","aria-pressed":j,onClick:()=>{G(!j),E(null),Ee([]),ae(j?"assets":"events")},children:j?"Stop":"Try it"}),r.jsx("span",{className:"gap"}),r.jsx("button",{type:"button",className:"primary",onClick:()=>l("download"),children:"Download"})]}),r.jsxs("aside",{className:"left",inert:j,children:[r.jsx("h2",{children:"Controls"}),ci.map(h=>r.jsxs("section",{children:[r.jsx("h3",{children:h}),r.jsx("div",{className:"toolbox",children:$n.filter(y=>y.group===h).map(y=>r.jsx("button",{type:"button",draggable:!0,"aria-pressed":$===y.type,title:"Drag it to the screen, or click and draw it. Double-click puts one in the middle",onDragStart:C=>{C.dataTransfer.setData("application/x-uix-control",y.type),C.dataTransfer.effectAllowed="copy"},onClick:C=>C.detail===0?ze(y.type):C.detail===1&&E($===y.type?null:y.type),onDoubleClick:()=>{E(null),ze(y.type)},children:y.label},y.type))})]},h)),r.jsx("h2",{children:"Outline"}),r.jsx("ul",{className:"outline",children:r.jsx(si,{node:V,screenId:V.id,selection:_,select:he})})]}),r.jsxs("main",{children:[r.jsxs("div",{className:"screens",children:[r.jsx(cn,{label:"Screens",tabs:e.screens.map(h=>[h.id,h.name]),value:V.id,onChange:oe}),r.jsx("button",{type:"button",className:"small",disabled:j,onClick:z,children:"Add a screen"}),e.screens.length>1&&r.jsxs("button",{type:"button",className:"small",disabled:j,onClick:Z,children:["Remove ",V.name]})]}),r.jsxs("div",{className:"arrange",role:"toolbar","aria-label":"Arrange",inert:j,children:[r.jsx("span",{children:"Align"}),[["left","Left"],["center","Center"],["right","Right"],["top","Top"],["middle","Middle"],["bottom","Bottom"]].map(([h,y])=>te(h,y)),r.jsx("span",{children:"Same"}),te("width","Width"),te("height","Height"),r.jsx("span",{children:"Space"}),te("across","Across",3),te("down","Down",3),r.jsx("span",{children:"Bring"}),r.jsx("button",{type:"button",disabled:!Te.length,onClick:()=>gt(!0),children:"To front"}),r.jsx("button",{type:"button",disabled:!Te.length,onClick:()=>gt(!1),children:"To back"})]}),!p&&r.jsx("div",{className:"surfaceRoom",children:r.jsx(hs,{children:"Opening your project"})}),p&&r.jsx(Xi,{project:e,screenId:V.id,selection:_,select:he,change:t,insert:Ae,move:_t,tool:$,setTool:E,zoom:N,using:j,scrolls:q,setScrolls:D,pages:A,setPages:O,assetsVersion:L,onProblems:R,onEvent:ee,onScreen:X,commands:le,onOpen:$e,onFiles:Ke,onAsset:(h,y,C)=>Dt(e.assets.find(T=>T.id===h),y,C)},c),r.jsx("p",{className:"status hint",children:j?"You're using it: the mouse is a finger, and the keyboard works. Shift+Escape gives the keyboard back.":$?"Draw it on the screen, or click for its usual size. Escape forgets it.":Y?`${ke.length} selected. They line up with ${me[0].name}, the first.`:"Hold Alt while you drag to stop it snapping. Arrow keys move, and with Shift they resize."})]}),r.jsxs("aside",{className:"right",inert:j,children:[r.jsx(cn,{label:"Settings",tabs:[["properties","Properties"],["events","Events"],["themes","Themes"],["project","Project"]],value:we,onChange:de}),we==="properties"&&r.jsx(Qa,{project:e,nodes:me,screenId:V.id,change:t,commands:le,pages:A,select:he}),we==="events"&&r.jsx(er,{project:e,node:me[0],change:t,commands:le},me[0].id),we==="themes"&&r.jsx(Ya,{project:e,change:t}),we==="project"&&!u&&r.jsx(Qs,{project:e,change:t})]}),r.jsxs("footer",{children:[r.jsx(cn,{label:"More",tabs:[["assets","Assets"],["code","Code"],["events","What happened"],["problems",I.length?`Problems (${I.length})`:"Problems"]],value:K,onChange:ae}),K==="assets"&&p&&r.jsx(ta,{project:e,change:t,makeIcon:Rt,addIcon:w,errors:se.assets,remove:b,onFiles:h=>Ke(h)}),K==="code"&&p&&r.jsx(S.Suspense,{fallback:r.jsx("p",{className:"hint",children:"Loading…"}),children:r.jsx(rr,{project:e,version:L})}),K==="events"&&(Le.length?r.jsx("ol",{className:"log",children:Le.map(h=>r.jsxs("li",{children:[r.jsx("b",{children:h.name})," ",h.type,["value_changed","release"].includes(h.type)?` ${h.value}`:"",h.handler&&r.jsxs("code",{children:[h.handler,"()"]})]},`${h.at}${h.name}${h.type}`))}):r.jsx("p",{className:"hint",children:'Choose "Try it" and use the screen. What each control sends shows here.'})),K==="problems"&&(I.length?r.jsx("ul",{className:"log",children:I.map((h,y)=>r.jsxs("li",{children:[h.id?r.jsx("button",{type:"button",className:"small",onClick:()=>{const C=F(e,h.id);C&&(x(C.screen.id),g([h.id]),de("properties"))},children:"Show"}):null," ",h.text]},y))}):r.jsx("p",{className:"hint",children:"There are none."}))]}),(u==="new"||u==="first")&&r.jsx(Ha,{first:u==="first",onClose:()=>l(void 0),onCreate:async h=>{l(void 0),ye.clear();try{await ye.defaultFont()}catch(y){ue(y.message)}pe(h)}}),u==="download"&&r.jsx(Ka,{project:e,problems:I.length,onClose:()=>l(void 0),onDownload:h=>{l(void 0),B(h)}}),be&&r.jsxs("div",{className:"notice",role:"status",children:[be,r.jsx("button",{type:"button",className:"small",onClick:()=>ue(void 0),children:"Close"})]})]})},hr=Object.freeze(Object.defineProperty({__proto__:null,default:cr},Symbol.toStringTag,{value:"Module"}));export{hr as D,Pn as g};
