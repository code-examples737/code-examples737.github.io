var e=new URL(`bedroom-C-x-CAqU.jpg`,import.meta.url).href,t=new URL(`cat-cafe-c1z_SBA1.jpg`,import.meta.url).href,n=new URL(`cloud-castle-D9xrWASv.jpg`,import.meta.url).href,r=new URL(`coffee-shop-BwJDDV1o.jpg`,import.meta.url).href,i=new URL(`flower-shop-CAurq0Ox.jpg`,import.meta.url).href,a=new URL(`gamer-room-D2U6G-Xl.jpg`,import.meta.url).href,o=new URL(`mushroom-house-BUx5bdvB.jpg`,import.meta.url).href,s=new URL(`night-train-DYjuoR4f.jpg`,import.meta.url).href,c=new URL(`potion-shop-oHJiSkSj.jpg`,import.meta.url).href,l=new URL(`ramen-shop-BEJwVO45.jpg`,import.meta.url).href,u=new URL(`sea-palace-DMqXQpJA.jpg`,import.meta.url).href,d=new URL(`space-station-DwG2-f7T.jpg`,import.meta.url).href,f=new URL(`treehouse-8qBgmtzU.jpg`,import.meta.url).href,p={env:{},query:``},m=[];function h(e,t,n,r,i=console.warn){let a={...t};for(let t of r){if(!t)continue;let r;try{r=JSON.parse(t)}catch{i(`[${e}] not valid JSON, ignored`);continue}if(typeof r!=`object`||!r)i(`[${e}] not an object, ignored`);else for(let[t,o]of Object.entries(r)){let r=Object.hasOwn(n,t)?n[t]:void 0;r?typeof o!=`number`||!(o>=r[0]&&o<=r[1])?i(`[${e}] "${t}" must be a number from ${r[0]} to ${r[1]}`):a[t]=o:i(`[${e}] unknown key "${t}"`)}}return a}function g(e,t,n){let r={...t};return m.push({name:e,apply:()=>Object.assign(r,h(e,t,n,[p.env[`VITE_${e.toUpperCase()}`],new URLSearchParams(p.query).get(e)]))}),r}function _(e,t){p={env:e,query:t},m.forEach(e=>e.apply())}var v=g(`ads`,{freeRooms:1,gap:180,delay:1.1},{freeRooms:[0,100],gap:[0,3600],delay:[0,5]}),y=g(`feel`,{peel:44,slop:7,lift:58,hold:220,follow:.34,hover:.35,turn:.0085,spin:.94,reach:30,small:56,tray:40},{peel:[10,200],slop:[2,40],lift:[0,200],hold:[80,1e3],follow:[.05,1],hover:[0,2],turn:[.001,.05],spin:[0,.99],reach:[0,60],small:[0,120],tray:[0,80]}),b=g(`placement`,{magnet:.95,aim:.35,magnetAngle:40,notch:7,exactAngle:8,zeroAngle:90,edge:1.6,exact:.3,zero:2.6,topPad:.7,overlap:.6},{magnet:[0,4],aim:[0,2],magnetAngle:[0,180],notch:[0,22],exactAngle:[0,45],zeroAngle:[10,180],edge:[0,5],exact:[0,2],zero:[.5,10],topPad:[0,2],overlap:[.1,1]}),x={side:[7,12],height:[6,8],items:[12,34],density:.2,guests:.35},S={"coffee-shop":[`flower-shop`,`cat-cafe`,`bedroom`],"flower-shop":[`coffee-shop`,`treehouse`,`mushroom-house`],bedroom:[`flower-shop`,`coffee-shop`,`cat-cafe`],"ramen-shop":[`coffee-shop`,`night-train`,`flower-shop`],treehouse:[`mushroom-house`,`flower-shop`,`potion-shop`],"gamer-room":[`space-station`,`bedroom`],"potion-shop":[`treehouse`,`mushroom-house`],"night-train":[`coffee-shop`,`bedroom`,`ramen-shop`],"sea-palace":[`cloud-castle`,`potion-shop`],"space-station":[`gamer-room`],"cat-cafe":[`coffee-shop`,`bedroom`,`flower-shop`],"mushroom-house":[`treehouse`,`potion-shop`,`flower-shop`],"cloud-castle":[`bedroom`,`sea-palace`,`flower-shop`]},C=new Set([`counter`,`table`,`f-counter`,`f-table`,`r-bar`,`p-counter`,`t-table`,`stump`,`cc-counter`,`cc-table`,`mh-table`,`cl-table`,`shell-table`,`dresser`]),w=new Set([`stool`,`r-stool`,`log-seat`,`cushion`,`p-stool`,`cc-pad`,`mh-stool`,`cl-pouf`,`pouf`]),T={counter:[`barista`],"f-counter":[`bunny`],"r-bar":[`chef`,`r-stool`],"p-counter":[`frog`],"g-desk":[`g-chair`],"s-console":[`s-chair`]},E=new Set([`g-chair`,`s-chair`]),D=(e,t,n,r,i={})=>({id:e,sprite:t,surface:`floor`,target:n,half:r,...i}),O=(e,t,n,r,i,a,o={})=>D(e,t,[n,0,r],i,{top:{h:a,half:[i[0]*.8,i[1]*.8]},...o}),k=(e,t,n,r,i,a,o={})=>D(t,n,r,i,{surface:`top`,parent:e,top:{h:a,half:[i[0]*.7,i[1]*.7]},...o}),A=(e,t,n,r,i,a,o,s={})=>D(e,t,n===`left`?[0,i,r]:[r,i,0],a,{surface:`wall`,wall:n,depth:o,...s}),j=(e,t,n,r,i,a={})=>D(e,t,[n,0,r],i,{flat:!0,...a}),ee={id:`bedroom`,version:1,size:10,height:7,stickers:[O(`bed`,`bed`,6.6,2.55,[2.15,2.45],1.32),j(`rug`,`rug-b`,5.6,7,[2.3,2.3],{sym:`round`}),O(`wardrobe`,`wardrobe`,.8,1.35,[.75,1.15],4.32),A(`window`,`b-window`,`left`,5.1,4.15,[2,1.8],.65),O(`stand-1`,`nightstand`,3.75,.65,[.6,.55],1.32),O(`dresser`,`dresser`,.62,5.1,[.6,1.5],1.9),A(`garland-1`,`garland`,`back`,6.6,5.6,[2,.5],.25),k(`bed`,`teddy`,`teddy`,[.9,1.3,-.55],[.5,.45],1.35),k(`stand-1`,`lamp`,`b-lamp`,[0,1.32,0],[.44,.44],1.08,{sym:`round`}),O(`armchair`,`armchair`,8.5,7.3,[1.1,1.05],1.05),A(`photos`,`photos`,`back`,2.7,4.2,[1.4,.6],.12),O(`stand-2`,`nightstand`,9.35,.65,[.6,.55],1.32),k(`dresser`,`vase`,`b-vase`,[0,1.9,-1],[.3,.3],1.3,{sym:`round`}),k(`bed`,`pillow`,`b-pillow`,[-.95,1.32,-.75],[.45,.25],.7),A(`garland-2`,`garland`,`left`,5.1,6.5,[2,.5],.25),O(`basket`,`basket`,3.1,8.7,[.7,.7],.5,{sym:`round`}),k(`stand-2`,`alarm`,`alarm`,[0,1.32,0],[.3,.15],.85),O(`pouf`,`pouf`,5.4,7.1,[.78,.78],.88,{sym:`round`}),k(`dresser`,`books`,`b-books`,[0,1.9,.75],[.4,.3],.63),O(`slippers`,`slippers`,3.6,4.6,[.45,.4],.3)],look:{wall:{kind:`stars`,a:`#cdd5f3`,b:`#e9e2f6`,bits:[`#ffffff`,`#ffe2a0`,`#ffffff`,`#f7c6cf`],low:[`#fbeee4`,`#eed9cd`],trim:`#ffffff`},floor:{kind:`planks`,tones:[`#e9c49c`,`#e3ba8f`,`#eecca8`,`#ddb286`],line:`#c0936a`},edge:`#b98a72`,card:[`#aebbf0`,`#7382c9`]},life:{mood:`night`,lights:[{host:`lamp`,at:[0,1.1,1.3],color:`#ffbf6e`,power:13},{host:`garland-1`,at:[0,-.6,2.6],color:`#ffd08a`,power:12},{host:`garland-2`,at:[0,-.8,2.6],color:`#ffc9a0`,power:11}],effects:[{kind:`lit`,sprites:[`garland`],mode:`twinkle`},{kind:`lit`,sprites:[`b-lamp`,`b-window`],mode:`steady`},{kind:`fly`,what:`star`,n:9,colors:[`#ffe9a8`,`#ffffff`]}]},kitten:{host:`basket`,at:[0,.36,0],turn:.7}},M={id:`cat-cafe`,version:1,size:10,height:7,stickers:[O(`tower`,`cc-tower`,1.4,1.4,[1.2,1.2],5.2),O(`counter`,`cc-counter`,6.8,1.05,[2.3,.85],2.13),j(`rug`,`rug-cat`,5.8,5.6,[2.4,2.4]),O(`sofa`,`cc-sofa`,1.05,5.7,[1,1.95],1.04),A(`window`,`cc-window`,`back`,3.7,4.35,[1.35,1.35],.45),O(`table`,`cc-table`,5.8,5.6,[1.05,1.05],1.08,{sym:`round`}),A(`sign`,`cc-sign`,`back`,7.4,4.7,[1.4,.8],.25),O(`siam`,`cc-siam`,3.7,3.4,[.8,.8],1.9),O(`pad-1`,`cc-pad`,3.8,5.8,[.65,.65],.38,{sym:`round`}),k(`counter`,`machine`,`cc-machine`,[-.9,2.13,-.05],[.6,.52],1),A(`shelf-1`,`cc-shelf`,`left`,4.1,3.6,[.82,.4],.85,{sym:2}),O(`pad-2`,`cc-pad`,7.8,5.4,[.65,.65],.38,{sym:`round`}),O(`tuxedo`,`cc-tuxedo`,7.8,8,[1.05,.85],1.2),k(`sofa`,`ginger`,`cc-ginger`,[.15,1.04,.4],[.8,.7],1.1),A(`lights`,`cc-lights`,`back`,6.5,6.25,[2.55,.38],.2),O(`yarn`,`cc-yarn`,3.1,8.7,[.82,.8],.5),A(`shelf-2`,`cc-shelf`,`left`,6,4.5,[.82,.4],.85,{sym:2}),O(`side`,`cc-side`,9.2,4.2,[.62,.62],1.62,{sym:`round`}),k(`counter`,`cakes`,`cc-cakes`,[.75,2.13,.1],[.58,.58],.7),k(`side`,`bowl`,`cc-bowl`,[0,1.62,0],[.44,.44],.66),O(`pad-3`,`cc-pad`,5.7,7.7,[.65,.65],.38,{sym:`round`}),A(`shelf-3`,`cc-shelf`,`left`,7.9,5.4,[.82,.4],.85,{sym:2}),k(`table`,`cup-1`,`cc-cup`,[-.45,1.08,.3],[.3,.29],.28),O(`post`,`cc-post`,9.3,6.6,[.6,.55],2.2),k(`table`,`cup-2`,`cc-cup`,[.5,1.08,-.2],[.3,.29],.28),O(`plant`,`cc-plant`,.95,8.9,[.8,.8],1.6)],look:{wall:{kind:`dots`,a:`#fde6da`,b:`#fde6da`,bits:[`#f9cfc8`,`#f6ddb8`,`#cfe8dc`],low:[`#f7bfc0`,`#e39aa2`],trim:`#fffaf0`},floor:{kind:`planks`,tones:[`#ecc79a`,`#e5bd8d`,`#f1cfa6`,`#deb383`],line:`#bf9063`},edge:`#e39aa2`,card:[`#fbc9c4`,`#e58f9b`]},life:{mood:`evening`,lights:[{host:`sign`,at:[0,-.4,1.8],color:`#ff9fb0`,power:12},{host:`table`,at:[0,3,0],color:`#ffd9a0`,power:18},{host:`sofa`,at:[1.4,2.6,0],color:`#ffcf9f`,power:10}],effects:[{kind:`breathe`,sprites:[`cc-ginger`,`cc-siam`,`cc-tuxedo`]},{kind:`lit`,sprites:[`cc-lights`,`cc-sign`],mode:`twinkle`},{kind:`lit`,sprites:[`cc-window`,`cc-bowl`],mode:`steady`},{kind:`steam`,host:`cup-1`,at:[0,.3,0]},{kind:`steam`,host:`cup-2`,at:[0,.3,0]},{kind:`steam`,host:`machine`,at:[0,1.1,0]},{kind:`fly`,what:`butterfly`,n:3,colors:[`#ffb7c4`,`#ffe08a`,`#a9dcef`]}]},kitten:{host:`yarn`,at:[0,.12,.05],turn:.7}},N={id:`cloud-castle`,version:1,size:10,height:7,stickers:[O(`tower-1`,`cl-tower`,1.1,1.1,[.97,.97],5),A(`gate`,`cl-gate`,`back`,5,2.35,[1.42,2.35],.4),O(`bed`,`cl-bed`,1.5,5.7,[1.3,2.05],1.1),j(`rug`,`rug-sun`,6,5.8,[2.3,2.3],{sym:`round`}),O(`tower-2`,`cl-tower`,8.9,1.1,[.97,.97],5),A(`rainbow`,`rainbow`,`back`,5,5.9,[1.5,.9],.55),O(`table`,`cl-table`,6,5.6,[1.1,1.1],1.25,{sym:`round`}),O(`sheep`,`sheep`,3.6,2.7,[1,1],2.1),O(`balloon`,`cl-balloon`,3.1,8.6,[.98,.98],3.85),A(`moon`,`cl-moon`,`left`,3.5,5.3,[.75,.75],.5),O(`fountain`,`cl-fountain`,6.7,2.2,[1,1],2.1),O(`pouf-1`,`cl-pouf`,4.1,5.7,[.65,.6],.8),A(`banner-1`,`cl-banner`,`back`,2.95,4.3,[.45,.95],.2),A(`star-1`,`cl-star`,`left`,5.3,6.2,[.42,.42],.3),O(`lamp-1`,`cl-lamp`,9,8.6,[.6,.55],2.5),k(`table`,`teapot`,`cl-pot`,[0,1.25,-.4],[.58,.4],.6),O(`chest`,`cl-chest`,1.1,8.9,[.7,.55],.95),A(`banner-2`,`cl-banner`,`back`,7.05,4.3,[.45,.95],.2),O(`pouf-2`,`cl-pouf`,7.9,5.4,[.65,.6],.8),A(`star-2`,`cl-star`,`left`,6.3,4.9,[.42,.42],.3),A(`chimes`,`chimes`,`left`,8.6,4.4,[.5,.95],.5),k(`table`,`cake`,`cl-cake`,[.42,1.25,.3],[.42,.42],.75),O(`jar-1`,`star-jar`,4.9,9.1,[.37,.37],.95,{sym:`round`}),O(`pouf-3`,`cl-pouf`,6,7.8,[.65,.6],.8),A(`star-3`,`cl-star`,`left`,7.7,6.2,[.42,.42],.3),k(`table`,`cup-1`,`cl-cup`,[-.55,1.25,.2],[.29,.28],.3),O(`lamp-2`,`cl-lamp`,9.2,3.6,[.6,.55],2.5),O(`jar-2`,`star-jar`,7.1,9.2,[.37,.37],.95,{sym:`round`}),k(`table`,`cup-2`,`cl-cup`,[-.1,1.25,.62],[.29,.28],.3),O(`bird`,`cl-bird`,9.2,5.9,[.45,.45],.78)],look:{wall:{kind:`clouds`,a:`#b9c9f7`,b:`#fbdbe8`,bits:[`#ffffff`,`#fdeaf2`,`#f9f5ff`,`#ffffff`],trim:`#e6d3f7`},floor:{kind:`tiles`,tones:[`#fdf6fb`,`#dfe6fb`,`#f9d3e2`],line:`#cfc6ea`},edge:`#b9a5e6`,card:[`#d5cdfb`,`#9fa5e8`]},life:{mood:`dusk`,lights:[{host:`moon`,at:[0,-.2,1.8],color:`#ffe3a0`,power:6},{host:`rainbow`,at:[0,-.6,1.9],color:`#ffc9e8`,power:5},{host:`table`,at:[0,3,0],color:`#ffe3c0`,power:10}],effects:[{kind:`lit`,sprites:[`cl-star`,`cl-moon`,`cl-tower`,`cl-lamp`,`star-jar`,`cl-chest`,`rainbow`,`cl-gate`,`cl-fountain`],mode:`twinkle`},{kind:`float`,sprites:[`cl-balloon`,`cl-pouf`]},{kind:`breathe`,sprites:[`sheep`,`cl-bird`]},{kind:`sway`,sprites:[`chimes`,`cl-banner`]},{kind:`bubbles`,host:`fountain`,at:[0,1.5,0],n:6,rise:2.2},{kind:`fly`,what:`star`,n:16,colors:[`#fff3b0`,`#ffffff`,`#ffd3ea`]},{kind:`fly`,what:`butterfly`,n:2,colors:[`#c9b3ff`,`#9fd4ff`]}]},kitten:{host:`balloon`,at:[0,.3,0],turn:.75}},te={id:`coffee-shop`,version:2,size:10,height:7,stickers:[D(`sofa-1`,`sofa`,[1.25,0,5.2],[1.1,2.05],{top:{h:1.25,half:[.7,1.4],at:[.35,0]}}),D(`table-1`,`table`,[6.3,0,6.6],[1.35,1.35],{sym:`round`,top:{h:2.05,half:[1.15,1.15]}}),D(`window-1`,`window`,[0,4.5,5.2],[2,1.75],{depth:.66,surface:`wall`,wall:`left`}),D(`cat-1`,`cat`,[3.7,0,8.3],[.7,.7],{top:{h:2.35,half:[.5,.5]}}),D(`counter-1`,`counter`,[6.6,0,3],[2.7,.9],{sym:2,top:{h:2.6,half:[2.6,.8]}}),D(`stool-1`,`stool`,[4.4,0,6.3],[.65,.65],{sym:`round`,top:{h:1.36,half:[.45,.45]}}),D(`board-1`,`board`,[2.9,4.9,0],[1.5,1.2],{depth:.2,surface:`wall`,wall:`back`}),D(`plant-1`,`plant`,[1.3,0,1.3],[.8,.8],{sym:`round`,top:{h:2.6,half:[.45,.45]}}),D(`machine-1`,`machine`,[1.55,2.6,0],[.8,.5],{top:{h:2.05,half:[.7,.4]},surface:`top`,parent:`counter-1`}),D(`rug-1`,`rug`,[6.2,0,6.8],[2.75,2.75],{sym:`round`,flat:!0}),D(`barista-1`,`barista`,[5.9,0,1.2],[.8,.8],{top:{h:3.7,half:[.45,.45]}}),D(`stool-2`,`stool`,[6.9,0,8.6],[.65,.65],{sym:`round`,top:{h:1.36,half:[.45,.45]}}),D(`shelf-1`,`shelf`,[7.3,4.6,0],[1.6,.6],{depth:.85,surface:`wall`,wall:`back`}),D(`cup-1`,`cup`,[.35,2.05,.35],[.5,.5],{sym:`round`,top:{h:.63,half:[.3,.3]},surface:`top`,parent:`table-1`}),D(`lamp-1`,`lamp`,[1.1,0,8.8],[.8,.8],{sym:`round`,top:{h:4.38,half:[.4,.4]}}),D(`cake-1`,`cake`,[-1.75,2.6,.05],[.7,.7],{sym:`round`,top:{h:.98,half:[.45,.45]},surface:`top`,parent:`counter-1`})],look:{wall:{kind:`flowers`,a:`#fad9c1`,b:`#fde8d6`,bits:[`#f3b8a4`,`#eeb63f`],low:[`#b9dfd6`,`#8fc2b6`],trim:`#fffaf0`},floor:{kind:`herringbone`,tones:[`#eac291`,`#e3b680`,`#efcb9f`,`#dfae77`,`#e8bd8a`],line:`#c99561`},edge:`#d99a66`,card:[`#8fcabf`,`#5fa79c`]},life:{mood:`evening`,lights:[{host:`lamp-1`,at:[.5,3.3,-.4],color:`#ffae55`,power:34}],effects:[{kind:`steam`,host:`cup-1`,at:[0,.7,0]},{kind:`steam`,host:`machine-1`,at:[0,2,0]},{kind:`warm`,sprites:[`lamp`]},{kind:`breathe`,sprites:[`cat`,`barista`]}]},kitten:{host:`stool-2`,at:[0,1.34,0],turn:.9}},ne={id:`flower-shop`,version:1,size:10,height:7,stickers:[O(`counter`,`f-counter`,6.6,3,[2.35,.9],2.36),j(`rug`,`rug-f`,6,6.7,[2.5,2.5],{sym:`round`}),O(`stand`,`f-stand`,1.05,4.6,[.95,1.75],2.5),A(`window`,`f-window`,`left`,7.6,4.2,[1.85,1.95],.75),O(`table`,`f-table`,6,6.7,[1.15,1.15],1.82,{sym:`round`}),O(`bunny`,`bunny`,6.6,1.2,[.95,.9],4),O(`tulips`,`tulips`,3.9,6.1,[.65,.65],1.5,{sym:`round`}),A(`shelf`,`f-shelf`,`back`,7.3,4.75,[1.75,1.4],.85),O(`lemon`,`lemon`,1.3,1.35,[.95,.95],4,{sym:`round`}),k(`counter`,`ribbons`,`ribbons`,[-1.55,2.36,.1],[.55,.3],.55,{sym:2}),O(`roses`,`roses`,3.6,3,[.65,.65],1.4,{sym:`round`}),A(`wreath`,`wreath`,`back`,3.2,4.7,[1.1,1.35],.5),O(`sunflowers`,`sunflowers`,8.8,5.1,[.75,.75],1.9,{sym:`round`}),k(`table`,`bouquet`,`bouquet`,[0,1.82,0],[.55,.55],1.4,{sym:`round`}),O(`pot`,`f-pot`,3.3,8.5,[.78,.78],1.02,{sym:`round`}),O(`lavender`,`lavender`,7.2,9.1,[.8,.48],1.1,{sym:2}),O(`can`,`can`,5,9.1,[.85,.45],.8),k(`counter`,`roll`,`f-card`,[.2,2.36,.2],[.35,.25],.5)],look:{wall:{kind:`dots`,a:`#fdeee6`,b:`#fdeee6`,bits:[`#f6c9c9`,`#cfe3c6`],low:[`#c3dfc4`,`#a3c9a8`],trim:`#fffaf2`},floor:{kind:`tiles`,tones:[`#fff3e4`,`#f4d3c6`,`#fff3e4`],line:`#dcb8a4`},edge:`#c98f6a`,card:[`#f9cfc8`,`#e79f9f`]},life:{mood:`day`,lights:[],effects:[{kind:`fly`,what:`butterfly`,n:7,colors:[`#f7a23f`,`#7fb4ee`,`#ef7f9b`,`#b792e6`]},{kind:`breathe`,sprites:[`bunny`]},{kind:`sway`,sprites:[`tulips`,`sunflowers`,`roses`,`bouquet`]}]},kitten:{host:`pot`,at:[0,.62,0],turn:.75}},re={id:`gamer-room`,version:1,size:10,height:7,stickers:[O(`desk`,`g-desk`,6.4,1,[2.6,.95],2.3),O(`arcade`,`arcade`,1.35,1.4,[1.1,1.1],4.35),j(`rug`,`rug-g`,5.4,6.5,[2.3,1.8]),O(`chair`,`g-chair`,6,3.4,[.9,1.05],1.34),O(`bench`,`tvbench`,.65,5.6,[.55,1.75],1.02),A(`neon`,`neon`,`back`,3.7,5.3,[1.25,.75],.25),k(`desk`,`monitor-1`,`monitor`,[-1.45,2.3,-.35],[.9,.35],1.5),k(`bench`,`tv`,`g-tv`,[0,1.02,-.05],[.25,1.45],1.9),O(`bag-1`,`beanbag`,4.1,5.9,[1,1],.95),A(`hexes`,`hexes`,`left`,7.2,5.1,[1.95,1.3],.2),k(`desk`,`monitor-2`,`monitor`,[.4,2.3,-.35],[.9,.35],1.5),k(`desk`,`pc`,`pc`,[2.15,2.3,-.1],[.38,.62],1.45),O(`robot`,`robot`,8.9,4.6,[.75,.75],2.3),A(`figures`,`figures`,`back`,7.1,5.6,[1.4,.7],.7),k(`desk`,`keys`,`keys`,[-.55,2.3,.45],[.65,.25],.13),O(`bag-2`,`beanbag`,6.8,7.6,[1,1],.95),k(`desk`,`speaker-1`,`speaker`,[-2.4,2.3,.5],[.25,.25],.95),A(`poster-a`,`poster-a`,`left`,3.3,5.3,[.65,.85],.12),k(`desk`,`mouse`,`g-mouse`,[.45,2.3,.45],[.3,.28],.15),O(`fridge`,`g-fridge`,9.35,2.7,[.62,.58],1.78),k(`desk`,`speaker-2`,`speaker`,[1.45,2.3,.35],[.25,.25],.95),A(`poster-b`,`poster-b`,`back`,9.25,5.2,[.65,.85],.12),k(`bench`,`gbox`,`gbox`,[.25,1.02,.95],[.26,.38],.16),k(`fridge`,`headset`,`headset`,[0,1.78,0],[.42,.35],.95),O(`gamepad`,`gamepad`,5.2,8.6,[.5,.45],.27),O(`soda`,`soda`,3.2,8.2,[.17,.16],.4)],look:{wall:{kind:`plain`,a:`#6a62a8`,b:`#6a62a8`,bits:[],low:[`#544c91`,`#443c7a`],trim:`#8f86cf`},floor:{kind:`planks`,tones:[`#8a80b8`,`#8076ae`,`#948ac2`,`#776da6`],line:`#5a5188`},edge:`#3a3566`,card:[`#b89cf5`,`#5f4fb0`]},life:{mood:`night`,lights:[{host:`desk`,at:[0,3.4,1.6],color:`#ff7ad0`,power:22},{host:`bench`,at:[1.7,2.4,0],color:`#5fc8ff`,power:24},{host:`arcade`,at:[1.2,3.2,1.2],color:`#b48cff`,power:14}],effects:[{kind:`lit`,sprites:[`g-desk`,`keys`,`pc`,`neon`,`hexes`,`speaker`,`headset`,`g-mouse`,`tvbench`,`figures`,`gbox`],mode:`rgb`},{kind:`lit`,sprites:[`monitor`,`g-tv`,`arcade`,`robot`,`gamepad`],mode:`steady`},{kind:`breathe`,sprites:[`robot`]}]},kitten:{host:`chair`,at:[0,1.32,-.05],turn:.9}},ie={id:`mushroom-house`,version:1,size:10,height:7,stickers:[O(`stove`,`mh-stove`,1.35,1.35,[1.08,1.08],1.88),O(`bed`,`mh-bed`,1.35,5.9,[1.2,1.95],1.05),A(`door`,`mh-door`,`back`,5,2.15,[1.3,2.15],.6),j(`rug`,`rug-leaf`,6.1,5.7,[2.3,1.8]),O(`table`,`mh-table`,6.1,5.5,[1.12,1.12],1.48,{sym:`round`}),A(`window`,`mh-window`,`left`,5.6,4.6,[1.15,1.15],.35),O(`hedgehog`,`hedgehog`,7.6,2.3,[.95,.95],1.55),A(`shelf`,`mh-shelf`,`back`,8.4,4.6,[1.3,.8],.75),O(`stool-1`,`mh-stool`,4.1,5.3,[.56,.56],.88,{sym:`round`}),k(`stove`,`kettle`,`mh-kettle`,[.3,1.88,.3],[.6,.46],.75),O(`glow-1`,`mh-glow`,3.2,3,[.62,.62],1.4),O(`snail`,`snail`,3.1,8.5,[.85,.7],1.2),A(`lamp-1`,`mh-lamp`,`back`,3.1,4.9,[.3,.55],.65),O(`stool-2`,`mh-stool`,8.1,5.4,[.56,.56],.88,{sym:`round`}),A(`garland`,`mh-garland`,`left`,8.3,5.4,[1.25,.55],.35),O(`fern-1`,`mh-fern`,9.1,.9,[.85,.85],1.4,{sym:`round`}),O(`basket`,`mh-basket`,7.7,8.7,[.74,.74],.55,{sym:`round`}),k(`table`,`pie`,`mh-pie`,[.1,1.48,-.4],[.44,.44],.23,{sym:4}),O(`logs`,`mh-logs`,3.3,.75,[.68,.52],1.1),A(`lamp-2`,`mh-lamp`,`back`,6.75,4.9,[.3,.55],.65),O(`stool-3`,`mh-stool`,6,7.7,[.56,.56],.88,{sym:`round`}),O(`glow-2`,`mh-glow`,9.2,7.1,[.62,.62],1.4),k(`table`,`cup-1`,`mh-cup`,[-.5,1.48,.25],[.28,.22],.3),O(`fern-2`,`mh-fern`,.95,9,[.85,.85],1.4,{sym:`round`}),k(`table`,`cup-2`,`mh-cup`,[.45,1.48,.45],[.28,.22],.3),O(`glow-3`,`mh-glow`,9.3,3.9,[.62,.62],1.4),O(`bug-1`,`ladybug`,4.9,9,[.42,.42],.42),O(`bug-2`,`ladybug`,4.2,7,[.42,.42],.42)],look:{wall:{kind:`dots`,a:`#f7e8cd`,b:`#f7e8cd`,bits:[`#f1d9b4`,`#efd2ad`,`#f3dfc0`],low:[`#c98f66`,`#a86f4f`],trim:`#a8bf74`},floor:{kind:`planks`,tones:[`#c99a6c`,`#bf8f61`,`#d3a578`,`#b78558`],line:`#8d6244`},edge:`#d65f50`,card:[`#f3a58c`,`#c9564c`]},life:{mood:`night`,lights:[{host:`stove`,at:[1.6,1,1.6],color:`#ff9f55`,power:16},{host:`table`,at:[0,3.2,0],color:`#ffcf8a`,power:18},{host:`glow-2`,at:[-.4,1.6,0],color:`#8fe8dc`,power:9},{host:`glow-1`,at:[.4,1.7,.4],color:`#b9a5ff`,power:9}],effects:[{kind:`lit`,sprites:[`mh-glow`,`mh-stove`],mode:`twinkle`},{kind:`lit`,sprites:[`mh-lamp`,`mh-window`,`mh-door`],mode:`steady`},{kind:`steam`,host:`kettle`,at:[.6,.5,0],n:4,rise:1.5},{kind:`steam`,host:`pie`,at:[0,.2,0]},{kind:`breathe`,sprites:[`hedgehog`,`snail`,`ladybug`]},{kind:`sway`,sprites:[`mh-fern`,`mh-garland`]},{kind:`fly`,what:`firefly`,n:16,colors:[`#ffe27a`,`#b9ffd9`]}]},kitten:{host:`basket`,at:[0,.14,0],turn:.8}},ae={id:`night-train`,version:1,size:10,height:7,stickers:[A(`window-1`,`t-window`,`back`,5,4.3,[2.2,1.5],.5),O(`berth-l`,`berth-l`,1.05,4.5,[1.02,2.15],1.1),O(`berth-r`,`berth-r`,8.9,3.9,[1.02,2.1],1.12),j(`rug`,`rug-t`,5,6,[1.2,3.1],{sym:2}),O(`table`,`t-table`,5,.95,[1.05,.9],2.1,{sym:2}),A(`window-2`,`t-window`,`left`,4.1,4.3,[2.2,1.5],.5),O(`conductor`,`conductor`,4.7,6.2,[1,.95],3.4),A(`curtain-1`,`curtain`,`back`,2.2,4.5,[.55,1.6],.45),k(`table`,`lamp`,`t-lamp`,[0,2.1,-.4],[.33,.33],.78,{sym:`round`}),O(`case-a`,`case-a`,2.3,8.7,[.78,.3],1),A(`curtain-2`,`curtain`,`back`,7.8,4.5,[.55,1.6],.45),k(`berth-l`,`pillow-1`,`t-pillow`,[.1,1.1,-1.3],[.32,.62],.35),O(`cabinet`,`t-cabinet`,1,.9,[.75,.62],1.9),k(`table`,`tea-1`,`tea-glass`,[-.6,2.1,.35],[.31,.3],.55),A(`rack`,`rack`,`left`,8.2,5.5,[1.75,.5],1.15),k(`berth-r`,`blanket`,`t-blanket`,[0,1.12,1.05],[.56,.7],.26),k(`cabinet`,`samovar`,`samovar`,[0,1.9,0],[.66,.6],1.95),k(`case-a`,`case-c`,`case-c`,[0,1,0],[.5,.24],.5),k(`table`,`tea-2`,`tea-glass`,[.65,2.1,.35],[.31,.3],.55),k(`berth-r`,`pillow-2`,`t-pillow`,[0,1.12,-1.35],[.32,.62],.35),A(`clock`,`t-clock`,`back`,5,6.42,[.55,.55],.25),O(`case-b`,`case-b`,7.3,8.9,[.63,.3],.8),k(`table`,`biscuits`,`biscuits`,[.02,2.1,.45],[.36,.34],.17,{sym:`round`}),k(`berth-l`,`paper`,`paper`,[.1,1.1,.35],[.45,.4],.07),A(`map`,`route-map`,`back`,9.2,5.2,[.75,.55],.12),O(`hatbox`,`hatbox`,8.9,7.9,[.56,.56],.72,{sym:4}),A(`coat`,`coat`,`back`,.95,4.9,[.65,1.1],.5),O(`ladder`,`t-ladder`,7.2,.75,[.42,.45],3.4),k(`berth-r`,`book`,`t-book`,[.1,1.12,-.2],[.3,.25],.13),O(`plant`,`t-plant`,9.1,.9,[.75,.75],1.4,{sym:`round`})],look:{wall:{kind:`planks`,a:`#c58a5c`,b:`#bd8256`,bits:[`#cc9364`],low:[`#8f4f4a`,`#743c3e`],trim:`#5f3a2c`},floor:{kind:`carpet`,tones:[`#5d6da0`,`#6f80b5`,`#e0b765`],line:`#4c5a8a`},edge:`#34508a`,card:[`#8f9fe0`,`#3f4f94`]},life:{mood:`night`,lights:[{host:`lamp`,at:[0,1,.8],color:`#ffc073`,power:26},{host:`rack`,at:[.4,-1,1.8],color:`#ffcf96`,power:14}],effects:[{kind:`scroll`,sprites:[`t-window`]},{kind:`lit`,sprites:[`t-lamp`,`t-clock`],mode:`steady`},{kind:`steam`,host:`tea-1`,at:[0,.5,0],rise:.9,size:.8},{kind:`steam`,host:`tea-2`,at:[0,.5,0],rise:.9,size:.8},{kind:`steam`,host:`samovar`,at:[0,1.9,0]},{kind:`breathe`,sprites:[`conductor`]},{kind:`sway`,sprites:[`curtain`,`coat`]}]},kitten:{host:`rack`,at:[.12,-.26,.6],turn:.1}},oe={id:`potion-shop`,version:1,size:10,height:7,stickers:[O(`counter`,`p-counter`,6.6,2.9,[2.45,.87],2.34),j(`rug`,`rug-p`,5.4,6.7,[2.3,2.3],{sym:`round`}),O(`cauldron`,`cauldron`,5.4,6.7,[1.2,1.15],1.7),O(`cabinet`,`cabinet`,.75,3.5,[.68,1.1],3.95),O(`frog`,`frog`,6.4,1.1,[1.05,1],3.2),A(`window`,`p-window`,`left`,7,4.6,[1.55,1.55],.3),k(`counter`,`orb`,`orb`,[2,2.34,.2],[.38,.38],1,{sym:`round`}),A(`shelf-1`,`p-shelf`,`back`,3.7,4.7,[1.5,.8],.75),O(`raven`,`raven`,1.4,1.4,[.6,.6],2.3),k(`counter`,`flask-a1`,`flask-a`,[-2,2.34,.2],[.36,.36],.93,{sym:`round`}),O(`crystals`,`crystals`,8.9,5.7,[.65,.6],1.2),A(`shelf-2`,`p-shelf`,`back`,8.3,5.2,[1.5,.8],.75),k(`counter`,`grimoire`,`grimoire`,[.98,2.34,.25],[.62,.42],.17),O(`barrel`,`p-barrel`,3,8.8,[.68,.68],1.2,{sym:`round`}),k(`counter`,`flask-b1`,`flask-b`,[-1.25,2.34,-.2],[.38,.38],.95,{sym:`round`}),O(`m-lamp`,`m-lamp`,1.1,8.7,[.7,.7],1.55),O(`stool`,`p-stool`,3,5.1,[.55,.55],1.26,{sym:`round`}),k(`cabinet`,`candles-1`,`candles`,[0,3.95,.45],[.4,.4],.8),O(`broom`,`broom`,3.6,.8,[.45,.65],3.5),k(`counter`,`flask-c1`,`flask-c`,[1.05,2.34,-.35],[.22,.22],1.1,{sym:`round`}),k(`stool`,`hat`,`w-hat`,[0,1.26,0],[.57,.57],.75),O(`mandrake`,`mandrake`,1.1,5.6,[.6,.6],1.5),k(`counter`,`scales`,`scales`,[-.4,2.34,.35],[.7,.34],1.05),A(`herbs`,`herbs`,`left`,3.2,5.5,[1.4,.65],.4),O(`scrolls`,`scrolls`,3.3,2.9,[.42,.42],1.2),k(`cabinet`,`flask-a2`,`flask-a`,[0,3.95,-.45],[.36,.36],.93,{sym:`round`}),O(`candles-2`,`candles`,7.3,8.8,[.4,.4],.8),O(`flask-b2`,`flask-b`,8.3,7.6,[.38,.38],.95,{sym:`round`})],look:{wall:{kind:`stars`,a:`#7a5fa8`,b:`#9a7cc0`,bits:[`#c9b3ea`,`#ffe08a`,`#b79fe0`],low:[`#8a5f58`,`#6d463f`],trim:`#5a3a3c`},floor:{kind:`planks`,tones:[`#a8755a`,`#9c6b52`,`#b27e62`,`#94634b`],line:`#6a4238`},edge:`#5a3a4a`,card:[`#c39af0`,`#6d4a94`]},life:{mood:`night`,lights:[{host:`cauldron`,at:[.3,2.6,.3],color:`#7dffb0`,power:26},{host:`candles-1`,at:[1,1,.3],color:`#ffb35c`,power:18},{host:`counter`,at:[.2,1.9,.4],color:`#e6a0ff`,power:14}],effects:[{kind:`bubbles`,host:`cauldron`,at:[0,1.6,0],color:`#b6ffd0`,n:11,rise:2.4,size:1.5},{kind:`steam`,host:`cauldron`,at:[0,1.7,0],color:`#a5ffcb`,n:5,rise:2.2,size:2},{kind:`bubbles`,host:`flask-a1`,at:[0,.8,0],color:`#ffb3d6`,n:4,rise:1.1},{kind:`bubbles`,host:`flask-b1`,at:[0,.85,0],color:`#b3f2ff`,n:4,rise:1.2},{kind:`bubbles`,host:`flask-c1`,at:[0,1,0],color:`#ffd9a0`,n:4,rise:1},{kind:`bubbles`,host:`flask-a2`,at:[0,.8,0],color:`#ffb3d6`,n:3,rise:.9},{kind:`bubbles`,host:`flask-b2`,at:[0,.85,0],color:`#b3f2ff`,n:4,rise:1.2},{kind:`lit`,sprites:[`cauldron`,`flask-a`,`flask-b`,`flask-c`,`p-shelf`,`orb`,`candles`,`crystals`,`frog`,`p-window`,`cabinet`,`m-lamp`,`grimoire`],mode:`twinkle`},{kind:`breathe`,sprites:[`frog`,`raven`,`mandrake`]},{kind:`fly`,what:`firefly`,n:8,colors:[`#c8a8ff`,`#a5ffcb`]}]},kitten:{host:`barrel`,at:[0,1.2,0],turn:.8}},se={id:`ramen-shop`,version:1,size:10,height:7,stickers:[O(`bar`,`r-bar`,6.4,4.4,[3.15,.95],2.38),O(`stove`,`r-stove`,8.3,.8,[1.25,.75],3.1),j(`rug`,`rug-r`,6.2,7,[2.8,.95],{sym:2}),O(`chef`,`chef`,6.75,2.4,[1,.95],3.2),A(`noren`,`noren`,`back`,5,5.6,[1.9,.95],.35),O(`fridge`,`r-fridge`,.85,1.6,[.75,.9],3.22),O(`stool-1`,`r-stool`,4.1,6.3,[.6,.6],1.44,{sym:`round`}),A(`shoji`,`shoji`,`left`,6.6,4.4,[1.5,1.5],.35),k(`bar`,`ramen-1`,`ramen`,[-2.55,2.38,.25],[.52,.5],.45),A(`lantern-1`,`lantern`,`left`,4.2,5.3,[.5,1.1],1.05),O(`stool-2`,`r-stool`,5.6,6.3,[.6,.6],1.44,{sym:`round`}),A(`strips`,`strips`,`back`,8.3,5.1,[1.4,.85],.15),k(`fridge`,`maneki`,`maneki`,[0,3.22,.42],[.42,.32],1.35),k(`bar`,`ramen-2`,`ramen`,[-.35,2.38,.25],[.52,.5],.45),O(`bamboo`,`bamboo`,1,4.1,[.6,.6],2.6,{sym:4}),O(`stool-3`,`r-stool`,7.1,6.3,[.6,.6],1.44,{sym:`round`}),k(`bar`,`sauces`,`sauces`,[-1.45,2.38,.1],[.46,.26],.6),A(`lantern-2`,`lantern`,`left`,9,5.3,[.5,1.1],1.05),k(`bar`,`ramen-3`,`ramen`,[.95,2.38,.3],[.52,.5],.45),O(`stool-4`,`r-stool`,8.6,6.3,[.6,.6],1.44,{sym:`round`}),k(`bar`,`tray`,`tray`,[2.35,2.38,.2],[.5,.3],.25,{sym:2}),O(`brollies`,`brollies`,1.2,8.9,[.55,.55],.95,{sym:`round`})],look:{wall:{kind:`plain`,a:`#f7e3c0`,b:`#f7e3c0`,bits:[],low:[`#c98d58`,`#a96f42`],trim:`#6e4634`},floor:{kind:`tiles`,tones:[`#a9b4b8`,`#97a4a9`],line:`#7c888d`},edge:`#6e4634`,card:[`#f3a27c`,`#cf5f4f`]},life:{mood:`evening`,lights:[{host:`lantern-1`,at:[0,-.2,1.5],color:`#ff9a5a`,power:15},{host:`lantern-2`,at:[0,-.2,1.5],color:`#ff9a5a`,power:13},{host:`stove`,at:[-.4,3.6,1.2],color:`#ffd29a`,power:11}],effects:[...[`ramen-1`,`ramen-2`,`ramen-3`].map(e=>({kind:`steam`,host:e,at:[0,.5,0],n:5,rise:1.7,size:1.25})),{kind:`steam`,host:`stove`,at:[-.5,3.1,0],n:5,rise:1.8,size:1.7},{kind:`lit`,sprites:[`lantern`,`shoji`,`r-stove`,`r-fridge`],mode:`steady`},{kind:`breathe`,sprites:[`chef`]},{kind:`sway`,sprites:[`noren`,`lantern`]}]},kitten:{host:`fridge`,at:[.1,3.22,-.42],turn:1}},ce={id:`sea-palace`,version:1,size:10,height:7,stickers:[O(`throne`,`throne`,1.75,1.75,[1.45,1.45],1.15),j(`rug`,`rug-s`,5.5,5.7,[2.4,2.4]),O(`pillar-1`,`pillar`,4.2,.75,[.56,.56],5,{sym:4}),A(`window`,`sea-window`,`back`,6.7,4.2,[1.65,1.95],.5),O(`octopus`,`octopus`,6.9,2.75,[1.25,1.25],2.95),O(`pillar-2`,`pillar`,.75,4.3,[.56,.56],5,{sym:4}),O(`chest`,`chest`,1.2,7.7,[1,.95],1.05),O(`coral-a1`,`coral-a`,9.2,1.1,[.75,.6],1.3),A(`jelly-1`,`jelly`,`left`,2.2,5.6,[.5,1],1),O(`table`,`shell-table`,5.5,5.7,[1.1,1.1],1.35,{sym:`round`}),O(`weed-1`,`weed`,.75,5.8,[.65,.65],1.6),O(`seahorse`,`seahorse`,3.4,4,[.6,.6],2.4),A(`helm`,`helm`,`left`,6.5,4.8,[1.15,1.15],.3),k(`table`,`crown`,`crown`,[0,1.35,0],[.42,.42],.68,{sym:4}),O(`pillar-3`,`pillar`,9.2,3.1,[.56,.56],5,{sym:4}),O(`turtle`,`turtle`,3.2,8.4,[1,.95],.75),A(`star-1`,`starfish`,`left`,4.2,3.3,[.6,.6],.2),O(`harp`,`harp`,9,5.3,[.8,.65],2.4),O(`clam-1`,`clam`,5,8.9,[.65,.6],.6),O(`coral-b1`,`coral-b`,5.4,.8,[.62,.58],1.1),A(`anchor`,`anchor`,`left`,8.8,4.7,[.85,1.25],.3),O(`amphora-1`,`amphora`,8.6,7.1,[.55,.52],1.6,{sym:2}),A(`star-2`,`starfish`,`back`,9.2,5.8,[.6,.6],.2),O(`weed-2`,`weed`,8,.75,[.65,.65],1.6),O(`crab`,`crab`,7.3,8.3,[.75,.6],.85),A(`jelly-2`,`jelly`,`back`,2.4,5.6,[.5,1],1),O(`amphora-2`,`amphora`,3.95,2.35,[.55,.52],1.6,{sym:2}),O(`coral-a2`,`coral-a`,9.1,8.7,[.75,.6],1.3),A(`star-3`,`starfish`,`back`,4.3,4.6,[.6,.6],.2),O(`clam-2`,`clam`,2.5,6.1,[.65,.6],.6),O(`weed-3`,`weed`,.75,9.25,[.65,.65],1.6),O(`coral-b2`,`coral-b`,6.4,9.35,[.62,.58],1.1)],look:{wall:{kind:`waves`,a:`#6fc3e0`,b:`#a9e3e6`,bits:[`#ffffff`,`#c9f1f2`],trim:`#f6dfb4`},floor:{kind:`sand`,tones:[`#f8e6bf`,`#efd6a2`],line:`#e0c28a`},edge:`#5f8fc0`,card:[`#9fe3ea`,`#3f8fc4`]},life:{mood:`evening`,lights:[{host:`jelly-1`,at:[0,-.4,1.7],color:`#c9a6ff`,power:9},{host:`jelly-2`,at:[0,-.4,1.7],color:`#ff9fd8`,power:8},{host:`table`,at:[0,3,0],color:`#8fe8ff`,power:22}],effects:[{kind:`fly`,what:`fish`,n:9,colors:[`#ff9a4c`,`#ff7f9f`,`#ffd35c`,`#7f9ff5`]},{kind:`lit`,sprites:[`jelly`,`pillar`,`clam`,`crown`,`sea-window`],mode:`twinkle`},{kind:`sway`,sprites:[`weed`,`coral-a`,`seahorse`,`jelly`]},{kind:`breathe`,sprites:[`octopus`,`turtle`,`crab`]},{kind:`bubbles`,host:`clam-1`,at:[0,.6,.1],n:6,rise:4.5,size:1.3},{kind:`bubbles`,host:`chest`,at:[0,1.1,0],n:6,rise:4.5,size:1.4},{kind:`bubbles`,host:`coral-a1`,at:[0,1.2,0],n:5,rise:4,size:1.2},{kind:`bubbles`,host:`amphora-1`,at:[0,1.6,0],n:5,rise:3.8,size:1.2}]},kitten:{host:`throne`,at:[.12,1.14,.12],turn:.78}},le={id:`space-station`,version:1,size:10,height:7,stickers:[A(`window`,`s-window`,`back`,5.2,4.4,[2.95,2.4],.45),O(`console`,`s-console`,5.3,.95,[2.5,.92],1.62),j(`rug`,`rug-o`,5.4,6,[2.2,2.2]),O(`pod`,`sleep-pod`,1,5.7,[.95,1.9],2.2),O(`holo`,`holo`,5.4,6,[1.2,1.2],1.32),A(`airlock`,`airlock`,`left`,1.6,2.7,[1.2,2.1],.4),O(`chair-1`,`s-chair`,4.2,2.75,[.76,.75],1.07),O(`hydro`,`hydro`,9.45,3.3,[.52,1.4],3),A(`suit`,`suit`,`left`,9.05,4.4,[.85,1.55],.75),O(`astro`,`astro`,3.2,4.6,[1.05,1],3.2),A(`screen-1`,`s-screen`,`left`,4.2,4.6,[.85,.6],.25),O(`chair-2`,`s-chair`,6.5,2.75,[.76,.75],1.07),O(`crate-1`,`crate`,.75,8.6,[.6,.55],1.08,{sym:2}),A(`screen-2`,`s-screen`,`left`,6.3,4.6,[.85,.6],.25),O(`tank-1`,`tank`,1.5,.6,[.38,.38],1.8,{sym:`round`}),A(`bar-1`,`lightbar`,`left`,5.25,6.1,[1.25,.2],.25,{sym:2}),O(`scope`,`s-scope`,8.6,5.9,[.7,.75],2),k(`console`,`laptop`,`s-laptop`,[-1.75,1.62,.15],[.42,.36],.6),O(`bot`,`bot`,7.6,7.7,[.7,.65],1.45),O(`crate-2`,`crate`,2.05,8.6,[.6,.55],1.08,{sym:2}),A(`bar-2`,`lightbar`,`left`,1.6,5.6,[1.25,.2],.25,{sym:2}),k(`console`,`rocket`,`rocket`,[1.95,1.62,.15],[.45,.45],1.9),O(`tank-2`,`tank`,2.35,.6,[.38,.38],1.8,{sym:`round`}),k(`crate-1`,`crate-3`,`crate`,[0,1.08,0],[.6,.55],1.08,{sym:2}),O(`plant-1`,`plant-pod`,8.9,1,[.46,.46],1.75,{sym:`round`}),k(`crate-2`,`helmet`,`s-helmet`,[0,1.08,0],[.45,.42],.82),O(`drone`,`drone`,4.8,8.9,[.75,.75],.65),k(`holo`,`mug`,`s-mug`,[.62,1.32,.42],[.25,.18],.4),O(`moonrock`,`moonrock`,3.4,8.5,[.58,.58],.95),k(`console`,`food-1`,`food-tube`,[-.95,1.62,.2],[.15,.13],.6),O(`flag`,`s-flag`,9.1,8.9,[.8,.5],2.6),O(`plant-2`,`plant-pod`,1.1,3,[.46,.46],1.75,{sym:`round`}),k(`console`,`food-2`,`food-tube`,[1.1,1.62,.2],[.15,.13],.6),O(`toolbox`,`toolbox`,6.2,9.1,[.53,.32],.55,{sym:2}),O(`dish`,`dish`,8.9,7.3,[.65,.65],1.4)],look:{wall:{kind:`metal`,a:`#d3d9ea`,b:`#c5cde2`,bits:[`#8d98b8`,`#ff9259`],trim:`#6d78a0`},floor:{kind:`metal`,tones:[`#aeb8d2`,`#a3aeca`,`#b8c1d8`],line:`#6d78a0`},edge:`#4b4f7a`,card:[`#8f8fe8`,`#2f2f6e`]},life:{mood:`evening`,lights:[{host:`holo`,at:[0,1.9,0],color:`#7fe0ff`,power:24},{host:`window`,at:[0,0,2],color:`#8fb8ff`,power:18},{host:`pod`,at:[1.6,2.4,0],color:`#ffc9e6`,power:12}],effects:[{kind:`scroll`,sprites:[`s-window`]},{kind:`lit`,sprites:[`s-console`,`s-screen`,`holo`,`sleep-pod`,`hydro`,`airlock`,`lightbar`,`bot`,`drone`,`s-laptop`,`dish`,`suit`,`astro`,`tank`,`rocket`,`plant-pod`,`moonrock`],mode:`twinkle`},{kind:`float`,sprites:[`drone`,`s-mug`,`food-tube`,`s-helmet`,`toolbox`]},{kind:`breathe`,sprites:[`astro`,`bot`]},{kind:`fly`,what:`star`,n:10,colors:[`#ffffff`,`#bfe6ff`]}]},kitten:{host:null,at:[7.6,3.6,4.6],turn:.7,float:!0}},ue=[te,ne,ee,se,{id:`treehouse`,version:1,size:10,height:7,stickers:[O(`trunk`,`trunk`,1.55,1.55,[1.3,1.3],6.3,{sym:`round`}),j(`rug`,`rug-h`,5.6,6.3,[2.7,1.75]),O(`teepee`,`teepee`,7.6,2.2,[1.65,1.65],3.2),O(`hammock`,`hammock`,1.15,5.4,[.75,1.95],1.3,{sym:2}),A(`branch-1`,`branch`,`back`,5,5.7,[1.8,.9],.75),O(`stump`,`stump`,5.4,6.2,[1,1],1.04,{sym:`round`}),A(`map`,`h-map`,`back`,4.7,3.4,[1.25,.9],.15),O(`ladder`,`h-ladder`,.75,8.9,[.7,.6],4.4),O(`owl`,`owl`,4.1,1.5,[.7,.65],2.05),O(`seat-1`,`log-seat`,3.7,5.6,[.52,.52],.78,{sym:`round`}),A(`branch-2`,`branch`,`left`,6.2,5.9,[1.8,.9],.75),O(`squirrel`,`squirrel`,3,8.7,[.65,.8],1.8),k(`stump`,`lantern`,`h-lantern`,[-.3,1.04,-.2],[.29,.29],.75,{sym:`round`}),A(`bunting`,`bunting`,`back`,8,4.25,[1.9,.5],.15),O(`scope`,`scope`,8.8,8.7,[.7,.7],2),O(`cushion-1`,`cushion`,7.5,5.7,[.65,.65],.48,{sym:`round`}),A(`birdhouse`,`birdhouse`,`left`,3.4,4,[.65,.8],1.15),O(`backpack`,`backpack`,9.1,4.7,[.65,.45],1.2),O(`seat-2`,`log-seat`,5.6,8.4,[.52,.52],.78,{sym:`round`}),k(`stump`,`mug`,`h-mug`,[.38,1.04,.3],[.25,.2],.4),O(`guitar`,`guitar`,3.1,3.3,[.55,.45],2.6),O(`apples`,`apples`,2.5,7,[.56,.56],.75,{sym:`round`}),O(`cushion-2`,`cushion`,8.8,6.6,[.65,.65],.48,{sym:`round`}),O(`shrooms`,`shrooms`,4.6,9.3,[.6,.55],1)],look:{wall:{kind:`clouds`,a:`#a8dcef`,b:`#e4f5ec`,bits:[`#ffffff`,`#b9dfa6`,`#93c883`,`#74b06c`],trim:`#b98557`},floor:{kind:`planks`,tones:[`#d9a06a`,`#cf955f`,`#e2ad78`,`#c98d58`],line:`#9a6440`},edge:`#9a6a48`,card:[`#b5e3d0`,`#74b59b`]},life:{mood:`dusk`,lights:[{host:`lantern`,at:[0,.9,0],color:`#ffc063`,power:20},{host:`teepee`,at:[.4,1,1],color:`#ffc27a`,power:8}],effects:[{kind:`sway`,sprites:[`branch`,`bunting`,`hammock`]},{kind:`lit`,sprites:[`h-lantern`],mode:`steady`},{kind:`breathe`,sprites:[`owl`,`squirrel`]},{kind:`fly`,what:`firefly`,n:14,colors:[`#ffe27a`,`#d8ff9a`]},{kind:`fly`,what:`butterfly`,n:2,colors:[`#ffb55c`,`#8fc7f2`]}]},kitten:{host:`teepee`,at:[.33,.08,.7],turn:.5}},re,oe,ae,ce,le],de=[{room:M,need:3},{room:ie,need:6},{room:N,need:10}],fe=[...ue,...de.map(e=>e.room)],pe=[{code:`en`,name:`English`,messages:{"menu.studio":`Studio`,"room.home":`My home`,"menu.cats":`Kittens`,"studio.free":`Free play`,"studio.note":`Decorate without scores. Each room saves separately.`,"studio.home":`Each completed room adds 3 more items to your home.`,"studio.adopt":`Move in`,"studio.cats":`Find kittens after completing rooms. Choose one to live in your home.`,"studio.preview":`Preview`,"studio.edit":`Edit`,"studio.night":`Switch to night`,"studio.day":`Switch to day`,"studio.tap":`Tap an item to bring it to life`,"studio.names":`Mocha,Peony,Plush,Miso,Acorn,Pixel,Merlin,Scout,Pearl,Cosmo,Toffee,Truffle,Cloud`,"room.coffee-shop":`Coffee shop`,"room.flower-shop":`Flower shop`,"room.bedroom":`Cozy bedroom`,"room.ramen-shop":`Ramen shop`,"room.treehouse":`Treehouse`,"room.gamer-room":`Gamer room`,"room.potion-shop":`Potion shop`,"room.night-train":`Night train`,"room.sea-palace":`Undersea palace`,"room.space-station":`Space station`,"room.cat-cafe":`Cat cafe`,"room.mushroom-house":`Mushroom house`,"room.cloud-castle":`Castle in the clouds`,"room.random":`Room {n}`,"hud.count":`{placed}/{all}`,"hud.music":`Music`,"hud.undo":`Undo`,"hud.silhouettes":`Shapes`,"hud.finished":`Finished look`,"hud.done":`Done`,"hud.doneNote":`Everything is in place. You can still move any item.`,"result.accuracy":`Accuracy {pct}%`,"result.perfect":`Accuracy 100%. Just like the picture.`,"result.stars":`Stars: {n} of 3`,"result.next":`Next room`,"result.gold":`Gold postcard`,"result.card":`Postcard`,"result.more":`Move some more`,"result.again":`Start over`,"tip.peel":`Pull a sticker up from the sheet`,"tip.turn":`Swipe the room to turn it`,"tip.move":`Hold an item to move it, tap it to turn it`,"tip.kitten":`A kitten is hiding here. Find it and tap it`,"tip.kittenFound":`You found the kitten! {n} of {all}`,"tip.secretOpen":`A secret room is open: {room}!`,"tip.secretKitten":`You found the secret kitten!`,"tip.randomKitten":`You found the kitten!`,"tip.kittenAgain":`The kitten is happy to see you`,"tip.rotate":`Turn it with the buttons or the ring`,"tip.rotateWall":`Turn it with the buttons`,"hud.menu":`Menu`,"zoom.in":`Zoom in`,"zoom.out":`Zoom out`,"rotate.left":`Turn left`,"rotate.right":`Turn right`,"menu.play":`Play`,"menu.continue":`Continue`,"menu.levels":`Levels`,"menu.random":`Random room`,"random.build":`Furnish this one`,"random.other":`Another room`,"random.about":`Size {w} × {d}, items: {n}`,"random.replaces":`The random room you started will be replaced`,"menu.settings":`Settings`,"menu.back":`Back`,"levels.level":`Level {n}`,"levels.kittens":`Kittens found: {n} of {all}`,"levels.locked":`Finish the previous level first`,"levels.secrets":`Secret rooms`,"levels.secret":`Secret room`,"levels.secretNeed":`Kittens found: {n} of {all}`,"levels.more":`New rooms will appear here`,"settings.music":`Music`,"settings.sounds":`Sounds`,"settings.shapes":`Shapes of items in the room`,"settings.haptics":`Vibration`,"settings.language":`Language`,"menu.noAds":`No ads`,"noAds.about":`The whole game is free and shows an ad now and then, after a finished room. One purchase removes the ads for good. No subscription.`,"noAds.buy":`Remove ads · {price}`,"noAds.wait":`The store does not answer yet. Check the internet and come back a little later.`,"noAds.restore":`Restore purchase`,"noAds.thanks":`Ads are removed. Thank you!`,"noAds.pending":`The purchase waits for approval. Ads go away as soon as it is confirmed.`,"noAds.failed":`The purchase did not go through. Try again a little later.`,"noAds.nothing":`No purchase found on this account.`,"legal.privacy":`Privacy policy`,"legal.terms":`Terms of use`,"legal.ads":`Ad privacy`,"stage.label":`Room and sticker sheet. Left and right arrows turn the room.`,"error.graphics":`Could not start 3D graphics. Reload the page or open it in another browser.`}},{code:`ru`,name:`Русский`,messages:{"menu.studio":`Мастерская`,"room.home":`Мой дом`,"menu.cats":`Котята`,"studio.free":`Свободный режим`,"studio.note":`Расставляй мебель без оценок. У каждой комнаты своё сохранение.`,"studio.home":`За каждую собранную комнату в доме появляются ещё 3 предмета.`,"studio.adopt":`Поселить дома`,"studio.cats":`Найди котёнка после сборки комнаты. Выбери одного для своего дома.`,"studio.preview":`Смотреть`,"studio.edit":`Изменить`,"studio.night":`Включить ночь`,"studio.day":`Включить день`,"studio.tap":`Коснись предмета, чтобы оживить его`,"studio.names":`Мокко,Пион,Плюша,Мисо,Жёлудь,Пиксель,Мерлин,Вагончик,Жемчужина,Космо,Ириска,Боровик,Облачко`,"room.coffee-shop":`Кофейня`,"room.flower-shop":`Цветочная лавка`,"room.bedroom":`Уютная спальня`,"room.ramen-shop":`Раменная`,"room.treehouse":`Домик на дереве`,"room.gamer-room":`Комната геймера`,"room.potion-shop":`Лавка зелий`,"room.night-train":`Ночной поезд`,"room.sea-palace":`Подводный дворец`,"room.space-station":`Космическая станция`,"room.cat-cafe":`Кошачье кафе`,"room.mushroom-house":`Домик внутри гриба`,"room.cloud-castle":`Замок на облаках`,"room.random":`Комната № {n}`,"hud.count":`{placed}/{all}`,"hud.music":`Музыка`,"hud.undo":`Отменить`,"hud.silhouettes":`Силуэты`,"hud.finished":`В сборе`,"hud.done":`Готово`,"hud.doneNote":`Все наклейки на местах. Любую ещё можно передвинуть.`,"result.accuracy":`Точность {pct} %`,"result.perfect":`Точность 100 %. Точь-в-точь как на образце.`,"result.stars":`Звёзд: {n} из 3`,"result.next":`Дальше`,"result.gold":`Золотая открытка`,"result.card":`Открытка`,"result.more":`Подвинуть ещё`,"result.again":`Начать заново`,"tip.peel":`Потяни наклейку с листа вверх`,"tip.turn":`Проведи по комнате, чтобы повернуть её`,"tip.move":`Удержи предмет — передвинуть, тапни — повернуть`,"tip.kitten":`Здесь прячется котёнок. Найди его и тапни`,"tip.kittenFound":`Котёнок нашёлся! {n} из {all}`,"tip.secretOpen":`Открылась комната «{room}»!`,"tip.secretKitten":`Секретный котёнок нашёлся!`,"tip.randomKitten":`Котёнок нашёлся!`,"tip.kittenAgain":`Котёнок тебе рад`,"tip.rotate":`Поворачивай кнопками или кольцом`,"tip.rotateWall":`Поворачивай кнопками`,"hud.menu":`Меню`,"zoom.in":`Приблизить`,"zoom.out":`Отдалить`,"rotate.left":`Повернуть влево`,"rotate.right":`Повернуть вправо`,"menu.play":`Играть`,"menu.continue":`Продолжить`,"menu.levels":`Уровни`,"menu.random":`Случайная комната`,"random.build":`Обставить`,"random.other":`Другая комната`,"random.about":`Размер {w} × {d}, предметов: {n}`,"random.replaces":`Начатая случайная комната заменится этой`,"menu.settings":`Настройки`,"menu.back":`Назад`,"levels.level":`Уровень {n}`,"levels.kittens":`Котята найдены: {n} из {all}`,"levels.locked":`Сначала собери предыдущий уровень`,"levels.secrets":`Секретные комнаты`,"levels.secret":`Секретная комната`,"levels.secretNeed":`Найдено котят: {n} из {all}`,"levels.more":`Новые комнаты появятся здесь`,"settings.music":`Музыка`,"settings.sounds":`Звуки`,"settings.shapes":`Силуэты предметов в комнате`,"settings.haptics":`Вибрация`,"settings.language":`Язык`,"menu.noAds":`Без рекламы`,"noAds.about":`Вся игра бесплатная, иногда после собранной комнаты в ней показывается реклама. Одна покупка убирает рекламу навсегда. Подписки нет.`,"noAds.buy":`Убрать рекламу · {price}`,"noAds.wait":`Магазин пока не отвечает. Проверь интернет и загляни сюда чуть позже.`,"noAds.restore":`Восстановить покупку`,"noAds.thanks":`Рекламы больше нет. Спасибо!`,"noAds.pending":`Покупка ждёт подтверждения. Реклама исчезнет, как только его дадут.`,"noAds.failed":`Покупка не прошла. Попробуй чуть позже.`,"noAds.nothing":`На этом аккаунте покупки нет.`,"legal.privacy":`Политика конфиденциальности`,"legal.terms":`Условия использования`,"legal.ads":`Настройки рекламы`,"stage.label":`Комната и лист наклеек. Стрелки влево и вправо поворачивают комнату.`,"error.graphics":`Не получилось запустить 3D-графику. Обнови страницу или открой её в другом браузере.`}}],me=pe[0];function he(...e){let t=e=>e?.toLowerCase().split(/[-_]/)[0];return me=e.map(e=>pe.find(n=>n.code===t(e))).find(Boolean)??pe[0],me.code}var P=(e,t={})=>me.messages[e].replace(/\{(\w+)\}/g,(e,n)=>String(t[n]??``)),F={room:(e,t)=>`roombox.room.${e}.v${t}`,settings:`roombox.settings`,lang:`roombox.lang`,best:`roombox.best`,last:`roombox.last`,kittens:`roombox.kittens`,random:`roombox.random`,ads:`roombox.ads`};function ge(e){let t={silhouettes:!0,music:!0,musicVolume:1,soundVolume:1,haptics:!0};try{let n=JSON.parse(e.get(F.settings)??`{}`);for(let e of[`silhouettes`,`music`,`haptics`])typeof n?.[e]==`boolean`&&(t[e]=n[e]);for(let e of[`musicVolume`,`soundVolume`])typeof n?.[e]==`number`&&n[e]>=0&&n[e]<=1&&(t[e]=n[e])}catch{}return t}function _e(e){let t=e=>typeof e==`number`&&e>=0&&Number.isFinite(e)?e:0;try{let n=JSON.parse(e.get(F.ads)??`{}`);return{rooms:t(n?.rooms),last:t(n?.last)}}catch{return{rooms:0,last:0}}}function ve(e,t=Date.now()){let n=_e(e);return n.rooms++,e.set(F.ads,JSON.stringify(n)),n.rooms>v.freeRooms&&(!n.last||t<n.last||t-n.last>=v.gap*1e3)}function ye(e,t=Date.now()){e.set(F.ads,JSON.stringify({..._e(e),last:t}))}var be=e=>[e.size,e.depth??e.size],xe=(e,t,n)=>t>n?(t+n)/2:Math.max(t,Math.min(n,e)),Se=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),I=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],Ce=(e,t)=>[e.o[0]+e.d[0]*t,e.o[1]+e.d[1]*t,e.o[2]+e.d[2]*t],we=(e,t,n)=>{let r=(n-e.o[t])/e.d[t];return Number.isFinite(r)&&r>0?Ce(e,r):null},Te=e=>({left:e[0]>.2,back:e[2]>.2}),L=(e,t)=>t?[e[0]*Math.cos(t)+e[2]*Math.sin(t),e[1],e[2]*Math.cos(t)-e[0]*Math.sin(t)]:e,Ee=e=>e-Math.PI*2*Math.round(e/(Math.PI*2)),R=Math.PI/180,z=(e,t)=>{let n=e.p,r=e.rot,i=e.parent;for(let e=0;i&&e<32;e++){let e=t.find(e=>e.id===i);if(!e)break;n=I(e.p,L(n,e.rot)),r+=e.rot,i=e.parent}return{p:n,rot:r}},De=(e,t)=>z(e,t).p,Oe=(e,t)=>{let n=Math.abs(Math.cos(t)),r=Math.abs(Math.sin(t));return[e[0]*n+e[1]*r,e[0]*r+e[1]*n]};function ke(e,t){if(e.sym===`round`)return 0;let n=Math.PI*2/(e.sym??1);return Math.abs(t-n*Math.round(t/n))/R}var Ae=e=>{let t=Math.PI/4*Math.round(e/(Math.PI/4));return Math.abs(e-t)/R<=b.notch?t:e},je=(e,t,n=15)=>{let r=e/(n*R);return Ee(n*R*(t>0?Math.floor(r+1+1e-6):Math.ceil(r-1-1e-6)))};function Me(e,t,n){if(n.parent)return n;let[r,i]=Oe(t.half,n.rot),[a,o]=be(e);if(n.wall){let t=[...n.p],s=n.wall===`left`?2:0;return t[s]=xe(t[s],r,(s?o:a)-r),t[1]=xe(t[1],i,e.height-i),{...n,p:t}}return{...n,p:[xe(n.p[0],r,a-r),n.p[1],xe(n.p[2],i,o-i)]}}function Ne(e,t,n,r){if(e.creative)return null;let i=null,a=b.magnet;for(let o of e.stickers){if(o.sprite!==t.sprite||(o.parent??null)!==n.parent||(o.wall??null)!==n.wall)continue;let s=r.some(r=>r.parent===n.parent&&r.wall===n.wall&&e.stickers.find(e=>e.id===r.id).sprite===t.sprite&&Se(r.p,o.target)<b.exact),c=Se(n.p,o.target);!s&&c<a&&(a=c,i=o)}if(!i)return null;let o=Math.PI*2/(typeof t.sym==`number`?t.sym:1),s=ke(t,n.rot),c=t.sym!==`round`&&s<=b.magnetAngle?o*Math.round(n.rot/o):n.rot;return{...n,p:[...i.target],rot:c}}function Pe(e,t){let n=[],r=[e];for(let e=0;e<r.length;e++)for(let i of t)i.parent===r[e]&&!r.includes(i.id)&&(r.push(i.id),n.push(i));return n}function Fe(e,t,n,r){let i=n;for(let n=0;n<16;n++){let n=null,a=-1;for(let o of r){let r=e.stickers.find(e=>e.id===o.id);if(!r?.top||r.flat||o.wall||o.parent!==i.parent||r.top.h<=a)continue;let s=b.overlap,c=Oe(r.half,o.rot),l=Oe(t.half,i.rot);Math.abs(o.p[0]-i.p[0])<(c[0]+l[0])*s&&Math.abs(o.p[2]-i.p[2])<(c[1]+l[1])*s&&(n=o,a=r.top.h)}if(!n)break;let o=L([i.p[0]-n.p[0],0,i.p[2]-n.p[2]],-n.rot);i={p:[o[0],a,o[2]],rot:Ee(i.rot-n.rot),wall:null,parent:n.id}}return i}function Ie(e,t){let n=[];for(let r of t.filter(e=>e.wall).sort((e,t)=>e.seq-t.seq)){let t=r.wall===`left`?0:2,i=2-t,a=Oe(e.stickers.find(e=>e.id===r.id).half,r.rot),o=0;for(let s of n){let n=e.stickers.find(e=>e.id===s.id),c=Oe(n.half,s.rot);s.wall===r.wall&&Math.abs(s.p[i]-r.p[i])<a[0]+c[0]&&Math.abs(s.p[1]-r.p[1])<a[1]+c[1]&&(o=Math.max(o,s.p[t]+(n.depth??.2)))}r.p=[...r.p],r.p[t]=o,n.push(r)}}function Le(e,t,n){let r=Te(t.o),[i,a]=be(e),o=e.height,s=null;for(let e of[`left`,`back`]){if(!r[e])continue;let c=we(t,e===`left`?0:2,0);if(!c)continue;let l=e===`left`?c[2]:c[0],u=Math.max(0,-l,l-(e===`left`?a:i),-c[1],c[1]-o);u<=n&&(!s||u<s.over)&&(s={p:c,wall:e,over:u})}return s}function Re(e,t,n,r,i){if(e.creative||!b.magnet)return null;for(let a of e.stickers){if(a.sprite!==t.sprite)continue;let o=Be(a,r),s=o&&we(n,1,o.p[1]);if(!o||!s||Se(s,o.p)>b.aim)continue;let c=Ne(e,t,{p:[...a.target],rot:Ee(i-o.rot),wall:null,parent:a.parent??null},r);if(c&&Se(c.p,a.target)<b.exact)return c}return null}function ze(e,t,n,r,i=0){let[a,o]=be(e);if(t.surface===`wall`){let a=Le(e,n,b.edge);if(!a)return null;let o=Me(e,t,{p:a.wall===`left`?[0,a.p[1],a.p[2]]:[a.p[0],a.p[1],0],rot:i,wall:a.wall,parent:null});return Ne(e,t,o,r)??o}let s=Re(e,t,n,r,i);if(s)return s;if(!t.flat){let a=null;for(let o of r){let s=e.stickers.find(e=>e.id===o.id)?.top,c=z(o,r),l=s&&!o.wall&&we(n,1,c.p[1]+s.h);if(!s||!l)continue;let u=L([l[0]-c.p[0],0,l[2]-c.p[2]],-c.rot),d=Ee(i-c.rot),[f,p]=Oe(t.half,d),[m,h]=s.at??[0,0],g=u[0]-m,_=u[2]-h,[v,y]=s.half,x=t.surface===`top`?b.topPad:0;if(Math.abs(g)>v+x||Math.abs(_)>y+x)continue;let S=Se(n.o,l);(!a||S<a.far)&&(a={far:S,s:{p:[m+xe(g,f-v,v-f),s.h,h+xe(_,p-y,y-p)],rot:d,wall:null,parent:o.id}})}if(a)return Ne(e,t,a.s,r)??Fe(e,t,a.s,r)}let c=we(n,1,0),l=c?Math.max(0,-c[0],c[0]-a,-c[2],c[2]-o):1/0,u=l>0?Le(e,n,0):null,d=u?u.p:l<=b.edge?c:null;if(!d)return null;let f=Me(e,t,{p:[d[0],0,d[2]],rot:i,wall:null,parent:null});return Ne(e,t,f,r)??(t.flat?f:Fe(e,t,f,r))}function Be(e,t){if(!e.parent)return{p:e.target,rot:0};let n=t.find(t=>t.id===e.parent);return n?z({p:e.target,rot:0,wall:null,parent:n.id},t):null}var Ve=(e,t)=>Be(e,t)?.p??null,He=(e,t,n)=>e<=t?1:Math.max(0,1-(e-t)/(n-t)),Ue=(e,t=0)=>100*He(e,b.exact,b.zero)*He(t,b.exactAngle,b.zeroAngle),We=e=>e.length<2?[e]:e.flatMap((t,n)=>We([...e.slice(0,n),...e.slice(n+1)]).map(e=>[t,...e]));function Ge(e,t){let n={},r=new Map;for(let t of e.stickers)r.set(t.sprite,[...r.get(t.sprite)??[],t]);for(let e of r.values()){let r=(e,n)=>{let r=t.find(t=>t.id===e.id);return!r||r.parent!==(n.parent??null)||r.wall!==(n.wall??null)?0:Ue(Se(r.p,n.target),ke(e,r.rot))},i=-1,a=e;for(let t of We(e)){let n=t.reduce((t,n,i)=>t+r(e[i],n),0);n>i&&(i=n,a=t)}e.forEach((e,t)=>n[e.id]=r(e,a[t]))}let i=Object.values(n);return{total:Math.round(i.reduce((e,t)=>e+t,0)/i.length),each:n}}var Ke=e=>e>=90?3:e>=75?2:1;function qe(e){let t={};try{for(let[n,r]of Object.entries(JSON.parse(e.get(F.best)??`{}`)??{}))typeof r==`number`&&r>=0&&r<=100&&(t[n]=r)}catch{}return t}function Je(e,t,n){let r=qe(e);r[t]=Math.max(r[t]??0,n),e.set(F.best,JSON.stringify(r))}var Ye=(e,t)=>t in e?Ke(e[t]):0,Xe=(e,t,n)=>t===0||e[t-1].id in n;function Ze(e){try{let t=JSON.parse(e.get(F.kittens)??`[]`);return Array.isArray(t)?[...new Set(t.filter(e=>typeof e==`string`))]:[]}catch{return[]}}function Qe(e,t){let n=Ze(e);return!n.includes(t)&&(e.set(F.kittens,JSON.stringify([...n,t])),!0)}var $e=(e,t)=>e.filter(e=>t.includes(e.id)).length,et=`random`,tt=e=>()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};function nt(e,t){let[n]=be(e),[r,i]=t.half,a=t.target[0]-r,o=t.target[2]-i,s=n-t.target[0]-r,c=.5;return a<c&&o<c?r<i*.85?{side:`left`,gap:a}:i<r*.85?{side:`back`,gap:o}:{side:`corner`,gap:Math.max(a,o)}:a<c?{side:`left`,gap:a}:o<c?{side:`back`,gap:o}:s<.35&&i>1.2?{side:`right`,gap:s}:{side:`free`,gap:0}}function rt(e){let t=new Map;for(let n of e.stickers){if(n.parent)continue;let r=e.stickers.filter(e=>e.parent===n.id),i=t.get(n.sprite);(!i||r.length>i.kids.length)&&t.set(n.sprite,{def:n,kids:r,world:e.id,copies:e.stickers.filter(e=>e.sprite===n.sprite).length,...n.wall?{side:`free`,gap:0}:nt(e,n)})}return[...t.values()]}var it=class{w;d;h;rnd;pools;most;stickers=[];n=0;constructor(e,t,n,r,i,a){this.w=e,this.d=t,this.h=n,this.rnd=r,this.pools=i,this.most=a}get left(){return this.most-this.stickers.length}count(e){return this.stickers.filter(t=>t.sprite===e).length}pick(e){return e[Math.floor(this.rnd()*e.length)]}between(e,t){return e+(t-e)*this.rnd()}clear(e,t,n,r){let[i,a]=e.half;if(t<i||t>this.w-i||n<a||n>this.d-a)return!1;let o=(e.top?.h??0)+.3;for(let e of this.stickers){if(e.flat||e.parent)continue;if(e.wall){if(this.hides(e,t,n,i,a,o))return!1;continue}let s=e===r?-.3:.12;if(Math.abs(e.target[0]-t)<e.half[0]+i+s&&Math.abs(e.target[2]-n)<e.half[1]+a+s)return!1}return!0}hides(e,t,n,r,i,a){let o=e.wall===`left`,s=o?t-r:n-i,c=o?n-e.target[2]:t-e.target[0];return s<1.4&&a>e.target[1]-e.half[1]+.3&&Math.abs(c)<e.half[0]+(o?i:r)-.15}add(e,t,n={}){let r={...e,id:`${e.sprite}-${++this.n}`,target:t.map(e=>Math.round(e*100)/100),...n};return this.stickers.push(r),r}dress(e,t){for(let n of e.kids){if(this.left<=0)return;if(this.rnd()<.15)continue;let r=C.has(e.def.sprite)&&this.rnd()<.4?this.pick(this.pools.small.filter(e=>e.half[0]<=n.half[0]&&e.half[1]<=n.half[1]&&e.half[0]>n.half[0]*.5&&this.count(e.sprite)<3)):null;this.add(r??n,n.target,{parent:t.id})}}floor(e,t=!1){let{def:n}=e,[r,i]=n.half,a=n.top?.h??1,o=e.side===`corner`?this.rnd()<.5?`left`:`back`:e.side;if(this.left<=0||r*2>this.w*.8||i*2>this.d*.8||a>this.h-.5)return null;let s=(T[n.sprite]??[]).filter(e=>!this.count(e)||w.has(e)).flatMap(t=>at(e.world,n,t)),c=w.has(n.sprite),l=this.stickers.filter(e=>C.has(e.sprite)&&!e.parent),u=null,d=1/0;for(let f=0;f<70;f++){let f=this.between(r,this.w-r),p=this.between(i,this.d-i);if(o===`left`&&(f=r+e.gap),o===`right`&&(f=this.w-r-e.gap),o===`back`&&(p=i+e.gap),!this.clear(n,f,p))continue;let m=s[0];if(m&&!this.clear(m.def,f+m.x,p+m.z))continue;let h=this.rnd()*2+(a>1.8?(f/this.w+p/this.d)*a:0);t?h=Math.hypot(f-this.w*.56,p-this.d*.56)+this.rnd():c&&l.length&&(h=Math.min(...l.map(e=>Math.max(Math.abs(f-e.target[0])-e.half[0]-r,Math.abs(p-e.target[2])-e.half[1]-i)))+this.rnd()*.5),h<d&&(d=h,u=[f,p])}if(!u)return null;let f=this.add(n,[u[0],0,u[1]]);this.dress(e,f);for(let e of s)this.left>0&&this.clear(e.def,u[0]+e.x,u[1]+e.z,f)&&this.add(e.def,[u[0]+e.x,0,u[1]+e.z]);return f}hang(e){let{def:t}=e,[n,r]=t.half,i=t.target[1];if(this.left<=0)return null;for(let e=0;e<60;e++){let e=this.rnd()<this.w/(this.w+this.d)?`back`:`left`,a=e===`back`?this.w:this.d;if(n*2>a*.9||r*2>this.h-.2)continue;let o=i-r<.7?i:i+r>6?this.h-(7-i):Math.max(r+.4,Math.min(this.h-r-.15,i+this.between(-.5,.5)));if(o<r||o>this.h-r)continue;let s=this.between(n+.1,a-n-.1),c={...t,wall:e,target:e===`left`?[0,o,s]:[s,o,0]};if(!this.stickers.some(t=>{if(t.parent||t.flat)return!1;if(!t.wall)return this.hides(c,t.target[0],t.target[2],t.half[0],t.half[1],(t.top?.h??0)+.3);let i=t.wall===`left`?t.target[2]:t.target[0];return t.wall===e&&Math.abs(i-s)<t.half[0]+n+.12&&Math.abs(t.target[1]-o)<t.half[1]+r+.12}))return this.add(t,c.target,{wall:e})}return null}rug(e,t){let[n,r]=e.def.half;if(this.left<=0||n*2>this.w-.6||r*2>this.d-.6)return;let[i,,a]=t?.target??[this.w*.55,0,this.d*.55];this.add(e.def,[Math.max(n,Math.min(this.w-n,i)),0,Math.max(r,Math.min(this.d-r,a))])}draw(e){let t=this.rnd()<x.guests?[this.pools.guests,this.pools.base]:[this.pools.base,this.pools.guests];for(let n of t){let t=n.filter(t=>e(t)&&this.count(t.def.sprite)<(w.has(t.def.sprite)?4:Math.min(3,t.copies))),r=t.filter(e=>!this.count(e.def.sprite)),i=this.pick(r.length?r:t);if(i)return i}}},at=(e,t,n)=>fe.find(t=>t.id===e).stickers.filter(e=>e.sprite===n).map(e=>({def:e,x:e.target[0]-t.target[0],z:e.target[2]-t.target[2]})),ot=(e,t)=>{let[n,r]=be(e),i=[n/2+17,18,r/2+17],a=t.map((e,t)=>e-i[t]),o=Math.hypot(...a);return{o:i,d:a.map(e=>e/o)}};function st(e){let t=[],n=[];for(let r of[...e.stickers].sort((e,t)=>Number(!!e.parent)-Number(!!t.parent))){let i=Ve(r,t),a=i&&ze(e,r,ot(e,i),t);(!a||a.parent!==(r.parent??null)||a.wall!==(r.wall??null)||a.p.some((e,t)=>Math.abs(e-r.target[t])>.01))&&n.push(r.id),t.push({id:r.id,p:[...r.target],rot:0,wall:r.wall??null,parent:r.parent??null,seq:t.length})}return n}function ct(e,t,n,r,i){let a=new Set(n.map(e=>e.sprite)),o=[],s=[],c=new Set,l=(e,t)=>e.stickers.find(e=>e.id===t).sprite;for(let u of t){let t=u.stickers.filter(e=>!c.has(e.sprite)).map(e=>e.sprite);for(let s of u.life.effects)if(s.kind===`fly`)u===e&&o.push({...s,n:Math.max(1,Math.round(s.n*r*i/100))});else if(`sprites`in s){let e=s.sprites.filter(e=>a.has(e)&&t.includes(e));e.length&&o.push({...s,sprites:e})}else{let e=l(u,s.host);if(t.includes(e))for(let t of n)t.sprite===e&&!o.some(e=>`host`in e&&e.host===t.id&&e.kind===s.kind)&&o.filter(e=>`host`in e).length<8&&o.push({...s,host:t.id})}for(let e of u.life.lights){let r=l(u,e.host),i=t.includes(r)&&n.find(e=>e.sprite===r&&!s.some(t=>t.host===e.id));i&&s.length<3&&s.push({...e,host:i.id})}u.stickers.forEach(e=>c.add(e.sprite))}if(!s.length&&e.life.mood!==`day`){let e=n.filter(e=>e.surface===`floor`&&!e.flat).sort((e,t)=>Math.hypot(e.target[0]-r/2,e.target[2]-i/2)-Math.hypot(t.target[0]-r/2,t.target[2]-i/2))[0];e&&s.push({host:e.id,at:[0,3.2,0],color:`#ffd09a`,power:20})}return{mood:e.life.mood,lights:s,effects:o}}function lt(e,t,n){let r=(e,t)=>e+Math.floor(n()*((t-e)*2+1))/2,i=e=>e[Math.floor(n()*e.length)],a=i(t),o=t.filter(e=>S[a.id]?.includes(e.id)),s=o.length?i(o):null,c=o.filter(e=>e!==s),l=[s,c.length?i(c):null].filter(e=>e!==null),u=r(x.side[0],x.side[1]),d=r(x.side[0],x.side[1]),f=r(x.height[0],x.height[1]),p=Math.round(Math.max(x.items[0],Math.min(x.items[1],u*d*x.density+3+n()*4))),m=rt(a),h=l.flatMap(rt),g=[...m,...h],_=e=>!e.def.flat&&!E.has(e.def.sprite),v=new it(u,d,f,n,{base:m.filter(_),guests:h.filter(_),rugs:g.filter(e=>e.def.flat),small:g.filter(e=>C.has(e.def.sprite)).flatMap(e=>e.kids)},p),y=e=>e.def.half[0]*2<u*.55&&e.def.half[1]*2<d*.55,b=v.draw(e=>!e.def.wall&&e.side===`free`&&C.has(e.def.sprite)&&y(e)),w=b?v.floor(b,!0):null,D=v.pick(g.filter(e=>e.def.flat&&e.def.half[0]*2<u-1&&e.def.half[1]*2<d-1));D&&n()<.85&&v.rug(D,w);let O=a.stickers.find(e=>e.id===a.kitten.host),k=O&&m.find(e=>e.def.sprite===O.sprite);if(k&&!v.count(k.def.sprite)){let e=E.has(k.def.sprite)&&m.find(e=>T[e.def.sprite]?.includes(k.def.sprite));e?v.floor(e):k.def.wall?v.hang(k):v.floor(k)}let A=Math.round((u+d)/4.5),j=Math.round((u+d)/3.6);for(let e=0,t=0;e<A*3&&t<A;e++){let e=v.draw(e=>!e.def.wall&&e.side!==`free`);e&&v.floor(e)&&t++}for(let e=0,t=0;e<j*3&&t<j;e++){let e=v.draw(e=>!!e.def.wall);e&&v.hang(e)&&t++}for(let e=0;e<90&&v.left>0;e++){let e=n()<.15,t=v.draw(t=>!!t.def.wall===e);t&&(e?v.hang(t):v.floor(t))}let ee=v.stickers.map(e=>({s:e,k:n()})).sort((e,t)=>e.k-t.k).map(e=>e.s),M=ee.filter(e=>!e.parent);for(let e of ee)if(e.parent){let t=M.findIndex(t=>t.id===e.parent);M.splice(t+1+Math.floor(n()*(M.length-t)),0,e)}let N={id:et,version:1,size:u,depth:d,height:f,seed:e,stickers:M,look:a.look,life:{mood:a.life.mood,lights:[],effects:[]},kitten:{host:null,at:[0,0,0],turn:.8,dress:a.id}};for(let e=st(N);e.length;e=st(N))N.stickers=N.stickers.filter(t=>!e.includes(t.id)&&!(t.parent&&e.includes(t.parent)));N.life=ct(a,[a,...l],N.stickers,u,d);let te=O&&N.stickers.find(e=>e.sprite===O.sprite&&!N.stickers.some(t=>t.parent===e.id&&Math.hypot(t.target[0]-a.kitten.at[0],t.target[2]-a.kitten.at[2])<.5));if(te)N.kitten={...a.kitten,host:te.id,dress:a.id};else if(a.kitten.float)N.kitten={...a.kitten,at:[u*.7,3.6,d*.5],dress:a.id};else{let e=new it(u,d,f,n,{base:[],guests:[],small:[],rugs:[]},0);e.stickers.push(...N.stickers);let t={id:`kitten`,sprite:`kitten`,surface:`floor`,target:[0,0,0],half:[.45,.45],top:{h:1,half:[.1,.1]}},r=null;for(let i=0;i<200;i++){let i=.6+n()*(u-1.2),a=.6+n()*(d-1.2);e.clear(t,i,a)&&(!r||i+a>r[0]+r[2])&&(r=[i,0,a])}r?N.kitten.at=r:N.stickers=[]}return N}function ut(e,t=fe){let n=tt(e),r=null;for(let i=0;i<12;i++){let i=lt(e,t,n),[a,o]=be(i),s=Math.max(x.items[0],a*o*x.density*.9);if((!r||i.stickers.length>r.stickers.length)&&(r=i),i.stickers.length>=s&&i.stickers.some(e=>e.wall))return i}return r}var dt=(e,t)=>e.set(F.random,JSON.stringify(t));function ft(e){try{let t=JSON.parse(e.get(F.random)??`null`);if(!t||t.id!==`random`)return null;let n=new Set(fe.flatMap(e=>e.stickers.map(e=>e.sprite))),r=new Set(t.stickers.map(e=>e.id)),i=(...e)=>e.every(e=>Number.isFinite(e));return i(t.size,t.depth,t.height,t.seed)&&t.stickers.length>0&&r.size===t.stickers.length&&t.stickers.every(e=>n.has(e.sprite)&&i(...e.target,...e.half)&&e.target.length===3&&(!e.parent||r.has(e.parent)))&&t.look.wall.kind&&t.look.floor.tones.length&&t.look.card.length===2&&Array.isArray(t.life.effects)&&Array.isArray(t.life.lights)&&i(...t.kitten.at)&&fe.some(e=>e.id===t.kitten.dress)?t:null}catch{return null}}var pt=class{room;placed=[];past=[];seq=0;constructor(e){this.room=e}get full(){return this.placed.length===this.room.stickers.length}get canUndo(){return this.past.length>0}def(e){return this.room.stickers.find(t=>t.id===e)}find(e){return this.placed.find(t=>t.id===e)}snapshot(){return this.placed.map(e=>({...e}))}remember(e){this.past.push(e),this.past.length>60&&this.past.shift()}put(e,t){let n=this.find(e);n?Object.assign(n,t,{seq:++this.seq}):this.placed.push({id:e,...t,seq:++this.seq}),t.wall&&Ie(this.room,this.placed)}rotate(e,t){let n=this.find(e);n&&(Object.assign(n,Me(this.room,this.def(e),{...n,rot:t})),n.wall&&Ie(this.room,this.placed))}remove(e){let t=new Set([e,...Pe(e,this.placed).map(e=>e.id)]);this.placed=this.placed.filter(e=>!t.has(e.id)),Ie(this.room,this.placed)}undo(){let e=this.past.pop();return e&&(this.placed=e),!!e}reset(){this.placed=[],this.past=[]}score(){return Ge(this.room,this.placed)}save(){return JSON.stringify(this.placed)}load(e){this.reset();let t;try{t=JSON.parse(e??`[]`)}catch{return}if(!Array.isArray(t))return;let n=e=>e&&this.def(e.id)&&Array.isArray(e.p)&&e.p.length===3&&e.p.every(Number.isFinite),r=new Set;for(let e of t)n(e)&&!r.has(e.id)&&(r.add(e.id),this.placed.push({id:e.id,p:e.p,rot:Number.isFinite(e.rot)?e.rot:0,wall:e.wall??null,parent:e.parent??null,seq:Number(e.seq)||0}));let i=e=>{let t=e;for(let e=0;e<32;e++){if(!t.parent)return!0;if(t=this.find(t.parent),!t)return!1}return!1};this.placed=this.placed.filter(i),this.seq=Math.max(0,...this.placed.map(e=>e.seq))}};function mt(e){return{...e,creative:!0,id:`free-`+e.id,kitten:{...e.kitten,dress:e.id}}}function ht(e,t){let n=ue[2],r=n.stickers.slice();for(let t of fe){if(!(t.id in e))continue;let n=t.stickers.filter(e=>!e.parent&&!e.flat).slice(0,3);for(let e of n)r.push({...e,id:t.id+`-`+e.id})}return{...n,id:`home`,version:1,creative:!0,stickers:r,kitten:{host:t?null:`absent`,dress:t??n.id,at:[7,0,8],turn:.7}}}var gt=new URL(`spa-CPYG8C1r.mp3`,import.meta.url).href,_t=.5,vt=[587.33,659.25,739.99,880,987.77,1174.66],yt=class{ctx=null;fx;bed;on=!0;vol={music:1,fx:1};wake(){try{if(!this.ctx){let e=this.ctx=new AudioContext;this.fx=e.createGain(),this.fx.gain.value=.5*this.vol.fx,this.fx.connect(e.destination),this.bed=e.createGain(),this.bed.gain.value=0,this.bed.connect(e.destination),this.load(e),this.music(this.on)}this.ctx.state!==`running`&&this.ctx.resume()}catch{this.ctx=null}}async load(e){try{let t=await e.decodeAudioData(await(await fetch(gt)).arrayBuffer()),n=e.createBufferSource();n.buffer=t,n.loop=!0,n.loopStart=_t,n.loopEnd=90.5,n.connect(this.bed),n.start(0,_t)}catch(e){console.warn(`music is off:`,e)}}pause(){this.ctx?.suspend()}resume(){this.ctx?.resume()}volume(e,t){this.vol={music:e,fx:t},this.ctx&&this.fx.gain.setTargetAtTime(.5*t,this.ctx.currentTime,.05),this.music(this.on)}music(e){this.on=e,this.ctx&&this.bed.gain.setTargetAtTime(e?.8*this.vol.music:0,this.ctx.currentTime,e?1.2:.25)}tone(e,t,n,r,i=.03){let a=this.ctx;if(!a)return;let o=a.createOscillator(),s=a.createGain(),c=a.currentTime+t;o.frequency.value=e,s.gain.setValueAtTime(0,c),s.gain.linearRampToValueAtTime(r,c+i),s.gain.exponentialRampToValueAtTime(1e-4,c+n),o.connect(s).connect(this.fx),o.start(c),o.stop(c+n+.05)}paper(e,t,n){let r=this.ctx;if(!r)return;let i=Math.floor(r.sampleRate*e),a=r.createBuffer(1,i,r.sampleRate),o=a.getChannelData(0);for(let e=0;e<i;e++)o[e]=(Math.random()*2-1)*Math.sin(Math.PI*e/i)**2;let s=r.createBufferSource(),c=r.createBiquadFilter(),l=r.createGain();s.buffer=a,c.type=`bandpass`,c.frequency.value=t,l.gain.value=n,s.connect(c).connect(l).connect(this.fx),s.start()}rustle(){this.paper(.12,3400,.09)}snap(){this.paper(.09,2600,.16)}land(e){this.tone(vt[e%6],0,1.8,.13),this.tone(vt[e%6]*2,0,.9,.025)}purr(){for(let e=0;e<12;e++)this.tone(98+e%2*8,e*.075,.12,.1,.03);this.tone(880,.1,1.2,.07,.05),this.tone(1174.66,.28,1.6,.07,.05)}done(){[587.33,739.99,880,1174.66].forEach((e,t)=>this.tone(e,t*.16,3,.12,.05))}},bt=1e3,xt=1001,St=1002,Ct=1003,wt=1004,Tt=1005,Et=1006,Dt=1007,Ot=1008,kt=1009,At=1010,jt=1011,Mt=1012,Nt=1013,Pt=1014,Ft=1015,It=1016,Lt=1017,Rt=1018,zt=1020,Bt=35902,Vt=35899,Ht=1021,Ut=1022,Wt=1023,Gt=1026,Kt=1027,qt=1028,Jt=1029,Yt=1030,Xt=1031,Zt=1033,Qt=33776,$t=33777,en=33778,tn=33779,nn=35840,rn=35841,an=35842,on=35843,sn=36196,cn=37492,ln=37496,un=37488,dn=37489,fn=37490,pn=37491,mn=37808,hn=37809,gn=37810,_n=37811,vn=37812,yn=37813,bn=37814,xn=37815,Sn=37816,Cn=37817,wn=37818,Tn=37819,En=37820,Dn=37821,On=36492,kn=36494,An=36495,jn=36283,Mn=36284,Nn=36285,Pn=36286,Fn=2300,In=2301,Ln=2302,Rn=2303,zn=2400,Bn=2401,Vn=2402,Hn=3200,Un=`srgb`,Wn=`srgb-linear`,Gn=`linear`,Kn=`srgb`,qn=7680,Jn=7681,Yn=35044,Xn=2e3;function Zn(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Qn(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function $n(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function er(){let e=$n(`canvas`);return e.style.display=`block`,e}var tr={};function nr(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function rr(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=rr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=rr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ir(...e){let t=e.join(` `);t in tr||(tr[t]=!0,B(...e))}function ar(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var or={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},sr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},cr=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),lr=Math.PI/180,ur=180/Math.PI;function dr(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(cr[e&255]+cr[e>>8&255]+cr[e>>16&255]+cr[e>>24&255]+`-`+cr[t&255]+cr[t>>8&255]+`-`+cr[t>>16&15|64]+cr[t>>24&255]+`-`+cr[n&63|128]+cr[n>>8&255]+`-`+cr[n>>16&255]+cr[n>>24&255]+cr[r&255]+cr[r>>8&255]+cr[r>>16&255]+cr[r>>24&255]).toLowerCase()}function fr(e,t,n){return Math.max(t,Math.min(n,e))}function pr(e,t){return(e%t+t)%t}function mr(e,t,n){return(1-n)*e+n*t}function hr(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function gr(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _r(e,t){if(t.constructor===Float32Array)return e;let n=gr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function vr(e,t){if(t.constructor===Float32Array)return e;let n=gr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var H=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=fr(this.x,e.x,t.x),this.y=fr(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=fr(this.x,e,t),this.y=fr(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(fr(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yr=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(fr(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=fr(this.x,e.x,t.x),this.y=fr(this.y,e.y,t.y),this.z=fr(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=fr(this.x,e,t),this.y=fr(this.y,e,t),this.z=fr(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return br.copy(this).projectOnVector(e),this.sub(br)}reflect(e){return this.sub(br.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(fr(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},br=new U,xr=new yr,W=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ir(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Sr.makeScale(e,t)),this}rotate(e){return ir(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Sr.makeRotation(-e)),this}translate(e,t){return ir(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Sr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sr=new W,Cr=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wr=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tr(){let e={enabled:!0,workingColorSpace:Wn,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Dr(e.r),e.g=Dr(e.g),e.b=Dr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Or(e.r),e.g=Or(e.g),e.b=Or(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Gn:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Wn]:{primaries:t,whitePoint:r,transfer:Gn,toXYZ:Cr,fromXYZ:wr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Un},outputColorSpaceConfig:{drawingBufferColorSpace:Un}},[Un]:{primaries:t,whitePoint:r,transfer:Kn,toXYZ:Cr,fromXYZ:wr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Un}}}),e}var Er=Tr();function Dr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Or(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var kr,Ar=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{kr===void 0&&(kr=$n(`canvas`)),kr.width=e.width,kr.height=e.height;let t=kr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=kr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=$n(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Dr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Dr(t[e]/255)*255):t[e]=Dr(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},jr=0,Mr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jr++}),this.uuid=dr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Nr(r[t].image)):e.push(Nr(r[t]))}else e=Nr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Nr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Ar.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var Pr=0,Fr=new U,Ir=class e extends sr{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=xt,i=xt,a=Et,o=Ot,s=Wt,c=kt,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pr++}),this.uuid=dr(),this.name=``,this.source=new Mr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fr).x}get height(){return this.source.getSize(Fr).y}get depth(){return this.source.getSize(Fr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bt:e.x-=Math.floor(e.x);break;case xt:e.x=e.x<0?0:1;break;case St:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case bt:e.y-=Math.floor(e.y);break;case xt:e.y=e.y<0?0:1;break;case St:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ir.DEFAULT_IMAGE=null,Ir.DEFAULT_MAPPING=300,Ir.DEFAULT_ANISOTROPY=1;var Lr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=fr(this.x,e.x,t.x),this.y=fr(this.y,e.y,t.y),this.z=fr(this.z,e.z,t.z),this.w=fr(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=fr(this.x,e,t),this.y=fr(this.y,e,t),this.z=fr(this.z,e,t),this.w=fr(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rr=class extends sr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Et,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Lr(0,0,e,t),this.scissorTest=!1,this.viewport=new Lr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Ir({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Et,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Mr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},zr=class extends Rr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Br=class extends Ir{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=xt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Vr=class extends Ir{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=xt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Hr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Ur.setFromMatrixColumn(e,0).length(),i=1/Ur.setFromMatrixColumn(e,1).length(),a=1/Ur.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gr,e,Kr)}lookAt(e,t,n){let r=this.elements;return Yr.subVectors(e,t),Yr.lengthSq()===0&&(Yr.z=1),Yr.normalize(),qr.crossVectors(n,Yr),qr.lengthSq()===0&&(Math.abs(n.z)===1?Yr.x+=1e-4:Yr.z+=1e-4,Yr.normalize(),qr.crossVectors(n,Yr)),qr.normalize(),Jr.crossVectors(Yr,qr),r[0]=qr.x,r[4]=Jr.x,r[8]=Yr.x,r[1]=qr.y,r[5]=Jr.y,r[9]=Yr.y,r[2]=qr.z,r[6]=Jr.z,r[10]=Yr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],N=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*ee+c*ne,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*ee+f*ne,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*ee+g*ne,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*ee+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Ur.set(r[0],r[1],r[2]).length(),o=Ur.set(r[4],r[5],r[6]).length(),s=Ur.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Wr.copy(this);let c=1/a,l=1/o,u=1/s;return Wr.elements[0]*=c,Wr.elements[1]*=c,Wr.elements[2]*=c,Wr.elements[4]*=l,Wr.elements[5]*=l,Wr.elements[6]*=l,Wr.elements[8]*=u,Wr.elements[9]*=u,Wr.elements[10]*=u,t.setFromRotationMatrix(Wr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Xn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Xn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ur=new U,Wr=new Hr,Gr=new U(0,0,0),Kr=new U(1,1,1),qr=new U,Jr=new U,Yr=new U,Xr=new Hr,Zr=new yr,Qr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(fr(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-fr(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(fr(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-fr(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(fr(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-fr(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zr.setFromEuler(this),this.setFromQuaternion(Zr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qr.DEFAULT_ORDER=`XYZ`;var $r=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ei=0,ti=new U,ni=new yr,ri=new Hr,ii=new U,ai=new U,oi=new U,si=new yr,ci=new U(1,0,0),li=new U(0,1,0),ui=new U(0,0,1),di={type:`added`},fi={type:`removed`},pi={type:`childadded`,child:null},mi={type:`childremoved`,child:null},hi=class e extends sr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ei++}),this.uuid=dr(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new Qr,r=new yr,i=new U(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Hr},normalMatrix:{value:new W}}),this.matrix=new Hr,this.matrixWorld=new Hr,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ni.setFromAxisAngle(e,t),this.quaternion.multiply(ni),this}rotateOnWorldAxis(e,t){return ni.setFromAxisAngle(e,t),this.quaternion.premultiply(ni),this}rotateX(e){return this.rotateOnAxis(ci,e)}rotateY(e){return this.rotateOnAxis(li,e)}rotateZ(e){return this.rotateOnAxis(ui,e)}translateOnAxis(e,t){return ti.copy(e).applyQuaternion(this.quaternion),this.position.add(ti.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ci,e)}translateY(e){return this.translateOnAxis(li,e)}translateZ(e){return this.translateOnAxis(ui,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ii.copy(e):ii.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ai.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(ai,ii,this.up):ri.lookAt(ii,ai,this.up),this.quaternion.setFromRotationMatrix(ri),r&&(ri.extractRotation(r.matrixWorld),ni.setFromRotationMatrix(ri),this.quaternion.premultiply(ni.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(V(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(di),pi.child=e,this.dispatchEvent(pi),pi.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fi),mi.child=e,this.dispatchEvent(mi),mi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(di),pi.child=e,this.dispatchEvent(pi),pi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ai,e,oi),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ai,si,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};hi.DEFAULT_UP=new U(0,1,0),hi.DEFAULT_MATRIX_AUTO_UPDATE=!0,hi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gi=class extends hi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},_i={type:`move`},vi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_i)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new gi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},yi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},bi={h:0,s:0,l:0},xi={h:0,s:0,l:0};function Si(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Er.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Er.workingColorSpace){return this.r=e,this.g=t,this.b=n,Er.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Er.workingColorSpace){if(e=pr(e,1),t=fr(t,0,1),n=fr(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Si(i,r,e+1/3),this.g=Si(i,r,e),this.b=Si(i,r,e-1/3)}return Er.colorSpaceToWorking(this,r),this}setStyle(e,t=Un){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Un){let n=yi[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Dr(e.r),this.g=Dr(e.g),this.b=Dr(e.b),this}copyLinearToSRGB(e){return this.r=Or(e.r),this.g=Or(e.g),this.b=Or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Un){return Er.workingToColorSpace(Ci.copy(this),e),Math.round(fr(Ci.r*255,0,255))*65536+Math.round(fr(Ci.g*255,0,255))*256+Math.round(fr(Ci.b*255,0,255))}getHexString(e=Un){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Er.workingColorSpace){Er.workingToColorSpace(Ci.copy(this),t);let n=Ci.r,r=Ci.g,i=Ci.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Er.workingColorSpace){return Er.workingToColorSpace(Ci.copy(this),t),e.r=Ci.r,e.g=Ci.g,e.b=Ci.b,e}getStyle(e=Un){Er.workingToColorSpace(Ci.copy(this),e);let t=Ci.r,n=Ci.g,r=Ci.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(bi),this.setHSL(bi.h+e,bi.s+t,bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(bi),e.getHSL(xi);let n=mr(bi.h,xi.h,t),r=mr(bi.s,xi.s,t),i=mr(bi.l,xi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ci=new G;G.NAMES=yi;var wi=class extends hi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qr,this.environmentIntensity=1,this.environmentRotation=new Qr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ti=new U,Ei=new U,Di=new U,Oi=new U,ki=new U,Ai=new U,ji=new U,Mi=new U,Ni=new U,Pi=new U,Fi=new Lr,Ii=new Lr,Li=new Lr,Ri=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ti.subVectors(e,t),r.cross(Ti);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ti.subVectors(r,t),Ei.subVectors(n,t),Di.subVectors(e,t);let a=Ti.dot(Ti),o=Ti.dot(Ei),s=Ti.dot(Di),c=Ei.dot(Ei),l=Ei.dot(Di),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Oi)!==null&&Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Oi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Oi.x),s.addScaledVector(a,Oi.y),s.addScaledVector(o,Oi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Fi.setScalar(0),Ii.setScalar(0),Li.setScalar(0),Fi.fromBufferAttribute(e,t),Ii.fromBufferAttribute(e,n),Li.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Fi,i.x),a.addScaledVector(Ii,i.y),a.addScaledVector(Li,i.z),a}static isFrontFacing(e,t,n,r){return Ti.subVectors(n,t),Ei.subVectors(e,t),Ti.cross(Ei).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Ti.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ki.subVectors(r,n),Ai.subVectors(i,n),Mi.subVectors(e,n);let s=ki.dot(Mi),c=Ai.dot(Mi);if(s<=0&&c<=0)return t.copy(n);Ni.subVectors(e,r);let l=ki.dot(Ni),u=Ai.dot(Ni);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ki,a);Pi.subVectors(e,i);let f=ki.dot(Pi),p=Ai.dot(Pi);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ai,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ji.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ji,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ki,a).addScaledVector(Ai,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zi=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Vi):Vi.fromBufferAttribute(r,t),Vi.applyMatrix4(e.matrixWorld),this.expandByPoint(Vi);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Hi.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Hi.copy(e.boundingBox)),Hi.applyMatrix4(e.matrixWorld),this.union(Hi)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vi),Vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yi),Xi.subVectors(this.max,Yi),Ui.subVectors(e.a,Yi),Wi.subVectors(e.b,Yi),Gi.subVectors(e.c,Yi),Ki.subVectors(Wi,Ui),qi.subVectors(Gi,Wi),Ji.subVectors(Ui,Gi);let t=[0,-Ki.z,Ki.y,0,-qi.z,qi.y,0,-Ji.z,Ji.y,Ki.z,0,-Ki.x,qi.z,0,-qi.x,Ji.z,0,-Ji.x,-Ki.y,Ki.x,0,-qi.y,qi.x,0,-Ji.y,Ji.x,0];return!$i(t,Ui,Wi,Gi,Xi)||(t=[1,0,0,0,1,0,0,0,1],!$i(t,Ui,Wi,Gi,Xi))?!1:(Zi.crossVectors(Ki,qi),t=[Zi.x,Zi.y,Zi.z],$i(t,Ui,Wi,Gi,Xi))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Bi=[new U,new U,new U,new U,new U,new U,new U,new U],Vi=new U,Hi=new zi,Ui=new U,Wi=new U,Gi=new U,Ki=new U,qi=new U,Ji=new U,Yi=new U,Xi=new U,Zi=new U,Qi=new U;function $i(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Qi.fromArray(e,a);let o=i.x*Math.abs(Qi.x)+i.y*Math.abs(Qi.y)+i.z*Math.abs(Qi.z),s=t.dot(Qi),c=n.dot(Qi),l=r.dot(Qi);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ea=new U,ta=new H,na=0,ra=class extends sr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:na++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Yn,this.updateRanges=[],this.gpuType=Ft,this.version=0,this._normalizationScale=e===void 0?void 0:gr(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ta.fromBufferAttribute(this,t),ta.applyMatrix3(e),this.setXY(t,ta.x,ta.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ea.fromBufferAttribute(this,t),ea.applyMatrix3(e),this.setXYZ(t,ea.x,ea.y,ea.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ea.fromBufferAttribute(this,t),ea.applyMatrix4(e),this.setXYZ(t,ea.x,ea.y,ea.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ea.fromBufferAttribute(this,t),ea.applyNormalMatrix(e),this.setXYZ(t,ea.x,ea.y,ea.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ea.fromBufferAttribute(this,t),ea.transformDirection(e),this.setXYZ(t,ea.x,ea.y,ea.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?_r(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?vr(e,this.array):Math.round(e*t)}},ia=class extends ra{constructor(e,t,n){super(new Uint16Array(e),t,n)}},aa=class extends ra{constructor(e,t,n){super(new Uint32Array(e),t,n)}},oa=class extends ra{constructor(e,t,n){super(new Float32Array(e),t,n)}},sa=new zi,ca=new U,la=new U,ua=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?sa.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ca.subVectors(e,this.center);let t=ca.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ca,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(la.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ca.copy(e.center).add(la)),this.expandByPoint(ca.copy(e.center).sub(la))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},da=0,fa=new Hr,pa=new hi,ma=new U,ha=new zi,ga=new zi,_a=new U,va=class e extends sr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:da++}),this.uuid=dr(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Zn(e)?aa:ia)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fa.makeRotationFromQuaternion(e),this.applyMatrix4(fa),this}rotateX(e){return fa.makeRotationX(e),this.applyMatrix4(fa),this}rotateY(e){return fa.makeRotationY(e),this.applyMatrix4(fa),this}rotateZ(e){return fa.makeRotationZ(e),this.applyMatrix4(fa),this}translate(e,t,n){return fa.makeTranslation(e,t,n),this.applyMatrix4(fa),this}scale(e,t,n){return fa.makeScale(e,t,n),this.applyMatrix4(fa),this}lookAt(e){return pa.lookAt(e),pa.updateMatrix(),this.applyMatrix4(pa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ma).negate(),this.translate(ma.x,ma.y,ma.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new oa(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ha.setFromBufferAttribute(n),this.morphTargetsRelative?(_a.addVectors(this.boundingBox.min,ha.min),this.boundingBox.expandByPoint(_a),_a.addVectors(this.boundingBox.max,ha.max),this.boundingBox.expandByPoint(_a)):(this.boundingBox.expandByPoint(ha.min),this.boundingBox.expandByPoint(ha.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ua);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(ha.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ga.setFromBufferAttribute(n),this.morphTargetsRelative?(_a.addVectors(ha.min,ga.min),ha.expandByPoint(_a),_a.addVectors(ha.max,ga.max),ha.expandByPoint(_a)):(ha.expandByPoint(ga.min),ha.expandByPoint(ga.max))}ha.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)_a.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(_a));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)_a.fromBufferAttribute(a,t),o&&(ma.fromBufferAttribute(e,t),_a.add(ma)),r=Math.max(r,n.distanceToSquared(_a))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ra(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ra(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_a.fromBufferAttribute(e,t),_a.normalize(),e.setXYZ(t,_a.x,_a.y,_a.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ra(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ya=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Yn,this.updateRanges=[],this.version=0,this.uuid=dr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ba(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ba(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ba(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=dr()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var xa=new U,Sa=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:gr(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix4(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyNormalMatrix(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.transformDirection(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){nr(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new ra(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){nr(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?_r(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?vr(e,this.data.array):Math.round(e*t)}},Ca=new U,wa=new U,Ta=new W,Ea=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ca.subVectors(n,t).cross(wa.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Ca),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ta.getNormalMatrix(e),r=this.coplanarPoint(Ca).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Da=0,Oa=class extends sr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Da++}),this.uuid=dr(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qn,this.stencilZFail=qn,this.stencilZPass=qn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new G().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Ea().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ka=class extends Oa{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new G(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Aa,ja=new U,Ma=new U,Na=new U,Pa=new H,Fa=new H,Ia=new Hr,La=new U,Ra=new U,za=new U,Ba=new H,Va=new H,Ha=new H,Ua=class extends hi{constructor(e=new ka){if(super(),this.isSprite=!0,this.type=`Sprite`,Aa===void 0){Aa=new va;let e=new ya(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Aa.setIndex([0,1,2,0,2,3]),Aa.setAttribute(`position`,new Sa(e,3,0,!1)),Aa.setAttribute(`uv`,new Sa(e,2,3,!1))}this.geometry=Aa,this.material=e,this.center=new H(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&V(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Ma.setFromMatrixScale(this.matrixWorld),Ia.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Na.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ma.multiplyScalar(-Na.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Wa(La.set(-.5,-.5,0),Na,a,Ma,r,i),Wa(Ra.set(.5,-.5,0),Na,a,Ma,r,i),Wa(za.set(.5,.5,0),Na,a,Ma,r,i),Ba.set(0,0),Va.set(1,0),Ha.set(1,1);let o=e.ray.intersectTriangle(La,Ra,za,!1,ja);if(o===null&&(Wa(Ra.set(-.5,.5,0),Na,a,Ma,r,i),Va.set(0,1),o=e.ray.intersectTriangle(La,za,Ra,!1,ja),o===null))return;let s=e.ray.origin.distanceTo(ja);s<e.near||s>e.far||t.push({distance:s,point:ja.clone(),uv:Ri.getInterpolation(ja,La,Ra,za,Ba,Va,Ha,new H),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Wa(e,t,n,r,i,a){Pa.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Fa.copy(Pa):(Fa.x=a*Pa.x-i*Pa.y,Fa.y=i*Pa.x+a*Pa.y),e.copy(t),e.x+=Fa.x,e.y+=Fa.y,e.applyMatrix4(Ia)}var Ga=new U,Ka=new U,qa=new U,Ja=new U,Ya=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ga)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ga.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ga.copy(this.origin).addScaledVector(this.direction,t),Ga.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ka.copy(e).add(t).multiplyScalar(.5),qa.copy(t).sub(e).normalize(),Ja.copy(this.origin).sub(Ka);let i=e.distanceTo(t)*.5,a=-this.direction.dot(qa),o=Ja.dot(this.direction),s=-Ja.dot(qa),c=Ja.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ka).addScaledVector(qa,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ga.subVectors(e.center,this.origin);let n=Ga.dot(this.direction),r=Ga.dot(Ga)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ga)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let N=S/w,te=C/w,ne=1/w,re=T-N*D,ie=E-te*D,ae=O-N*A,oe=k-te*A,se=j-N*M,ce=ee-te*M,le=se*oe-ce*ae,ue=re*ce-ie*se,de=ae*ie-oe*re;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=ne*(le*D+ue*A+de*M);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xa=class extends Oa{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Za=new Hr,Qa=new Ya,$a=new ua,eo=new U,to=new U,no=new U,ro=new U,io=new U,ao=new U,oo=new U,so=new U,co=class extends hi{constructor(e=new va,t=new Xa){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ao.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(io.fromBufferAttribute(s,e),a?ao.addScaledVector(io,r):ao.addScaledVector(io.sub(t),r))}t.add(ao)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(i),Qa.copy(e.ray).recast(e.near),$a.containsPoint(Qa.origin)===!1&&(Qa.intersectSphere($a,eo)===null||Qa.origin.distanceToSquared(eo)>(e.far-e.near)**2)||(Za.copy(i).invert(),Qa.copy(e.ray).applyMatrix4(Za),(n.boundingBox===null||Qa.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Qa)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=uo(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=uo(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=uo(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=uo(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function lo(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;so.copy(s),so.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(so);return l<n.near||l>n.far?null:{distance:l,point:so.clone(),object:e}}function uo(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,to),e.getVertexPosition(c,no),e.getVertexPosition(l,ro);let u=lo(e,t,n,r,to,no,ro,oo);if(u){let e=new U;Ri.getBarycoord(oo,to,no,ro,e),i&&(u.uv=Ri.getInterpolatedAttribute(i,s,c,l,e,new H)),a&&(u.uv1=Ri.getInterpolatedAttribute(a,s,c,l,e,new H)),o&&(u.normal=Ri.getInterpolatedAttribute(o,s,c,l,e,new U),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new U,materialIndex:0};Ri.getNormal(to,no,ro,t.normal),u.face=t,u.barycoord=e}return u}var fo=class extends Ir{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Ct,l=Ct,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},po=class extends ra{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},mo=new Hr,ho=new Hr,go=[],_o=new zi,vo=new Hr,yo=new co,bo=new ua,xo=class extends co{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new po(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,vo)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mo),_o.copy(e.boundingBox).applyMatrix4(mo),this.boundingBox.union(_o)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ua),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mo),bo.copy(e.boundingSphere).applyMatrix4(mo),this.boundingSphere.union(bo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(yo.geometry=this.geometry,yo.material=this.material,yo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bo.copy(this.boundingSphere),bo.applyMatrix4(n),e.ray.intersectsSphere(bo)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,mo),ho.multiplyMatrices(n,mo),yo.matrixWorld=ho,yo.raycast(e,go);for(let e=0,n=go.length;e<n;e++){let n=go[e];n.instanceId=i,n.object=this,t.push(n)}go.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new po(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new fo(new Float32Array(r*this.count),r,this.count,qt,Ft));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},So=new ua,Co=new H(.5,.5),wo=new U,To=class{constructor(e=new Ea,t=new Ea,n=new Ea,r=new Ea,i=new Ea,a=new Ea){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Xn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),So.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),So.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(So)}intersectsSprite(e){return So.center.set(0,0,0),So.radius=.7071067811865476+Co.distanceTo(e.center),So.applyMatrix4(e.matrixWorld),this.intersectsSphere(So)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(wo.x=r.normal.x>0?e.max.x:e.min.x,wo.y=r.normal.y>0?e.max.y:e.min.y,wo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(wo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Eo=new Hr,Do=class e{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Eo.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new To),n[e].setFromProjectionMatrix(Eo,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new To),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Oo=class extends Ir{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ko=class extends Ir{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ao=class extends Ir{constructor(e,t,n=Pt,r,i,a,o=Ct,s=Ct,c,l=Gt,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Mr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},jo=class extends Ao{constructor(e,t=Pt,n=301,r,i,a=Ct,o=Ct,s,c=Gt){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Mo=class extends Ir{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},No=class e extends va{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new oa(c,3)),this.setAttribute(`normal`,new oa(l,3)),this.setAttribute(`uv`,new oa(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Po=class e extends va{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new U,l=new H;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new oa(a,3)),this.setAttribute(`normal`,new oa(o,3)),this.setAttribute(`uv`,new oa(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Fo=class e extends va{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new oa(u,3)),this.setAttribute(`normal`,new oa(d,3)),this.setAttribute(`uv`,new oa(f,2));function _(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Io=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){B(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new H:new U);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],i=[],a=[],o=new U,s=new Hr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(fr(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(fr(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Lo=class extends Io{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new H){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ro=class extends Lo{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function zo(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Bo=new U,Vo=new U,Ho=new zo,Uo=new zo,Wo=new zo,Go=class extends Io{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Vo.subVectors(r[0],r[1]).add(r[0]),c=Vo);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Bo.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Bo),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Ho.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Uo.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Wo.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Ho.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Uo.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Wo.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Ho.calc(s),Uo.calc(s),Wo.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ko(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function qo(e,t){let n=1-e;return n*n*t}function Jo(e,t){return 2*(1-e)*e*t}function Yo(e,t){return e*e*t}function Xo(e,t,n,r){return qo(e,t)+Jo(e,n)+Yo(e,r)}function Zo(e,t){let n=1-e;return n*n*n*t}function Qo(e,t){let n=1-e;return 3*n*n*e*t}function $o(e,t){return 3*(1-e)*e*e*t}function es(e,t){return e*e*e*t}function ts(e,t,n,r,i){return Zo(e,t)+Qo(e,n)+$o(e,r)+es(e,i)}var ns=class extends Io{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ts(e,r.x,i.x,a.x,o.x),ts(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rs=class extends Io{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ts(e,r.x,i.x,a.x,o.x),ts(e,r.y,i.y,a.y,o.y),ts(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},is=class extends Io{constructor(e=new H,t=new H){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},as=class extends Io{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},os=class extends Io{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Xo(e,r.x,i.x,a.x),Xo(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ss=class extends Io{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Xo(e,r.x,i.x,a.x),Xo(e,r.y,i.y,a.y),Xo(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cs=class extends Io{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new H){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Ko(o,s.x,c.x,l.x,u.x),Ko(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this}},ls=Object.freeze({__proto__:null,ArcCurve:Ro,CatmullRomCurve3:Go,CubicBezierCurve:ns,CubicBezierCurve3:rs,EllipseCurve:Lo,LineCurve:is,LineCurve3:as,QuadraticBezierCurve:os,QuadraticBezierCurve3:ss,SplineCurve:cs}),us=class extends Io{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new ls[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new ls[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},ds=class extends us{constructor(e){super(),this.type=`Path`,this.currentPoint=new H,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new is(this.currentPoint.clone(),new H(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new os(this.currentPoint.clone(),new H(e,t),new H(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new ns(this.currentPoint.clone(),new H(e,t),new H(n,r),new H(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new cs([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Lo(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},fs=class extends ds{constructor(e){super(e),this.uuid=dr(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new ds().fromJSON(n))}return this}};function ps(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=ms(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=xs(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return gs(a,o,n,s,c,l,0),o}function ms(e,t,n,r,i){let a;if(i===Gs(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Hs(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Hs(i/r|0,e[i],e[i+1],a);return a&&Ps(a,a.next)&&(Us(a),a=a.next),a}function hs(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Ps(n,n.next)||Ns(n.prev,n,n.next)===0)){if(Us(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function gs(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Es(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?vs(e,r,i,a):_s(e))t.push(c.i,e.i,l.i),Us(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=ys(hs(e),t),gs(e,t,n,r,i,a,2)):o===2&&bs(e,t,n,r,i,a):gs(hs(e),t,n,r,i,a,1);break}}}function _s(e){let t=e.prev,n=e,r=e.next;if(Ns(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&js(i,s,a,c,o,l,m.x,m.y)&&Ns(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function vs(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Ns(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Os(p,m,t,n,r),v=Os(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&js(s,u,c,d,l,f,y.x,y.y)&&Ns(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&js(s,u,c,d,l,f,b.x,b.y)&&Ns(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&js(s,u,c,d,l,f,y.x,y.y)&&Ns(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&js(s,u,c,d,l,f,b.x,b.y)&&Ns(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function ys(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Ps(r,i)&&Fs(r,n,n.next,i)&&zs(r,i)&&zs(i,r)&&(t.push(r.i,n.i,i.i),Us(n),Us(n.next),n=e=i),n=n.next}while(n!==e);return hs(n)}function bs(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Ms(o,e)){let s=Vs(o,e);o=hs(o,o.next),s=hs(s,s.next),gs(o,t,n,r,i,a,0),gs(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function xs(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=ms(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(ks(o))}i.sort(Ss);for(let e=0;e<i.length;e++)n=Cs(i[e],n);return n}function Ss(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function Cs(e,t){let n=ws(e,t);if(!n)return t;let r=Vs(n,e);return hs(r,r.next),hs(n,n.next)}function ws(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Ps(e,n))return n;do{if(Ps(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&As(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);zs(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Ts(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Ts(e,t){return Ns(e.prev,e,t.prev)<0&&Ns(t.next,e,e.next)<0}function Es(e,t,n,r){let i=e;do i.z===0&&(i.z=Os(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Ds(i)}function Ds(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Os(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function ks(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function As(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function js(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&As(e,t,n,r,i,a,o,s)}function Ms(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Rs(e,t)&&(zs(e,t)&&zs(t,e)&&Bs(e,t)&&(Ns(e.prev,e,t.prev)||Ns(e,t.prev,t))||Ps(e,t)&&Ns(e.prev,e,e.next)>0&&Ns(t.prev,t,t.next)>0)}function Ns(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Ps(e,t){return e.x===t.x&&e.y===t.y}function Fs(e,t,n,r){let i=Ls(Ns(e,t,n)),a=Ls(Ns(e,t,r)),o=Ls(Ns(n,r,e)),s=Ls(Ns(n,r,t));return!!(i!==a&&o!==s||i===0&&Is(e,n,t)||a===0&&Is(e,r,t)||o===0&&Is(n,e,r)||s===0&&Is(n,t,r))}function Is(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Ls(e){return e>0?1:e<0?-1:0}function Rs(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Fs(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function zs(e,t){return Ns(e.prev,e,e.next)<0?Ns(e,t,e.next)>=0&&Ns(e,e.prev,t)>=0:Ns(e,t,e.prev)<0||Ns(e,e.next,t)<0}function Bs(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Vs(e,t){let n=Ws(e.i,e.x,e.y),r=Ws(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Hs(e,t,n,r){let i=Ws(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Us(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Ws(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gs(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Ks=class{static triangulate(e,t,n=2){return ps(e,t,n)}},qs=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Js(e),Ys(n,e);let a=e.length;t.forEach(Js);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Ys(n,t[e]);let o=Ks.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Js(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Ys(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Xs=class e extends va{constructor(e=[new H(0,-.5),new H(.5,0),new H(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=fr(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new U,d=new H,f=new U,p=new U,m=new U,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new oa(a,3)),this.setAttribute(`uv`,new oa(o,2)),this.setAttribute(`normal`,new oa(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},Zs=class e extends va{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new oa(p,3)),this.setAttribute(`normal`,new oa(m,3)),this.setAttribute(`uv`,new oa(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Qs=class e extends va{constructor(e=new fs([new H(0,.5),new H(-.5,-.5),new H(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new oa(r,3)),this.setAttribute(`normal`,new oa(i,3)),this.setAttribute(`uv`,new oa(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;qs.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];qs.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=qs.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return $s(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function $s(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var ec=class e extends va{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new oa(p,3)),this.setAttribute(`normal`,new oa(m,3)),this.setAttribute(`uv`,new oa(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},tc=class e extends va{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new U,f=new U,p=new U;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new oa(c,3)),this.setAttribute(`normal`,new oa(l,3)),this.setAttribute(`uv`,new oa(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},nc=class e extends va{constructor(e=new ss(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,s=new U,c=new H,l=new U,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new oa(u,3)),this.setAttribute(`normal`,new oa(d,3)),this.setAttribute(`uv`,new oa(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new ls[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function rc(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ac(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ac(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ic(e){let t={};for(let n=0;n<e.length;n++){let r=rc(e[n]);for(let e in r)t[e]=r[e]}return t}function ac(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function oc(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function sc(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Er.workingColorSpace}var cc={clone:rc,merge:ic},lc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dc=class extends Oa{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lc,this.fragmentShader=uc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rc(e.uniforms),this.uniformsGroups=oc(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new G().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Lr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Hr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},fc=class extends dc{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},pc=class extends Oa{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new G(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mc=class extends pc{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new H(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return fr(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new G(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new G(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new G(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ir(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ir(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},hc=class extends Oa{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},gc=class extends Oa{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Hn,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_c=class extends Oa{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vc(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function yc(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var bc=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},xc=class extends bc{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zn,endingEnd:zn}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Bn:i=e,o=2*t-n;break;case Vn:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Bn:a=e,s=2*n-t;break;case Vn:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Sc=class extends bc{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Cc=class extends bc{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},wc=class extends bc{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Dc(n,t,g,y,r);i[p]=Tc(x,o,_,b,m)}return i}};function Tc(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Ec(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Dc(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Tc(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Ec(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Oc=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=vc(t,this.TimeBufferType),this.values=vc(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vc(e.times,Array),values:vc(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),yc(e.settings)&&(n.settings={inTangents:vc(e.settings.inTangents,Array),outTangents:vc(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new wc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Fn:t=this.InterpolantFactoryMethodDiscrete;break;case In:t=this.InterpolantFactoryMethodLinear;break;case Ln:t=this.InterpolantFactoryMethodSmooth;break;case Rn:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fn;case this.InterpolantFactoryMethodLinear:return In;case this.InterpolantFactoryMethodSmooth:return Ln;case this.InterpolantFactoryMethodBezier:return Rn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;yc(this.settings)&&(kc(this.settings.inTangents,e),kc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;yc(this.settings)&&(Ac(this.settings.inTangents,e),Ac(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Qn(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ln,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,yc(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function kc(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Ac(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Oc.prototype.ValueTypeName=``,Oc.prototype.TimeBufferType=Float32Array,Oc.prototype.ValueBufferType=Float32Array,Oc.prototype.DefaultInterpolation=In;var jc=class extends Oc{constructor(e,t,n){super(e,t,n)}};jc.prototype.ValueTypeName=`bool`,jc.prototype.ValueBufferType=Array,jc.prototype.DefaultInterpolation=Fn,jc.prototype.InterpolantFactoryMethodLinear=void 0,jc.prototype.InterpolantFactoryMethodSmooth=void 0;var Mc=class extends Oc{constructor(e,t,n,r){super(e,t,n,r)}};Mc.prototype.ValueTypeName=`color`;var Nc=class extends Oc{constructor(e,t,n,r){super(e,t,n,r)}};Nc.prototype.ValueTypeName=`number`;var Pc=class extends bc{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)yr.slerpFlat(i,0,a,c-o,a,c,s);return i}},Fc=class extends Oc{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Pc(this.times,this.values,this.getValueSize(),e)}};Fc.prototype.ValueTypeName=`quaternion`,Fc.prototype.InterpolantFactoryMethodSmooth=void 0;var Ic=class extends Oc{constructor(e,t,n){super(e,t,n)}};Ic.prototype.ValueTypeName=`string`,Ic.prototype.ValueBufferType=Array,Ic.prototype.DefaultInterpolation=Fn,Ic.prototype.InterpolantFactoryMethodLinear=void 0,Ic.prototype.InterpolantFactoryMethodSmooth=void 0;var Lc=class extends Oc{constructor(e,t,n,r){super(e,t,n,r)}};Lc.prototype.ValueTypeName=`vector`;var Rc=class extends hi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new G(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},zc=class extends Rc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(hi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new G(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Bc=new Hr,Vc=new U,Hc=new U,Uc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=kt,this.map=null,this.mapPass=null,this.matrix=new Hr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new To,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new Lr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Vc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vc),Hc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Bc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Bc,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Bc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Wc=new U,Gc=new yr,Kc=new U,qc=class extends hi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Hr,this.projectionMatrix=new Hr,this.projectionMatrixInverse=new Hr,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Wc,Gc,Kc),Kc.x===1&&Kc.y===1&&Kc.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wc,Gc,Kc.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Wc,Gc,Kc),Kc.x===1&&Kc.y===1&&Kc.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wc,Gc,Kc.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Jc=new U,Yc=new H,Xc=new H,Zc=class extends qc{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ur*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(lr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ur*2*Math.atan(Math.tan(lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Jc.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Jc.x,Jc.y).multiplyScalar(-e/Jc.z),Jc.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Jc.x,Jc.y).multiplyScalar(-e/Jc.z)}getViewSize(e,t){return this.getViewBounds(e,Yc,Xc),t.subVectors(Xc,Yc)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(lr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Qc=class extends Uc{constructor(){super(new Zc(90,1,.5,500)),this.isPointLightShadow=!0}},$c=class extends Rc{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Qc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},el=class extends qc{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},tl=class extends Uc{constructor(){super(new el(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},nl=class extends Rc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(hi.DEFAULT_UP),this.updateMatrix(),this.target=new hi,this.shadow=new tl}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},rl=class extends Rc{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},il=-90,al=1,ol=class extends hi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Zc(il,al,e,t);r.layers=this.layers,this.add(r);let i=new Zc(il,al,e,t);i.layers=this.layers,this.add(i);let a=new Zc(il,al,e,t);a.layers=this.layers,this.add(a);let o=new Zc(il,al,e,t);o.layers=this.layers,this.add(o);let s=new Zc(il,al,e,t);s.layers=this.layers,this.add(s);let c=new Zc(il,al,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},sl=class extends Zc{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},cl=`\\[\\]\\.:\\/`,ll=RegExp(`[\\[\\]\\.:\\/]`,`g`),ul=`[^\\[\\]\\.:\\/]`,dl=`[^`+cl.replace(`\\.`,``)+`]`,fl=`((?:WC+[\\/:])*)`.replace(`WC`,ul),pl=`(WCOD+)?`.replace(`WCOD`,dl),ml=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ul),hl=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ul),gl=RegExp(`^`+fl+pl+ml+hl+`$`),_l=[`material`,`materials`,`bones`,`map`],vl=class{constructor(e,t,n){let r=n||yl.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yl=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ll,``)}static parseTrackName(e){let t=gl.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);_l.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){V(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yl.Composite=vl,yl.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},yl.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},yl.prototype.GetterByBindingType=[yl.prototype._getValue_direct,yl.prototype._getValue_array,yl.prototype._getValue_arrayElement,yl.prototype._getValue_toArray],yl.prototype.SetterByBindingTypeAndVersioning=[[yl.prototype._setValue_direct,yl.prototype._setValue_direct_setNeedsUpdate,yl.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yl.prototype._setValue_array,yl.prototype._setValue_array_setNeedsUpdate,yl.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yl.prototype._setValue_arrayElement,yl.prototype._setValue_arrayElement_setNeedsUpdate,yl.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yl.prototype._setValue_fromArray,yl.prototype._setValue_fromArray_setNeedsUpdate,yl.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bl=new Hr,xl=class{constructor(e,t,n=0,r=1/0){this.ray=new Ya(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new $r,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):V(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return bl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bl),this}intersectObject(e,t=!0,n=[]){return Cl(e,this,n,t),n.sort(Sl),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Cl(e[r],this,n,t);return n.sort(Sl),n}};function Sl(e,t){return e.distance-t.distance}function Cl(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Cl(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function wl(e,t,n,r){let i=Tl(r);switch(n){case Ht:return e*t;case qt:case Jt:return e*t/i.components*i.byteLength;case Yt:case Xt:return e*t*2/i.components*i.byteLength;case Ut:return e*t*3/i.components*i.byteLength;case Wt:case Zt:return e*t*4/i.components*i.byteLength;case Qt:case $t:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case en:case tn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case rn:case on:return Math.max(e,16)*Math.max(t,8)/4;case nn:case an:return Math.max(e,8)*Math.max(t,8)/2;case sn:case cn:case un:case dn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ln:case fn:case pn:case mn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case hn:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case gn:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case _n:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case vn:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case yn:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case bn:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case xn:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Sn:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Cn:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case wn:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Tn:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case En:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Dn:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case On:case kn:case An:return Math.ceil(e/4)*Math.ceil(t/4)*16;case jn:case Mn:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Nn:case Pn:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Tl(e){switch(e){case kt:case At:return{byteLength:1,components:1};case Mt:case jt:case It:return{byteLength:2,components:1};case Lt:case Rt:return{byteLength:2,components:4};case Pt:case Nt:case Ft:return{byteLength:4,components:1};case Bt:case Vt:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function El(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Dl(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Ol={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},K={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},kl={basic:{uniforms:ic([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:Ol.meshbasic_vert,fragmentShader:Ol.meshbasic_frag},lambert:{uniforms:ic([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:Ol.meshlambert_vert,fragmentShader:Ol.meshlambert_frag},phong:{uniforms:ic([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ol.meshphong_vert,fragmentShader:Ol.meshphong_frag},standard:{uniforms:ic([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ol.meshphysical_vert,fragmentShader:Ol.meshphysical_frag},toon:{uniforms:ic([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new G(0)}}]),vertexShader:Ol.meshtoon_vert,fragmentShader:Ol.meshtoon_frag},matcap:{uniforms:ic([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:Ol.meshmatcap_vert,fragmentShader:Ol.meshmatcap_frag},points:{uniforms:ic([K.points,K.fog]),vertexShader:Ol.points_vert,fragmentShader:Ol.points_frag},dashed:{uniforms:ic([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ol.linedashed_vert,fragmentShader:Ol.linedashed_frag},depth:{uniforms:ic([K.common,K.displacementmap]),vertexShader:Ol.depth_vert,fragmentShader:Ol.depth_frag},normal:{uniforms:ic([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:Ol.meshnormal_vert,fragmentShader:Ol.meshnormal_frag},sprite:{uniforms:ic([K.sprite,K.fog]),vertexShader:Ol.sprite_vert,fragmentShader:Ol.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ol.background_vert,fragmentShader:Ol.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:Ol.backgroundCube_vert,fragmentShader:Ol.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ol.cube_vert,fragmentShader:Ol.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ol.equirect_vert,fragmentShader:Ol.equirect_frag},distance:{uniforms:ic([K.common,K.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ol.distance_vert,fragmentShader:Ol.distance_frag},shadow:{uniforms:ic([K.lights,K.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:Ol.shadow_vert,fragmentShader:Ol.shadow_frag}};kl.physical={uniforms:ic([kl.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:Ol.meshphysical_vert,fragmentShader:Ol.meshphysical_frag};var Al={r:0,b:0,g:0},jl=new Hr,Ml=new W;Ml.set(-1,0,0,0,1,0,0,0,1);function Nl(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new co(new No(1,1,1),new dc({name:`BackgroundCubeMaterial`,uniforms:rc(kl.backgroundCube.uniforms),vertexShader:kl.backgroundCube.vertexShader,fragmentShader:kl.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(jl.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ml),l.material.toneMapped=Er.getTransfer(i.colorSpace)!==Kn,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new co(new Zs(2,2),new dc({name:`BackgroundMaterial`,uniforms:rc(kl.background.uniforms),vertexShader:kl.background.vertexShader,fragmentShader:kl.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Er.getTransfer(i.colorSpace)!==Kn,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Al,sc(e)),n.buffers.color.setClear(Al.r,Al.g,Al.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Pl(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Fl(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Il(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(B(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Ll(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Ea,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Rl=class extends zr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Oo(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new No(5,5,5),i=new dc({name:`CubemapFromEquirect`,uniforms:rc(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new co(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Et),new ol(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},zl=256,Bl=3,Vl=20,Hl=256,Ul=16,Wl=3,Gl=new U,Kl=new G,ql=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ol(1,10,null),this._boxMesh=new co(new No(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Gl}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Kl));let h=new ol(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$l(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(zl,hr(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?zl:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Jl(e,!1,!1),n=Math.log2(e)-Bl;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Jl(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=eu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$l()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Xl(),this._integrationMaterial=Zl());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Ul);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Wl)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Hl*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ql());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Jl(e,t,n){return new Rl(e,{minFilter:Ot,generateMipmaps:t,type:It,colorSpace:Wn,depthBuffer:n})}function Yl(e,t,n){return new dc({name:e,uniforms:t,vertexShader:Ol.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Xl(){return Yl(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hl}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Zl(){return Yl(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ul}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ql(){return Yl(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Vl}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function $l(){return Yl(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function eu(){return Yl(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function tu(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Rl(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new ql(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new ql(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function nu(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ir(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ru(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?aa:ia)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function iu(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function au(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function ou(e,t,n){let r=new WeakMap,i=new Lr;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Br(h,p,m,u);g.type=Ft,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new H(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function su(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var cu={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function lu(e,t,n,r,i,a){let o=new zr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new va;u.setAttribute(`position`,new oa([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new oa([0,2,0,0,2,0],2));let d=new fc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new co(u,d),p=new el(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new zr(t,n,{type:It,depthBuffer:!1,stencilBuffer:!1}),c=new zr(t,n,{type:It,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Ao(t,n),a===!0&&(l.format=Kt,l.type=zt)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Er.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=cu[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var uu=new Ir,du=new Ao(1,1),fu=new jo(1),pu=new Br,mu=new Vr,hu=new Oo,gu=[],_u=[],vu=new Float32Array(16),yu=new Float32Array(9),bu=new Float32Array(4);function xu(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=gu[i];if(a===void 0&&(a=new Float32Array(i),gu[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Su(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Cu(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function wu(e,t){let n=_u[t];n===void 0&&(n=new Int32Array(t),_u[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Tu(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Eu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Su(n,t))return;e.uniform2fv(this.addr,t),Cu(n,t)}}function Du(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Su(n,t))return;e.uniform3fv(this.addr,t),Cu(n,t)}}function Ou(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Su(n,t))return;e.uniform4fv(this.addr,t),Cu(n,t)}}function ku(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Su(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Cu(n,t)}else{if(Su(n,r))return;bu.set(r),e.uniformMatrix2fv(this.addr,!1,bu),Cu(n,r)}}function Au(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Su(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Cu(n,t)}else{if(Su(n,r))return;yu.set(r),e.uniformMatrix3fv(this.addr,!1,yu),Cu(n,r)}}function ju(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Su(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Cu(n,t)}else{if(Su(n,r))return;vu.set(r),e.uniformMatrix4fv(this.addr,!1,vu),Cu(n,r)}}function Mu(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Nu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Su(n,t))return;e.uniform2iv(this.addr,t),Cu(n,t)}}function Pu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Su(n,t))return;e.uniform3iv(this.addr,t),Cu(n,t)}}function Fu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Su(n,t))return;e.uniform4iv(this.addr,t),Cu(n,t)}}function Iu(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Lu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Su(n,t))return;e.uniform2uiv(this.addr,t),Cu(n,t)}}function Ru(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Su(n,t))return;e.uniform3uiv(this.addr,t),Cu(n,t)}}function zu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Su(n,t))return;e.uniform4uiv(this.addr,t),Cu(n,t)}}function Bu(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Vu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Bu(du):uu,n.setTexture2D(t||a,i)}function Hu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||mu,i)}function Uu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Bu(fu):hu,n.setTextureCube(t||a,i)}function Wu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||pu,i)}function Gu(e){switch(e){case 5126:return Tu;case 35664:return Eu;case 35665:return Du;case 35666:return Ou;case 35674:return ku;case 35675:return Au;case 35676:return ju;case 5124:case 35670:return Mu;case 35667:case 35671:return Nu;case 35668:case 35672:return Pu;case 35669:case 35673:return Fu;case 5125:return Iu;case 36294:return Lu;case 36295:return Ru;case 36296:return zu;case 35678:case 36198:case 36298:case 36306:case 35682:return Vu;case 35679:case 36299:case 36307:return Hu;case 35680:case 36300:case 36308:case 36293:return Uu;case 36289:case 36303:case 36311:case 36292:return Wu}}function Ku(e,t){e.uniform1fv(this.addr,t)}function qu(e,t){let n=xu(t,this.size,2);e.uniform2fv(this.addr,n)}function Ju(e,t){let n=xu(t,this.size,3);e.uniform3fv(this.addr,n)}function Yu(e,t){let n=xu(t,this.size,4);e.uniform4fv(this.addr,n)}function Xu(e,t){let n=xu(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Zu(e,t){let n=xu(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Qu(e,t){let n=xu(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function $u(e,t){e.uniform1iv(this.addr,t)}function ed(e,t){e.uniform2iv(this.addr,t)}function td(e,t){e.uniform3iv(this.addr,t)}function nd(e,t){e.uniform4iv(this.addr,t)}function rd(e,t){e.uniform1uiv(this.addr,t)}function id(e,t){e.uniform2uiv(this.addr,t)}function ad(e,t){e.uniform3uiv(this.addr,t)}function od(e,t){e.uniform4uiv(this.addr,t)}function sd(e,t,n){let r=this.cache,i=t.length,a=wu(n,i);Su(r,a)||(e.uniform1iv(this.addr,a),Cu(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Bu(du):uu;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function cd(e,t,n){let r=this.cache,i=t.length,a=wu(n,i);Su(r,a)||(e.uniform1iv(this.addr,a),Cu(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||mu,a[e])}function ld(e,t,n){let r=this.cache,i=t.length,a=wu(n,i);Su(r,a)||(e.uniform1iv(this.addr,a),Cu(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Bu(fu):hu;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ud(e,t,n){let r=this.cache,i=t.length,a=wu(n,i);Su(r,a)||(e.uniform1iv(this.addr,a),Cu(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||pu,a[e])}function dd(e){switch(e){case 5126:return Ku;case 35664:return qu;case 35665:return Ju;case 35666:return Yu;case 35674:return Xu;case 35675:return Zu;case 35676:return Qu;case 5124:case 35670:return $u;case 35667:case 35671:return ed;case 35668:case 35672:return td;case 35669:case 35673:return nd;case 5125:return rd;case 36294:return id;case 36295:return ad;case 36296:return od;case 35678:case 36198:case 36298:case 36306:case 35682:return sd;case 35679:case 36299:case 36307:return cd;case 35680:case 36300:case 36308:case 36293:return ld;case 36289:case 36303:case 36311:case 36292:return ud}}var fd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Gu(t.type)}},pd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dd(t.type)}},md=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},hd=/(\w+)(\])?(\[|\.)?/g;function gd(e,t){e.seq.push(t),e.map[t.id]=t}function _d(e,t,n){let r=e.name,i=r.length;for(hd.lastIndex=0;;){let a=hd.exec(r),o=hd.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){gd(n,l===void 0?new fd(s,e,t):new pd(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new md(s),gd(n,e)),n=e}}}var vd=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);_d(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function yd(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var bd=37297,xd=0;function Sd(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Cd=new W;function wd(e){Er._getMatrix(Cd,Er.workingColorSpace,e);let t=`mat3( ${Cd.elements.map(e=>e.toFixed(4))} )`;switch(Er.getTransfer(e)){case Gn:return[t,`LinearTransferOETF`];case Kn:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Td(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Sd(e.getShaderSource(t),r)}return i}function Ed(e,t){let n=wd(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Dd={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Od(e,t){let n=Dd[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var kd=new U;function Ad(){return Er.getLuminanceCoefficients(kd),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${kd.x.toFixed(4)}, ${kd.y.toFixed(4)}, ${kd.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function jd(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Pd).join(`
`)}function Md(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Nd(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Pd(e){return e!==``}function Fd(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Id(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ld=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rd(e){return e.replace(Ld,zd)}function zd(e,t){let n=Ol[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Rd(n)}var Bd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vd(e){return e.replace(Bd,Hd)}function Hd(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Ud(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Wd={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Gd(e){return Wd[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Kd={302:`ENVMAP_MODE_REFRACTION`};function qd(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Kd[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Jd={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Yd(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Jd[e.combine]||`ENVMAP_BLENDING_NONE`}function Xd(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Gd(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=qd(n),d=Yd(n),f=jd(n),p=Md(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Pd).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Pd).join(`
`),g.length>0&&(g+=`
`)):(h=[Ud(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Pd).join(`
`),g=[Ud(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Ol.tonemapping_pars_fragment,n.toneMapping===0?``:Od(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Ol.colorspace_pars_fragment,Ed(`linearToOutputTexel`,n.outputColorSpace),Ad(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Pd).join(`
`)),o=Rd(o),o=Fd(o,n),o=Id(o,n),s=Rd(s),s=Fd(s,n),s=Id(s,n),o=Vd(o),s=Vd(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=yd(i,i.VERTEX_SHADER,v),x=yd(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Td(i,b,`vertex`),n=Td(i,x,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new vd(i,m),w=Nd(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,bd)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=xd++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Zd=0,Qd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new $d(e),t.set(e,n)),n}},$d=class{constructor(e){this.id=Zd++,this.code=e,this.usedTimes=0}};function ef(e){return e===1030||e===37490||e===36285}function tf(e,t,n,r,i,a){let o=new $r,s=new Qd,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=kl[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),ee=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,N=!!i.map,te=!!i.matcap,ne=!!b,re=ne&&b.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,P=i.retroreflectivity>0,F=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=fe&&!!i.anisotropyMap,ye=pe&&!!i.clearcoatMap,be=pe&&!!i.clearcoatNormalMap,xe=pe&&!!i.clearcoatRoughnessMap,Se=me&&!!i.diffuseRoughnessMap,I=F&&!!i.iridescenceMap,Ce=F&&!!i.iridescenceThicknessMap,we=ge&&!!i.sheenColorMap,Te=ge&&!!i.sheenRoughnessMap,L=!!i.specularMap,Ee=!!i.specularColorMap,R=!!i.specularIntensityMap,z=_e&&!!i.transmissionMap,De=_e&&!!i.thicknessMap,Oe=!!i.gradientMap,ke=!!i.alphaMap,Ae=i.alphaTest>0,je=!!i.alphaHash,Me=!!i.extensions,Ne=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ne=e.toneMapping);let Pe=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Fe={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:ee,instancingColor:ee&&m.instanceColor!==null,instancingMorph:ee&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Er.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:N,matcap:te,envMap:ne,envMapMode:ne&&b.mapping,envMapPMREM:re,envMapMaxLod:re?Pe.length-1:null,envMapSize:re?Pe[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&ef(i.normalMap.format),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:ve,clearcoat:pe,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:me,diffuseRoughnessMap:Se,dispersion:he,retroreflection:P,iridescence:F,iridescenceMap:I,iridescenceThicknessMap:Ce,sheen:ge,sheenColorMap:we,sheenRoughnessMap:Te,specularMap:L,specularColorMap:Ee,specularIntensityMap:R,transmission:_e,transmissionMap:z,thicknessMap:De,gradientMap:Oe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ke,alphaTest:Ae,alphaHash:je,combine:i.combine,mapUv:N&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:I&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Te&&p(i.sheenRoughnessMap.channel),specularMapUv:L&&p(i.specularMap.channel),specularColorMapUv:Ee&&p(i.specularColorMap.channel),specularIntensityMapUv:R&&p(i.specularIntensityMap.channel),transmissionMapUv:z&&p(i.transmissionMap.channel),thicknessMapUv:De&&p(i.thicknessMap.channel),alphaMapUv:ke&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(se||fe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(N||ke),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ne,decodeVideoTexture:N&&i.map.isVideoTexture===!0&&Er.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&Er.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Me&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Me&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Fe.vertexUv1s=c.has(1),Fe.vertexUv2s=c.has(2),Fe.vertexUv3s=c.has(3),c.clear(),Fe}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=kl[t];n=cc.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Xd(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function nf(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function rf(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function af(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function of(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||rf),r.length>1&&r.sort(t||af),i.length>1&&i.sort(t||af)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function sf(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new of,e.set(t,[i])):n>=r.length?(i=new of,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function cf(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new G};break;case`SpotLight`:n={position:new U,direction:new U,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}function lf(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var uf=0;function df(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ff(e){let t=new cf,n=lf(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new U);let i=new U,a=new Hr,o=new Hr;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(df);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=uf++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function pf(e){let t=new ff(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function mf(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new pf(e),t.set(n,[a])):r>=i.length?(a=new pf(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var hf=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gf=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,_f=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],vf=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],yf=new Hr,bf=new U,xf=new U;function Sf(e,t,n){let r=new To,i=new H,a=new H,o=new Lr,s=new gc,c=new _c,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new dc({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:hf,fragmentShader:gf}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new va;m.setAttribute(`position`,new ra(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new co(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){B(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new zr(i.x,i.y,{format:Yt,type:It,minFilter:Et,magFilter:Et,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Ao(i.x,i.y,Ft),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Gt,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Ct,d.map.depthTexture.magFilter=Ct}else l.isPointLight?(d.map=new Rl(i.x),d.map.depthTexture=new jo(i.x,Pt)):(d.map=new zr(i.x,i.y),d.map.depthTexture=new Ao(i.x,i.y,Pt)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Gt,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Et,d.map.depthTexture.magFilter=Et):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Ct,d.map.depthTexture.magFilter=Ct);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),bf.setFromMatrixPosition(l.matrixWorld),e.position.copy(bf),xf.copy(e.position),xf.add(_f[t]),e.up.copy(vf[t]),e.lookAt(xf),e.updateMatrixWorld(),n.makeTranslation(-bf.x,-bf.y,-bf.z),yf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(yf,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new zr(i.x,i.y,{format:Yt,type:It}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Cf(e,t){function n(){let t=!1,n=new Lr,r=null,i=new Lr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ue(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=or[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ue(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new G(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,N=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),M=N>=2):(N=parseFloat(/^WebGL (\d)/.exec(te)[1]),M=N>=1);let ne=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new Lr().fromArray(ie),se=new Lr().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ue(e.DEPTH_TEST),o.setFunc(3),_e(!1),ve(1),ue(e.CULL_FACE),F(0);function ue(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function de(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function fe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function pe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function me(t){return h!==t&&(e.useProgram(t),h=t,!0)}let he={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};he[103]=e.MIN,he[104]=e.MAX;let P={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function F(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(de(e.BLEND),g=!1);else if(g===!1&&(ue(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(he[n],he[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(P[r],P[i],P[o],P[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ge(t,n){t.side===2?de(e.CULL_FACE):ue(e.CULL_FACE);let r=t.side===1;n&&(r=!r),_e(r),t.blending===1&&t.transparent===!1?F(0):F(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),be(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function _e(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ve(t){t===0?de(e.CULL_FACE):(ue(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ye(t){t!==k&&(M&&e.lineWidth(t),k=t)}function be(t,n,r){t?(ue(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):de(e.POLYGON_OFFSET_FILL)}function xe(t){t?ue(e.SCISSOR_TEST):de(e.SCISSOR_TEST)}function Se(t){t===void 0&&(t=e.TEXTURE0+ee-1),ne!==t&&(e.activeTexture(t),ne=t)}function I(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+ee-1:ne);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Ce(){let t=re[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function we(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Te(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function L(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Ee(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function R(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function z(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function De(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Oe(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function ke(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Ae(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function je(t){return d[t]===void 0?e.getParameter(t):d[t]}function Me(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ne(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function Pe(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function Fe(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Ie(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Le(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ne=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new G(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ue,disable:de,bindFramebuffer:fe,drawBuffers:pe,useProgram:me,setBlending:F,setMaterial:ge,setFlipSided:_e,setCullFace:ve,setLineWidth:ye,setPolygonOffset:be,setScissorTest:xe,activeTexture:Se,bindTexture:I,unbindTexture:Ce,compressedTexImage2D:we,compressedTexImage3D:Te,texImage2D:ke,texImage3D:Ae,pixelStorei:Me,getParameter:je,updateUBOMapping:Fe,uniformBlockBinding:Ie,texStorage2D:De,texStorage3D:Oe,texSubImage2D:L,texSubImage3D:Ee,compressedTexSubImage2D:R,compressedTexSubImage3D:z,scissor:Ne,viewport:Pe,reset:Le}}function wf(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new H,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):$n(`canvas`)}function v(e,t,n){let r=1,i=be(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Gn:Er.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),M(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ee(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ee(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function M(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let N=0;function te(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ne(t,i){let a=r.get(t);if(t.isVideoTexture&&ve(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{de(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function re(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ie={[bt]:e.REPEAT,[xt]:e.CLAMP_TO_EDGE,[St]:e.MIRRORED_REPEAT},ae={[Ct]:e.NEAREST,[wt]:e.NEAREST_MIPMAP_NEAREST,[Tt]:e.NEAREST_MIPMAP_LINEAR,[Et]:e.LINEAR,[Dt]:e.LINEAR_MIPMAP_NEAREST,[Ot]:e.LINEAR_MIPMAP_LINEAR},oe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function se(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&B(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ie[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ie[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ie[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ae[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ae[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,oe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ce(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=te(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ee(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function le(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ue(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=le(n.start,r.width,4),c=le(t.start,r.width,4);n.start<=i+1&&a===c&&le(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function de(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ce(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Er.getPrimaries(Er.workingColorSpace),r=o.colorSpace===``?null:Er.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=ye(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);se(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===Kt,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&ue(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=wl(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=wl(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=be(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=be(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function fe(t,o,s){if(o.image.length!==6)return;let c=ce(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Er.getPrimaries(Er.workingColorSpace),r=o.colorSpace===``?null:Er.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ye(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);se(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===Kt,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=be(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),_e(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ge(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function me(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;_e(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);_e(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function he(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?re(i.depthTexture,0):ne(i.depthTexture,0);let u=c.__webglTexture,d=ge(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)_e(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)_e(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function P(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)he(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?he(i.__webglFramebuffer[0],t,0):he(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),me(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),me(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let F=[];function ge(e){return Math.min(i.maxSamples,e.samples)}function _e(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ve(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function ye(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Er.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function be(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=N;return e>=i.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),N+=1,e},this.resetTextureUnits=function(){N=0},this.getTextureUnits=function(){return N},this.setTextureUnits=function(e){N=e},this.setTexture2D=ne,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=re,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&pe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&P(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&_e(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ge(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),me(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),se(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)pe(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else pe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),se(c,a),pe(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),se(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)pe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else pe(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&P(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(_e(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(F.length=0,F.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&F.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,F))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=P,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=_e,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function Tf(e,t){function n(n,r=``){let i,a=Er.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Ef=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Df=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Of=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Mo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new dc({vertexShader:Ef,fragmentShader:Df,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new co(new Zs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kf=class extends sr{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Of,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new H,C=null,w=null,T=new Zc;T.viewport=new Lr;let E=new Zc;E.viewport=new Lr;let D=[T,E],O=new sl,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new vi,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new vi,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new vi,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Kt:Gt,a=_.stencil?zt:Pt);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new zr(d.textureWidth,d.textureHeight,{format:Wt,type:kt,depthTexture:new Ao(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new zr(f.framebufferWidth,f.framebufferHeight,{format:Wt,type:kt,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function N(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;N(O,i);for(let e=0;e<a.length;e++)N(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),te(e,O,i)};function te(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ur*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ne=null;function re(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Zc,o.layers.enable(n),o.viewport=new Lr,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Mo,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let ie=new El;ie.setAnimationLoop(re),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},Af=new Hr,jf=new W;jf.set(-1,0,0,0,1,0,0,0,1);function Mf(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,sc(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Af.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(jf),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Nf(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Pf=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ff=null;function If(){return Ff===null&&(Ff=new fo(Pf,16,16,Yt,It),Ff.name=`DFG_LUT`,Ff.minFilter=Et,Ff.magFilter=Et,Ff.wrapS=xt,Ff.wrapT=xt,Ff.generateMipmaps=!1,Ff.needsUpdate=!0),Ff}var Lf=class{constructor(e={}){let{canvas:t=er(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=kt}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Zt,Xt,Jt]),g=new Set([kt,Pt,Mt,zt,Lt,Rt]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Un;let j=0,ee=0,M=null,N=-1,te=null,ne=new Lr,re=new Lr,ie=null,ae=new G(0),oe=0,se=t.width,ce=t.height,le=1,ue=null,de=null,fe=new Lr(0,0,se,ce),pe=new Lr(0,0,se,ce),me=!1,he=new To,P=new Do,F=!1,ge=!1,_e=new Hr,ve=new U,ye=new Lr,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function Se(){return M===null?le:1}let I=n;function Ce(e,n){return t.getContext(e,n)}let we,Te,L,Ee,R,z,De,Oe,ke,Ae,je,Me,Ne,Pe,Fe,Ie,Le,Re,ze,Be,Ve,He,Ue;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,Ke,!1),t.addEventListener(`webglcontextrestored`,qe,!1),t.addEventListener(`webglcontextcreationerror`,Je,!1),I===null){let t=`webgl2`;if(I=Ce(t,e),I===null)throw Ce(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}We()}catch(e){throw t.removeEventListener(`webglcontextlost`,Ke,!1),t.removeEventListener(`webglcontextrestored`,qe,!1),t.removeEventListener(`webglcontextcreationerror`,Je,!1),V(`WebGLRenderer: `+e.message),e}function We(){we=new nu(I),we.init(),Ve=new Tf(I,we),Te=new Il(I,we,e,Ve),L=new Cf(I,we),Te.reversedDepthBuffer&&d&&L.buffers.depth.setReversed(!0),O=I.createFramebuffer(),k=I.createFramebuffer(),A=I.createFramebuffer(),Ee=new au(I),R=new nf,z=new wf(I,we,L,R,Te,Ve,Ee),De=new tu(T),Oe=new Dl(I),He=new Pl(I,Oe),ke=new ru(I,Oe,Ee,He),Ae=new su(I,ke,Oe,He,Ee),Re=new ou(I,Te,z),Fe=new Ll(R),je=new tf(T,De,we,Te,He,Fe),Me=new Mf(T,R),Ne=new sf,Pe=new mf(we),Le=new Nl(T,De,L,Ae,p,s),Ie=new Sf(T,Ae,Te),Ue=new Nf(I,Ee,Te,L),ze=new Fl(I,we,Ee),Be=new iu(I,we,Ee),Ee.programs=je.programs,T.capabilities=Te,T.extensions=we,T.properties=R,T.renderLists=Ne,T.shadowMap=Ie,T.state=L,T.info=Ee}m!==1009&&(w=new lu(m,t.width,t.height,o,r,i));let Ge=new kf(T,I);this.xr=Ge,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=we.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=we.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(e){e!==void 0&&(le=e,this.setSize(se,ce,!1))},this.getSize=function(e){return e.set(se,ce)},this.setSize=function(e,n,r=!0){Ge.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(se=e,ce=n,t.width=Math.floor(e*le),t.height=Math.floor(n*le),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(se*le,ce*le).floor()},this.setDrawingBufferSize=function(e,n,r){se=e,ce=n,le=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ne)},this.getViewport=function(e){return e.copy(fe)},this.setViewport=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),L.viewport(ne.copy(fe).multiplyScalar(Se()).round())},this.getScissor=function(e){return e.copy(pe)},this.setScissor=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),L.scissor(re.copy(pe).multiplyScalar(Se()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(e){L.setScissorTest(me=e)},this.setOpaqueSort=function(e){ue=e},this.setTransparentSort=function(e){de=e},this.getClearColor=function(e){return e.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=Le.getClearColor(),r=Le.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,I.clearBufferuiv(I.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,I.clearBufferiv(I.COLOR,0,v))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Ke,!1),t.removeEventListener(`webglcontextrestored`,qe,!1),t.removeEventListener(`webglcontextcreationerror`,Je,!1),Le.dispose(),Ne.dispose(),Pe.dispose(),z.dispose(),R.dispose(),De.dispose(),Ae.dispose(),ke.dispose(),He.dispose(),Ue.dispose(),je.dispose(),Ge.dispose(),Ge.removeEventListener(`sessionstart`,tt),Ge.removeEventListener(`sessionend`,nt),rt.stop()};function Ke(e){e.preventDefault(),nr(`WebGLRenderer: Context Lost.`),E=!0}function qe(){nr(`WebGLRenderer: Context Restored.`),E=!1;let e=Ee.autoReset,t=Ie.enabled,n=Ie.autoUpdate,r=Ie.needsUpdate,i=Ie.type;We(),Ee.autoReset=e,Ie.enabled=t,Ie.autoUpdate=n,Ie.needsUpdate=r,Ie.type=i}function Je(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Ye(e){let t=e.target;t.removeEventListener(`dispose`,Ye),Xe(t)}function Xe(e){Ze(e),R.remove(e)}function Ze(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){je.releaseProgram(e)}),e.isShaderMaterial&&je.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=be);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=mt(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=ke.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;He.setup(i,r,s,n,c);let h,g=ze;if(c!==null&&(h=Oe.get(c),g=Be,g.setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*Se()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*Se()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(we.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Oe.get(c).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Qe(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),F===!0&&Fe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ut(e,t,r),e.side=0,e.needsUpdate=!0,ut(e,t,r),e.side=2):ut(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Pe.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ge=this.localClippingEnabled,F=Fe.init(this.clippingPlanes,ge),F===!0&&Fe.setGlobalState(this.clippingPlanes,t),D!==null&&Ie.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Qe(o,n,t,e),r.add(o)}else Qe(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=R.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}we.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let $e=null;function et(e){$e&&$e(e)}function tt(){rt.stop()}function nt(){rt.start()}let rt=new El;rt.setAnimationLoop(et),typeof self<`u`&&rt.setContext(self),this.setAnimationLoop=function(e){$e=e,Ge.setAnimationLoop(e),e===null?rt.stop():rt.start()},Ge.addEventListener(`sessionstart`,tt),Ge.addEventListener(`sessionend`,nt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=Ge.enabled===!0&&Ge.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Ge.enabled===!0&&Ge.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Ge.cameraAutoUpdate===!0&&Ge.updateCamera(t),t=Ge.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=Pe.get(e,C.length),x.init(t),x.state.textureUnits=z.getTextureUnits(),C.push(x),_e.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?P.setFromArrayCamera(t):he.setFromProjectionMatrix(_e,Xn,t.reversedDepth),ge=this.localClippingEnabled,F=Fe.init(this.clippingPlanes,ge),b=Ne.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,Ge.enabled===!0&&Ge.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&it(e,t,-1/0,T.sortObjects)}it(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ue,de),xe=Ge.enabled===!1||Ge.isPresenting===!1||Ge.hasDepthSensing()===!1,xe&&Le.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),F===!0&&Fe.beginShadows();let i=x.state.shadowsArray;if(Ie.render(i,e,t),F===!0&&Fe.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)ot(n,r,e,i[t]);xe&&Le.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];at(b,e,n,n.viewport)}}else r.length>0&&ot(n,r,e,t),xe&&Le.render(e),at(b,e,t)}M!==null&&ee===0&&(z.updateMultisampleRenderTarget(M),z.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),He.resetDefaultState(),N=-1,te=null,C.pop(),C.length>0?(x=C[C.length-1],z.setTextureUnits(x.state.textureUnits),F===!0&&Fe.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function it(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?P:he;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ye.setFromMatrixPosition(e.matrixWorld).applyMatrix4(_e);let i=Ae.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ye.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?P:he;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ae.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ye.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ye.copy(e.boundingSphere.center)),ye.applyMatrix4(e.matrixWorld).applyMatrix4(_e)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ye.z,s,t)}}else a.visible&&b.push(e,i,a,n,ye.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)it(i[e],t,n,r)}function at(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),F===!0&&Fe.setGlobalState(T.clippingPlanes,n),r&&L.viewport(ne.copy(r)),i.length>0&&st(i,t,n),a.length>0&&st(a,t,n),o.length>0&&st(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function ot(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=we.has(`EXT_color_buffer_half_float`)||we.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new zr(1,1,{generateMipmaps:!0,type:e?It:kt,minFilter:Ot,samples:Math.max(4,Te.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Er.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ne;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ae),oe=T.getClearAlpha(),oe<1&&T.setClearColor(0xffffff,.5),T.clear(),xe&&Le.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),F===!0&&Fe.setGlobalState(T.clippingPlanes,r),st(e,n,r),z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a),we.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,ct(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ae,oe),d!==void 0&&(r.viewport=d),T.toneMapping=u}function st(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&ct(o,t,n,s,l,c)}}function ct(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function lt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function ut(e,t,n){t.isScene!==!0&&(t=be);let r=R.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=je.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=je.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=De.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Ye),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return pt(e,s),d}else s.uniforms=je.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=je.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Fe.uniform),pt(e,s),r.needsLights=gt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=lt(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function dt(e,t,n,r,i){let a=R.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=ut(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function ft(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=vd.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function pt(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function mt(e,t,n,r,i){t.isScene!==!0&&(t=be),z.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Er.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=De.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=R.get(r),b=x.state.lights;if(F===!0&&(ge===!0||e!==te)){let t=e===te&&r.id===N;Fe.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Fe.numPlanes||v.numIntersection!==Fe.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===lt(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?dt(r,t,i,s,h):ut(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(L.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==N&&(N=r.id,O=!0),E||te!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(I,`projectionMatrix`,e.projectionMatrix),A.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(I,ve.setFromMatrixPosition(e.matrixWorld)),Te.logarithmicDepthBuffer&&A.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),te!==e&&(te=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(I,`sunShadowMap`,b.state.sunShadowMap,z),b.state.directionalShadowMap.length>0&&A.setValue(I,`directionalShadowMap`,b.state.directionalShadowMap,z),b.state.spotShadowMap.length>0&&A.setValue(I,`spotShadowMap`,b.state.spotShadowMap,z),b.state.pointShadowMap.length>0&&A.setValue(I,`pointShadowMap`,b.state.pointShadowMap,z)),i.isSkinnedMesh){A.setOptional(I,i,`bindMatrix`),A.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(I,`boneTexture`,e.boneTexture,z))}i.isBatchedMesh&&(A.setOptional(I,i,`batchingTexture`),A.setValue(I,`batchingTexture`,i._matricesTexture,z),A.setOptional(I,i,`batchingIdTexture`),A.setValue(I,`batchingIdTexture`,i._indirectTexture,z),A.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(I,`batchingColorTexture`,i._colorsTexture,z));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&Re.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=If()),O){if(A.setValue(I,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&ht(j,k),a&&r.fog===!0&&Me.refreshFogUniforms(j,a),Me.refreshMaterialUniforms(j,r,le,ce,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}vd.upload(I,ft(v),j,z)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(vd.upload(I,ft(v),j,z),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(I,`center`,i.center),A.setValue(I,`modelViewMatrix`,i.modelViewMatrix),A.setValue(I,`normalMatrix`,i.normalMatrix),A.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Ue.update(n,w),Ue.bind(n,w)}}return w}function ht(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function gt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=R.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=R.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest,L.viewport(ne),L.scissor(re),L.setScissorTest(ie),N=-1;return}if(o.__webglFramebuffer===void 0)z.setupRenderTarget(e);else if(o.__hasExternalTextures)z.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);z.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&z.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest}else ne.copy(fe).multiplyScalar(le).floor(),re.copy(pe).multiplyScalar(le).floor(),ie=me;if(n!==0&&(r=O),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(ne),L.scissor(re),L.setScissorTest(ie),i){let r=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=R.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}N=-1};function _t(e){let t=R.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Te.textureFormatReadable(e.format),t.__typeReadable=Te.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){L.bindFramebuffer(I.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=_t(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,Ve.convert(c),Ve.convert(l),a)}finally{let e=M===null?null:R.get(M).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){L.bindFramebuffer(I.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let d=_t(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,Ve.convert(l),Ve.convert(u),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let p=M===null?null:R.get(M).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,p);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await ar(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(f),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;z.setTexture2D(e,0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Ve.convert(t.format),_=Ve.convert(t.type),v;t.isData3DTexture?(z.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(z.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(z.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=R.get(e),r=R.get(t),h=R.get(n.__renderTarget),g=R.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||R.has(e)){let n=R.get(e),r=R.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,k),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&z.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?z.setTextureCube(e,0):e.isData3DTexture?z.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?z.setTexture2DArray(e,0):z.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,L.reset(),He.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Er._getDrawingBufferColorSpace(e),t.unpackColorSpace=Er._getUnpackColorSpace()}},Rf=class extends wi{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new No;e.deleteAttribute(`uv`);let t=new pc({side:1}),n=new pc,r=new $c(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new co(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new xo(e,n,6),o=new hi;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new co(e,zf(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new co(e,zf(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new co(e,zf(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new co(e,zf(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new co(e,zf(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new co(e,zf(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function zf(e){return new hc({color:0,emissive:0xffffff,emissiveIntensity:e})}function Bf(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new va;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Vf(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Vf(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Vf(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ra(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var Hf=new U;function Uf(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;Hf.copy(t),Hf[r]=0,Hf.normalize();let l=.5*o/(o+s),u=1-Hf.angleTo(e)/c;return Math.sign(Hf[n])===1?u*l:s/(o+s)+l+l*(1-u)}var Wf=class e extends No{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new U,c=new U,l=new U(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new U,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=Uf(m,c,`z`,`y`,i,n),f[a+1]=1-Uf(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-Uf(m,c,`z`,`y`,i,n),f[a+1]=1-Uf(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-Uf(m,c,`x`,`z`,i,e),f[a+1]=Uf(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-Uf(m,c,`x`,`z`,i,e),f[a+1]=1-Uf(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-Uf(m,c,`x`,`y`,i,e),f[a+1]=1-Uf(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=Uf(m,c,`x`,`y`,i,e),f[a+1]=1-Uf(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},Gf=class{parts=[];glow=0;lit(e=1){return this.glow=e,this}add(e,t,n,r=[0,0,0],i=[1,1,1]){e.index&&(e=e.toNonIndexed()),e.deleteAttribute(`uv`),e.applyMatrix4(new Hr().compose(new U(...n),new yr().setFromEuler(new Qr(...r)),new U(...i)));let a=new G(t),o=e.attributes.position.count,s=new Float32Array(o*3);for(let e=0;e<o;e++)a.toArray(s,e*3);return e.setAttribute(`color`,new ra(s,3)),e.setAttribute(`lit`,new ra(new Float32Array(o).fill(this.glow),1)),this.parts.push(e),this}box(e,t,n,r,i,a,o,s=.08,c){return this.add(new Wf(e,t,n,Math.min(e,t,n)<.07?1:2,Math.min(s,e/2.01,t/2.01,n/2.01)),o,[r,i+t/2,a],c)}cyl(e,t,n,r,i,a,o,s){return this.add(new Fo(e,t,n,Math.max(e,t)<.13?10:28),o,[r,i+n/2,a],s)}ball(e,t,n,r,i,a=[1,1,1],o){return this.add(new ec(e,...e<.06?[8,6]:e<.13?[10,7]:e<.3?[16,11]:[24,16]),i,[t,n,r],o,a)}ring(e,t,n,r,i,a,o=[Math.PI/2,0,0],s=Math.PI*2){return this.add(new tc(e,t,10,28,s),a,[n,r,i],o)}turn(e,t,n,r,i){return this.add(new Xs(e.map(e=>new H(...e)),28),i,[t,n,r])}tube(e,t,n){return this.add(new nc(new Go(e.map(e=>new U(...e))),e.length*5,t,6),n,[0,0,0])}cone(e,t,n,r,i,a,o,s){return this.add(new Fo(.01,e,t,24),a,[n,r+t/2,i],o,s)}legs(e,t,n,r,i){for(let a of[-e,e])for(let e of[-t,t])this.cyl(r,r*.8,n,a,0,e,i);return this}bloom(e,t,n,r,i,a=`#eeb63f`,o=5,s=0,c=0){let l=new yr().setFromEuler(new Qr(s,c,0,`YXZ`));for(let a=0;a<o;a++){let s=a/o*$,c=new U(Math.sin(s)*r*.62,0,Math.cos(s)*r*.62).applyQuaternion(l),u=new ec(r*.5,8,5);u.scale(.85,.4,1.1),u.rotateY(s),u.applyQuaternion(l),this.add(u,i,[e+c.x,t+c.y,n+c.z])}return this.ball(r*.34,e,t+r*.1,n,a,[1,.8,1])}leaf(e,t,n,r,i,a,o,s){let c=new ec(1,8,8);return c.scale(i,r/2,i*.2),c.translate(0,r/2,0),c.rotateX(a),c.rotateY(o),this.add(c,s,[e,t,n])}books(e,t,n,r,i,a=.6,o=.4){for(let s=0,c=e;s<r;s++){let e=.1+s*7%4*.025,r=a*(.8+s*5%4*.07),l=i[s%i.length];this.box(e,r,o,c+e/2,t,n,l,.02).box(e+.006,.04,o+.006,c+e/2,t+r*.7,n,`#fff1dc`,.01),c+=e+.012}return this}toRight(){return this.spin(Math.PI/2)}spin(e){for(let t of this.parts)t.rotateY(e);return this}shift(e,t,n){for(let r of this.parts)r.translate(e,t,n);return this}scale(e){for(let t of this.parts)t.scale(e,e,e);return this}face(e,t,n){for(let r of[-1,1])this.ball(.07*n,r*.26*n,e,t,`#3d2a30`,[1,1.25,.6]).ball(.022*n,r*.26*n+.02,e+.03*n,t+.045*n,`#ffffff`).ball(.1*n,r*.45*n,e-.16*n,t-.09*n,`#f59a94`,[1,.65,.4]);return this}},Kf=`#cf8f58`,qf=`#b87643`,Jf=`#7a4b3a`,Yf=`#458f88`,Xf=`#79c0b5`,Zf=`#e27f77`,Qf=`#ee9c92`,q=`#fff1dc`,J=`#eeb63f`,Y=`#d9a441`,X=`#4f9d5d`,Z=`#79bd72`,Q=`#fffdf8`,$=Math.PI*2,$f=(e,t,n,r,i,a,o)=>e.turn([[0,0],[i*.68,0],[i*.9,a*.76],[i,a*.78],[i,a],[i*.86,a],[i*.84,a*.86],[0,a*.86]],t,n,r,o).cyl(i*.84,i*.84,.03,t,n+a*.86,r,`#5d3a2e`),ep=(e,t,n,r,i,a=9)=>{e.turn([[0,0],[t*.78,0],[t,n],[t*1.06,n],[t*1.06,n+.05],[t*.92,n+.05],[t*.9,n*.8],[0,n*.8]],0,0,0,r).ring(t*.86,.025,0,n*.3,0,Q).ring(t*.95,.025,0,n*.72,0,Q);for(let e=0;e<a;e++){let n=e*2.4,r=e?t*.35+t*.5*Math.sqrt(e/a):0;i(Math.sin(n)*r,Math.cos(n)*r,e,r*.55,n)}return e},tp=`#8ea6e0`,np=`#b9c8f0`,rp=`#5b6bb0`,ip=`#f2b5bd`,ap=`#f9d5d6`,op=`#f6ead9`,sp=`#e0b183`,cp=`#c9925f`,lp=(e,t,n,r)=>e.ball(.055,t,n,r,Y),up={bed:e=>{e.box(4.1,.5,4.5,0,.25,.1,sp,.12).box(4.3,2.5,.35,0,.1,-2.2,sp,.17);for(let t=0;t<5;t++)e.box(.68,1.4,.12,-1.48+t*.74,.95,-2.03,op,.06);for(let t of[-1.85,1.85])for(let n of[-2,2.1])e.cyl(.12,.09,.3,t,0,n,cp);e.box(3.9,.5,4.25,0,.68,.12,Q,.2).box(4.08,.5,2.9,0,.78,.92,tp,.2).box(4.12,.16,.7,0,1.18,-.42,np,.07);for(let t=0;t<5;t++)for(let n=0;n<4;n++)e.ball(.09,-1.55+t*.77,1.285,.35+n*.6,(t+n)%2?Q:J,[1,.15,1]);for(let t of[-1,1])e.box(1.55,.36,.95,t,1.12,-1.45,Q,.17,[.18,0,0]);e.box(4.14,.12,.8,0,1.26,1.85,ip,.05).box(4.16,.9,.1,0,.4,2.36,ip,.04);for(let t=0;t<9;t++)e.box(.05,.2,.04,-1.9+t*.475,.24,2.4,Q,.015)},nightstand:e=>{e.legs(.42,.36,.35,.07,cp).box(1.1,.95,.95,0,.3,0,sp,.08).box(1.2,.1,1.05,0,1.22,0,cp,.04);for(let t of[.38,.8])lp(e.box(.92,.36,.06,0,t,.48,op,.04),0,t+.18,.54)},"b-lamp":e=>{e.turn([[0,0],[.26,0],[.3,.2],[.12,.42],[.06,.6],[0,.6]],0,0,0,ip).ring(.25,.025,0,.1,0,Q).lit(.75).turn([[.44,0],[.26,.5],[0,.52],[0,.48],[.24,.47],[.41,0]],0,.55,0,`#ffdf9e`).lit(0).ring(.44,.03,0,.55,0,Q)},alarm:e=>{e.cyl(.3,.3,.2,0,.26,0,J,[Math.PI/2,0,0]).cyl(.24,.24,.02,0,.35,.105,Q,[Math.PI/2,0,0]).box(.025,.15,.02,0,.36,.12,Jf,.008).box(.12,.025,.02,.05,.345,.12,Jf,.008);for(let t of[-1,1])e.ball(.12,t*.17,.68,0,Y,[1,.75,1]).cyl(.03,.03,.16,t*.18,0,0,Y,[0,0,t*.4]);e.tube([[-.14,.76,0],[0,.88,0],[.14,.76,0]],.022,Y)},teddy:e=>{let t=`#c98f5f`,n=`#f0d3ae`;e.ball(.38,0,.36,0,t,[1,1,.9]).ball(.25,0,.36,.18,n,[.95,1,.75]).ball(.36,0,.98,.02,t,[1.08,.95,.95]).ball(.17,0,.88,.29,n,[1.1,.8,.8]).ball(.045,0,.94,.42,Jf,[1.3,.9,.7]);for(let r of[-1,1])e.ball(.14,r*.27,1.26,0,t,[1,1,.6]).ball(.08,r*.27,1.26,.06,n,[1,1,.5]).ball(.04,r*.14,1.04,.33,`#3d2a30`).ball(.15,r*.36,.5,.14,t,[.8,1.4,.8],[-.5,0,r*.7]).ball(.17,r*.24,.13,.32,t,[.9,.85,1.3]).ball(.1,r*.24,.14,.52,n,[1,1,.3]).ball(.12,r*.12,.68,.28,`#e2706f`,[1.1,.65,.5],[0,0,r*.35]);e.ball(.05,0,.68,.33,`#c9555a`)},"b-pillow":e=>{e.box(.85,.75,.3,0,0,0,J,.15,[-.35,0,0]),e.ball(.17,0,.42,.19,Q,[1,1,.3],[-.35,0,0]).ball(.14,.07,.45,.225,J,[1,1,.3],[-.35,0,0])},garland:e=>{for(let t of[-1.9,0,1.9])e.ball(.07,t,.32,.08,Y);for(let t of[-1,1]){let n=e=>[t*1.9*e,.32-Math.sin(e*Math.PI)*.62,.1];e.tube([0,.17,.33,.5,.67,.83,1].map(n),.018,`#6d7a5e`);for(let r=0;r<6;r++){let[i,a]=n((r+.5)/6),o=[`#ffd36b`,`#ff9d8a`,`#9fe0c0`,`#a9c4ff`][(r+(t>0?2:0))%4];e.cyl(.035,.045,.08,i,a-.09,.1,`#5f6a52`).lit().ball(.1,i,a-.17,.12,o,[.9,1.25,.9]).lit(0)}}},"b-window":e=>{e.box(3.1,3.1,.14,0,-1.5,.07,Q,.05).lit(.35).box(2.7,2.7,.04,0,-1.3,.14,`#6f86cf`,.015).lit(0),e.lit(.9).ball(.36,.65,.7,.165,`#ffeeb0`,[1,1,.08]).lit(0).ball(.3,.8,.82,.19,`#6f86cf`,[1,1,.05]);for(let[t,n]of[[-.9,.95],[-.4,.5],[.15,1.05],[-1.05,.2],[1.05,.1],[.3,.15]])e.lit().ball(.045,t,n,.17,`#fff3c0`,[1,1,.3]).lit(0);for(let[t,n]of[[-.95,.75],[-.35,1.05],[.3,.65],[.95,.9]])e.box(.56,n,.03,t,-1.3,.165,`#46549a`,.01),e.lit(.9).box(.1,.13,.02,t-.12,-1.3+n*.55,.185,`#ffd98a`,.006).box(.1,.13,.02,t+.12,-1.3+n*.3,.185,`#ffd98a`,.006).lit(0);e.box(.1,2.7,.08,0,-1.3,.2,Q,.03).box(2.7,.1,.08,0,.05,.2,Q,.03).box(3.4,.14,.5,0,-1.65,.25,sp,.05).cyl(.05,.05,4,0,-.25,.36,Y,[0,0,Math.PI/2]);for(let t of[-1,1]){for(let n=0;n<4;n++)e.box(.22,3.25,.2,t*(1.85-n*.18),-1.65,.34+n%2*.07,n%2?ap:ip,.1);e.box(.8,.12,.34,t*1.58,-.55,.36,J,.05).ball(.1,t*2,1.75,.36,Y)}},wardrobe:e=>{e.box(2,.2,1.2,0,0,0,cp,.05).box(2.1,4,1.3,0,.15,0,sp,.1).box(2.3,.22,1.5,0,4.1,0,cp,.08);for(let t of[-1,1])e.box(.92,3.55,.08,t*.49,.4,.66,op,.05).box(.7,1.5,.05,t*.49,2.2,.7,np,.04).box(.7,1.3,.05,t*.49,.6,.7,np,.04).ball(.06,t*.12,2.05,.75,Y);e.bloom(.49,2.95,.75,.2,Q,J,5,1.57).bloom(-.49,2.95,.75,.2,Q,J,5,1.57),e.box(1.1,.5,.8,-.3,4.32,0,ip,.06).box(1.16,.14,.86,-.3,4.7,0,Q,.04),e.toRight()},dresser:e=>{e.legs(1.2,.4,.35,.08,cp).box(2.8,1.5,1.05,0,.3,0,sp,.09).box(2.95,.12,1.15,0,1.78,0,cp,.05);for(let t of[-.68,.68])for(let n of[.4,.87,1.33])lp(e.box(1.24,.4,.06,t,n,.53,n>1?ap:op,.04),t,n+.2,.59);e.toRight()},"b-vase":e=>{e.turn([[0,0],[.16,0],[.24,.24],[.1,.5],[.14,.6],[0,.55]],0,0,0,tp);for(let t=0;t<5;t++){let n=t*1.256,r=Math.sin(n)*.22,i=Math.cos(n)*.22,a=1.05+t%2*.16;e.tube([[0,.55,0],[r*.4,.8,i*.4],[r,a,i]],.015,Z);for(let t=0;t<3;t++)e.ball(.075,r+Math.sin(t*2)*.06,a+t*.08,i+Math.cos(t*2)*.06,Q)}},"b-books":e=>{[[`#e2918f`,.78,.1],[tp,.7,-.15],[J,.6,.2]].forEach(([t,n,r],i)=>e.box(n,.13,.5,0,i*.14,0,t,.03,[0,r,0]).box(n-.04,.08,.5,.03,i*.14+.025,.015,Q,.01,[0,r,0])),e.turn([[0,0],[.11,0],[.14,.2],[.11,.2],[.09,.04]],0,.42,0,ip).ring(.06,.018,.15,.52,0,ip,[0,0,0])},pouf:e=>{e.ball(.75,0,.42,0,ip,[1,.58,1]);for(let t=0;t<12;t++){let n=t/12*$;e.ball(.2,Math.sin(n)*.57,.42,Math.cos(n)*.57,t%2?ap:ip,[.9,1.8,.9])}e.cyl(.42,.42,.05,0,.82,0,ap).ball(.07,0,.87,0,Q,[1,.6,1])},"rug-b":e=>{e.cyl(2.2,2.22,.05,0,0,0,Q);for(let t=0;t<30;t++){let n=t/30*$;e.ball(.22,Math.sin(n)*2.18,.06,Math.cos(n)*2.18,Q,[1,.35,1])}e.cyl(1.9,1.9,.05,0,.02,0,np).cyl(1.4,1.4,.05,0,.03,0,Q);for(let t=0;t<5;t++){let n=t/5*$;e.ball(.42,Math.sin(n)*.45,.085,Math.cos(n)*.45,J,[.62,.03,1.35],[0,n,0])}},slippers:e=>{for(let t of[-1,1])e.ball(.2,t*.24,.07,0,Q,[.9,.35,1.8]).ball(.2,t*.24,.13,.14,ip,[.98,.7,1.05]).ball(.06,t*.24-.08,.3,.12,ip,[.8,1.8,.6]).ball(.06,t*.24+.08,.3,.12,ip,[.8,1.8,.6]).ball(.022,t*.24-.06,.18,.33,Jf).ball(.022,t*.24+.06,.18,.33,Jf)},photos:e=>{e.tube([[-1.3,.55,.05],[0,.35,.05],[1.3,.55,.05]],.015,Jf),[[-.9,np,J],[-.3,ip,Q],[.32,`#a9d8b4`,X],[.92,`#ffdd9c`,`#e2918f`]].forEach(([t,n,r],i)=>{let a=-.42+i%2*.05,o=(i%2?1:-1)*.06;e.box(.5,.64,.03,t,a,.06,Q,.012,[0,0,o]).box(.42,.42,.02,t,a+.16,.075,n,.008,[0,0,o]).ball(.12,t,a+.34,.085,r,[1,1,.1]).box(.06,.16,.05,t,a+.6,.075,cp,.015)})},basket:e=>{e.turn([[0,0],[.52,0],[.68,.45],[.66,.5],[.58,.45],[.5,.2],[0,.2]],0,0,0,Kf);for(let[t,n]of[[.1,.56],[.23,.61],[.36,.655]])for(let r=0;r<16;r++){let i=(r+(t>.2&&t<.3?.5:0))/16*$;e.ball(.09,Math.sin(i)*n,t,Math.cos(i)*n,r%2?qf:`#e0aa72`,[1.2,.7,.5],[0,i,0])}e.ring(.64,.055,0,.5,0,qf).ball(.55,0,.27,0,ap,[1,.35,1]).ball(.2,.42,.45,.25,Q,[1.2,.6,1])},armchair:e=>{for(let t of[-.7,.7])for(let n of[-.6,.6])e.cyl(.08,.05,.3,t,0,n,cp);e.box(1.9,.55,1.7,0,.25,0,rp,.2).box(1.8,1.75,.5,0,.4,-.62,rp,.24).box(1.2,.32,1.15,0,.72,.2,np,.15);for(let t of[-1,1])e.box(.42,.95,1.55,t*.76,.3,.05,rp,.2);e.box(.8,.65,.25,.05,1,-.25,ip,.12,[-.25,0,.1]);for(let t of[-.35,.35])e.ball(.05,t,1.75,-.36,np);e.spin(-.5)},"b-plant":e=>{$f(e,0,0,0,.42,.6,Q);for(let t=0;t<9;t++)e.leaf(0,.5,0,t>5?1.35:1,.14,t>5?.12:.45,t*2.4,t%3?X:Z)},mug:e=>e.turn([[0,0],[.17,0],[.2,.06],[.2,.36],[.17,.36],[.16,.08]],0,0,0,J).cyl(.17,.17,.02,0,.29,0,`#8a4f33`).ring(.1,.03,.22,.2,0,J,[0,0,0]).ball(.04,.03,.31,.03,q,[1.6,.6,1])},dp=`#f4a6a8`,fp=`#e98a92`,pp=`#9fd3c2`,mp=`#6fb3a2`,hp=`#d9a672`,gp=`#b98150`,_p=`#f3dfc6`,vp=`#7a5470`,yp=`#3d2a30`,bp=(e,t,n,r,i,a,o=!1)=>{let s=(s,c,l,u=1)=>e.ball(l*i,t+s*i,o?n:n+c*i,o?r-c*i:r,a,o?[u,.12,1]:[u,1,.25]);s(0,-.18,.4,1.15);for(let[e,t]of[[-.48,.22],[-.17,.46],[.17,.46],[.48,.22]])s(e,t,.17);return e},xp=(e,t,n,{a:r,b:i,w:a},o=!1)=>{e.ball(.52,0,t,n,r,[1.12,.88,.95]).ball(.27,0,t-.12,n+.33,a,[1.1,.65,.75]);for(let i of[-1,1])e.cone(.19,.38,i*.33,t+.27,n,r,[0,0,-i*.3],[1,1,.6]).cone(.11,.24,i*.33,t+.3,n+.08,`#f7a9a3`,[.06,0,-i*.3],[1,1,.4]).ball(.07,i*.34,t-.12,n+.38,`#f59a94`,[1,.6,.4]),o?e.ring(.08,.02,i*.2,t+.03,n+.47,yp,[0,0,Math.PI],Math.PI):e.ball(.075,i*.2,t+.02,n+.45,yp,[1,1.25,.6]).ball(.024,i*.2+.02,t+.055,n+.5,Q);for(let r of[-.12,0,.12])e.box(.055,.2,.03,r,t+.26,n+.32,i,.014,[-.8,0,-r*1.4]);return e.ball(.045,0,t-.05,n+.53,`#e2706f`,[1.25,.8,.7])},Sp=(e,t,{a:n,w:r})=>e.tube(t,.1,n).ball(.12,...t[t.length-1],r),Cp={"rug-cat":e=>{e.cyl(2.35,2.36,.05,0,0,0,fp).cyl(2.24,2.24,.05,0,.01,0,q),bp(e,0,.07,.15,2.55,dp,!0);for(let t=0;t<24;t++){let n=t/24*$;e.ball(.11,Math.sin(n)*2.3,.05,Math.cos(n)*2.3,t%2?Q:dp,[1,.4,1])}},"cc-counter":e=>{e.box(4.2,.15,1.3,0,0,0,gp,.04).box(4.3,1.85,1.4,0,.12,0,pp,.08).box(4.5,.18,1.6,0,1.95,0,hp,.08);for(let t=0;t<4;t++){let n=-1.57+t*1.05;e.box(.9,1.35,.06,n,.4,.7,Q,.05),bp(e,n,1.1,.75,.5,fp)}for(let t of[-1,1])e.cone(.26,.45,t*1.95,2.02,-.6,pp,void 0,[1,1,.5])},"cc-tower":e=>{e.box(2.3,.22,2.3,0,0,0,hp,.1).box(1.35,1.25,1.35,-.4,.2,-.4,_p,.2).cyl(.42,.42,.06,-.4,.78,.27,vp,[Math.PI/2,0,0]).ring(.43,.06,-.4,.82,.29,fp,[0,0,0]);for(let[t,n,r]of[[.75,.75,2.35],[-.75,-.75,4.55],[.7,-.7,3.4]]){e.cyl(.15,.15,r,t,.2,n,`#e6c79a`);for(let i=.45;i<r;i+=.3)e.ring(.155,.022,t,i,n,gp)}e.cyl(.8,.8,.16,.55,2.5,.55,_p).ring(.8,.08,.55,2.66,.55,dp).box(1.25,.16,1.25,.45,3.55,-.45,_p,.07).cyl(.78,.55,.42,-.4,4.7,-.4,_p).ring(.76,.09,-.4,5.12,-.4,pp).tube([[.55,2.5,1.2],[.55,2.1,1.25],[.55,1.75,1.2]],.02,q).ball(.15,.55,1.65,1.2,fp)},"cc-sofa":e=>{e.box(3.7,.65,1.75,0,.22,0,dp,.2).box(3.7,1.55,.55,0,.6,-.68,dp,.24);for(let t of[-1,1])e.box(.45,1.2,1.8,t*1.7,.2,0,fp,.2).box(1.45,.3,1.3,t*.75,.75,.15,q,.13).cone(.32,.5,t*1.25,2.02,-.68,dp,void 0,[1,1,.6]).cone(.18,.3,t*1.25,2.06,-.55,q,void 0,[1,1,.4]);for(let t of[-1.5,1.5])for(let n of[-.65,.65])e.cyl(.09,.07,.24,t,0,n,gp);e.face(1.7,-.38,1.1).toRight()},"cc-table":e=>{e.cyl(1.05,1.05,.14,0,.92,0,hp).cyl(.9,.9,.02,0,1.055,0,q),bp(e,0,1.075,.04,.55,dp,!0);for(let t=0;t<4;t++){let n=t*1.571+.785;e.cyl(.09,.12,.94,Math.sin(n)*.68,0,Math.cos(n)*.68,gp)}},"cc-side":e=>e.cyl(.62,.62,.12,0,1.5,0,Q).cyl(.07,.07,1.5,0,0,0,Y).cyl(.42,.46,.08,0,0,0,Y),"cc-pad":e=>{e.cyl(.6,.62,.2,0,.04,0,pp).ball(.58,0,.23,0,pp,[1,.22,1]).ring(.61,.045,0,.13,0,Q),bp(e,0,.355,.03,.42,Q,!0)},"cc-ginger":e=>{let t={a:`#f2a65a`,b:`#d98238`,w:Q};e.ball(.62,0,.34,-.1,t.a,[1,.55,1.25]).ball(.17,-.2,.1,.58,t.w,[1,.6,1.2]).ball(.17,.2,.1,.58,t.w,[1,.6,1.2]);for(let n of[-.55,-.3,-.05])e.ring(.42,.04,0,.27,n,t.b,[0,0,0],Math.PI);Sp(e,[[.35,.2,-.7],[.65,.14,-.4],[.68,.12,.1]],t),xp(e,.66,.4,t,!0).scale(.92).toRight()},"cc-siam":e=>{let t={a:`#f3e2cb`,b:`#8a6354`,w:`#fff8ee`};e.ball(.55,0,.55,-.1,t.a,[.95,1.05,.95]).ball(.35,0,.6,.17,t.w,[.85,1.1,.75]);for(let n of[-1,1])e.ball(.14,n*.2,.42,.33,t.a,[.8,2.1,.85]).ball(.14,n*.2,.1,.42,t.b,[1,.7,1.25]).ball(.27,n*.38,.24,0,t.a,[.8,.85,1.2]);Sp(e,[[.3,.12,-.45],[.75,.12,-.45],[.85,.5,-.4],[.7,.85,-.4]],{...t,a:t.b,w:t.b}),xp(e,1.35,.03,t),e.ring(.32,.05,0,.94,.03,fp).ball(.08,0,.87,.36,J).spin(.75)},"cc-tuxedo":e=>{let t={a:`#56516b`,b:`#403b52`,w:Q};e.ball(.48,0,.72,-.5,t.a,[1,.95,1]).ball(.42,0,.5,.05,t.a,[.95,.85,1.2],[.3,0,0]);for(let n of[-1,1])e.cyl(.12,.12,.55,n*.24,.05,-.62,t.a).ball(.14,n*.24,.09,-.56,t.w,[1,.65,1.3]).ball(.13,n*.25,.12,.72,t.a,[.9,.8,2.2]).ball(.13,n*.25,.1,1.02,t.w,[1,.7,1]);Sp(e,[[0,1,-.85],[.05,1.45,-1],[.2,1.8,-.9],[.12,2.05,-.75]],t),xp(e,.72,.45,t).spin(1.45)},"cc-shelf":e=>{e.box(1.6,.16,.8,0,-.18,.42,hp,.07).box(1.4,.07,.66,0,-.04,.44,dp,.03);for(let t of[-.5,.5])e.box(.1,.24,.5,t,-.38,.26,gp,.03)},"cc-window":e=>{e.box(2.5,2.2,.16,0,-1.3,.08,Q,.1);for(let t of[-1,1])e.cone(.55,.62,t*.8,.72,.08,Q,void 0,[1,1,.15]);e.lit(.6).box(2.2,1.9,.03,0,-1.15,.17,`#a9dcef`,.02).lit(0).ball(.6,-.55,-1,.17,Z,[1.1,.7,.05]).ball(.5,.6,-1.05,.175,X,[1.1,.8,.05]).ball(.22,.45,.25,.18,Q,[1.7,.7,.1]).ball(.18,-.5,-.02,.18,Q,[1.7,.7,.1]).box(.09,1.95,.06,0,-1.17,.2,Q,.02).box(2.2,.09,.06,0,-.25,.2,Q,.02).box(2.6,.13,.42,0,-1.3,.22,hp,.05)},"cc-sign":e=>{e.box(2.7,1.25,.12,0,-.72,.07,vp,.12).lit();for(let t of[-1,1])e.cone(.24,.36,t*.95,.42,.08,dp,void 0,[1,1,.3]);bp(e,-.75,-.08,.16,.62,dp),e.turn([[0,0],[.22,0],[.33,.35],[.33,.42],[0,.42]],.55,-.38,.16,q).ring(.12,.035,.94,-.16,.16,q,[0,0,0]);for(let t of[.42,.67])e.tube([[t,.14,.18],[t+.06,.24,.18],[t-.03,.34,.18]],.022,J);e.lit(0)},"cc-lights":e=>{let t=e=>[(e-.5)*5,.25-Math.sin(e*Math.PI)*.3,.1];e.tube([0,.2,.4,.6,.8,1].map(t),.02,gp);for(let n=0;n<9;n++){let[r,i]=t((n+.5)/9);e.lit(),bp(e,r,i-.17,.13,.2,[dp,J,pp][n%3]).lit(0)}},"cc-machine":e=>{e.box(1.15,.95,.85,0,.05,0,fp,.16).box(1.05,.08,.95,0,0,.05,vp,.03).box(.85,.35,.2,0,.2,.36,vp,.04).cyl(.06,.05,.13,0,.45,.42,Y).cyl(.1,.08,.13,0,.13,.42,Q);for(let t of[-1,1])e.cone(.16,.27,t*.36,.97,0,fp,void 0,[1,1,.6]);e.face(.8,.43,.6)},"cc-cakes":e=>{e.cyl(.55,.58,.07,0,0,0,Q).cyl(.42,.42,.35,0,.07,0,q).cyl(.44,.43,.13,0,.36,0,dp);for(let t of[-1,1])e.cone(.13,.22,t*.22,.47,0,dp,void 0,[1,1,.7]);for(let t=0;t<8;t++){let n=t*.785;e.ball(.07,Math.sin(n)*.43,.13,Math.cos(n)*.43,Q)}e.face(.27,.42,.5)},"cc-cup":e=>e.cyl(.29,.25,.04,0,0,0,pp).turn([[0,0],[.13,0],[.2,.22],[.18,.22],[.12,.04]],0,.04,0,Q).cyl(.17,.17,.02,0,.2,0,`#a46b48`).ring(.075,.022,.23,.16,0,Q,[0,0,0]).ball(.06,0,.22,0,q,[1.2,.2,1]).ball(.025,-.05,.22,-.07,q,[1,.4,1]).ball(.025,.05,.22,-.07,q,[1,.4,1]),"cc-bowl":e=>{e.lit(.35).turn([[0,0],[.24,0],[.42,.2],[.44,.42],[.3,.62],[0,.6]],0,0,0,`#b9e6f0`).lit(0).ring(.3,.035,0,.63,0,Q).ball(.13,.05,.36,.38,`#ff9a4c`,[1.4,.85,.5]).cone(.09,.15,-.15,.29,.38,`#ff9a4c`,[0,0,-Math.PI/2],[1,1,.4]).ball(.022,.15,.39,.44,yp).leaf(.25,.1,.32,.4,.05,0,0,X)},"cc-post":e=>{e.box(1.05,.14,1.05,0,0,0,hp,.06).cyl(.2,.2,1.7,0,.1,0,`#e6c79a`);for(let t=0;t<9;t++)e.ring(.205,.028,0,.25+t*.18,0,gp);e.ball(.36,0,1.9,0,mp,[1,.75,1]).tube([[.3,1.9,.1],[.5,1.75,.2],[.5,1.2,.22]],.018,q).ball(.13,.5,1.1,.22,fp).leaf(.5,.75,.22,.3,.07,0,0,J)},"cc-yarn":e=>{e.turn([[0,0],[.62,0],[.78,.5],[.72,.5],[.6,.1],[0,.1]],0,0,0,`#d8a466`);for(let t of[.12,.27,.42])e.ring(.65+t*.24,.045,0,t,0,`#c08a4d`);[[.42,.1,fp],[-.35,.32,mp],[-.3,-.38,J],[.25,-.42,`#a99be0`]].forEach(([t,n,r])=>{let i=t,a=n;e.ball(.27,i,.38,a,r).ring(.25,.022,i,.4,a,Q,[.7,.4,0]).ring(.25,.022,i,.4,a,Q,[1.8,.2,0])}),e.tube([[.6,.45,.3],[.85,.15,.45],[.75,.03,.7]],.025,fp)},"cc-plant":e=>{$f(e,0,0,0,.5,.72,Q),e.face(.36,.44,.65);for(let t of[-1,1])e.cone(.13,.22,t*.3,.68,.3,Q,void 0,[1,1,.5]);for(let t=0;t<13;t++)e.leaf(0,.6,0,1.3-t%4*.18,.12,.2+t%4*.22,t*2.4,t%2?X:Z);e.spin(.75)}},wp=`#a9d4f5`,Tp=`#7fb4e6`,Ep=`#cdb8f2`,Dp=`#a990dc`,Op=`#f9bcd3`,kp=`#ee94b8`,Ap=`#fdf3f6`,jp=`#ffd872`,Mp=`#e3edfb`,Np=`#3d2a30`,Pp=`#ffc9a3`,Fp=(e,t,n,r,i,a=Q,o=Mp)=>{for(let[s,c,l,u]of[[0,.1,0,.5],[-.45,0,.05,.36],[.45,0,.05,.38],[-.15,0,.32,.34],[.2,.02,-.3,.35],[.2,-.05,.33,.29]])e.ball(u*i,t+s*i,n+c*i,r+l*i,c<0?o:a,[1,.82,1]);return e},Ip=(e,t,n,r,i,a)=>{for(let o=0;o<5;o++){let s=o/5*$;e.cone(i*.44,i*.9,t+Math.sin(s)*i*.6,n+Math.cos(s)*i*.6-i*.45,r,a,[0,0,-s],[1,1,.5])}return e.ball(i*.46,t,n,r,a,[1,1,.55])},Lp={"rug-sun":e=>{e.cyl(2.3,2.31,.05,0,0,0,Dp).cyl(2.2,2.2,.05,0,.01,0,wp).cyl(1.05,1.05,.05,0,.025,0,jp);for(let t=0;t<12;t++){let n=t/12*$;e.ball(.33,Math.sin(n)*1.45,.065,Math.cos(n)*1.45,t%2?jp:Pp,[.45,.03,1.1],[0,n,0]),e.ball(.15,Math.sin(n+.26)*1.98,.065,Math.cos(n+.26)*1.98,Q,[1.2,.1,1])}},"cl-bed":e=>{e.box(2.1,.35,3.5,0,.3,0,Ep,.16);for(let t=0;t<14;t++){let n=t/14*$;e.ball(.4+t%3*.05,Math.sin(n)*.85,.36,Math.cos(n)*1.6,t%2?Q:Mp,[1,.85,1])}e.box(1.8,.35,3.2,0,.62,0,Ap,.16).box(1.86,.2,2,0,.85,.55,Op,.1).box(1.9,.1,.35,0,.98,-.35,Q,.05).box(1.2,.3,.65,0,.93,-1.15,Q,.15),Ip(e,0,0,0,.4,jp);for(let t of e.parts.slice(-6))t.rotateX(-Math.PI/2),t.translate(0,1.06,.75);for(let t=0;t<5;t++)e.ball(.42,-.8+t*.4,1.35+Math.sin(t/4*Math.PI)*.45,-1.65,t%2?Mp:Q,[1,1.1,.65]);e.ball(.13,0,2.3,-1.65,J)},"cl-tower":e=>{for(let t=0;t<8;t++){let n=t/8*$;e.ball(.36,Math.sin(n)*.58,.24,Math.cos(n)*.58,t%2?Q:Mp,[1,.8,1])}e.cyl(.62,.7,3.5,0,.2,0,Ap).cyl(.78,.62,.3,0,3.6,0,Ep);for(let t=0;t<8;t++){let n=t/8*$;e.box(.27,.3,.18,Math.sin(n)*.68,3.88,Math.cos(n)*.68,Ep,.05,[0,n,0])}e.cyl(.5,.5,.45,0,3.8,0,Ap).cone(.72,1.35,0,4.2,0,kp).ball(.09,0,5.57,0,J).cyl(.02,.02,.5,0,5.55,0,Y).box(.36,.2,.03,.19,5.83,0,jp,.01);for(let[t,n]of[[.785,2.6],[.785,1.2],[-.5,1.9],[2.1,1.9]]){let r=Math.sin(t),i=Math.cos(t);e.box(.36,.55,.08,r*.64,n,i*.64,Dp,.04,[0,t,0]).lit(.9).box(.24,.42,.08,r*.67,n+.06,i*.67,jp,.04,[0,t,0]).lit(0)}},"cl-gate":e=>{e.box(2.6,3.1,.2,0,-2.3,.1,Ep,.08).cyl(1.3,1.3,.2,0,.7,.1,Ep,[Math.PI/2,0,0]).lit(.5).box(2,3,.05,0,-2.2,.2,`#9fd0f5`,.02).cyl(1,1,.05,0,.775,.2,`#9fd0f5`,[Math.PI/2,0,0]).lit(0),Fp(e,0,0,0,.8);for(let t of e.parts.slice(-6))t.scale(1.1,1,.1),t.translate(-.35,-1.75,.25);Fp(e,0,0,0,.6);for(let t of e.parts.slice(-6))t.scale(1.1,1,.1),t.translate(.45,.2,.25);for(let[t,n]of[[-.05,1.3],[.35,.95],[-.42,.85]])e.box(.3,n,.03,t,-1.45,.235,Ap,.01).cone(.21,.4,t,n-1.45,.235,kp,void 0,[1,1,.1]);for(let t of[-1,1])e.cyl(.15,.17,3.1,t*1.2,-2.3,.22,Ap).ball(.2,t*1.2,.9,.22,J);for(let t=0;t<7;t++){let n=(t/6-.5)*2.4;e.ball(.13,Math.sin(n)*1.18,.8+Math.cos(n)*1.18,.24,t%2?Ap:jp)}},rainbow:e=>{[`#f58f9d`,`#ffbd7a`,`#ffe07f`,`#a5dca0`,`#8fc7f2`,`#bda5ee`].forEach((t,n)=>e.lit(.75).ring(1.22-n*.115,.062,0,-.5,.14,t,[0,0,0],Math.PI)),e.lit(0);for(let t of[-1,1]){Fp(e,0,0,0,.55);for(let n of e.parts.slice(-6))n.scale(1,1,.7),n.translate(t*.95,-.5,.25)}},"cl-banner":e=>{e.cyl(.04,.04,.8,0,.42,.12,J,[0,0,Math.PI/2]).box(.64,1.35,.06,0,-.55,.12,Tp,.02);for(let t of[-1,1])e.ball(.06,t*.37,.82,.12,J).box(.3,.3,.055,t*.16,-.7,.12,Tp,.02,[0,0,Math.PI/4]);Ip(e,0,.3,.17,.25,jp).ball(.2,0,-.25,.15,Q,[1.2,.6,.2])},"cl-moon":e=>{e.lit(.9);for(let t=0;t<15;t++){let n=.55+t/14*4.1,r=Math.sin(t/14*Math.PI);e.ball(.08+r*.17,Math.sin(n)*.55*-1,Math.cos(n)*.55,.25,`#ffe9a0`,[1.15,1.15,.8])}e.lit(0).tube([[.1,.45,.25],[.3,.2,.25],[.32,0,.25]],.014,J),Ip(e.lit(),.32,-.14,.25,.2,jp).lit(0)},"cl-star":e=>{Ip(e.lit(),0,0,.14,.42,jp).lit(0);for(let t of[-1,1])e.ball(.03,t*.08,.03,.27,Np).ball(.035,t*.14,-.04,.25,kp,[1,.6,.5])},chimes:e=>{Fp(e,0,0,0,.5);for(let t of e.parts)t.scale(1,1,.7),t.translate(0,.62,.28);for(let t=0;t<5;t++){let n=-.34+t*.17,r=.75-Math.abs(t-2)*.13;e.cyl(.008,.008,.35,n,.15,.28,J).cyl(.045,.045,r,n,.18-r,.28,[kp,Tp,jp,Dp,Z][t])}e.cyl(.008,.008,.95,0,-.55,.36,J),Ip(e,0,-.68,.36,.17,jp)},"cl-table":e=>{Fp(e,0,.42,0,1.05),e.cyl(.35,.45,.8,0,.3,0,Ap).cyl(1.05,1,.14,0,1.1,0,Ep).cyl(.95,.95,.02,0,1.235,0,Ap).ring(1.05,.045,0,1.18,0,J)},"cl-pot":e=>{e.turn([[0,0],[.22,0],[.38,.22],[.28,.46],[0,.5]],0,0,0,wp).ball(.07,0,.55,0,J).tube([[.32,.18,0],[.5,.28,0],[.55,.45,0]],.055,wp).ring(.15,.035,-.37,.27,0,wp,[0,0,0]);for(let t=0;t<6;t++){let n=t*1.05;e.ball(.07,Math.sin(n)*.35,.22,Math.cos(n)*.35,Q,[1.1,.8,1])}},"cl-cup":e=>e.cyl(.28,.24,.04,0,0,0,Ep).turn([[0,0],[.11,0],[.19,.2],[.17,.2],[.1,.03]],0,.04,0,Op).cyl(.16,.16,.02,0,.18,0,Q).ball(.09,0,.22,0,Q,[1.2,.8,1]).ring(.07,.02,.21,.14,0,Op,[0,0,0]),"cl-cake":e=>{e.cyl(.4,.36,.05,0,0,0,J).cyl(.32,.32,.2,0,.05,0,Op).cyl(.23,.23,.17,0,.25,0,wp);for(let t=0;t<9;t++){let n=t*.698;e.ball(.075,Math.sin(n)*.3,.25,Math.cos(n)*.3,Q),t<6&&e.ball(.055,Math.sin(n*1.5)*.2,.42,Math.cos(n*1.5)*.2,Q)}Ip(e,0,.6,0,.16,jp)},"cl-pouf":e=>{Fp(e,0,.3,0,.78),e.cyl(.42,.44,.12,0,.58,0,Op).ball(.42,0,.7,0,Op,[1,.25,1]).ball(.05,0,.8,0,J)},sheep:e=>{let t=`#f7d9c8`;for(let t=0;t<34;t++){let n=1-t/33*1.8,r=t*2.4,i=Math.sqrt(Math.max(0,1-n*n));e.ball(.27,Math.sin(r)*i*.55,1.02+n*.48,Math.cos(r)*i*.62-.1,t%3?Q:Mp)}e.ball(.55,0,1,-.1,Q);for(let n of[-1,1])for(let r of[-.4,.25])e.cyl(.12,.13,.5,n*.3,.05,r,t).cyl(.14,.15,.14,n*.3,0,r,Dp);e.ball(.45,0,1.55,.55,t,[1,.95,.9]);for(let t=0;t<6;t++)e.ball(.19,Math.sin(t*1.05)*.22,1.95,.45+Math.cos(t*1.05)*.18,Q);for(let n of[-1,1]){e.ball(.17,n*.5,1.6,.5,t,[1.35,.6,.6],[0,0,-n*.4]);for(let t=0;t<4;t++)e.ball(.24,n*(.62+t*.1),1.5+t*.15,-.25-t*.12,t%2?wp:Ap,[.25,1.25-t*.15,.7],[-.5,0,-n*.6])}e.face(1.58,.92,.82).ball(.06,0,1.45,.96,kp,[1.3,.8,.6]).ring(.36,.05,0,1.2,.42,kp,[1.2,0,0]).ball(.09,0,1.13,.78,J).spin(.7)},"cl-fountain":e=>{e.turn([[0,0],[.8,0],[.92,.15],[.95,.5],[.82,.5],[.78,.32],[0,.32]],0,0,0,Ap).lit(.45).cyl(.8,.8,.03,0,.38,0,`#9fe0f5`).lit(0).cyl(.13,.19,.95,0,.3,0,Ep).turn([[0,0],[.2,.02],[.52,.2],[.47,.22],[0,.12]],0,1.2,0,Ap).lit(.45).cyl(.44,.44,.02,0,1.38,0,`#9fe0f5`);for(let t=0;t<6;t++){let n=t*1.05,r=Math.sin(n),i=Math.cos(n);e.tube([[r*.48,1.4,i*.48],[r*.6,1.2,i*.6],[r*.66,.42,i*.66]],.035,`#c5effa`)}e.lit(0).cyl(.06,.09,.35,0,1.35,0,Ep),Ip(e,0,1.92,0,.26,jp);for(let t=0;t<8;t++){let n=t*.785;e.ball(.1,Math.sin(n)*.92,.5,Math.cos(n)*.92,t%2?Op:jp)}},"cl-balloon":e=>{e.turn([[0,0],[.42,0],[.56,.62],[.49,.62],[.36,.1],[0,.1]],0,0,0,`#d8a466`).ring(.53,.06,0,.64,0,Y);for(let t of[.15,.33,.5])e.ring(.43+t*.18,.025,0,t,0,`#b98150`);for(let t=0;t<4;t++){let n=t*1.571+.785;e.tube([[Math.sin(n)*.5,.62,Math.cos(n)*.5],[Math.sin(n)*.46,1.85,Math.cos(n)*.46]],.018,Y)}e.turn([[.42,0],[.75,.5],[.93,1.05],[.82,1.6],[.45,1.95],[0,2.05]],0,1.8,0,Pp);for(let t=0;t<8;t++){let n=t/8*$,r=Math.sin(n),i=Math.cos(n);e.tube([[r*.43,1.8,i*.43],[r*.76,2.3,i*.76],[r*.94,2.85,i*.94],[r*.83,3.4,i*.83],[r*.45,3.76,i*.45],[0,3.86,0]],.05,t%2?kp:Q),Ip(e,0,0,0,.17,jp);for(let t of e.parts.slice(-6))t.translate(0,0,.93),t.rotateY(n+.39),t.translate(0,2.85,0)}for(let t of[-1,1])e.ball(.12,t*.55,.4,.12,Dp,[.8,1.3,.8])},"cl-lamp":e=>{e.cyl(.35,.4,.1,0,0,0,J).cyl(.045,.045,1.9,0,.08,0,J).lit(.55),Fp(e,0,2.1,0,.62,Q,Q).lit(0);for(let[t,n]of[[-.2,.35],[.05,.55],[.25,.3]])e.cyl(.008,.008,n,t,1.95-n,.12,J),Ip(e.lit(),t,1.92-n,.12,.11,jp).lit(0)},"star-jar":e=>{e.cyl(.34,.34,.05,0,0,0,Tp).lit(.25).cyl(.33,.33,.7,0,.04,0,`#cfe6fb`).lit(0).cyl(.36,.36,.12,0,.74,0,kp).ball(.07,0,.9,0,J);for(let t=0;t<9;t++){let n=t*2.4;Ip(e.lit(),0,0,0,.13,t%2?jp:`#fff3bd`).lit(0);for(let r of e.parts.slice(-6))r.translate(0,0,.33),r.rotateY(n),r.translate(0,.15+t%4*.15,0)}},"cl-chest":e=>{e.box(1.3,.65,.85,0,0,0,Ep,.1).box(1.34,.12,.89,0,.55,0,J,.04).box(1.3,.8,.16,0,.62,-.42,Dp,.07,[-.2,0,0]);for(let t of[-.45,.45])e.box(.12,.62,.88,t,0,0,J,.03);e.ball(.09,0,.45,.45,jp),[[-.35,.05],[0,.15],[.33,0],[-.12,-.12],[.2,-.15]].forEach(([t,n],r)=>Ip(e.lit(),t,.78+r%2*.07,n,.2,r%2?jp:`#fff0a8`).lit(0))},"cl-bird":e=>{e.ball(.33,0,.42,0,Tp,[1,1,1.1]).ball(.22,0,.36,.16,Ap,[1,1,.8]).cone(.07,.17,0,.42,.42,J,[Math.PI/2,0,0]).box(.2,.07,.4,0,.42,-.45,wp,.03,[.4,0,0]);for(let t of[-1,1])e.ball(.2,t*.31,.42,-.05,wp,[.35,.8,1.2],[.3,0,0]).cyl(.02,.02,.13,t*.1,0,.05,J);e.face(.53,.29,.5);for(let t of[-.05,.04])e.leaf(t,.7,0,.22,.04,-.3,t*9,wp);e.spin(.9)}},Rp={counter:e=>{e.box(4.9,.25,1.15,0,0,0,`#2c5f5c`,.04).box(5.1,2.05,1.4,0,.2,0,Yf,.07),e.box(5.5,.13,1.9,0,2.2,0,qf,.06).box(5.42,.24,1.82,0,2.34,0,Kf,.1);for(let t of[-.45,0,.45])e.box(5.36,.012,.03,0,2.578,t,qf,.005);for(let t of[-1,1])for(let n=0;n<4;n++){let r=-1.83+n*1.22;e.box(1.06,1.6,.09,r,.42,t*.71,Xf,.05).box(.8,1.32,.06,r,.56,t*.76,`#93d0c5`,.05).ball(.065,r+(n%2?-.43:.43),1.3,t*.79,Y)}for(let t of[-1,1]){e.add(new Fo(.05,.05,4.9,12),Y,[0,.34,t*.9],[0,0,Math.PI/2]);for(let n of[-2,0,2])e.box(.07,.07,.2,n,.3,t*.82,Y,.02)}},machine:e=>{e.box(1.65,.16,1.05,0,.05,0,`#5c6370`,.06).box(1.65,1.35,.42,0,.18,-.29,Zf,.12).box(1.7,.52,1.05,0,1.28,0,Zf,.2).box(1.72,.07,1.07,0,1.36,0,`#e9edf0`,.03),e.box(1.3,.05,.55,0,.2,.2,`#c4cad2`,.02);for(let t=0;t<7;t++)e.box(.05,.02,.48,-.54+t*.18,.245,.2,`#6d7380`,.008);for(let t of[-.38,.38])e.cyl(.13,.11,.16,t,1.13,.18,`#c4cad2`).cyl(.06,.05,.1,t,1.03,.18,`#8f95a1`).box(.1,.09,.42,t,1.15,.46,Jf,.04).turn([[0,0],[.12,0],[.17,.27],[.14,.27],[.11,.05]],t,.27,.18,Q).cyl(.135,.13,.02,t,.48,.18,`#8a4f33`);e.cyl(.17,.17,.05,0,1.54,.52,Q,[Math.PI/2,0,0]).box(.03,.12,.02,.02,1.56,.56,`#d9534f`,.008,[0,0,-.6]);for(let[t,n]of[[-.6,J],[-.4,Xf],[.42,q],[.62,q]])e.ball(.06,t,1.56,.53,n);e.cyl(.035,.03,.6,.74,.62,.42,`#c4cad2`,[.25,0,.1]);for(let t of[-.45,0,.45])for(let n of[0,.17])e.turn([[0,0],[.12,0],[.18,.2],[.15,.2],[.11,.04]],t,1.8+n,-.12,n?Q:`#f3e6da`)},cake:e=>{e.turn([[0,0],[.42,0],[.34,.05],[.12,.1],[.12,.14],[.68,.18],[.72,.23],[0,.23]],0,0,0,`#cfe8e3`),e.cyl(.54,.54,.22,0,.23,0,`#f3c79a`).cyl(.55,.55,.06,0,.43,0,Q).cyl(.54,.54,.2,0,.48,0,`#f3c79a`).cyl(.565,.565,.13,0,.66,0,`#f7a9a3`);for(let t=0;t<12;t++){let n=t/12*$,r=.1+t%3*.05;e.ball(.1,Math.sin(n)*.52,.66-r/2,Math.cos(n)*.52,`#f7a9a3`,[.9,1+r*4,.5],[0,n,0])}for(let t=0;t<8;t++){let n=t/8*$,r=Math.sin(n)*.38,i=Math.cos(n)*.38;e.ball(.11,r,.81,i,Q,[1,.75,1]).ball(.055,r,.89,i,Q),t%2&&e.ball(.075,r,.92,i,`#d8434f`,[1,1.15,1]).ball(.03,r,1,i,X,[1.6,.4,1.6])}},table:e=>{e.turn([[0,0],[.78,0],[.74,.1],[.3,.2],[.14,.4],[.12,1.2],[.17,1.5],[.42,1.78],[0,1.78]],0,0,0,Jf),e.cyl(1.36,1.3,.12,0,1.76,0,qf).cyl(1.38,1.38,.12,0,1.88,0,Kf).cyl(1.24,1.24,.02,0,1.993,0,`#fff6e6`).ring(1.24,.022,0,2.005,0,`#e8c9a0`).cyl(.95,.95,.012,0,2.01,0,`#fffdf6`)},stool:e=>{for(let t=0;t<4;t++){let n=(t+.5)*Math.PI/2;e.cyl(.055,.045,1.08,Math.sin(n)*.36,0,Math.cos(n)*.36,Jf,[Math.cos(n)*-.16,0,Math.sin(n)*.16]).ball(.06,Math.sin(n)*.45,.04,Math.cos(n)*.45,Y)}e.ring(.36,.03,0,.42,0,Y).cyl(.56,.5,.12,0,1.02,0,qf).turn([[0,0],[.55,0],[.63,.08],[.6,.18],[.35,.24],[0,.22]],0,1.12,0,Xf).ring(.61,.025,0,1.2,0,Q).ball(.05,0,1.345,0,q,[1,.5,1])},cup:e=>{e.turn([[0,0],[.26,0],[.3,.03],[.5,.09],[.51,.115],[.28,.06],[0,.05]],0,0,0,`#f7a9a3`),e.turn([[0,.06],[.16,.06],[.19,.1],[.3,.28],[.335,.62],[.3,.63],[.27,.3]],0,0,0,Q).cyl(.3,.29,.03,0,.53,0,`#8a4f33`).ring(.33,.014,0,.5,0,`#f7a9a3`),e.ball(.075,-.045,.562,0,`#f3dcbd`,[1,.12,1]).ball(.075,.045,.562,0,`#f3dcbd`,[1,.12,1]).ball(.07,0,.562,.07,`#f3dcbd`,[1,.12,1.3]),e.ring(.15,.042,.33,.36,0,Q,[0,0,0]).box(.3,.02,.07,.02,.1,.41,Y,.01,[0,.35,.03]).ball(.055,-.17,.125,.34,Y,[1.4,.35,1])},sofa:e=>{e.box(2.1,.62,4.05,0,.24,0,Zf,.2).box(.72,2.2,3.95,-.7,.3,0,Zf,.32);for(let t of[-1.8,1.8])e.box(2.14,1.25,.52,0,.3,t,Zf,.25).add(new Fo(.27,.27,.06,24),Qf,[1.06,1.27,t],[0,0,Math.PI/2]).ball(.05,1.1,1.27,t,Y);for(let t of[-.77,.77]){e.box(1.5,.42,1.52,.3,.83,t,q,.18).box(1.52,.03,1.54,.3,1.02,t,`#ecd3b4`,.012).box(.4,1.12,1.48,-.28,1.18,t,Qf,.19,[0,0,.16]);for(let n of[1.55,1.95])for(let r of[-.32,.32])e.ball(.04,-.12-(n-1.2)*.16,n,t+r,`#c9625c`)}e.box(.3,.82,.86,.1,1.24,1.08,J,.15,[.1,.3,.32]).box(.26,.68,.7,.18,1.24,-1.16,Xf,.13,[-.12,-.35,.3]),e.box(.95,.09,.7,.32,1.52,-1.8,q,.04).box(.95,.75,.08,.32,.8,-2.09,q,.035);for(let t=0;t<4;t++)e.box(.1,.78,.03,-.03+t*.24,.79,-2.135,t%2?Xf:Qf,.012).box(.1,.03,.7,-.03+t*.24,1.595,-1.8,t%2?Xf:Qf,.012);for(let t of[-.82,.82])for(let n of[-1.75,1.75])e.cyl(.1,.06,.28,t,0,n,Jf)},plant:e=>{e.turn([[0,0],[.4,0],[.44,.06],[.58,.78],[.66,.8],[.66,1],[.56,1],[.54,.86],[0,.86]],0,.06,0,`#e08f58`).cyl(.55,.62,.07,0,0,0,`#f3c08f`).ring(.5,.03,0,.42,0,q).ring(.535,.03,0,.56,0,q).cyl(.54,.54,.05,0,.9,0,`#5d3a2e`);for(let t=0;t<11;t++){let n=t*2.4,r=t>6,i=r?.18+t%2*.12:.62+t%3*.1,a=r?1.1:.85,o=t%3?X:Z,s=new ec(1,16,12);s.scale(.27,a*.62,.05),s.translate(0,a*.95,0),s.rotateX(i),s.rotateY(n),s.translate(0,.95,0),e.add(s,o,[0,0,0]);let c=new Fo(.012,.03,a*1.45,6);c.translate(0,a*.73,.045),c.rotateX(i),c.rotateY(n),c.translate(0,.95,0),e.add(c,`#c4e3a4`,[0,0,0])}},rug:e=>{[[2.75,`#e0a53a`],[2.62,J],[2.36,q],[1.86,Qf],[1.72,`#f7b9ad`],[1.06,q],[.5,Qf]].forEach(([t,n],r)=>e.cyl(t,t+.015,.05,0,r*.008,0,n));for(let t=0;t<24;t++){let n=t/24*$;e.ball(.085,Math.sin(n)*2.11,.075,Math.cos(n)*2.11,t%2?Xf:Zf,[1,.12,1])}for(let t=0;t<12;t++){let n=t/12*$;e.ball(.2,Math.sin(n)*1.39,.088,Math.cos(n)*1.39,q,[.55,.06,1.1],[0,n,0])}},window:e=>{e.box(3.7,3.2,.12,0,-1.65,.06,`#efe0c8`,.04).box(3.5,3,.16,0,-1.55,.08,Q,.05).box(3,2.5,.04,0,-1.3,.15,`#a5dcef`,.015).box(3,.9,.03,0,-1.3,.158,`#c9edf5`,.01);for(let[t,n,r]of[[-.8,.45,.2],[-.58,.5,.26],[-.32,.44,.18]])e.ball(r,t,n,.17,Q,[1,.75,.08]);e.ball(.22,.95,.62,.17,`#ffe59a`,[1,1,.1]).ball(.95,-.75,-1.25,.165,`#a9d891`,[1,.6,.04]).ball(.8,.8,-1.25,.17,`#83c17d`,[1,.8,.045]);for(let[t,n]of[[.45,.62],[1.1,.8],[-1.1,.5]])e.box(.06,.3,.03,t,-1.05,.185,Jf,.01).ball(.24,t,-1.05+n,.185,X,[.9,1.35,.1]);e.box(.14,2.5,.1,0,-1.3,.2,Q,.04).box(3,.12,.1,0,-.1,.2,Q,.04).ball(.05,.13,-.35,.27,Y),e.box(4,.16,.5,0,-1.78,.25,Kf,.06),e.box(2.3,.3,.34,0,-1.62,.3,`#e08f58`,.07);for(let t=0;t<9;t++){let n=-1+t*.25;e.ball(.15,n,-1.26+t%2*.05,.3,t%2?X:Z).ball(.085,n+.04,-1.12+t%3*.06,.37,[Zf,J,Q][t%3])}for(let t=0;t<6;t++){let n=-1.68+t*.672,r=t%2?q:J;e.box(.68,.62,.1,n,1.02,.42,r,.03,[-.5,0,0]).add(new Fo(.336,.336,.09,24),r,[n,1,.56],[Math.PI/2,0,0])}e.box(4.15,.16,.3,0,1.52,.2,qf,.06)},board:e=>{e.box(3,2.4,.12,0,-1.2,.07,qf,.05);for(let t of[-1,1])e.box(3,.2,.2,0,t*1.1-.1,.1,Kf,.05).box(.2,2.4,.2,t*1.4,-1.2,.1,Kf,.05);e.box(2.62,2.02,.06,0,-1.01,.12,`#2f4a48`,.02).box(1.15,.13,.025,.12,.62,.155,`#f7b9ad`,.012),e.turn([[0,0],[.09,0],[.13,.18],[.11,.18]],-.72,.58,.17,Q).ring(.06,.02,-.58,.67,.17,Q,[0,0,0]);for(let t=0;t<4;t++){let n=.25-t*.3,r=[1.15,.9,1.3,1][t];e.box(r,.075,.025,-1.05+r/2,n,.155,q,.012);for(let t=0;t<3;t++)e.ball(.018,.4+t*.13,n+.03,.165,`#9db5b0`);e.box(.28,.085,.025,.98,n,.155,J,.012)}e.box(.9,.05,.14,.5,-1.02,.24,Kf,.02).box(.22,.05,.05,.4,-.97,.25,Q,.02).box(.18,.05,.05,.7,-.97,.24,`#f7b9ad`,.02);for(let t of[-1,1])e.add(new Fo(.018,.018,.95,8),Jf,[t*.42,1.36,.06],[0,0,t*1.1]);e.ball(.055,0,1.57,.08,Y)},shelf:e=>{e.box(3.3,.16,.82,0,-.5,.41,Kf,.05).box(3.2,.05,.72,0,-.55,.38,qf,.02);for(let t of[-1.2,1.2])e.box(.09,.42,.09,t,-.92,.06,Y,.03).box(.08,.08,.6,t,-.72,.3,Y,.03,[-.55,0,0]);let t=(t,n,r,i)=>{e.turn([[0,0],[.22,0],[.26,.05],[.26,n-.1],[.2,n],[0,n]],t,-.34,.42,r).cyl(.265,.265,n*.42,t,-.3,.42,i).cyl(.22,.24,.1,t,n-.35,.42,qf).ball(.06,t,n-.21,.42,Y).box(.26,.18,.02,t,-.2+n*.25,.685,Q,.01)};t(-1.22,.68,`#d9efec`,`#8a4f33`),t(-.58,.86,`#d9efec`,J),t(.06,.62,`#d9efec`,Zf),e.turn([[0,0],[.2,0],[.3,.22],[.26,.42],[.16,.5],[0,.5]],.72,-.34,.42,Xf).ball(.05,.72,.2,.42,Y).ring(.14,.035,.99,-.1,.42,Xf,[0,0,0]).cyl(.035,.06,.3,.42,-.16,.42,Xf,[0,0,.8]),e.turn([[0,0],[.13,0],[.17,.24],[.15,.24],[0,.2]],1.3,-.34,.42,`#e08f58`);for(let t=0;t<6;t++)e.ball(.1,1.3+Math.sin(t)*.1,0+t%3*.07,.42+Math.cos(t)*.1,t%2?X:Z)},lamp:e=>{e.turn([[0,0],[.62,0],[.6,.08],[.2,.16],[.08,.3],[0,.3]],0,0,0,qf).cyl(.05,.06,3.5,0,.2,0,Y).ball(.1,0,1.4,0,qf).ball(.09,0,3.2,0,qf),e.turn([[.8,0],[.42,.98],[.4,.98],[.78,0]],0,3.38,0,J);for(let t=0;t<20;t++){let n=t/20*$;e.add(new Fo(.014,.022,1.04,6),`#d99b2c`,[Math.sin(n)*.61,3.87,Math.cos(n)*.61],[-.37*Math.cos(n),0,.37*Math.sin(n)])}e.ring(.8,.045,0,3.38,0,q).ring(.41,.035,0,4.36,0,q).ball(.22,0,3.55,0,`#fff6d6`).cyl(.4,.4,.02,0,4.34,0,`#ffe2a0`);for(let t=0;t<16;t++){let n=t/16*$;e.ball(.045,Math.sin(n)*.8,3.31,Math.cos(n)*.8,t%2?Zf:q)}e.cyl(.01,.01,.4,.3,3.05,.2,Y).ball(.045,.3,3.03,.2,Zf)},cat:e=>{let t=`#f2a950`,n=`#d07f35`;e.ball(.7,0,.62,-.02,t,[1,.93,.95]).ball(.47,0,.6,.31,q,[.86,1,.8]).ball(.78,0,1.62,.05,t,[1.1,.88,.95]).ball(.4,0,1.45,.52,q,[1.05,.62,.75]);for(let r of[-1,1]){e.add(new Fo(.03,.27,.52,20),t,[r*.5,2.22,.02],[0,0,-r*.3],[1,1,.6]).add(new Fo(.02,.17,.36,16),`#f7a9a3`,[r*.49,2.18,.12],[.06,0,-r*.3],[1,1,.45]),e.ball(.19,r*.27,.5,.48,t,[.8,1.7,.85]).ball(.17,r*.27,.15,.6,q,[.95,.75,1.15]).ball(.27,r*.52,.22,.2,t,[.8,.75,1.3]);for(let t of[-1,0,1])e.box(.36,.014,.014,r*.72,1.46+t*.08,.66,Q,.005,[0,r*.45,r*t*.22]);for(let t of[1.75,1.58])e.box(.2,.06,.05,r*.79,t,.2,n,.02,[0,r*1.2,0])}for(let t of[-.17,0,.17])e.box(.075,.3,.05,t,2.02-Math.abs(t)*.35,.47,n,.024,[-.8,0,-t*.8]);e.face(1.66,.8,1.1).ball(.065,0,1.53,.83,`#e2706f`,[1.25,.8,.7]);for(let t of[-1,1])e.ring(.075,.016,t*.075,1.45,.81,`#7a4b3a`,[0,0,Math.PI],Math.PI);e.ring(.47,.065,0,1.08,.05,Yf,[Math.PI/2,0,0]).ball(.115,0,1,.53,Y).box(.13,.02,.03,0,.96,.64,Jf,.008);for(let r=0;r<9;r++){let i=r/8,a=i*2.6;e.ball(.17-i*.03,.55+Math.sin(a)*.42,.24+i*.95,-.42+Math.cos(a)*.12,r===8?q:r%3==2?n:t,[1,1.05,1])}},barista:e=>{let t=`#8f74b8`,n=`#f1e7f8`,r=`#f09a35`;e.ball(.86,0,1.15,0,t,[1,1.24,.95]).ball(.66,0,1.12,.27,n,[1,1.4,.9]).ball(.84,0,2.6,0,t,[1.06,.95,1]);for(let t of[-1,1])e.ball(.42,t*.27,2.58,.45,n,[.95,1.1,.85]).ball(.27,t*.36,.1,.3,r,[1,.42,1.45]);e.ball(.45,0,2.38,.46,n,[1.1,.75,.8]),e.ball(.7,0,.98,.3,Yf,[.98,1.02,.92]).box(.6,.34,.06,0,.72,.93,Xf,.03,[-.02,0,0]).box(.04,.3,.03,.12,.95,.965,Y,.01,[0,0,.15]).box(.05,.62,.05,-.33,1.5,.76,Yf,.02,[-.35,0,-.12]).box(.05,.62,.05,.33,1.5,.76,Yf,.02,[-.35,0,.12]),e.ring(.62,.13,0,1.98,.02,Zf).box(.24,.52,.12,.3,1.45,.76,Zf,.05,[-.2,.3,.15]).box(.25,.07,.13,.33,1.5,.77,q,.03,[-.2,.3,.15]),e.ball(.5,-.88,1.35,.05,t,[.32,1.12,.6],[0,0,-.35]).ball(.5,.86,1.5,.3,t,[.32,.95,.55],[-1.1,0,.45]),e.turn([[0,0],[.12,0],[.18,.26],[.155,.26],[.1,.05]],.92,1.72,.78,Q).cyl(.15,.15,.02,.92,1.93,.78,`#8a4f33`).ring(.075,.022,1.12,1.86,.78,Q,[0,0,0]),e.face(2.66,.86,1.1).add(new Fo(.02,.17,.32,16),r,[0,2.44,.98],[Math.PI/2+.12,0,0],[1,1,.7]),e.ball(.68,0,3.16,-.06,Zf,[1.02,.7,1]).cyl(.72,.75,.17,0,3,-.05,`#c9625c`).ball(.1,0,3.64,-.06,q).ball(.16,0,3.2,.6,q,[1,1,.3],[-.3,0,0]).ball(.07,0,3.2,.655,`#8a4f33`,[.8,1.2,.5],[-.3,0,0])}},zp=`#9aa3b5`,Bp=`#737c92`,Vp=`#fff8ee`,Hp=`#f7a9a3`,Up=(e,t,n,r=!1)=>{e.ball(.32,0,t,n,zp,[1.1,.88,.95]).ball(.17,0,t-.07,n+.2,Vp,[1.05,.62,.75]);for(let i of[-1,1])e.add(new Fo(.012,.12,.23,14),zp,[i*.2,t+.26,n],[0,0,-i*.3],[1,1,.6]).add(new Fo(.01,.075,.16,10),Hp,[i*.2,t+.245,n+.045],[.06,0,-i*.3],[1,1,.45]),r?e.ring(.05,.013,i*.13,t+.02,n+.29,`#3d2a30`,[0,0,Math.PI],Math.PI):e.ball(.046,i*.13,t+.01,n+.28,`#3d2a30`,[1,1.25,.6]).ball(.015,i*.13+.012,t+.03,n+.31,Q),e.ball(.045,i*.21,t-.07,n+.23,`#f59a94`,[1,.6,.4]);for(let r of[-.07,0,.07])e.box(.032,.12,.02,r,t+.17,n+.19,Bp,.009,[-.8,0,-r*1.6]);return e.ball(.028,0,t-.03,n+.325,`#e2706f`,[1.25,.8,.7])},Wp=e=>{e.ball(.27,0,.25,0,zp,[1,.95,.95]).ball(.18,0,.25,.11,Vp,[.86,1,.8]);for(let t of[-1,1])e.ball(.075,t*.11,.18,.2,zp,[.8,1.7,.85]).ball(.068,t*.11,.055,.25,Vp,[.95,.75,1.15]);for(let t=0;t<8;t++){let n=t/7,r=n*2.6;e.ball(.066-n*.012,.21+Math.sin(r)*.16,.09+n*.38,-.16+Math.cos(r)*.05,t===7?Vp:t%3==2?Bp:zp)}return Up(e,.66,.03)},Gp=e=>{e.ball(.36,0,.17,0,zp,[1.1,.5,.95]);for(let t of[-.12,.04,.2])e.ring(.17,.018,t,.2,-.04,Bp,[0,Math.PI/2,0],Math.PI);for(let t=0;t<10;t++){let n=-.6+t*.24;e.ball(.07,Math.cos(n)*.36,.09,Math.sin(n)*.32,t===9?Vp:t%3==2?Bp:zp)}let t=e.parts.length;Up(e,.24,.14,!0);for(let n of e.parts.slice(t))n.translate(-.22,-.02,.03),n.rotateY(-.35);return e.ball(.055,-.02,.06,.37,Vp,[1.3,.8,1])},Kp=(e,t,n,r)=>e.cyl(.36,.36,.035,0,t,0,n).cone(.23,.5,0,t+.02,0,n,[.12,0,.12]).cyl(.225,.235,.06,0,t+.03,0,r).ball(.05,-.06,t+.52,.06,r),qp={"kitten-coffee-shop":e=>Gp(e),"kitten-flower-shop":e=>{Wp(e);for(let t=0;t<6;t++){let n=t/6*$;e.bloom(Math.sin(n)*.24,.92,.02+Math.cos(n)*.2,.09,[`#f59a94`,`#fff6e8`,`#f2c14e`][t%3],`#eeb63f`,5)}},"kitten-bedroom":e=>Gp(e).cone(.2,.42,-.27,.42,.14,`#8ea6e0`,[0,0,.7]).ball(.07,-.52,.7,.14,Q),"kitten-ramen-shop":e=>Wp(e).ball(.075,.27,.62,.2,zp,[.8,1.8,.85]).ball(.07,.27,.76,.22,Vp).box(.62,.08,.58,0,.78,.03,`#e05a4e`,.035).ball(.05,0,.42,.24,Y),"kitten-treehouse":e=>Wp(e).ring(.2,.05,0,.44,.03,`#e2725b`).leaf(0,.92,0,.34,.09,.5,.6,Z).leaf(0,.92,0,.28,.08,-.5,.2,Z),"kitten-gamer-room":e=>{Gp(e),e.ring(.3,.03,-.29,.25,.09,`#39315c`,[0,-.35,0],Math.PI);for(let t of[-1,1])e.lit().ball(.09,-.29+t*.31,.24,.09+t*.11,`#ff6bc8`,[.6,1,1])},"kitten-potion-shop":e=>Kp(Wp(e),.88,`#6a4aa3`,J),"kitten-night-train":e=>Wp(e).cyl(.24,.25,.12,0,.88,.02,`#34508a`).cyl(.29,.25,.08,0,.98,.02,`#34508a`).box(.3,.03,.18,0,.88,.27,`#22304f`,.012,[.2,0,0]).ball(.04,0,.97,.28,Y),"kitten-sea-palace":e=>{Wp(e).ring(.17,.035,0,.67,.3,`#ef7f5f`,[0,0,0]).tube([[.33,.55,.2],[.42,.7,.1],[.4,1.12,.05]],.032,`#ef7f5f`).ring(.3,.02,0,.67,.03,`#ef7f5f`)},"kitten-cat-cafe":e=>Wp(e).ball(.075,.27,.62,.2,zp,[.8,1.8,.85]).ball(.07,.27,.76,.22,Vp).box(.36,.3,.05,0,.14,.29,`#f4a6a8`,.05).ball(.05,0,.27,.32,Q,[1.2,1,.4]),"kitten-mushroom-house":e=>{Wp(e).turn([[0,.04],[.42,0],[.38,.14],[.2,.3],[0,.34]],0,.84,0,`#e0604f`);for(let t=0;t<6;t++){let n=t*1.05;e.ball(.055,Math.sin(n)*.27,1.08,Math.cos(n)*.27,Q,[1,.6,1])}},"kitten-cloud-castle":e=>{Wp(e);for(let t of[-1,1])for(let n=0;n<3;n++)e.ball(.15,t*(.3+n*.09),.42+n*.11,-.16,Q,[.9,1.15-n*.2,.35],[0,0,-t*.7]);e.lit().ring(.17,.022,0,1.1,.02,J).lit(0)},"kitten-space-station":e=>{Wp(e);for(let t of e.parts)t.scale(.92,.92,.92);e.ball(.3,0,.22,-.02,Q,[1.05,.95,.92]).box(.3,.16,.08,0,.18,.22,`#b9c4dc`,.03).ball(.03,-.07,.28,.27,`#ef7f5f`).ball(.03,.03,.28,.27,`#5fc7c0`).box(.34,.34,.16,0,.12,-.32,`#d6deee`,.05);for(let t of[-1,1])e.ball(.1,t*.3,.34,.12,Q,[.8,1.5,.9],[.4,0,t*.9]).ball(.075,t*.4,.42,.18,`#ef7f5f`).ball(.1,t*.14,-.02,.1,Q,[.9,1.4,.9]).ball(.09,t*.14,-.14,.13,`#ef7f5f`,[1,.7,1.3]);e.ring(.29,.05,0,.42,.02,`#b9c4dc`).ring(.41,.035,0,.64,.02,Q,[0,0,0]).tube([[0,.2,-.38],[.3,.1,-.6],[.2,-.3,-.7],[.5,-.5,-.5]],.025,q)}},Jp=`#f2a0ac`,Yp=`#f8c6cb`,Xp=`#9cc5a1`,Zp=`#7fae8a`,Qp=`#b79be0`,$p=`#f7b58a`,em=`#a9cfd6`,tm=`#fbe3df`,nm=(e,t,n,r,i,a,o,s=X)=>{let c=Math.sin(o)*a*.5,l=Math.cos(o)*a*.5;return e.tube([[t*.7,r,n*.7],[t+c*.4,(r+i)/2,n+l*.4],[t+c,i,n+l]],.022,s),[t+c,i,n+l]},rm={"f-counter":e=>{e.box(4.2,.2,1.2,0,0,0,Zp,.04).box(4.3,1.95,1.4,0,.18,0,tm,.08).box(4.7,.24,1.8,0,2.12,0,Kf,.1);for(let t of[-1,1]){for(let n=0;n<9;n++)e.box(.36,1.72,.06,-1.88+n*.47,.32,t*.71,n%2?Yp:Q,.03);e.box(4.36,.1,.08,0,1.92,t*.74,Xp,.03).box(4.36,.14,.08,0,.2,t*.74,Xp,.03)}e.ball(.34,0,1.12,.76,Q,[1,1,.14]).bloom(0,1.12,.84,.26,Jp,J,6,Math.PI/2),e.cyl(.13,.13,1.1,1.55,2,-.3,$p,[0,0,Math.PI/2]).cyl(.04,.04,1.4,1.55,1.85,-.3,Y,[0,0,Math.PI/2]).box(1,.02,.6,1.55,2.36,.05,$p,.008)},bunny:e=>{let t=`#fff3ea`;e.ball(.74,0,.95,0,t,[1,1.2,.92]).ball(.76,0,2.2,0,t,[1.08,.92,.98]);for(let n of[-1,1])e.ball(.25,n*.32,3.28,-.05,t,[.85,2.6,.55],[0,0,-n*.16]).ball(.17,n*.33,3.28,.06,`#f7b7b7`,[.75,2.5,.4],[0,0,-n*.16]).ball(.26,n*.32,.12,.28,t,[1,.5,1.5]).ball(.24,n*.72,1.3,.32,t,[.75,1.5,.8],[-.7,0,n*.4]);e.ball(.66,0,.92,.2,Xp,[1,1.08,.92]).box(.56,.32,.06,0,.7,.8,Zp,.03).bloom(0,.92,.88,.13,Jp,J,5,Math.PI/2).box(.07,.6,.05,-.3,1.35,.62,Xp,.02,[-.4,0,-.1]).box(.07,.6,.05,.3,1.35,.62,Xp,.02,[-.4,0,.1]),e.face(2.26,.72,1.1).ball(.06,0,2.14,.76,`#e58a8a`,[1.2,.8,.7]).ball(.17,0,2.02,.66,Q,[1.2,.7,.6]).ball(.22,0,.8,-.72,Q),e.bloom(.42,2.86,.32,.2,`#ef8d9b`,J,6,.6,.6).bloom(.1,2.93,.36,.13,J,Q,5,.6)},ribbons:e=>{e.box(1.1,.1,.55,0,0,0,qf,.04);for(let t of[-1,1])e.box(.08,.55,.4,t*.5,.05,0,qf,.03);e.cyl(.035,.035,1.05,0,-.15,0,Y,[0,0,Math.PI/2]),[Jp,J,Qp,Xp].forEach((t,n)=>{let r=-.33+n*.22;e.cyl(.2,.2,.15,r,.3,0,t,[0,0,Math.PI/2]).cyl(.23,.23,.025,r-.085,.36,0,q,[0,0,Math.PI/2]).tube([[r,.3,.19],[r,.12,.27],[r+.03,.115,.4]],.03,t)})},bouquet:e=>{e.turn([[0,0],[.2,0],[.3,.3],[.24,.55],[.3,.66],[.26,.66],[0,.5]],0,0,0,`#d5ecef`).ring(.25,.035,0,.52,0,Jp);for(let t=0;t<9;t++)e.leaf(0,.6,0,.7,.13,.95,t*.7,t%2?X:Z);e.ball(.4,0,.92,0,Zp,[1,.8,1]);for(let t=0;t<12;t++){let n=t*2.4,r=t?.17+.3*Math.sqrt(t/12):0;e.bloom(Math.sin(n)*r,1.27-r*.75,Math.cos(n)*r,.18,[`#ef8d9b`,Q,$p,Qp][t%4],t%4==1?J:`#fff1c9`,6,r*1.7,n)}},"f-stand":e=>{for(let t of[-1.6,1.6])e.box(.12,2.9,.12,t,0,-.65,qf,.04).box(.12,1.1,.12,t,0,.65,qf,.04).box(.1,.1,1.5,t,.55,0,qf,.03);[[.55,1,.45],[1.45,.2,0],[2.35,-.6,-.5]].forEach(([t,,n],r)=>{e.box(3.45,.12,.72,0,t,n,Kf,.04);for(let i=0;i<4;i++){let a=-1.23+i*.82,o=[$p,Xp,Yp,q][(i+r)%4],s=t+.12;$f(e,a,s,n,.27,.4,o);let c=(i+r*2)%4;if(c===0)for(let t=0;t<7;t++)e.leaf(a,s+.35,n,.55,.1,t%2?.35:.75,t*.9,t%2?X:Z);if(c===1){e.ball(.27,a,s+.5,n,X,[1,.8,1]);for(let t=0;t<6;t++)e.bloom(a+Math.sin(t*1.05)*.19,s+.66,n+Math.cos(t*1.05)*.19,.11,Jp,J,5,.6,t*1.05)}if(c===2&&e.ball(.22,a,s+.52,n,`#7fbf8e`,[.9,1.1,.9]).ball(.1,a+.2,s+.6,n,`#7fbf8e`,[.8,1.3,.8]).bloom(a,s+.78,n,.12,`#ef8d9b`),c===3){e.ball(.25,a,s+.5,n,Z,[1,.75,1]);for(let t=0;t<7;t++)e.ball(.075,a+Math.sin(t*.9)*.2,s+.62+t%2*.07,n+Math.cos(t*.9)*.2,t%2?Qp:Q)}}}),e.toRight()},"f-window":e=>{let t=(t,n,r,i,a=0)=>{e.box(t*2,1.9-a,n,0,-1.5+a,r,i,.03).add(new Fo(t,t,n,40),i,[0,.35,r],[Math.PI/2,0,0])};t(1.65,.16,.08,Q),t(1.42,.05,.16,`#b5e3f1`,.1),e.ball(.8,-.6,-1.25,.18,`#a9d891`,[1,.6,.04]).ball(.7,.7,-1.2,.185,`#83c17d`,[1,.7,.045]).ball(.2,.65,.95,.19,`#ffe59a`,[1,1,.1]);for(let[t,n,r]of[[-.55,.65,.18],[-.35,.72,.22],[-.12,.65,.16]])e.ball(r,t,n,.19,Q,[1,.75,.08]);e.box(.1,3.2,.1,0,-1.4,.2,Q,.03).box(2.85,.1,.1,0,.3,.2,Q,.03),e.box(3.7,.16,.6,0,-1.72,.3,Kf,.06);for(let[t,n]of[[-1.2,Jp],[0,J],[1.2,Qp]]){$f(e,t,-1.56,.34,.2,.3,$p);for(let n=0;n<5;n++)e.leaf(t,-1.3,.34,.3,.07,.7,n*1.26,X);e.bloom(t,-.96,.4,.17,n,Q,6,1)}for(let t of[-1,1])for(let n=0;n<7;n++)e.leaf(t*(1.62+n%2*.1),-1.3+n*.42,.24,.42,.13,.5,t*(n%2?1.2:-.7),n%2?X:Z)},tulips:e=>ep(e,.55,.85,em,(t,n,r,i,a)=>{let[o,s,c]=nm(e,t,n,.6,1.5+r%3*.13,i,a),l=[`#ef6f7e`,J,`#f59ab0`][r%3];e.ball(.14,o,s+.1,c,l,[.9,1.25,.9]);for(let t=0;t<3;t++)e.ball(.09,o+Math.sin(t*2.1)*.06,s+.2,c+Math.cos(t*2.1)*.06,l,[.8,1.4,.8]);e.leaf(t,.75,n,.7,.07,.25+i*.6,a+.6,Z)},11),sunflowers:e=>ep(e,.6,.95,`#e6a86d`,(t,n,r,i,a)=>{let[o,s,c]=nm(e,t,n,.7,1.75+r%3*.25,i*1.3,a);e.bloom(o,s,c,.34,`#f7c335`,`#7a4b2c`,10,.75,r?a*.4+.5:.7),e.leaf(t,1,n,.6,.15,.8,a+1,X)},7),roses:e=>ep(e,.55,.8,Q,(t,n,r,i,a)=>{let[o,s,c]=nm(e,t,n,.6,1.3+r%2*.13,i*1.3,a),l=r%3?`#f08a98`:`#fbd0d0`;e.ball(.17,o,s+.08,c,l,[1,.85,1]).ring(.11,.045,o,s+.13,c,`#e8707f`).ball(.07,o,s+.19,c,l),e.leaf(t,.8,n,.45,.11,.9,a+.8,X)},11),lavender:e=>{e.box(1.5,.12,.9,0,0,0,qf,.03);for(let t of[-.42,.42])for(let n of[.08,.36])e.box(1.55,.22,.07,0,n,t,Kf,.03);for(let t of[-.74,.74])for(let n of[.08,.36])e.box(.07,.22,.86,t,n,0,Kf,.03);e.box(1.4,.35,.78,0,.1,0,`#5d3a2e`,.03);for(let t=0;t<24;t++){let n=-.6+t%8*.17+t*3%4*.02,r=-.26+Math.floor(t/8)*.26,i=.5+t*5%4*.07;e.cyl(.014,.018,i,n,.42,r,Z);for(let t=0;t<4;t++)e.ball(.055-t*.007,n,.42+i+t*.07,r,t%2?Qp:`#9b7fd0`,[1,1.1,1])}},lemon:e=>{$f(e,0,0,0,.62,.95,`#8fbcc7`),e.ring(.56,.03,0,.42,0,Q).tube([[0,.8,0],[.06,1.5,.02],[0,2.3,0]],.09,Jf);for(let[t,n,r,i]of[[0,3.1,0,.78],[.42,2.7,.3,.5],[-.45,2.75,.2,.5],[.1,2.7,-.45,.5],[.05,3.6,.05,.48]])e.ball(i,t,n,r,i>.6?X:Z,[1,.92,1]);for(let t=0;t<26;t++){let n=t*2.4,r=-.7+t*.062,i=Math.sqrt(Math.max(.05,1-r*r))*.86;e.leaf(Math.sin(n)*i,3.05+r*.9,Math.cos(n)*i,.3,.1,.9,n,t%2?Z:X),t%3==0&&e.ball(.13,Math.sin(n+1)*(i+.02),2.98+r*.85,Math.cos(n+1)*(i+.02),`#fbd64a`,[.9,1.2,.9])}},wreath:e=>{e.ring(.85,.12,0,0,.16,qf,[0,0,0]);for(let t=0;t<30;t++){let n=t/30*$,r=.85+(t%3-1)*.13;e.ball(.17,Math.sin(n)*r,Math.cos(n)*r,.24,t%2?X:Z,[.55,1.1,.4],[0,0,-n+(t%2?.7:-.7)])}for(let t=0;t<9;t++){let n=t/9*$;e.bloom(Math.sin(n)*.86,Math.cos(n)*.86,.33,t%3?.17:.25,[Jp,Q,Qp][t%3],J,6,Math.PI/2)}for(let t of[-1,1])e.ball(.2,t*.22,-1.02,.36,Jp,[1.2,.7,.4],[0,0,t*.4]).box(.13,.55,.04,t*.14,-1.6,.34,Jp,.015,[0,0,t*.2]);e.ball(.1,0,-1.02,.42,`#e27f8d`)},"f-shelf":e=>{for(let t of[-1.1,.2]){e.box(3.4,.14,.75,0,t,.38,Kf,.05);for(let n of[-1.35,1.35])e.box(.08,.3,.5,n,t-.28,.27,Q,.03)}let t=(t,n,r,i)=>e.turn([[0,0],[.17,0],[.22,i*.45],[.1,i*.75],[.13,i],[0,i]],t,n,.4,r);t(-1.35,.34,Qp,.6),t(-.85,.34,em,.8),t(.95,.34,Jp,.55),t(1.4,.34,q,.72);for(let t=0;t<3;t++)e.bloom(-.85+(t-1)*.16,1.3+t%2*.13,.42,.16,[Q,`#ef8d9b`,Q][t],J,6,.9).tube([[-.85,1,.4],[-.85+(t-1)*.16,1.28+t%2*.13,.4]],.018,X);$f(e,.1,.34,.4,.28,.4,$p),e.ball(.27,.1,.8,.4,X,[1.1,.7,1]);for(let[t,n]of[[-.18,5],[.12,8],[.4,6]])for(let r=0;r<n;r++)e.ball(.1,t+Math.sin(r*1.3)*.05,.66-r*.13,.74+Math.cos(r)*.03,r%2?X:Z,[1,.8,.45]);for(let[t,n]of[[-1.25,Yp],[-.72,Xp]]){$f(e,t,-.96,.4,.23,.34,n);for(let n=0;n<7;n++)e.leaf(t,-.66,.4,.42,.07,.35+n%2*.4,n*.9,n%2?X:Z)}e.books(.55,-.96,.38,6,[Jp,Zp,q,Qp],.62,.45)},"f-table":e=>{e.turn([[0,0],[.62,0],[.55,.08],[.1,.2],[.07,1.5],[.3,1.72],[0,1.72]],0,0,0,Q);for(let t=0;t<4;t++){let n=t*Math.PI/2+.78;e.tube([[.08*Math.sin(n),.5,.08*Math.cos(n)],[.42*Math.sin(n),.85,.42*Math.cos(n)],[.25*Math.sin(n),1.25,.25*Math.cos(n)],[.7*Math.sin(n),1.7,.7*Math.cos(n)]],.035,Q)}e.cyl(1.15,1.12,.1,0,1.7,0,Q).cyl(1.05,1.05,.02,0,1.79,0,Xp).cyl(.7,.7,.02,0,1.8,0,tm);for(let t=0;t<12;t++){let n=t/12*$;e.ball(.1,Math.sin(n)*.7,1.81,Math.cos(n)*.7,tm,[1,.12,1])}},can:e=>{e.turn([[0,0],[.38,0],[.42,.05],[.36,.72],[.28,.78],[0,.78]],0,0,0,`#7fb7c4`).ring(.4,.025,0,.18,0,Q).ring(.37,.025,0,.62,0,Q),e.tube([[.34,.25,0],[.62,.45,0],[.85,.85,0]],.06,`#7fb7c4`).cyl(.17,.09,.12,.9,.85,0,Y,[0,0,-.7]).tube([[-.3,.7,0],[-.62,.68,0],[-.66,.35,0],[-.38,.15,0]],.04,Y).tube([[-.24,.74,0],[0,1.08,0],[.24,.74,0]],.04,Y).bloom(0,.42,.4,.16,Jp,J,5,Math.PI/2)},"rug-f":e=>{e.cyl(2.5,2.51,.05,0,0,0,Zp).cyl(2.36,2.37,.05,0,.01,0,`#cfe5c8`).cyl(1.7,1.71,.05,0,.02,0,Xp).cyl(1.58,1.59,.05,0,.03,0,tm);for(let t=0;t<16;t++){let n=t/16*$;e.ball(.2,Math.sin(n)*2.03,.062,Math.cos(n)*2.03,t%2?Jp:Q,[1,.06,1]).ball(.08,Math.sin(n)*2.03,.072,Math.cos(n)*2.03,J,[1,.1,1])}for(let t=0;t<8;t++){let n=t/8*$;e.ball(.34,Math.sin(n)*.62,.085,Math.cos(n)*.62,Yp,[.7,.03,1.4],[0,n,0])}e.ball(.3,0,.09,0,J,[1,.05,1])},"f-card":e=>e.box(.55,.04,.4,0,0,0,qf,.015).box(.62,.42,.04,0,.05,0,Q,.015,[-.15,0,0]).bloom(-.14,.28,.035,.1,Jp,J,5,1.4).box(.22,.035,.02,.13,.32,.02,Zp,.008,[-.15,0,0]).box(.18,.035,.02,.11,.23,.035,Qp,.008,[-.15,0,0]),"f-pot":e=>{e.turn([[0,0],[.5,0],[.7,.78],[.78,.8],[.78,1.02],[.66,1.02],[.6,.5],[0,.5]],0,0,0,`#e58f66`).ring(.63,.035,0,.4,0,q).ring(.66,.035,0,.56,0,q).cyl(.62,.62,.03,0,.55,0,`#5d3a2e`);for(let t=0;t<6;t++){let n=t/6*$;e.ball(.07,Math.sin(n)*.6,.22,Math.cos(n)*.6,Q)}}},im=`#3a3566`,am=`#524b8a`,om=`#282444`,sm=`#5fdcec`,cm=`#ff7ac6`,lm=`#a5e65c`,um=`#9a7bf2`,dm=`#b7b5d3`,fm=`#ffcf5a`,pm=(e,t,n,r,i,a)=>{for(let o of[-1,1])e.ball(.5*i,t+o*.31*i,n+.22*i,r,a,[1,1,.35]).box(.98*i,.6*i,.32*i,t+o*.2*i,n-.48*i,r,a,.12*i,[0,0,-o*.78]);return e},mm=(e,t,n,r,i,a,o)=>(t.forEach((s,c)=>[...s].forEach((l,u)=>{o[l]&&e.box(a,a,.03,n+(u-(s.length-1)/2)*a,r-(c+1)*a+t.length*a/2,i,o[l],.004)})),e),hm=[`.xxx.`,`xxxxx`,`xoxox`,`xxxxx`,`xxxxx`,`x.x.x`],gm=[`x...x`,`.xxx.`,`xoxox`,`xxxxx`,`x.x.x`],_m={"g-desk":e=>{e.box(5.2,.18,1.8,0,2.1,0,im,.07).box(5.1,.04,1.5,0,2.26,.05,am,.015);for(let t of[-1,1])e.box(.18,2.1,1.5,t*2.35,0,0,om,.05).box(.5,.12,1.7,t*2.35,0,0,om,.05);e.box(1.3,1.2,1.4,1.6,.9,0,am,.06);for(let t of[.97,1.35,1.73])e.box(1.15,.32,.06,1.6,t,.72,dm,.03).box(.4,.05,.05,1.6,t+.2,.77,om,.02);e.lit().box(5.1,.06,.05,0,2.13,.91,sm,.02).lit(0).box(1.9,.015,.75,-.55,2.29,.4,om,.005)},monitor:e=>{e.cyl(.42,.46,.06,0,0,0,om).box(.12,.6,.1,0,.05,-.05,om,.03).box(1.75,1.1,.12,0,.42,0,om,.05).lit(.85).box(1.6,.95,.03,0,.5,.06,`#5a62d8`,.01).box(1.6,.22,.03,0,.5,.065,lm,.01).ball(.13,.5,1.25,.08,fm,[1,1,.2]),mm(e,gm,-.25,.9,.09,.09,{x:cm,o:Q}).lit(0)},keys:e=>{e.box(1.3,.08,.45,0,0,0,om,.035);for(let t=0;t<3;t++)for(let n=0;n<11;n++)e.lit(.9).box(.085,.05,.095,-.54+n*.108,.07,-.13+t*.125,[sm,um,cm][(n+t)%3],.02).lit(0)},"g-mouse":e=>e.box(.6,.02,.55,0,0,0,am,.008).ball(.15,0,.06,0,Q,[.8,.6,1.25]).lit().box(.03,.04,.12,0,.13,-.08,cm,.012).lit(0),pc:e=>{e.box(.72,1.4,1.2,0,.05,0,om,.07).box(.6,1.2,.05,0,.15,.6,im,.03);for(let t=0;t<3;t++)e.lit().ring(.17,.03,0,.36+t*.4,.63,[sm,cm,lm][t],[0,0,0]).lit(0).ball(.05,0,.36+t*.4,.63,dm);e.box(.03,1.15,.95,.36,.17,0,am,.01).lit(.8).box(.03,.06,.8,.38,.5,0,sm,.01).box(.03,.06,.8,.38,.85,0,cm,.01).lit(0);for(let t of[-.25,.25])for(let n of[-.5,.5])e.cyl(.05,.05,.06,t,0,n,dm)},"g-chair":e=>{for(let t=0;t<5;t++){let n=t/5*$;e.tube([[0,.32,0],[Math.sin(n)*.45,.25,Math.cos(n)*.45],[Math.sin(n)*.75,.16,Math.cos(n)*.75]],.06,om).ball(.09,Math.sin(n)*.75,.09,Math.cos(n)*.75,dm)}e.cyl(.09,.09,.75,0,.3,0,dm).box(1.5,.3,1.5,0,1,0,om,.14).box(1.1,.1,1.3,0,1.24,0,um,.05).box(1.35,1.9,.32,0,1.35,.72,om,.15,[.12,0,0]).box(.85,1.6,.08,0,1.5,.95,um,.04,[.12,0,0]).box(.9,.42,.3,0,3.05,.95,um,.13,[.12,0,0]),pm(e,0,2.55,1.06,.26,cm);for(let t of[-1,1])e.box(.2,.1,1,t*.82,1.75,.1,dm,.05).box(.1,.6,.12,t*.82,1.15,.2,om,.04).box(.2,1.3,.35,t*.68,1.6,.72,um,.09,[.12,0,0])},neon:e=>{e.box(2.5,1.5,.08,0,-.75,.05,om,.04).lit(),e.tube([[-.6,.42,.14],[-.95,.3,.14],[-1.05,-.3,.14],[-.8,-.5,.14],[-.45,-.12,.14],[.45,-.12,.14],[.8,-.5,.14],[1.05,-.3,.14],[.95,.3,.14],[.6,.42,.14],[-.6,.42,.14]],.045,cm).box(.4,.07,.05,-.55,.1,.14,sm,.03).box(.07,.4,.05,-.55,-.065,.14,sm,.03).ring(.075,.025,.45,.13,.14,lm,[0,0,0]).ring(.075,.025,.68,.13,.14,fm,[0,0,0]).lit(0)},hexes:e=>{let t=[[0,0,sm],[.78,.45,um],[.78,-.45,cm],[-.78,.45,cm],[-.78,-.45,um],[1.56,0,sm],[0,.9,lm]];for(let[n,r,i]of t)e.lit(.95).box(.44,.74,.12,n,r-.37,.07,i,.04).box(.44,.74,.12,n,r-.37,.07,i,.04,[0,0,$/6]).box(.44,.74,.12,n,r-.37,.07,i,.04,[0,0,-$/6]).lit(0)},speaker:e=>e.box(.5,.95,.5,0,0,0,om,.07).lit(.8).ring(.17,.025,0,.32,.26,sm,[0,0,0]).ring(.1,.02,0,.7,.26,cm,[0,0,0]).lit(0).ball(.14,0,.32,.24,dm,[1,1,.35]).ball(.08,0,.7,.24,dm,[1,1,.35]),headset:e=>{e.cyl(.22,.25,.06,0,0,0,dm).cyl(.035,.035,.75,0,.04,0,dm).box(.35,.08,.14,0,.76,0,dm,.035).ring(.3,.05,0,.6,0,Q,[0,0,0],Math.PI);for(let t of[-1,1])e.cyl(.17,.17,.13,t*.3,.44,0,Q,[0,0,Math.PI/2]).lit(.9).ring(.11,.022,t*.375,.505,0,cm,[0,Math.PI/2,0]).lit(0);e.tube([[-.3,.42,.05],[-.25,.28,.28],[-.08,.26,.36]],.02,om).ball(.04,-.06,.26,.37,om)},figures:e=>{e.box(2.8,.12,.65,0,-.55,.34,im,.04).lit(.9).box(2.7,.04,.05,0,-.58,.64,cm,.015).lit(0),e.box(.32,.36,.22,-1.05,-.38,.35,sm,.08).ball(.2,-1.05,.12,.35,dm).box(.24,.05,.05,-1.05,.1,.54,om,.02).cone(.06,.18,-1.05,.28,.35,cm).box(.05,.6,.04,-.78,-.4,.42,dm,.015).box(.2,.05,.05,-.78,-.24,.42,fm,.015);for(let t of[-1,1])e.box(.12,.12,.16,-1.05+t*.08,-.43,.36,om,.03);e.ball(.3,-.3,-.25,.36,lm,[1,.8,1]).ball(.04,-.38,-.2,.65,om).ball(.04,-.2,-.2,.65,om).turn([[0,0],[.18,0],[.18,.08],[.05,.14],[.05,.28],[.22,.42],[.25,.7],[.21,.7],[0,.45]],.42,-.43,.36,fm);for(let t of[-1,1])e.ring(.1,.025,.42+t*.27,.12,.36,fm,[0,0,0]);for(let t=0;t<27;t++){let n=t%3,r=Math.floor(t/3)%3,i=Math.floor(t/9);(n===2||r===2||i===2)&&e.box(.15,.15,.15,.95+n*.155,-.43+r*.155,.2+i*.155,[cm,sm,fm,lm,Q][t*7%5],.02)}},"poster-a":e=>mm(e.box(1.3,1.7,.05,0,-.85,.04,Q,.02).box(1.16,1.56,.03,0,-.78,.06,um,.01),hm,0,.12,.085,.17,{x:fm,o:om}).box(.8,.1,.03,0,-.62,.085,Q,.01),"poster-b":e=>{e.box(1.3,1.7,.05,0,-.85,.04,Q,.02).box(1.16,1.56,.03,0,-.78,.06,`#2f7fa8`,.01).cone(.17,.35,0,.35,.09,cm,void 0,[1,1,.3]).box(.34,.65,.05,0,-.28,.085,Q,.02).ball(.1,0,.12,.12,sm,[1,1,.3]).cone(.13,.35,0,-.66,.09,fm,[Math.PI,0,0],[1,1,.3]);for(let t of[-1,1])e.box(.15,.3,.04,t*.22,-.32,.085,cm,.02,[0,0,t*.3]);for(let[t,n]of[[-.4,.5],[.4,.2],[-.42,-.1],[.42,-.55]])e.ball(.04,t,n,.08,fm,[1,1,.3])},tvbench:e=>{e.box(3.4,.75,1,0,.2,0,im,.07).box(3.5,.1,1.1,0,.92,0,am,.04);for(let t of[-1.5,1.5])e.box(.12,.22,.8,t,0,0,om,.03);for(let t of[-1.1,0,1.1])e.box(1,.55,.05,t,.3,.5,t?dm:om,.03);e.books(-.4,.33,.35,6,[cm,sm,lm,fm],.42,.3).lit(.9).box(3.3,.05,.04,0,.21,.52,um,.015).lit(0).toRight()},"g-tv":e=>{e.box(1,.07,.4,0,0,0,om,.03).box(.2,.25,.1,0,.05,0,om,.03).box(2.9,1.7,.12,0,.2,0,om,.05).lit(.8).box(2.72,1.52,.03,0,.29,.06,`#54c1e8`,.01).box(2.72,.32,.03,0,.29,.068,`#7cd15f`,.01).box(.6,.18,.03,.55,.95,.07,`#d98a4e`,.01).box(.2,.18,.04,-.3,1.25,.07,fm,.02).ball(.2,-.95,1.45,.07,Q,[1.5,.7,.1]).ball(.17,.95,1.55,.07,Q,[1.5,.7,.1]).box(.3,.55,.04,1.05,.6,.07,`#3fae58`,.02),mm(e,gm,-.65,.78,.085,.075,{x:cm,o:Q}).lit(0).toRight()},gbox:e=>e.box(.75,.16,.5,0,0,0,Q,.05).box(.77,.04,.52,0,.06,0,om,.015).lit().box(.2,.03,.03,0,.065,.26,sm,.01).lit(0).toRight(),gamepad:e=>{e.box(.6,.12,.3,0,.06,0,Q,.06);for(let t of[-1,1])e.ball(.15,t*.27,.1,.1,Q,[.8,.65,1.3],[0,t*.3,0]).cyl(.05,.05,.06,t*.12,.17,.08,om);e.box(.15,.03,.045,-.24,.17,-.04,om,.01).box(.045,.03,.15,-.24,.17,-.04,om,.01).lit(.8),[[0,-.05,cm],[.055,0,sm],[0,.05,lm],[-.055,0,fm]].forEach(([t,n,r])=>e.ball(.028,.24+t,.185,-.04+n,r)),e.lit(0).scale(1.35).spin(.5)},beanbag:e=>{e.turn([[0,0],[.85,0],[1.02,.3],[.9,.72],[.6,.95],[0,.88]],0,0,0,cm).ball(.66,0,.98,-.42,cm,[1.15,.85,.7]).ball(.08,0,1.52,-.5,Q);for(let t=0;t<6;t++){let n=t/6*$;e.tube([[Math.sin(n)*.86,.02,Math.cos(n)*.86],[Math.sin(n)*1.02,.32,Math.cos(n)*1.02],[Math.sin(n)*.89,.74,Math.cos(n)*.89]],.018,`#ffb1dd`)}e.spin(.8)},"rug-g":e=>{e.box(4.6,.05,3.6,0,0,0,om,.02).box(4.4,.05,3.4,0,.01,0,am,.02),mm(e,[`..x....x..`,`...x..x...`,`..xxxxxx..`,`.xx.xx.xx.`,`xxxxxxxxxx`,`x.xxxxxx.x`,`x.x....x.x`,`...xx.xx..`],0,0,0,.36,{x:sm});let t=e.parts.length;for(let n=2;n<t;n++){let t=e.parts[n];t.rotateX(-Math.PI/2),t.translate(0,.058,0)}},arcade:e=>{e.box(1.6,1.9,1.5,0,0,0,im,.06).box(1.6,2.4,.9,0,1.7,-.3,im,.06).box(1.72,.62,1.25,0,3.75,-.1,um,.08).lit().box(1.5,.42,.05,0,3.85,.54,fm,.02).lit(0),mm(e.lit(0),hm,-.45,4.07,.58,.055,{x:cm,o:Q}),mm(e,gm,.45,4.07,.58,.06,{x:`#3aa8c0`,o:Q}),e.box(1.4,1.35,.08,0,2.2,.2,om,.03,[-.15,0,0]).lit(.85).box(1.2,1.12,.04,0,2.32,.25,`#3a2f8f`,.02,[-.15,0,0]);for(let t=0;t<6;t++)e.ball(.055,-.45+t%3*.45,2.95+Math.floor(t/3)*.24,.24-Math.floor(t/3)*.04,[lm,cm][t%2]);e.box(.26,.1,.05,.1,2.5,.34,sm,.02).lit(0),e.box(1.6,.16,.7,0,1.85,.55,dm,.06,[.15,0,0]).cyl(.035,.035,.26,-.4,1.98,.6,om).ball(.1,-.4,2.27,.6,cm);for(let[t,n]of[[.1,sm],[.35,fm],[.6,lm]])e.lit(.8).cyl(.08,.08,.06,t,1.98,.6,n).lit(0);e.box(.9,.8,.05,0,.5,.75,om,.03),pm(e,0,.95,.79,.24,cm).box(1.62,.12,1.52,0,0,0,om,.03);for(let t of[-1,1])e.lit().box(.04,1.6,.05,t*.81,.2,.7,sm,.015).lit(0);e.spin(.55)},"g-fridge":e=>{e.box(1.2,1.7,1.1,0,.08,0,sm,.16).box(1,.1,.9,0,0,0,om,.03).box(1.08,1.5,.08,0,.18,.54,`#8deaf3`,.06).box(.07,.5,.09,-.4,.8,.6,Q,.03).box(.3,.2,.03,.2,1.3,.59,fm,.02),pm(e,.25,.75,.59,.16,cm).ball(.09,-.05,.5,.58,lm,[1,1,.3])},soda:e=>e.cyl(.13,.13,.36,0,.02,0,cm).cyl(.11,.13,.04,0,.37,0,dm).cyl(.13,.11,.03,0,0,0,dm).cyl(.133,.133,.1,0,.15,0,Q).tube([[.03,.4,0],[.05,.62,0],[.16,.7,0]],.02,sm),robot:e=>{e.box(.95,.95,.75,0,.42,0,Q,.24).box(1.2,.9,.95,0,1.45,0,Q,.3).box(.95,.58,.1,0,1.6,.44,om,.2).lit();for(let t of[-1,1])e.box(.13,.22,.05,t*.2,1.8,.5,sm,.05);e.tube([[-.1,1.72,.5],[0,1.68,.5],[.1,1.72,.5]],.018,sm).lit(0),pm(e.lit(),0,.95,.38,.2,cm).lit(0);for(let t of[-1,1])e.cyl(.14,.14,.12,t*.64,1.82,0,um,[0,0,Math.PI/2]).ball(.17,t*.6,.9,.12,um,[.8,1.5,.8],[-.4,0,t*.35]).box(.34,.42,.5,t*.25,0,.05,um,.12);e.cyl(.025,.025,.3,0,2.3,0,dm).lit().ball(.09,0,2.66,0,cm).lit(0).spin(.6)},"g-plant":e=>{$f(e,0,0,0,.42,.55,um),e.ball(.32,0,.95,0,X,[.9,1.6,.9]).ball(.16,.38,1.05,0,Z,[.8,1.4,.8]).ball(.12,.27,.88,0,Z,[1.4,.8,.8]).ball(.14,-.35,.9,.05,Z,[.8,1.3,.8]).bloom(0,1.45,0,.17,cm,fm,6);for(let t=0;t<14;t++)e.ball(.022,Math.sin(t*2.4)*.27,.7+t*.045,Math.cos(t*2.4)*.27,Q)}},vm=`#e0604f`,ym=`#c94a42`,bm=`#f6e6cb`,xm=`#e5cda4`,Sm=`#9a6a48`,Cm=`#7a4f3a`,wm=`#8fb465`,Tm=`#6f9650`,Em=`#d9486a`,Dm=`#6f86d9`,Om=`#3d2a30`,km=`#ffc35c`,Am=(e,t,n,r,i,a,o,s=7)=>{e.turn([[0,a*.12],[i*.92,0],[i,a*.08],[i*.82,a*.55],[i*.45,a*.92],[0,a]],t,n,r,o);for(let o=0;o<s;o++){let s=o*2.4+.4,c=o?.42+o%3*.17:0;e.ball(i*(.1+o%3*.025),t+Math.sin(s)*i*c,n+a*(1-c*c*1.02),r+Math.cos(s)*i*c,Q,[1,.45,1],[Math.cos(s)*c,0,-Math.sin(s)*c])}return e},jm=(e,t,n,r,i)=>e.ball(.2*i,t,n,r,`#d49a58`,[.85,1.1,.85]).ball(.2*i,t,n+.13*i,r,Cm,[1.05,.6,1.05]).cyl(.025*i,.025*i,.12*i,t,n+.2*i,r,Cm),Mm={"rug-leaf":e=>{e.ball(2.2,0,.03,0,Tm,[1.04,.02,.8]).ball(2.05,0,.055,0,wm,[1.03,.02,.78]).box(4,.02,.09,0,.085,0,bm,.008);for(let t=0;t<7;t++)for(let n of[-1,1])e.box(.06,.02,1.2-Math.abs(t-3)*.2,-1.5+t*.48,.085,n*(.55-Math.abs(t-3)*.08),bm,.008,[0,n*.6,0])},"mh-stove":e=>{e.cyl(1,1.05,.2,0,0,0,`#8f8a94`).turn([[0,0],[.92,0],[1,.6],[.88,1.55],[0,1.55]],0,.18,0,bm).cyl(1.02,1.02,.16,0,1.72,0,`#8f8a94`).cyl(.24,.24,2.9,-.55,1.8,-.55,xm),Am(e,-.55,4.6,-.55,.55,.45,vm,6),e.cyl(.42,.42,.12,.62,.72,.62,Y,[Math.PI/2,0,Math.PI/-4]).lit().cyl(.33,.33,.13,.63,.72,.63,`#ff9a4a`,[Math.PI/2,0,Math.PI/-4]).ball(.17,.7,.72,.7,`#ffd76a`,[1,1.3,1]).lit(0);for(let t=0;t<9;t++){let n=t*.7;e.ball(.17,+Math.sin(n),.24,+Math.cos(n),t%2?`#a5a0aa`:`#7d7884`,[1,.7,.8])}},"mh-bed":e=>{e.box(2,.35,3.6,0,.2,0,Sm,.15).box(1.8,.4,3.4,0,.5,0,bm,.18).box(1.25,.32,.75,0,.82,-1.2,Q,.15);for(let t of[-.8,.8])for(let n of[-1.55,1.55])e.cyl(.13,.17,.4,t,0,n,bm);e.ball(1.25,0,.82,.55,wm,[.84,.22,1.02]).box(.07,.03,2.2,0,1.08,.55,Tm,.01);for(let t of[-1,1])for(let n=0;n<4;n++)e.box(.05,.03,.62,t*.3,1.06,-.1+n*.45,Tm,.01,[0,t*.8,t*-.12]);let t=e.parts.length;Am(e,0,0,0,1.18,.85,vm,9);for(let n of e.parts.slice(t))n.scale(1,1,.45),n.translate(0,1.15,-1.62);e.cyl(.5,.6,1.1,0,.15,-1.7,bm)},"mh-table":e=>{e.turn([[0,0],[.5,0],[.32,.35],[.28,1],[.4,1.2],[0,1.2]],0,0,0,bm).turn([[0,.04],[.9,0],[1.1,.2],[1.02,.3],[0,.3]],0,1.16,0,ym).cyl(.98,.98,.03,0,1.45,0,bm);for(let t=0;t<11;t++){let n=t*.571;e.ball(.1,Math.sin(n)*1.03,1.33,Math.cos(n)*1.03,Q,[1,.8,1])}},"mh-stool":e=>{e.turn([[0,0],[.3,0],[.2,.25],[.2,.6],[0,.6]],0,0,0,bm),Am(e,0,.5,0,.55,.38,`#e8935a`,8)},"mh-door":e=>{e.box(2.1,2.7,.22,0,-2.1,.11,Cm,.08).cyl(1.05,1.05,.22,0,.49,.11,Cm,[Math.PI/2,0,0]).box(1.75,2.6,.1,0,-2.08,.22,Sm,.04).cyl(.87,.87,.1,0,.47,.22,Sm,[Math.PI/2,0,0]);for(let t of[-.45,0,.45])e.box(.035,3,.03,t,-2.05,.28,Cm,.01);e.lit(.6).cyl(.36,.36,.05,0,.4,.29,`#a9dcef`,[Math.PI/2,0,0]).lit(0).ring(.37,.06,0,.42,.3,bm,[0,0,0]).box(.05,.7,.05,0,.07,.31,bm,.02).box(.7,.05,.05,0,.4,.31,bm,.02).ball(.1,.62,-.75,.36,J);for(let t of[-1.6,-.2])e.box(.7,.13,.05,-.5,t,.29,Y,.02);let t=e.parts.length;Am(e,0,0,0,1.25,.62,vm,10);for(let n of e.parts.slice(t))n.scale(1,1,.36),n.translate(0,1.42,.12);for(let t of[-1,1])e.leaf(t*1.1,-2.1,.25,.8,.12,0,0,X).leaf(t*.98,-2.1,.3,.5,.1,.2,0,Z)},"mh-window":e=>{e.cyl(1.05,1.05,.18,0,-.09,.09,Sm,[Math.PI/2,0,0]).lit(.5).cyl(.86,.86,.03,0,-.015,.18,`#7fb7d9`,[Math.PI/2,0,0]).lit(0).ball(.55,-.25,-.52,.19,Tm,[1.05,.5,.04]).ball(.42,.4,-.5,.195,wm,[1,.55,.04]).lit(.9).ball(.17,.35,.38,.2,`#fff0b8`,[1,1,.15]).lit(0).box(.08,1.75,.07,0,-.87,.21,bm,.02).box(1.75,.08,.07,0,-.04,.21,bm,.02);for(let t=0;t<12;t++){let n=t/12*$;e.leaf(Math.sin(n)*.95,Math.cos(n)*.95,.2,.26,.07,.6,n,t%2?X:Z)}},"mh-shelf":e=>{e.box(2.5,.16,.7,0,-.55,.36,Sm,.07).box(2.5,.05,.6,0,-.41,.36,wm,.02),[[-.9,Em],[-.3,km],[.3,Dm],[.9,`#8fbf6a`]].forEach(([t,n],r)=>{let i=t,a=.55+r%2*.15;e.cyl(.23,.23,a,i,-.37,.36,n).cyl(.24,.24,.05,i,a-.38,.36,`#e8f4f4`).cyl(.27,.25,.1,i,a-.34,.36,r%2?vm:bm).box(.24,.2,.03,i,-.2,.59,q,.01)});for(let t of[-1.05,1.05])e.box(.12,.3,.45,t,-.8,.25,Cm,.04)},"mh-garland":e=>{let t=e=>[(e-.5)*2.4,.38-Math.sin(e*Math.PI)*.35,.1];e.tube([0,.25,.5,.75,1].map(t),.022,Cm);for(let n=0;n<6;n++){let[r,i]=t((n+.5)/6);n%2?jm(e,r,i-.25,.16,.75):(e.cyl(.05,.06,.18,r,i-.32,.16,bm),Am(e,r,i-.17,.16,.16,.13,vm,4))}},"mh-lamp":e=>{e.cyl(.15,.15,.06,0,.35,.03,Cm,[Math.PI/2,0,0]).tube([[0,.38,.05],[0,.5,.25],[0,.35,.36]],.035,Cm).ball(.24,0,.17,.36,Cm,[1,.6,1]).lit().ball(.22,0,.02,.36,km,[.95,1.35,.95]).lit(0).ball(.04,0,-.29,.36,Cm)},hedgehog:e=>{e.ball(.75,0,.78,-.12,Cm,[1,1,.95]);for(let t=0;t<70;t++){let n=1-t/69*1.5,r=t*2.4,i=Math.sqrt(Math.max(0,1-n*n)),a=Math.cos(r)*i;if(a>.5)continue;let o=new Fo(.01,.09,.34,7);o.rotateX(Math.acos(n)),o.rotateY(r),e.add(o,t%3?Sm:`#c49a6c`,[Math.sin(r)*i*.74,.78+n*.74,-.12+a*.7])}e.ball(.57,0,.72,.24,`#f3d8b1`,[1,1,.85]).ball(.2,0,.72,.72,`#f3d8b1`,[.9,.8,1.3]).ball(.09,0,.76,.98,Om),e.face(.92,.68,.95);for(let t of[-1,1])e.ball(.15,t*.5,1.17,.27,`#f3d8b1`,[1,1,.5]).ball(.17,t*.28,.1,.38,Cm,[1,.6,1.4]).ball(.12,t*.42,.5,.62,`#f3d8b1`,[.9,1,1.4]);e.ball(.2,0,.42,.78,vm).leaf(0,.58,.78,.2,.06,.5,.6,X),e.spin(.5)},snail:e=>{let t=`#f2cf9c`;e.ball(.32,0,.17,.1,t,[.85,.5,2.5]).ball(.27,0,.52,.72,t,[.95,1.35,.9]).ring(.36,.2,0,.72,-.16,`#d98a5e`,[0,Math.PI/2,0]).ball(.34,0,.72,-.16,`#e8a878`,[.95,1,1]);for(let n of[-1,1])e.ring(.2,.05,n*.24,.72,-.16,Sm,[0,Math.PI/2,0]).ball(.09,n*.32,.72,-.16,Sm,[.5,1,1]).tube([[n*.1,.8,.74],[n*.14,1.02,.78],[n*.18,1.15,.8]],.03,t).ball(.07,n*.18,1.18,.8,t).ball(.045,n*.18,1.19,.86,Om).ball(.05,n*.17,.52,.93,`#f59a94`,[1,.6,.5]);e.tube([[-.07,.55,.96],[0,.51,.98],[.07,.55,.96]],.014,Om).spin(1)},"mh-fern":e=>{e.ball(.45,0,.05,0,Tm,[1,.4,1]);for(let t=0;t<9;t++){let n=t*2.4,r=.55+t%3*.1,i=1.5-t%3*.35,a=e=>[Math.sin(n)*r*e*e,i*Math.sin(e*1.9),Math.cos(n)*r*e*e];e.tube([0,.35,.7,1].map(a),.025,X);for(let r=2;r<7;r++)for(let i of[-1,1]){let o=a(r/6.5);e.leaf(...o,.34-r*.03,.05,1.15,n+i*1.3,t%2?X:Z)}}},"mh-glow":e=>{e.ball(.55,0,.03,0,Tm,[1,.35,1]),[[0,0,.95,.42,`#7fe3d2`],[.36,.2,.55,.27,`#a5b8ff`],[-.34,.18,.65,.29,`#c9a5ff`],[.05,.42,.33,.19,`#7fe3d2`]].forEach(([t,n,r,i,a])=>{let[o,s,c,l]=[t,n,r,i];e.lit(.3).cyl(l*.25,l*.36,c,o,.05,s,bm).lit(1),e.turn([[0,l*.15],[l,0],[l*.88,l*.5],[l*.5,l*.9],[0,l]],o,c,s,a).lit(0)})},"mh-basket":e=>{e.turn([[0,0],[.58,0],[.72,.5],[.66,.5],[.54,.1],[0,.1]],0,0,0,`#c9945a`);for(let t of[.12,.3,.46])e.ring(.6+t*.22,.04,0,t,0,`#a87443`);for(let t=0;t<16;t++){let n=t*2.4,r=.36+t%3*.08;e.ball(.13,Math.sin(n)*r,.45,Math.cos(n)*r,[Em,Dm,vm][t%3])}},"mh-logs":e=>{let t=(t,n)=>e.cyl(.21,.21,.95,t,n-.475,0,Sm,[Math.PI/2,0,0]).cyl(.17,.17,.97,t,n-.485,0,`#edcb95`,[Math.PI/2,0,0]).ring(.09,.014,t,n,.49,Sm,[0,0,0]);for(let e of[-.43,0,.43])t(e,.21);for(let e of[-.215,.215])t(e,.57);t(0,.93),e.ball(.13,.5,.42,.2,wm,[1,.5,1.6])},"mh-kettle":e=>{e.turn([[0,0],[.36,0],[.44,.2],[.33,.45],[0,.5]],0,0,0,`#5f9fa0`).ball(.07,0,.55,0,J).ring(.3,.035,0,.45,0,Y,[0,0,0],Math.PI).tube([[.35,.18,0],[.55,.28,0],[.62,.45,0]],.06,`#5f9fa0`);for(let t=0;t<5;t++)e.ball(.06,Math.sin(t*1.257)*.42,.22,Math.cos(t*1.257)*.42,Q,[1,1,1])},"mh-cup":e=>e.ball(.19,0,.17,0,`#d49a58`,[1,.95,1]).cyl(.19,.17,.1,0,.18,0,Cm).cyl(.155,.155,.02,0,.27,0,`#e08a5a`).ring(.08,.022,.23,.17,0,Cm,[0,0,0]),"mh-pie":e=>{e.cyl(.4,.3,.16,0,0,0,`#e3a75f`).cyl(.36,.36,.03,0,.15,0,Em);for(let t of[-.18,0,.18])e.box(.07,.04,.68-Math.abs(t),t,.165,0,`#f0c27c`,.02).box(.68-Math.abs(t),.04,.07,0,.175,t,`#f0c27c`,.02);for(let t=0;t<16;t++){let n=t*.393;e.ball(.06,Math.sin(n)*.39,.165,Math.cos(n)*.39,`#f0c27c`)}},ladybug:e=>{e.ball(.3,0,.2,0,vm,[1,.72,1.1]).ball(.17,0,.19,.3,Om).box(.02,.02,.6,0,.405,-.02,Om,.008);for(let t of[-1,1]){for(let[n,r,i]of[[.13,.12,.38],[.17,-.13,.355]])e.ball(.055,t*n,i,r,Om,[1,.4,1]);e.ball(.045,t*.08,.25,.44,Q).ball(.022,t*.08,.25,.48,Om).tube([[t*.05,.32,.36],[t*.1,.45,.42],[t*.15,.48,.47]],.013,Om)}e.spin(.9)}},Nm=`#9c4456`,Pm=`#bf6472`,Fm=`#a8683f`,Im=`#7d4a32`,Lm=`#34508a`,Rm=`#5674ae`,zm=`#ecd3a8`,Bm=`#c98f55`,Vm=`#8fc4ae`,Hm=`#a9afbd`,Um=e=>{e.box(4,.5,1.9,0,.15,0,Im,.06).box(4.1,.5,2,0,.6,.05,Nm,.2).box(4.1,1.55,.42,0,.95,-.78,Nm,.18);for(let t=0;t<4;t++)e.box(.92,1.25,.12,-1.47+t*.98,1.1,-.56,Pm,.06).ball(.045,-1.47+t*.98,1.72,-.49,J);for(let t of[-1,1])e.box(.16,1.4,1.95,t*2.05,.1,0,Fm,.07).box(.22,.1,1.9,t*2.05,1.46,0,Y,.04);return e.box(4.1,.1,.5,0,2.46,-.78,Fm,.04)},Wm=(e,t,n,r,i,a)=>{e.box(t,n,r,0,0,0,i,.09);for(let i of[-1,1])e.box(.12,n+.03,r+.03,i*t*.3,-.005,0,a,.03).ball(.05,i*t*.3,n*.62,r/2+.03,Y);for(let i of[-1,1])for(let a of[.08,n-.08])e.ball(.1,i*(t/2-.05),a,r/2-.04,Y,[1,1,.8]);return e.tube([[-.18,n,0],[-.13,n+.14,0],[.13,n+.14,0],[.18,n,0]],.035,a)},Gm={"berth-l":e=>Um(e).toRight(),"berth-r":e=>{e.box(4,.5,1.9,0,.15,0,Im,.06).box(4.1,.5,2,0,.6,0,Nm,.2).box(4.15,.1,.16,0,.12,.98,Y,.04);for(let t=0;t<4;t++)e.box(.9,.06,1.7,-1.47+t*.98,1.07,0,Pm,.025).ball(.045,-1.47+t*.98,1.13,0,J);for(let t=0;t<5;t++)e.box(.66,.36,.05,-1.6+t*.8,.22,.95,Fm,.03);e.toRight()},"t-window":e=>{e.box(4.2,2.8,.1,0,-1.35,.06,Im,.05);for(let t of[-1,1])e.box(.3,2.85,.3,t*1.98,-1.38,.15,Fm,.08).box(4.2,.28,.3,0,t*1.27-.09,.15,Fm,.08);e.box(3.75,.07,.09,0,.72,.24,Y,.03).box(4.4,.12,.45,0,-1.5,.24,Im,.05);for(let t of[-1,1])e.ball(.06,t*.5,.8,.28,Y)},"t-table":e=>{e.box(2,.14,1.7,0,1.95,0,Fm,.06).box(2.06,.06,1.76,0,1.98,0,Y,.025).box(1.5,.02,1.74,0,2.085,0,Q,.008);for(let t of[-1,1])e.box(1.5,.35,.03,0,1.75,t*.89,Q,.01);for(let t=0;t<8;t++)e.ball(.055,-.65+t*.186,1.75,.89,Q,[1,1,.4]);e.cyl(.1,.14,1.95,0,0,-.3,Y).cyl(.4,.45,.08,0,0,-.3,Y)},"tea-glass":e=>{e.cyl(.3,.26,.04,0,0,0,Q).cyl(.15,.14,.42,0,.05,0,`#d98a3f`).cyl(.155,.15,.1,0,.42,0,`#e9f4f5`).cyl(.17,.17,.24,0,.05,0,Hm).ring(.1,.022,.22,.19,0,Hm,[0,0,0]);for(let t=0;t<6;t++){let n=t*1.05;e.ball(.035,Math.sin(n)*.17,.17,Math.cos(n)*.17,Q,[1,1,.5])}e.cyl(.012,.012,.6,.05,.1,0,Hm,[0,0,-.15]).cyl(.09,.09,.02,-.08,.48,.05,`#ffd94f`,[.5,0,0])},"t-lamp":e=>{e.cyl(.2,.25,.08,0,0,0,Y).cyl(.035,.035,.45,0,.06,0,Y).lit(.85).turn([[.32,0],[.18,.32],[0,.34],[0,.3],[.29,0]],0,.42,0,`#ffd68f`).lit(0).ring(.32,.022,0,.42,0,Nm);for(let t=0;t<10;t++){let n=t/10*$;e.ball(.022,Math.sin(n)*.32,.38,Math.cos(n)*.32,J)}},biscuits:e=>{e.turn([[0,0],[.2,0],[.36,.07],[.34,.09],[0,.04]],0,0,0,Rm),[[0,0,0],[.15,.05,.01],[-.13,.07,.01],[.02,-.14,.01],[.03,.03,.07]].forEach(([t,n,r],i)=>e.cyl(.11,.11,.05,t,.06+r,n,i%2?`#e0a55c`:`#c98347`,[.12,0,.1*i]));for(let t=0;t<6;t++)e.ball(.018,Math.sin(t*2)*.1,.18-t%2*.03,Math.cos(t*2)*.1,`#6d3f2c`)},rack:e=>{for(let t of[-1.7,0,1.7])e.box(.1,.8,.1,t,-.4,.07,Y,.03).box(.08,.08,1.05,t,-.38,.55,Y,.03);for(let t=0;t<5;t++)e.box(3.7,.05,.06,0,-.32,.16+t*.22,Y,.02);e.box(3.7,.07,.07,0,-.05,1.08,Y,.03);for(let t=0;t<13;t++)e.box(.03,.27,.03,-1.74+t*.29,-.32,1.08,Y,.01);e.box(.95,.5,.65,-1.1,-.27,.5,Vm,.12).box(.08,.52,.67,-1.1,-.28,.5,Im,.02).cyl(.22,.22,.9,1.15,-.5,.5,Lm,[0,0,Math.PI/2]).ring(.225,.025,.85,-.05,.5,q,[0,Math.PI/2,0]).ring(.225,.025,1.45,-.05,.5,q,[0,Math.PI/2,0])},"case-a":e=>Wm(e,1.5,1,.5,Bm,Im).ball(.15,0,.45,.25,Pm,[1,1,.12]).box(.25,.18,.03,-.05,.65,.25,Vm,.01,[0,0,.2]),"case-b":e=>Wm(e,1.2,.8,.5,Lm,zm),"case-c":e=>Wm(e,.95,.5,.42,Pm,zm),curtain:e=>{e.cyl(.05,.05,1.1,0,1.1,.25,Y,[0,0,Math.PI/2]);for(let t=0;t<5;t++)e.box(.2,3.1,.2,-.36+t*.18,-1.55,.22+t%2*.08,t%2?Rm:Lm,.09);e.box(.86,.13,.36,0,-.5,.26,J,.05);for(let t=0;t<6;t++)e.ball(.045,-.38+t*.152,-1.55,.27,J)},"t-pillow":e=>e.box(.6,.32,1.2,0,0,0,Q,.15,[0,0,.1]).box(.62,.05,1.22,0,.13,0,Vm,.02,[0,0,.1]).ball(.08,-.05,.33,0,Vm,[1,.2,1]),"t-blanket":e=>{e.box(1.1,.13,1.4,0,0,0,Rm,.06).box(1.04,.13,1.34,.01,.12,0,Lm,.06);for(let t of[-.35,0,.35])e.box(1.07,.02,.09,.01,.245,t,t?J:q,.008);for(let t of[-.25,.25])e.box(.09,.02,1.36,t,.247,0,q,.008)},conductor:e=>{let t=`#a87650`,n=`#ecd0a6`;e.ball(.84,0,1.12,0,Lm,[1,1.25,.93]).ball(.8,0,2.58,0,t,[1.08,.92,.97]).ball(.33,0,2.38,.58,n,[1.15,.78,.75]);for(let r of[-1,1])e.ball(.24,r*.62,3.12,0,t,[1,1,.55]).ball(.14,r*.62,3.12,.09,n,[1,1,.5]).ball(.28,r*.35,.13,.22,Im,[1,.5,1.4]).ball(.27,r*.8,1.35,.25,Lm,[.75,1.55,.85],[-.6,0,r*.4]).ball(.16,r*.88,1.02,.52,Q).box(.3,.09,.4,r*.62,1.88,.05,J,.04,[0,0,-r*.4]);for(let t=0;t<3;t++)for(let n of[-1,1])e.ball(.05,n*.2,.75+t*.32,.8-t*.03,J);e.box(.36,.3,.1,0,1.68,.62,Q,.04,[-.3,0,0]).ball(.09,0,1.75,.72,Nm,[1.6,.8,.5]),e.face(2.62,.74,1.1).ball(.085,0,2.48,.83,`#3d2a30`,[1.25,.85,.7]).cyl(.62,.58,.22,0,3.14,-.02,Lm).cyl(.74,.62,.22,0,3.34,-.02,Lm).cyl(.6,.6,.07,0,3.13,-.02,J).box(.8,.05,.42,0,3.1,.62,Im,.02,[.25,0,0]).ball(.1,0,3.32,.64,J,[1,1,.4]).box(.28,.42,.04,.95,.95,.72,q,.015,[0,.2,.2]).box(.18,.04,.045,.95,1.2,.73,Nm,.01,[0,.2,.2]).spin(.5)},"t-clock":e=>{e.cyl(.55,.55,.16,0,-.08,.1,Y,[Math.PI/2,0,0]).lit(.3).cyl(.46,.46,.03,0,-.015,.19,q,[Math.PI/2,0,0]).lit(0).box(.04,.3,.03,0,0,.21,Im,.01,[0,0,0]).box(.25,.04,.03,.1,-.02,.21,Im,.01).ball(.04,0,0,.22,Nm);for(let t=0;t<12;t++){let n=t/12*$;e.ball(t%3?.018:.032,Math.sin(n)*.38,Math.cos(n)*.38,.21,Im)}},"rug-t":e=>{e.box(2.4,.05,6,0,0,0,J,.02).box(2.25,.05,5.85,0,.01,0,Nm,.02).box(1.7,.05,5.3,0,.018,0,J,.02).box(1.62,.05,5.22,0,.026,0,Pm,.02);for(let t=0;t<5;t++)for(let[n,r,i]of[[.42,zm,.075],[.3,Nm,.083],[.15,J,.09]])e.box(n*1.6,.012,n*1.6,0,i,-2+t,r,.004,[0,Math.PI/4,0]);for(let t of[-1,1])for(let n=0;n<14;n++)e.box(.05,.02,.2,-1.1+n*.17,.01,t*3.08,q,.008)},paper:e=>{e.box(.8,.04,.6,0,0,0,`#f4efe3`,.012,[0,.2,0]).box(.78,.03,.58,.01,.035,0,Q,.01,[0,.25,0]);let t=e.parts.length;e.box(.5,.01,.08,0,.066,-.18,`#5a5560`,.003).box(.26,.01,.22,-.14,.066,.06,Hm,.003);for(let t=0;t<4;t++)e.box(.24,.01,.02,.16,.066,-.03+t*.065,Hm,.003);for(let n of e.parts.slice(t))n.rotateY(.25)},samovar:e=>{e.turn([[0,0],[.36,0],[.34,.1],[.15,.2],[.2,.32],[.42,.55],[.46,.95],[.34,1.12],[.36,1.18],[.16,1.3],[.12,1.45],[.24,1.55],[0,1.55]],0,0,0,Y).cyl(.05,.05,.25,0,.42,.5,Y,[Math.PI/2,0,0]).box(.05,.14,.05,0,.55,.58,Im,.02).turn([[0,0],[.18,0],[.24,.14],[.14,.3],[0,.34]],0,1.55,0,Q).cyl(.03,.05,.2,.26,1.6,0,Q,[0,0,-.9]).ball(.045,0,1.92,0,Nm).ring(.1,.025,-.24,1.7,0,Q,[0,0,0]);for(let t of[-1,1])e.ring(.13,.03,t*.5,.85,0,Y,[0,0,0]).ball(.05,t*.63,.85,0,Im);for(let t=0;t<3;t++)e.ball(.06,Math.sin(t-1)*.42,1.7,0,Pm,[.01,.01,.01])},"t-cabinet":e=>{e.box(1.4,1.7,1.1,0,.12,0,Fm,.07).box(1.5,.12,1.2,0,1.78,0,Im,.05).box(1.3,.14,1,0,0,0,Im,.03);for(let t of[-1,1])e.box(.58,1.35,.06,t*.32,.28,.55,Bm,.04).ball(.05,t*.09,1,.61,Y)},"route-map":e=>{e.box(1.5,1.1,.07,0,-.55,.05,Im,.03).box(1.36,.96,.03,0,-.48,.085,`#dfe9d8`,.01).ball(.3,-.35,.18,.1,Vm,[1.3,.7,.03]).ball(.28,.35,-.18,.1,Vm,[1.2,.8,.03]).tube([[-.55,-.28,.115],[-.25,.02,.115],[.12,-.02,.115],[.5,.3,.115]],.02,Nm);for(let[t,n]of[[-.55,-.28],[-.25,.02],[.12,-.02],[.5,.3]])e.ball(.045,t,n,.12,J,[1,1,.5])},coat:e=>{e.box(.9,.12,.08,0,.95,.06,Im,.03);for(let t of[-.3,.3])e.tube([[t,1,.1],[t,.96,.25],[t,1.06,.3]],.03,Y);e.box(.8,1.7,.3,-.05,-1,.26,Bm,.14).box(.26,1.2,.24,-.48,-.6,.27,Bm,.11,[0,0,-.12]).box(.26,1.2,.24,.38,-.6,.27,Bm,.11,[0,0,.12]).box(.4,.3,.33,-.05,.52,.27,Fm,.1).box(.84,.1,.34,-.05,-.25,.26,Im,.03);for(let t=0;t<3;t++)e.ball(.04,.06,.35-t*.3,.42,Im);e.box(.2,1.2,.09,.25,-.4,.42,Pm,.04).box(.21,.09,.1,.25,-.3,.42,q,.03).box(.21,.09,.1,.25,-.1,.42,q,.03)},hatbox:e=>e.cyl(.52,.52,.55,0,0,0,Pm).cyl(.56,.56,.2,0,.5,0,q).box(.12,.02,1.1,0,.7,0,J,.008).box(1.1,.02,.12,0,.7,0,J,.008).ball(.13,.13,.78,0,J,[1.2,.55,.7]).ball(.13,-.13,.78,0,J,[1.2,.55,.7]),"t-ladder":e=>{for(let t of[-1,1])e.cyl(.06,.06,3.5,t*.36,0,0,Y,[-.12,0,0]);for(let t=0;t<6;t++)e.box(.76,.07,.2,0,.35+t*.52,.17-t*.063,Fm,.025)},"t-book":e=>e.box(.55,.12,.42,0,0,0,`#5a8f7a`,.025).box(.52,.08,.42,.02,.02,.012,q,.01).ball(.08,0,.125,0,J,[1,.15,1]).box(.05,.02,.2,.12,.06,.28,Nm,.006),"t-plant":e=>{$f(e,0,0,0,.5,.75,Rm);for(let t=0;t<12;t++){let n=t*2.4,r=.4+t%4*.22;e.leaf(0,.65,0,1.25-t%3*.2,.12,r,n,t%2?X:Z)}}},Km=`#6d4a94`,qm=`#9672bd`,Jm=`#3f3263`,Ym=`#8a5a48`,Xm=`#6a4238`,Zm=`#8df0b4`,Qm=`#6fd8e6`,$m=`#f58ab8`,eh=`#ffb84f`,th=`#4c4a63`,nh=`#f7e6c4`,rh=(e,t,n,r,i,a,o=1)=>(e.lit(.75).turn([[[0,0],[.2,0],[.3,.12],[.31,.25],[.22,.4],[.09,.48],[.09,.68],[.13,.7],[0,.7]],[[0,0],[.32,0],[.33,.05],[.1,.5],[.09,.7],[.13,.72],[0,.72]],[[0,0],[.17,0],[.18,.06],[.17,.62],[.09,.72],[.09,.84],[0,.84]]][t].map(([e,t])=>[e*o,t*o]),n,r,i,a).lit(0).cyl(.08*o,.07*o,.13*o,n,r+[.68,.7,.82][t]*o,i,`#c99a6b`).ring([.1,.1,.1][t]*o,.018*o,n,r+[.52,.56,.75][t]*o,i,J),e.ball(.04*o,n-.13*o,r+.27*o,i+.2*o,Q,[1,1.8,.5])),ih=(e,t,n,r,i)=>e.cyl(.11,.12,i,t,n,r,q).ball(.05,t+.1,n+i*.75,r+.03,q,[.8,2,.8]).cyl(.01,.01,.07,t,n+i,r,Xm).lit().ball(.055,t,n+i+.13,r,`#ffc65a`,[.8,1.8,.8]).lit(0),ah={cauldron:e=>{for(let t=0;t<3;t++){let n=t*2.094+.5;e.cyl(.1,.07,.5,Math.sin(n)*.7,0,Math.cos(n)*.7,th)}for(let t=0;t<5;t++){let n=t*1.256;e.cyl(.09,.09,.8,Math.sin(n)*.35,-.3,Math.cos(n)*.35,Ym,[Math.PI/2,0,n])}for(let t=0;t<6;t++){let n=t*1.05;e.lit().cone(.13,.45,Math.sin(n)*.3,.12,Math.cos(n)*.3,t%2?eh:`#ff8a4a`).lit(0)}e.turn([[0,.3],[.6,.35],[1.05,.75],[1.12,1.15],[.95,1.55],[1.02,1.62],[1.02,1.74],[.88,1.74],[.85,1.5],[0,1.5]],0,0,0,th).lit(.9).cyl(.87,.87,.04,0,1.55,0,Zm).ball(.2,.3,1.6,.25,`#b9ffd4`,[1,.7,1]).ball(.14,-.35,1.6,.1,`#b9ffd4`,[1,.7,1]).ball(.1,0,1.6,-.4,`#b9ffd4`,[1,.7,1]).ball(.12,.75,1.42,.62,Zm,[.8,2,.6]).lit(0);for(let t of[-1,1])e.ring(.17,.04,t*1.13,1.3,0,Y,[0,0,0]);e.cyl(.05,.06,1.9,-.3,1.5,-.3,Ym,[.25,0,.3])},"p-counter":e=>{e.box(4.4,.18,1.1,0,0,0,Xm,.04).box(4.5,2,1.3,0,.15,0,Ym,.07).box(4.9,.22,1.7,0,2.12,0,Xm,.09);for(let t of[-1,1])for(let n=0;n<4;n++){let r=-1.65+n*1.1;e.box(.95,1.5,.07,r,.4,t*.65,Km,.04).ball(.17,r,1.18,t*.7,J,[1,1,.2]).ball(.14,r+.07,1.22,t*.715,Km,[1,1,.2])}e.box(1.5,.02,1.74,.3,2.34,0,qm,.008);for(let t of[-1,1])e.box(1.5,.5,.03,.3,1.86,t*.87,qm,.012)},"flask-a":e=>rh(e,0,0,0,0,$m,1.15),"flask-b":e=>rh(e,1,0,0,0,Qm,1.15),"flask-c":e=>rh(e,2,0,0,0,eh,1.15),"p-shelf":e=>{e.box(3,.14,.7,0,-.55,.36,Ym,.04).box(3,.14,.7,0,.55,.36,Ym,.04);for(let t of[-1.4,1.4])e.box(.12,1.45,.6,t,-.7,.32,Xm,.04);[[0,-1.05,$m],[2,-.45,Zm],[1,.15,eh],[0,.75,Qm]].forEach(([t,n,r])=>rh(e,t,n,-.41,.38,r,.85)),[[2,-1.05,Qm],[0,-.5,qm],[1,.98,$m]].forEach(([t,n,r])=>rh(e,t,n,.69,.38,r,.75)),e.books(-.15,.69,.36,5,[Km,`#a85a5a`,X,J],.55,.42)},grimoire:e=>{for(let t of[-1,1]){e.box(.6,.06,.8,t*.3,0,0,Km,.02,[0,0,t*.08]).box(.55,.09,.72,t*.29,.06,0,nh,.035,[0,0,t*.08]);for(let n=0;n<5;n++)(t<0||n>2)&&e.box(.36,.012,.03,t*.29,.165,-.24+n*.12,Ym,.004,[0,0,t*.08])}e.lit().ball(.12,.29,.17,-.15,Zm,[1,.12,1]).lit(0).box(.06,.02,.5,.05,.16,.25,$m,.008)},orb:e=>{e.turn([[0,0],[.32,0],[.3,.08],[.15,.16],[.24,.3],[0,.26]],0,0,0,J).lit(.65).ball(.38,0,.6,0,`#b99cf5`).lit(0).ball(.08,-.16,.76,.27,Q,[1,1.4,.5]),e.lit().ball(.03,.1,.55,.37,Q).ball(.025,-.05,.45,.36,Q).lit(0)},candles:e=>{e.cyl(.4,.36,.06,0,0,0,Y),ih(e,0,.06,-.1,.62),ih(e,-.2,.06,.12,.36),ih(e,.2,.06,.1,.46)},crystals:e=>{e.ball(.6,0,.06,0,`#7d7896`,[1.05,.4,.95]),[[0,0,1.25,.24,0,0,`#a98bf5`],[.3,.12,.85,.18,.15,-.35,Qm],[-.32,.05,.9,.18,0,.35,$m],[.05,.33,.6,.15,.45,0,`#c8b3ff`],[-.1,-.3,.75,.16,-.35,.1,Qm]].forEach(([t,n,r,i,a,o,s])=>{let[c,l,u,d]=[t,n,r,i];e.lit(.55);let f=e.parts.length;e.cyl(d,d*.8,u*.7,0,0,0,s).cone(d,u*.3,0,u*.7,0,s);for(let t of e.parts.slice(f))t.rotateX(a),t.rotateZ(o),t.translate(c,.1,l);e.lit(0)})},frog:e=>{let t=`#8cc96b`;e.turn([[0,0],[1,0],[.95,.12],[.6,1.5],[.42,1.9],[0,1.9]],0,0,0,Km).box(.2,1.7,.06,0,.1,.8,J,.02,[-.24,0,0]).ball(.85,0,2.35,0,t,[1.12,.8,.95]).ball(.6,0,2.13,.3,`#d9efb0`,[1.15,.62,.85]);for(let n of[-1,1])e.ball(.3,n*.48,2.9,.18,t).ball(.2,n*.48,2.94,.33,Q).ball(.12,n*.46,2.94,.46,`#3d2a30`,[1,1.2,.6]).ball(.035,n*.46+.04,3,.52,Q).ball(.11,n*.62,2.35,.66,`#f59a94`,[1,.6,.4]).ball(.3,n*.72,1.35,.3,qm,[.75,1.5,.85],[-.7,0,n*.45]).ball(.14,n*.78,1.1,.72,t);e.tube([[-.38,2.28,.78],[0,2.17,.88],[.38,2.28,.78]],.022,`#4f7a3c`).cyl(.78,.8,.07,0,3.05,-.12,Km,[-.12,0,0]).cone(.5,1.15,0,3.08,-.18,Km,[-.15,0,.12]).cyl(.5,.52,.12,0,3.1,-.14,J,[-.12,0,0]).ball(.1,-.15,4.2,-.36,J);for(let t=0;t<6;t++)e.ball(.055,Math.sin(t*1.05)*.8,.45+t%2*.4,Math.cos(t*1.05)*.8-t%2*.05,J,[1,1,.6]);e.cyl(.045,.045,2.4,.95,0,.75,Ym).lit().ball(.17,.95,2.52,.75,Zm).lit(0).spin(.3)},raven:e=>{let t=`#4a4470`,n=`#5f588c`;e.cyl(.05,.05,2.3,0,0,0,Xm).cyl(.4,.45,.1,0,0,0,Xm).cyl(.05,.05,1.1,0,1.75,0,Xm,[0,0,Math.PI/2]).ball(.34,0,2.72,0,t,[.95,1.25,1]).ball(.28,0,3.2,.08,t).cone(.09,.3,0,3.02,.42,J,[Math.PI/2,0,0]);for(let t of[-1,1])e.ball(.06,t*.13,3.27,.3,Q).ball(.032,t*.13,3.27,.35,`#2a2440`).ball(.24,t*.3,2.7,-.05,n,[.4,1.4,.85],[.2,0,t*.1]).cyl(.02,.02,.12,t*.1,2.3,.05,J);e.box(.3,.6,.08,0,2.05,-.35,n,.04,[.5,0,0]).spin(.7)},broom:e=>{e.cyl(.05,.055,3,0,1,0,Ym,[-.13,0,0]).turn([[0,0],[.42,0],[.38,.3],[.16,.95],[0,1]],0,0,.2,`#e0ad5c`).ring(.21,.04,0,.85,.2,qm).ring(.28,.03,0,.68,.2,qm);for(let t=0;t<12;t++){let n=t/12*$;e.box(.05,.6,.03,Math.sin(n)*.36,.02,.2+Math.cos(n)*.36,`#c98f3f`,.012,[-Math.cos(n)*.25,0,Math.sin(n)*.25])}},"w-hat":e=>e.cyl(.55,.57,.06,0,0,0,Jm).cone(.35,.75,0,.04,0,Jm,[.1,0,.14]).cyl(.35,.36,.1,0,.05,0,$m).box(.16,.13,.04,0,.04,.36,J,.02),"p-window":e=>{e.cyl(1.55,1.55,.18,0,-.09,.09,Xm,[Math.PI/2,0,0]).lit(.4).cyl(1.35,1.35,.03,0,-.015,.18,`#4e59a8`,[Math.PI/2,0,0]).lit(.95).ball(.55,.25,.25,.2,`#fff0b8`,[1,1,.06]).lit(0).lit(.4).ball(.48,.48,.42,.225,`#4e59a8`,[1,1,.05]).lit(0);for(let[t,n]of[[-.75,.55],[-.5,-.1],[.6,-.6],[-.2,.95],[.95,.1],[-.95,0]])e.lit().ball(.05,t,n,.21,Q,[1,1,.3]).lit(0);e.cone(.3,.8,-.45,-1.15,.21,Jm,void 0,[1,1,.1]).cone(.22,.55,.05,-1.2,.215,Jm,void 0,[1,1,.1]).box(.09,2.7,.07,0,-1.35,.23,Xm,.03).box(2.7,.09,.07,0,-.045,.23,Xm,.03)},"rug-p":e=>{e.cyl(2.3,2.31,.05,0,0,0,J).cyl(2.2,2.2,.05,0,.01,0,Jm).cyl(1.75,1.75,.05,0,.02,0,J).cyl(1.68,1.68,.05,0,.03,0,Km);for(let t=0;t<5;t++){let n=t/5*$,r=n+$*.4,i=[Math.sin(n)*1.6,Math.cos(n)*1.6],a=[Math.sin(r)*1.6,Math.cos(r)*1.6];e.box(.08,.02,Math.hypot(i[0]-a[0],i[1]-a[1]),(i[0]+a[0])/2,.08,(i[1]+a[1])/2,J,.008,[0,Math.atan2(a[0]-i[0],a[1]-i[1]),0])}for(let t=0;t<12;t++){let n=t/12*$;e.ball(t%3?.06:.13,Math.sin(n)*1.97,.07,Math.cos(n)*1.97,q,[1,.1,1])}},herbs:e=>{e.cyl(.05,.05,2.8,0,-.85,.2,Xm,[0,0,Math.PI/2]);for(let t of[-1.3,1.3])e.box(.08,.1,.24,t,.5,.1,Xm,.02);[[-.95,`#b79be0`],[-.32,Z],[.32,`#f0b8c4`],[.95,`#e6c65f`]].forEach(([t,n],r)=>{let i=t;e.tube([[i,.55,.2],[i,.25,.22]],.02,q).cyl(.07,.05,.2,i,.12,.22,Ym);for(let t=0;t<9;t++){let a=t*2.4,o=.05+t%3*.06;e.tube([[i,.15,.22],[i+Math.sin(a)*o*1.4,-.2,.24+Math.cos(a)*o*.6]],.014,X),e.ball(.075,i+Math.sin(a)*o*1.7,-.25-t%4*.08,.25+Math.cos(a)*o*.8,r===1?t%2?X:Z:n,[1,1.5,.8])}})},cabinet:e=>{e.box(2,3.7,1.1,0,.12,0,Ym,.08).box(2.2,.2,1.3,0,3.75,0,Xm,.07).box(2.1,.18,1.2,0,0,0,Xm,.04).box(1.7,2,.06,0,1.6,.53,Jm,.03);for(let t of[1.6,2.6])e.box(1.75,.08,.3,0,t,.55,Xm,.03);for(let t=0;t<4;t++)rh(e,t%3,-.6+t*.4,1.68,.6,[Zm,$m,Qm,eh][t],.62);e.books(-.75,2.68,.58,8,[qm,`#a85a5a`,J,`#5a8f7a`],.6,.24);for(let t of[-1,1])e.box(.82,1.15,.07,t*.45,.3,.55,Km,.04).ball(.06,t*.12,.9,.62,J);e.toRight()},"p-stool":e=>{for(let t=0;t<3;t++){let n=t*2.094;e.cyl(.07,.055,1,Math.sin(n)*.34,0,Math.cos(n)*.34,Xm,[Math.cos(n)*-.16,0,Math.sin(n)*.16])}e.cyl(.55,.5,.16,0,.95,0,Ym).ball(.5,0,1.13,0,qm,[1,.28,1]).ball(.06,0,1.27,0,J)},mandrake:e=>{$f(e,0,0,0,.45,.62,`#c98063`),e.ball(.3,0,.8,0,`#d9a873`,[1,1.15,.95]).ball(.035,-.1,.9,.28,`#3d2a30`).ball(.035,.1,.9,.28,`#3d2a30`).ball(.05,0,.78,.29,`#8a4f3a`,[1,1.2,.5]).ball(.04,.17,.82,.25,`#f59a94`,[1,.6,.5]).ball(.04,-.17,.82,.25,`#f59a94`,[1,.6,.5]);for(let t=0;t<7;t++)e.leaf(0,1.05,0,.75,.13,t?.55:0,t*1.05,t%2?X:Z);e.bloom(.12,1.5,.15,.13,`#c9a0f0`,J,5,.5)},scales:e=>{e.cyl(.3,.34,.08,0,0,0,Y).cyl(.035,.045,.95,0,.06,0,Y).ball(.07,0,1.03,0,J).box(1.05,.05,.05,0,.9,0,Y,.02,[0,0,.1]);for(let t of[-1,1]){let n=.92+t*.05;for(let r of[-.13,.13])e.tube([[t*.5,n,0],[t*.5+r,n-.45,0]],.01,Y);e.turn([[0,0],[.12,.02],[.21,.09],[.19,.1],[0,.05]],t*.5,n-.53,0,J)}e.ball(.09,.5,.55,0,$m).ball(.07,-.45,.44,.02,Zm).ball(.06,-.56,.44,-.02,Qm)},"p-barrel":e=>{e.turn([[0,0],[.55,0],[.68,.6],[.55,1.25],[.5,1.25],[.5,1.18],[0,1.18]],0,0,0,Ym);for(let[t,n]of[[.2,.61],[1.02,.62]])e.ring(n,.035,0,t,0,Y);for(let t=0;t<10;t++){let n=t/10*$;e.box(.025,.7,.02,Math.sin(n)*.665,.27,Math.cos(n)*.665,Xm,.008,[0,n,0])}},scrolls:e=>{e.turn([[0,0],[.32,0],[.4,.75],[.36,.75],[.3,.1]],0,0,0,qm).ring(.385,.025,0,.6,0,J),[[0,0,.05],[.16,.1,.16],[-.16,.08,-.16],[.03,-.18,-.03]].forEach(([t,n,r],i)=>e.cyl(.09,.09,1.15,t,.15,n,i%2?q:nh,[0,0,-r]).ring(.095,.02,t+r*.35,1,n,$m,[Math.PI/2,r,0]).cyl(.045,.045,.02,t+r*.58,1.29,n,Ym))},"m-lamp":e=>{e.ball(.55,0,.04,0,`#6d8f5a`,[1,.35,1]).cyl(.17,.24,1.1,0,.05,0,q).lit(.8).turn([[0,.55],[.35,.48],[.62,.22],[.7,0],[.55,.02],[0,.1]],0,1,0,`#74d9e0`).lit(1);for(let t=0;t<7;t++)e.ball(.08,Math.sin(t*.9)*.45,1.36,Math.cos(t*.9)*.45,Q,[1,.6,1]);e.lit(.8).ball(.2,.36,.55,.25,`#b8f0f0`,[1,.6,1]).lit(0).cyl(.06,.08,.5,.36,.05,.25,q)}},oh=`#d9584a`,sh=`#ef8370`,ch=`#3f5685`,lh=`#5f78a8`,uh=`#d9a066`,dh=`#b97b45`,fh=`#4b342f`,ph=`#c3cad2`,mh=`#8f98a6`,hh=`#eaa24c`,gh=(e,t=0,n=0,r=0)=>e.turn([[0,0],[.2,0],[.2,.06],[.4,.22],[.5,.42],[.46,.42],[.36,.24],[0,.12]],t,n,r,oh).ring(.485,.02,t,n+.41,r,Q).ring(.43,.014,t,n+.27,r,J),_h={"r-bar":e=>{e.box(5.6,.2,1.2,0,0,0,fh,.04).box(5.8,2,1.35,0,.15,0,dh,.07).box(6.3,.24,1.75,0,2.14,0,uh,.09).box(6.1,.1,.5,0,2.05,.7,dh,.04);for(let t of[-1,1])for(let n=0;n<17;n++)e.box(.2,1.75,.07,-2.72+n*.34,.25,t*.69,n%2?uh:`#cc8f55`,.03);e.box(5.7,.09,.09,0,.45,.95,Y,.03);for(let t of[-2.6,0,2.6])e.box(.08,.08,.3,t,.45,.82,Y,.02)},"r-stool":e=>{for(let t=0;t<4;t++){let n=(t+.5)*Math.PI/2;e.cyl(.06,.05,1.2,Math.sin(n)*.36,0,Math.cos(n)*.36,fh,[Math.cos(n)*-.14,0,Math.sin(n)*.14])}e.ring(.38,.03,0,.45,0,Y).cyl(.54,.5,.12,0,1.14,0,dh).turn([[0,0],[.52,0],[.58,.09],[.5,.19],[0,.2]],0,1.24,0,oh).ring(.56,.02,0,1.33,0,J)},chef:e=>{let t=`#fff1dc`,n=`#5b3a35`;e.ball(.82,0,1.1,0,n,[1,1.24,.93]).ball(.84,0,2.55,0,`#cf6b3f`,[1.12,.9,.96]).ball(.35,0,2.34,.6,t,[1.15,.72,.75]);for(let r of[-1,1])e.ball(.27,r*.72,3.05,0,t,[1,1.05,.5]).ball(.17,r*.72,3.05,.1,n,[1,1.05,.5]).ball(.2,r*.45,2.9,.58,t,[1,.55,.5]).ball(.24,r*.72,2.35,.42,t,[.7,.9,.7]).ball(.27,r*.76,1.45,.35,Q,[.8,1.4,.85],[-.8,0,r*.3]).ball(.16,r*.72,1.62,.78,n).ball(.28,r*.34,.12,.25,n,[1,.5,1.4]);e.ball(.8,0,1.12,.14,Q,[.98,1.16,.9]).box(.12,1.1,.05,.05,.85,.86,ch,.02,[-.05,0,-.35]).box(1.1,.12,.06,0,.72,.84,ch,.03),e.face(2.6,.78,1.15).ball(.08,0,2.47,.87,`#3d2a30`,[1.3,.8,.7]).cyl(.5,.46,.42,0,3.1,-.05,Q).ball(.52,0,3.56,-.05,Q,[1.05,.45,1.05]).cyl(.475,.475,.12,0,3.12,-.05,oh),e.cyl(.035,.035,.9,.76,1.7,.95,dh,[.5,0,-.3]).ball(.17,.98,1.6,.75,ph,[1,.7,1])},"r-stove":e=>{e.box(2.4,1.95,1.3,0,.1,0,ph,.08).box(2.5,.12,1.4,0,2,0,mh,.04).box(2.3,.12,1.2,0,0,0,fh,.03).box(1.5,.9,.06,-.3,.4,.66,mh,.05).lit(.8).box(1.2,.5,.05,-.3,.6,.69,`#ffb25e`,.04).lit(0).box(1.3,.07,.1,-.3,1.38,.73,Q,.03);for(let t of[.6,1,1.4])e.cyl(.1,.1,.08,.82,t,.68,oh,[Math.PI/2,0,0]);e.cyl(.6,.56,1,-.5,2.1,0,ph).ring(.6,.035,-.5,3.1,0,Q).cyl(.55,.55,.03,-.5,2.96,0,hh);for(let t of[-1,1])e.ring(.13,.03,-.5+t*.66,2.8,0,mh,[0,0,0]);for(let t=0;t<5;t++)e.ball(.09,-.5+Math.sin(t*1.3)*.32,3,Math.cos(t*1.3)*.32,t%2?`#a9cf72`:q,[1.3,.4,1]);e.cyl(.42,.36,.35,.65,2.1,.05,fh).cyl(.36,.36,.02,.65,2.42,.05,`#fff1c9`).box(.1,.08,.7,.65,2.32,.7,dh,.03).box(2.5,1.3,.1,0,2.05,-.62,`#dfe5ea`,.04)},ramen:e=>{gh(e).lit(.12).cyl(.44,.43,.02,0,.345,0,hh).lit(0);for(let t=0;t<9;t++)e.tube([[-.32+t%3*.05,.37,-.2+t*.05],[-.1,.41,-.16+t*.045+t%2*.05],[.12,.38,-.22+t*.05]],.02,`#fbe09a`);e.ball(.13,.22,.4,.17,Q,[1,.5,1]).ball(.075,.22,.445,.17,`#f7a531`,[1,.5,1]).cyl(.13,.13,.03,-.13,.4,.24,Q,[.25,0,0]).ring(.055,.014,-.13,.435,.245,`#ef7f9b`,[Math.PI/2+.25,0,0],5).box(.28,.4,.03,.18,.32,-.27,`#35513f`,.012,[-.3,.2,0]).box(.24,.05,.17,-.2,.38,-.08,`#c98362`,.025,[0,.4,.1]).box(.2,.02,.12,-.2,.425,-.08,`#f3c4a6`,.01,[0,.4,.1]);for(let t=0;t<7;t++)e.ball(.028,Math.sin(t*2.4)*.2,.42,Math.cos(t*2.4)*.2,t%2?Z:X);e.cyl(.016,.022,.95,.25,-.02,.05,dh,[0,.4,1.36]).cyl(.016,.022,.95,.25,-.02,.13,dh,[0,.3,1.36])},noren:e=>{e.cyl(.05,.05,3.8,0,-1.05,.2,dh,[0,0,Math.PI/2]);for(let t of[-1.6,1.6])e.box(.1,.14,.24,t,.78,.1,fh,.03);for(let t=0;t<4;t++){let n=-1.26+t*.84;e.box(.8,1.55,.05,n,-.72,.21+t%2*.02,ch,.02).box(.8,.12,.06,n,-.7,.21+t%2*.02,lh,.02).ball(.27,n,.12,.24+t%2*.02,q,[1,1,.05])}for(let[t,n]of[[-1.26,0],[-.42,1],[.42,0],[1.26,1]])if(n)for(let n of[-.07,.02,.11])e.tube([[t-.15,.12+n,.275],[t-.05,.15+n,.28],[t+.05,.09+n,.28],[t+.15,.12+n,.275]],.02,oh);else e.turn([[0,0],[.08,0],[.17,.13],[0,.13]],t,0,.26,oh).tube([[t-.06,.18,.27],[t-.02,.24,.27],[t-.06,.3,.27]],.014,oh).tube([[t+.06,.18,.27],[t+.1,.24,.27],[t+.06,.3,.27]],.014,oh)},lantern:e=>{e.box(.14,.5,.1,0,.55,.05,fh,.03).tube([[0,.95,.08],[0,1.02,.4],[0,.85,.55]],.035,fh),e.lit(.85).ball(.5,0,.05,.55,oh,[.95,1.25,.95]).lit(0);for(let t=-3;t<=3;t++)e.ring(Math.sqrt(1-(t/4.4)**2)*.475,.018,0,.05+t*.145,.55,`#b8453a`);e.cyl(.24,.24,.1,0,.62,.55,fh).cyl(.24,.24,.1,0,-.62,.55,fh).lit(.6).ball(.2,0,.07,.96,q,[1,1.2,.25]).lit(0).cyl(.02,.02,.2,0,-.8,.55,J).cyl(.03,.07,.3,0,-1.08,.55,J)},strips:e=>{e.box(2.7,.1,.1,0,.72,.06,fh,.03);for(let t=0;t<6;t++){let n=-1.1+t*.44,r=1.35+t%2*.12;e.box(.34,r,.05,n,.75-r,.09,t%3==1?`#f6dcae`:`#efc68e`,.02).ball(.03,n,.66,.13,oh);for(let t=0;t<4;t++){let r=.4-t*.25;e.box(.17,.03,.02,n,r,.12,fh,.006).box(.03,.16,.02,n+(t%2?.04:-.03),r-.06,.12,fh,.006).box(.12,.025,.02,n,r-.07,.12,fh,.006,[0,0,t%2?.3:-.2])}}},shoji:e=>{e.cyl(1.5,1.5,.16,0,-.08,.08,fh,[Math.PI/2,0,0]).lit(.35).cyl(1.33,1.33,.03,0,-.015,.17,`#fff2d2`,[Math.PI/2,0,0]).lit(0);for(let t of[-.66,0,.66]){let n=2*Math.sqrt(1.33**2-t*t);e.box(.06,n,.05,t,-n/2,.2,fh,.02).box(n,.06,.05,0,t-.03,.2,fh,.02)}e.tube([[-1,-.7,.24],[-.3,-.2,.25],[.4,.1,.25],[.9,.6,.24]],.035,`#8a5a4a`);for(let[t,n]of[[-.55,-.25],[-.1,.15],[.3,-.1],[.6,.45],[.95,.35],[-.8,-.85],[.1,-.35]])e.bloom(t,n,.28,.17,`#f7b2c0`,`#e27f8d`,5,Math.PI/2)},maneki:e=>{e.box(.8,.12,.6,0,0,0,oh,.05).ball(.36,0,.44,0,Q,[1,1,.9]).ball(.33,0,.98,.03,Q,[1.12,.9,.95]);for(let t of[-1,1])e.cone(.12,.24,t*.22,1.17,.02,Q,[0,0,-t*.3]).cone(.06,.14,t*.22,1.2,.08,sh,[0,0,-t*.3]).ring(.055,.014,t*.14,.99,.33,fh,[0,0,0],Math.PI).ball(.13,t*.16,.2,.28,Q,[.9,.7,1.1]);e.ball(.03,0,.92,.37,oh).ball(.1,-.34,.95,.14,Q,[.85,2.2,.9]).ball(.11,-.34,1.2,.16,Q).ring(.27,.045,0,.72,.03,oh).ball(.07,0,.67,.3,J).box(.24,.36,.06,.1,.26,.33,J,.1).box(.03,.2,.02,.1,.34,.37,fh,.008)},"r-fridge":e=>{e.box(1.7,3.1,1.4,0,.12,0,oh,.12).box(1.5,.14,1.2,0,0,0,fh,.03).lit(.4).box(1.4,2.3,.05,0,.35,.69,`#d8eff2`,.04).lit(0).box(1.4,.32,.06,0,2.75,.69,q,.03);for(let t=0;t<3;t++){e.box(1.34,.04,.08,0,.42+t*.74,.72,mh,.015);for(let n=0;n<5;n++)e.cyl(.09,.1,.36,-.52+n*.26,.46+t*.74,.74,[`#7fbf72`,`#f2a13e`,`#6aa9d8`,`#ef8370`,q][(n+t*2)%5]).cyl(.045,.06,.13,-.52+n*.26,.82+t*.74,.74,Q)}e.box(.07,.9,.1,.63,1.1,.78,ph,.03).toRight()},bamboo:e=>{e.box(1.1,.8,1.1,0,0,0,fh,.08).box(1.16,.12,1.16,0,.72,0,dh,.04).box(.94,.06,.94,0,.8,0,`#8d8f86`,.02),[[-.25,.1,3.4],[.2,-.2,3.9],[.28,.28,2.9],[-.1,-.3,2.5]].forEach(([t,n,r],i)=>{e.cyl(.075,.085,r,t,.8,n,i%2?`#8cc06a`:`#74ad5c`);for(let i=1;i<r/.5;i++)e.ring(.085,.018,t,.8+i*.5,n,`#d6e6a4`);for(let a=0;a<9;a++)e.leaf(t,1.7+a/9*(r-1),n,.62,.075,1.15,a*2.4+i,a%2?X:Z)})},sauces:e=>{e.box(.9,.08,.5,0,0,0,fh,.03),[[-.28,`#7a3b2c`,oh],[0,`#d8463c`,Q],[.28,q,X]].forEach(([t,n,r])=>e.turn([[0,0],[.11,0],[.12,.3],[.05,.4],[.05,.5],[0,.5]],t,.08,-.05,n).cyl(.055,.06,.08,t,.56,-.05,r)),e.cyl(.09,.09,.12,-.15,.08,.16,ph).cyl(.09,.09,.12,.13,.08,.16,ph).ball(.07,.13,.2,.16,oh,[1,.5,1])},sticks:e=>{e.turn([[0,0],[.18,0],[.2,.42],[.17,.42],[.16,.06]],0,0,0,ch).ring(.195,.018,0,.32,0,Q);for(let t=0;t<9;t++)e.cyl(.018,.015,.75,Math.sin(t*2.4)*.09,.08,Math.cos(t*2.4)*.09,t%3?uh:oh,[Math.cos(t*2.4)*.12,0,-Math.sin(t*2.4)*.12])},brollies:e=>{e.turn([[0,0],[.45,0],[.5,.9],[.44,.9],[.42,.06]],0,0,0,lh).ring(.49,.03,0,.7,0,Q).ring(.47,.03,0,.25,0,Q),[[-.15,0,oh,-.12],[.17,.08,J,.12],[0,-.17,Z,.02]].forEach(([t,n,r,i])=>e.cone(.2,1.5,t,.5,n,r,[Math.PI+.02,0,i]).cyl(.03,.03,.6,t,1.9,n,dh,[0,0,i]).ring(.1,.03,t+.1,2.5,n,dh,[0,0,0],Math.PI))},"rug-r":e=>{e.box(5.6,.05,1.9,0,0,0,ch,.02).box(5.3,.05,1.6,0,.012,0,lh,.02).box(5.15,.05,1.45,0,.022,0,ch,.02);for(let t=0;t<9;t++)for(let[n,r]of[[-.35,0],[.12,.29]]){let i=-2.35+t*.58+r;if(i<2.5)for(let t of[.27,.18,.09])e.ring(t,.016,i,.075,n+.16,q,[Math.PI/2,0,0],Math.PI)}},tray:e=>{e.box(1,.07,.6,0,0,0,oh,.03).box(.92,.03,.52,0,.05,0,fh,.012);for(let t=0;t<5;t++){let n=-.32+t*.16;e.ball(.12,n,.15,0,`#fbe6bd`,[.62,.75,1.35]);for(let t=0;t<4;t++)e.ball(.028,n,.24,-.1+t*.065,`#e8bd7c`)}}},vh=`#fdeef2`,yh=`#ff8f7f`,bh=`#ffb3a0`,xh=`#f7a8cf`,Sh=`#b7a0ec`,Ch=`#7fdbe0`,wh=`#3f9fa8`,Th=`#f6dfb4`,Eh=`#5aa87a`,Dh=`#8fce8a`,Oh=`#8d9ac0`,kh=`#4a63a8`,Ah=`#a8703f`,jh=`#7d4f35`,Mh=(e,t,n,r,i,a,o=0)=>{for(let s=0;s<9;s++){let c=(s/8-.5)*2.5;e.ball(t*.5,Math.sin(c)*t*.55,n+Math.cos(c)*t*.55+t*.15,r-Math.cos(o)*0,s%2?i:a,[.42,1.15,.3],[o,0,-c])}return e.ball(t*.22,0,n+t*.1,r,a,[1.6,.7,.8])},Nh=(e,t,n,r,i,a,o=!1)=>{for(let s=0;s<5;s++){let c=s/5*$,l=i*.42;e.ball(i*.5,t+Math.sin(c)*l,o?n:n+Math.cos(c)*l,o?r+Math.cos(c)*l:r,a,o?[.42,.25,1.15]:[.42,1.15,.25],o?[0,c,0]:[0,0,-c])}return e},Ph={throne:e=>{e.box(2.2,.3,2,0,0,0,Th,.1).box(1.7,.7,1.4,0,.28,.05,vh,.18).box(1.5,.22,1.25,0,.92,.12,yh,.1),Mh(e,1.9,.75,-.62,xh,vh,-.1);for(let t of[-1,1])e.ball(.27,t*.95,1.3,.1,J,[.8,.7,2]).cyl(.13,.17,.85,t*.95,.3,.45,J).ball(.17,t*.95,1.38,.62,vh);e.ball(.2,0,3.15,-.7,J).spin(.75)},pillar:e=>{e.box(1.1,.25,1.1,0,0,0,Th,.07).cyl(.42,.48,.2,0,.23,0,J).cyl(.34,.38,3.6,0,.4,0,vh);for(let t=0;t<10;t++){let n=t/10*$;e.cyl(.05,.055,3.5,Math.sin(n)*.35,.45,Math.cos(n)*.35,Q)}e.cyl(.5,.38,.3,0,3.95,0,J).box(1.1,.2,1.1,0,4.22,0,Th,.06).lit(.6).ball(.33,0,4.7,0,vh).lit(0).tube([[.4,.4,.1],[.25,1.2,.4],[-.35,1.9,.3],[-.3,2.6,-.3],[.3,3.1,-.3]],.05,Eh);for(let t=0;t<6;t++)e.leaf(Math.sin(t*1.1)*.42,.9+t*.38,Math.cos(t*1.1)*.42,.35,.09,1,t*1.1,Dh)},"coral-a":e=>{e.ball(.5,0,.05,0,Oh,[1.1,.4,1]);let t=(n,r,i,a,o,s)=>{let c=n+Math.sin(a)*o*.55,l=r+o,u=i+Math.cos(a*2)*o*.2;e.tube([[n,r,i],[(n+c)/2+.05,(r+l)/2,i],[c,l,u]],.05+s*.035,yh).ball(.07+s*.035,c,l,u,bh),s&&(t(c,l,u,a+.75,o*.72,s-1),t(c,l,u,a-.65,o*.72,s-1))};t(0,.1,0,.1,.6,2),t(.18,.1,.12,.9,.45,1),t(-.18,.1,.1,-.95,.45,1)},"coral-b":e=>{e.ball(.5,0,.05,0,Oh,[1.15,.4,1]),[[0,0,1.15,.2],[.3,.12,.8,.17],[-.3,.08,.95,.17],[.08,.32,.55,.15],[-.15,-.28,.7,.15]].forEach(([t,n,r,i],a)=>e.turn([[0,0],[i*.7,0],[i,r*.8],[i*1.05,r],[i*.7,r],[i*.55,r*.8],[0,r*.8]],t,.05,n,a%2?xh:Sh).ring(i*.88,.035,t,r+.05,n,vh))},weed:e=>{e.ball(.42,0,.04,0,Th,[1.1,.35,1]);for(let t=0;t<6;t++){let n=t*1.05,r=1.4+t%3*.5,i=Math.sin(n)*.22,a=Math.cos(n)*.22,o=t%2?Eh:Dh;e.tube([0,.25,.5,.75,1].map(e=>[i*(1+e)+Math.sin(e*5+t)*.13,e*r,a*(1+e)]),.045,o);for(let s=1;s<6;s++){let c=s/5.5;e.leaf(i*(1+c)+Math.sin(c*5+t)*.13,c*r,a*(1+c),.36,.09,.8,n+(s%2?1.3:-1.3),o)}}},chest:e=>{e.box(1.6,.85,1.05,0,0,0,Ah,.07).box(1.45,.1,.9,0,.8,0,J,.03);for(let t of[-.6,.6])e.box(.14,.88,1.09,t,0,0,J,.03);e.box(1.62,.12,1.07,0,0,0,J,.03).box(.28,.3,.08,0,.5,.54,J,.04).ball(.045,0,.66,.59,jh),e.add(new Fo(.52,.52,1.6,24,1,!1,0,Math.PI),Ah,[0,1.12,-.7],[.45,0,Math.PI/2]).box(1.6,.1,1.05,0,1.08,-.68,jh,.03,[-1.12,0,0]);for(let t=0;t<16;t++){let n=t*2.4,r=Math.sqrt(t/16);e.cyl(.11,.11,.035,Math.sin(n)*r*.6,.88+(1-r)*.14,Math.cos(n)*r*.36,t%4?`#ffd75e`:`#ffe89a`,[.3*Math.sin(t),0,.3*Math.cos(t)])}e.ball(.1,.4,1,.2,yh).ball(.09,-.35,1,.25,Ch).ball(.1,.12,1.06,.25,vh).spin(.35)},clam:e=>{let t=t=>{for(let n=0;n<7;n++){let r=(n/6-.5)*2.2;e.ball(.45,Math.sin(r)*.38,t?.55:.16,Math.cos(r)*.3-(t?.32:.12),n%2?Sh:`#cdbcf5`,[.42,.28,1.05],t?[-.85,r,0]:[.12,r,0])}};t(!1),t(!0),e.ball(.42,0,.24,.02,vh,[1.15,.2,.85]).lit(.7).ball(.19,0,.42,.12,Q).lit(0)},octopus:e=>{let t=`#f08fb0`,n=`#f9bdd0`;e.ball(.95,0,2,0,t,[1,1.05,.95]).ball(.6,0,1.25,0,t,[1.1,.7,1]);for(let r=0;r<8;r++){let i=r/8*$+.39,a=Math.sin(i),o=Math.cos(i);e.tube([[a*.4,1.15,o*.4],[a*.75,.6,o*.75],[a*.95,.16,o*.95],[a*1.2+o*.1,.2,o*1.2-a*.1],[a*1.2+o*.2,.42,o*1.2-a*.2]],.15,t).ball(.15,a*1.2+o*.2,.42,o*1.2-a*.2,t);for(let t=0;t<3;t++)e.ball(.05,a*(.88+t*.12),.42-t*.09,o*(.88+t*.12),n)}e.face(1.95,.88,1.35),e.tube([[-.14,1.72,.91],[0,1.64,.93],[.14,1.72,.91]],.022,`#a84f70`).ball(.12,-.5,2.6,.5,n,[1,.8,.5]).ball(.09,-.25,2.8,.5,n,[1,.8,.5]).cyl(.3,.27,.12,.2,2.9,0,J,[0,0,-.15]);for(let t=0;t<6;t++){let n=t*1.05;e.cone(.07,.25,.23+Math.sin(n)*.27,3,Math.cos(n)*.27,J).ball(.04,.25+Math.sin(n)*.27,3.26,Math.cos(n)*.27,vh)}e.spin(.6)},seahorse:e=>{let t=`#ffcb5e`,n=`#f59a4c`;e.cyl(.45,.5,.15,0,0,0,Th),[[.1,.35,.25],[-.05,.22,.05],[-.12,.45,-.18],[0,.85,-.12],[0,1.25,.08],[0,1.6,.02],[0,1.95,-.05]].forEach(([n,r,i],a)=>e.ball([.1,.13,.18,.26,.33,.27,.2][a],n,r,i,t));for(let t=0;t<6;t++){let r=.8+t*.2;e.ball(.09,0,r,-.36-Math.sin(t*.6)*.03+(t>3?.1:0),n,[.4,1,1]),e.box(.4,.035,.05,0,r+.1,.3-Math.abs(t-2.5)*.06,n,.015)}e.ball(.3,0,2.2,.08,t,[.9,.95,1.1]).cyl(.09,.08,.42,0,1.95,.5,t,[Math.PI/2,0,0]).ball(.11,0,2.15,.72,t);for(let t of[-1,1])e.ball(.065,t*.22,2.27,.25,`#3d2a30`).ball(.02,t*.27,2.3,.29,Q).ball(.06,t*.23,2.12,.28,`#f59a94`,[.5,.7,1]).ball(.2,t*.3,1.3,-.12,n,[.2,.9,1],[0,t*.4,0]);for(let t=0;t<3;t++)e.cone(.07,.24,0,2.38,-.02+(t-1)*.13,n,[(t-1)*.35,0,0]);e.spin(.9)},helm:e=>{e.ring(.75,.09,0,0,.14,Ah,[0,0,0]).ring(.28,.07,0,0,.16,jh,[0,0,0]).ball(.15,0,0,.18,J,[1,1,.7]);for(let t=0;t<8;t++){let n=t/8*$;e.cyl(.045,.045,.95,Math.sin(n)*.62,Math.cos(n)*.62-.475,.14,Ah,[0,0,-n]).ball(.075,Math.sin(n)*1.1,Math.cos(n)*1.1,.14,jh)}},anchor:e=>{e.cyl(.08,.08,1.7,0,-.85,.14,kh).ring(.17,.05,0,1,.14,J,[0,0,0]).box(.9,.12,.12,0,.55,.14,kh,.05).ring(.65,.085,0,-.25,.14,kh,[0,0,Math.PI],Math.PI);for(let t of[-1,1])e.cone(.17,.34,t*.65,-.35,.14,kh).ball(.08,t*.47,.61,.14,J);e.tube([[0,1,.24],[.25,.5,.26],[-.2,.05,.27],[.2,-.45,.26],[.45,-.95,.2]],.045,Th)},"sea-window":e=>{e.box(3,2,.16,0,-1.6,.08,J,.06).add(new Fo(1.5,1.5,.16,40),J,[0,.4,.08],[Math.PI/2,0,0]).lit(.5).box(2.6,1.9,.04,0,-1.45,.17,`#3f86c4`,.01).add(new Fo(1.3,1.3,.04,40),`#3f86c4`,[0,.4,.17],[Math.PI/2,0,0]).lit(.35).ball(.75,-.5,-1.25,.2,wh,[1,.5,.04]).ball(.7,.65,-1.3,.205,`#2f7f98`,[1,.7,.04]).lit(.7);for(let[t,n]of[[-.35,.75],[0,1.1],[.35,.65]])e.box(.26,n,.03,t,-1.1,.215,`#8fd6ee`,.01).cone(.19,.3,t,n-1.1,.215,`#c4a6f0`,void 0,[1,1,.12]);e.lit(0);for(let[t,n,r]of[[-.8,.5,.09],[-.65,.85,.06],[.8,.3,.08],[.6,1,.1]])e.ring(r,.016,t,n,.21,Q,[0,0,0]);e.ball(.16,.65,.65,.22,yh,[1.4,.8,.15]).cone(.12,.2,.9,.55,.22,yh,[0,0,Math.PI/2],[1,1,.15]);for(let t=0;t<7;t++){let n=(t/6-.5)*2.6;e.ball(.16,Math.sin(n)*1.42,.4+Math.cos(n)*1.42,.2,t%2?vh:xh)}e.box(3.3,.18,.5,0,-1.72,.25,Th,.07)},starfish:e=>{Nh(e,0,0,.09,.62,yh).ball(.17,0,0,.1,yh,[1,1,.6]);for(let t=0;t<5;t++){let n=t/5*$;for(let t of[.14,.28,.4])e.ball(.035,Math.sin(n)*t,Math.cos(n)*t,.17-t*.1,bh)}for(let t of[-1,1])e.ball(.03,t*.06,.03,.2,`#3d2a30`)},amphora:e=>{e.turn([[0,0],[.24,0],[.28,.08],[.5,.6],[.46,1],[.2,1.3],[.18,1.5],[.28,1.6],[.24,1.62],[.14,1.5],[0,1.3]],0,0,0,`#d98f6a`).ring(.505,.03,0,.6,0,vh).ring(.48,.03,0,.9,0,Ch).ring(.36,.03,0,.27,0,Ch);for(let t of[-1,1])e.tube([[t*.2,1.45,0],[t*.52,1.42,0],[t*.45,1.02,0]],.05,`#c47a57`);for(let t=0;t<8;t++){let n=t/8*$;e.ball(.05,Math.sin(n)*.5,.75,Math.cos(n)*.5,vh)}},jelly:e=>{e.tube([[0,.75,.04],[0,.85,.35],[0,.6,.5]],.04,J).cyl(.17,.17,.05,0,.7,.05,J,[Math.PI/2,0,0]).lit(.8).turn([[0,.45],[.25,.4],[.42,.2],[.45,0],[.36,.03],[0,.1]],0,.12,.5,`#d3b5ff`);for(let t=0;t<9;t++){let n=t/9*$;e.ball(.075,Math.sin(n)*.42,.13,.5+Math.cos(n)*.42,xh)}for(let t=0;t<5;t++){let n=t*1.256;e.tube([[Math.sin(n)*.2,.15,.5+Math.cos(n)*.2],[Math.sin(n)*.28,-.25,.5+Math.cos(n)*.2],[Math.sin(n)*.14,-.55,.5+Math.cos(n)*.25],[Math.sin(n)*.24,-.85,.5+Math.cos(n)*.2]],.03,`#e7d3ff`)}e.lit(0)},harp:e=>{e.box(1.2,.2,.7,0,0,0,J,.08).tube([[-.5,.15,0],[-.72,1.3,0],[-.62,2.35,0]],.09,J).tube([[-.62,2.35,0],[-.2,2.6,0],[.15,2.1,0],[.62,2.2,0]],.09,J).tube([[.4,.15,0],[.62,1.2,0],[.62,2.2,0]],.12,`#e8a94a`).ball(.17,-.62,2.42,0,vh).ball(.13,.64,2.25,0,yh);for(let t=0;t<7;t++){let n=-.45+t*.14,r=2.42-Math.abs(n+.2)*.45;e.cyl(.012,.012,r-.2,n,.2,0,t%3?Q:Ch)}e.spin(.5)},"shell-table":e=>{e.turn([[0,0],[.55,0],[.4,.15],[.17,.4],[.17,.95],[.4,1.2],[0,1.2]],0,0,0,bh).cyl(1,.85,.16,0,1.18,0,vh).cyl(.88,.88,.02,0,1.335,0,Ch);for(let t=0;t<16;t++){let n=t/16*$;e.ball(.15,Math.sin(n)*.96,1.26,Math.cos(n)*.96,t%2?xh:vh,[1,.7,1])}},crown:e=>{e.box(.75,.2,.75,0,0,0,`#8d6fd0`,.1);for(let t of[-1,1])for(let n of[-1,1])e.ball(.06,t*.36,.1,n*.36,J);e.cyl(.28,.25,.16,0,.18,0,J);for(let t=0;t<7;t++){let n=t/7*$;e.cone(.09,.3,Math.sin(n)*.25,.32,Math.cos(n)*.25,J).lit(.6).ball(.05,Math.sin(n)*.25,.64,Math.cos(n)*.25,vh).ball(.04,Math.sin(n+.45)*.275,.26,Math.cos(n+.45)*.275,[yh,Ch][t%2]).lit(0)}},turtle:e=>{let t=`#8fcf9a`;e.ball(.72,0,.45,0,wh,[1,.62,1.12]).ball(.7,0,.32,0,Th,[1.02,.4,1.14]);for(let[t,n]of[[0,0],[.33,.28],[-.33,.28],[.33,-.28],[-.33,-.28],[0,.5],[0,-.5]])e.ball(.19,t,.86-(t*t+n*n)*.62,n,Ch,[1,.3,1]);e.ball(.33,0,.6,.98,t);for(let n of[-1,1])e.ball(.055,n*.15,.66,1.26,`#3d2a30`).ball(.018,n*.15+.01,.69,1.3,Q).ball(.06,n*.22,.53,1.21,`#f59a94`,[1,.6,.5]).ball(.3,n*.75,.2,.5,t,[1.3,.28,.65],[0,-n*.5,0]).ball(.2,n*.58,.17,-.6,t,[1.1,.3,.8],[0,n*.6,0]);e.ball(.1,0,.3,-.85,t).scale(.85).spin(1)},crab:e=>{let t=`#f2705c`;e.ball(.4,0,.36,0,t,[1.25,.72,.95]);for(let n of[-1,1]){e.cyl(.03,.03,.2,n*.15,.58,.18,t).ball(.08,n*.15,.82,.18,Q).ball(.042,n*.15,.83,.25,`#3d2a30`).ball(.05,n*.28,.4,.33,`#ffb0a0`,[1,.6,.5]).tube([[n*.42,.4,.15],[n*.68,.45,.28],[n*.62,.62,.4]],.055,t).ball(.17,n*.62,.72,.42,t,[1,1.1,.7]).cone(.07,.22,n*.7,.82,.42,t,[0,0,-n*.3]).cone(.06,.18,n*.54,.82,.42,t,[0,0,n*.35]);for(let r=0;r<3;r++)e.tube([[n*.38,.28,-.02-r*.14],[n*.62,.3,-.05-r*.18],[n*.72,0,-.05-r*.2]],.035,t)}e.tube([[-.07,.36,.385],[0,.32,.39],[.07,.36,.385]],.014,`#8a3b34`).spin(.7)},"rug-s":e=>{e.cyl(2.4,2.41,.05,0,0,0,vh).cyl(2.25,2.25,.05,0,.01,0,Ch).cyl(1.8,1.8,.05,0,.02,0,vh).cyl(1.7,1.7,.05,0,.03,0,`#5fb8d8`);for(let t=0;t<9;t++){let n=(t/8-.5)*2.3+Math.PI/4;e.ball(.75,Math.sin(n)*.72-.35,.085,Math.cos(n)*.72-.35,t%2?xh:vh,[.28,.02,1.1],[0,n,0])}for(let t=0;t<20;t++){let n=t/20*$;e.ball(.1,Math.sin(n)*2.03,.065,Math.cos(n)*2.03,t%2?yh:Q,[1,.12,1])}}},Fh=`#eef1f8`,Ih=`#c9d1e4`,Lh=`#8d98b8`,Rh=`#33375c`,zh=`#ff9259`,Bh=`#4fc4c4`,Vh=`#7fe6ff`,Hh=`#8f7fe8`,Uh=`#ffd35c`,Wh=`#ff8fb8`,Gh=`#8fe39a`,Kh=`#a39fb5`,qh=(e,t,n,r,i,a,o,s=[0,0,0])=>e.lit(.8).box(t,n,.03,r,i,a,o,.01,s).lit(0),Jh=(e,t,n,r,i,a=Lh)=>{for(let o of[-t,t])for(let t of[0,n])e.ball(.045,o,r+t,i,a,[1,1,.5]);return e},Yh={"s-window":e=>{e.add(new Fo(2.3,2.3,.1,48),Ih,[0,0,.05],[Math.PI/2,0,0],[1.28,1,1]).add(new Fo(2.02,2.02,.03,48),Rh,[0,0,.1],[Math.PI/2,0,0],[1.3,1,1]);let t=e.parts.length;e.ring(2.12,.16,0,0,.22,Fh,[0,0,0]);for(let n of e.parts.slice(t))n.scale(1.29,1,1);for(let t=0;t<14;t++){let n=t/14*$;e.ball(.07,Math.sin(n)*2.74,Math.cos(n)*2.13,.38,Lh,[1,1,.5])}e.box(1.2,.14,.12,0,-2.38,.2,zh,.05)},"s-console":e=>{e.box(4.6,.2,1.2,0,0,0,Rh,.05).box(4.8,1.35,1.3,0,.15,0,Fh,.16).box(5,.16,1.7,0,1.45,.05,Ih,.07,[.1,0,0]).box(4.8,.7,.2,0,1.52,-.65,Fh,.09);for(let[t,n]of[[-1.6,Bh],[0,Hh],[1.6,Bh]])qh(e,1.2,.5,t,1.62,-.53,n);for(let t=0;t<24;t++)e.lit(t%3?.9:0).box(.14,.06,.12,-2.05+t%12*.37,1.57-Math.floor(t/12)*.028,.1+Math.floor(t/12)*.3,[zh,Vh,Uh,Gh,Wh][t%5],.03,[.1,0,0]);e.lit(0);for(let t of[-.6,.6])e.cyl(.04,.04,.3,t,1.5,.65,Rh).ball(.1,t,1.85,.65,zh);for(let t of[-1,1])e.box(1.5,.75,.06,t*1.4,.4,.65,Ih,.05).box(.5,.07,.06,t*1.4,.9,.69,zh,.02)},"s-chair":e=>{e.cyl(.5,.55,.1,0,0,0,Lh).cyl(.1,.1,.7,0,.08,0,Lh).box(1.2,.26,1.15,0,.75,0,Fh,.12).box(.95,.12,.95,0,.95,0,zh,.06).box(1.15,1.5,.28,0,.98,.55,Fh,.13,[.1,0,0]).box(.75,.6,.08,0,1.4,.75,zh,.035,[.1,0,0]).box(.7,.35,.25,0,2.4,.68,Fh,.11,[.1,0,0]);for(let t of[-1,1])e.box(.18,.12,.85,t*.66,1.32,.05,Rh,.05).box(.1,.42,.14,t*.66,.92,.25,Lh,.04)},"s-screen":e=>{e.box(1.7,1.15,.14,0,-.57,.1,Rh,.07),qh(e,1.5,.95,0,-.47,.18,`#2f5f9e`),e.lit();for(let t=0;t<9;t++)e.box(.09,.1+t*5%6*.08,.02,-.6+t*.14,-.38,.205,[Vh,Gh][t%2],.01);e.tube([[-.62,.15,.21],[-.3,.33,.21],[0,.18,.21],[.3,.36,.21],[.62,.22,.21]],.018,Uh).lit(0)},holo:e=>{e.cyl(1.05,1.2,.18,0,0,0,Rh).cyl(.6,.85,1,0,.15,0,Fh).cyl(1.15,1,.2,0,1.1,0,Ih).lit(.9).cyl(.85,.85,.03,0,1.29,0,Vh).ring(1.08,.03,0,1.31,0,Vh).ball(.42,0,2.1,0,`#8fd0ff`).ring(.68,.025,0,2.1,0,`#c9f4ff`,[Math.PI/2-.35,.2,0]).ring(.85,.018,0,2.1,0,Hh,[Math.PI/2+.3,-.25,0]).ball(.1,.62,2.34,.2,Uh).ball(.07,-.72,1.92,.35,Wh).ball(.13,.12,2.3,.33,Gh,[1.3,.8,.4]).lit(0);for(let t=0;t<6;t++){let n=t*1.05;e.box(.22,.4,.05,Math.sin(n)*.72,.4,Math.cos(n)*.72,zh,.03,[-.24,n,0])}},"sleep-pod":e=>{e.box(3.6,.35,1.7,0,0,0,Lh,.12).box(3.7,.6,1.8,0,.3,0,Fh,.25).box(3,.25,1.3,0,.75,0,`#9fb8f0`,.11).box(.7,.25,1,-1.05,.92,0,Q,.12).box(1.7,.2,1.36,.6,.85,0,zh,.09),e.box(3.7,1.5,.3,0,.6,-.8,Fh,.14).box(3.7,.25,1.1,0,1.95,-.42,Fh,.12,[.15,0,0]).lit(.9).box(2.8,.08,.06,0,1.88,.02,Vh,.03).lit(0);for(let t of[-1,1])e.box(.28,1.75,1.15,t*1.75,.3,-.35,Ih,.13);qh(e,.5,.35,.9,1.3,-.64,Hh),e.ball(.12,-.4,1.45,-.66,Uh,[1,1,.3]).toRight()},astro:e=>{let t=`#eba25a`,n=`#fff3e2`;e.ball(.8,0,1.1,0,Fh,[1,1.2,.93]).box(.75,.45,.14,0,.95,.68,Ih,.07).ring(.62,.12,0,1.92,0,zh).box(1.05,1.25,.45,0,.85,-.78,Ih,.16);for(let[t,n]of[[-.2,zh],[0,Vh],[.2,Uh]])e.lit(.9).ball(.055,t,1.17,.76,n).lit(0);for(let t of[-1,1])e.ball(.3,t*.82,1.35,.15,Fh,[.8,1.45,.85],[-.3,0,t*.65]).ball(.18,t*1.05,.98,.35,zh).ball(.33,t*.36,.2,.12,Fh,[1,.8,1.3]).box(.5,.12,.75,t*.36,0,.14,zh,.05);e.ball(.68,0,2.6,0,t,[1.1,.92,.96]).ball(.34,0,2.42,.47,n,[1.1,.8,.75]).ball(.17,0,2.88,.5,n,[.6,1.5,.6]);for(let n of[-1,1])e.cone(.24,.55,n*.45,2.98,-.02,t,[0,0,-n*.28],[1,1,.55]).cone(.14,.36,n*.45,3.02,.06,Wh,[0,0,-n*.28],[1,1,.45]);e.face(2.64,.64,1).ball(.08,0,2.53,.72,`#3d2a30`,[1.25,.85,.7]).ball(.08,0,2.3,.7,Wh,[.8,1.2,.5]).ring(.9,.06,0,2.62,-.12,Ih,[.1,0,0]).spin(.55)},bot:e=>{e.ball(.5,0,.6,0,Fh).ring(.5,.05,0,.6,0,zh).ball(.38,0,1.13,0,Fh,[1.1,.8,1.05]).box(.55,.26,.12,0,1.05,.32,Rh,.1).lit();for(let t of[-1,1])e.ball(.055,t*.13,1.18,.39,Vh);e.lit(0).cyl(.02,.02,.28,.15,1.38,0,Lh).lit().ball(.06,.15,1.7,0,zh).lit(0);for(let t of[-1,1])e.cyl(.2,.2,.16,t*.42,.08,0,Rh,[0,0,Math.PI/2]).tube([[t*.46,.7,0],[t*.7,.6,.15],[t*.66,.42,.35]],.045,Lh).ball(.08,t*.66,.42,.36,zh);e.spin(.8)},hydro:e=>{for(let t of[-1.3,1.3])e.box(.14,3,.9,t,0,0,Fh,.06);for(let t=0;t<3;t++){let n=.25+t*.95;e.box(2.7,.24,.95,0,n,0,Ih,.07).box(2.4,.05,.7,0,n+.21,0,`#6d5a52`,.02).lit(.9).box(2.4,.05,.12,0,n+.86,.1,Wh,.02).lit(0);for(let r=0;r<5;r++){let i=-.95+r*.475;if(t===0){e.ball(.17,i,n+.36,.05,Z,[1,.8,1]);for(let t=0;t<5;t++)e.leaf(i,n+.25,.05,.3,.11,.7,t*1.25,t%2?X:Z)}if(t===1){for(let t=0;t<4;t++)e.leaf(i,n+.25,.05,.42,.06,.35,t*1.57,X);e.ball(.08,i+.08,n+.42,.2,`#ef5f52`).ball(.07,i-.1,n+.55,.15,`#ef5f52`)}t===2&&(e.cyl(.02,.02,.3,i,n+.24,.05,X),e.bloom(i,n+.58,.05,.16,[Hh,Uh,Wh][r%3],Q,6,.6,.4))}}e.toRight()},"plant-pod":e=>{e.cyl(.42,.46,.3,0,0,0,Fh).lit(.9).ring(.42,.03,0,.3,0,Gh).lit(0).cyl(.36,.36,.06,0,.28,0,`#6d5a52`).tube([[0,.3,0],[.05,.7,0],[0,1.1,0]],.035,X);for(let t=0;t<7;t++)e.leaf(0,.45+t*.1,0,.4,.12,.95,t*2.4,t%2?X:Z);e.bloom(0,1.18,0,.2,Wh,Uh,6);for(let t=0;t<3;t++){let n=t*2.094;e.cyl(.025,.025,1.3,Math.sin(n)*.38,.3,Math.cos(n)*.38,Ih)}e.cyl(.4,.44,.16,0,1.58,0,Fh).ball(.08,0,1.78,0,zh)},crate:e=>{e.box(1.15,1.05,1.05,0,0,0,Bh,.09);for(let t of[-.5,.5])for(let n of[-.45,.45])e.box(.2,1.09,.2,t,-.005,n,Ih,.05);e.box(.62,.5,.05,0,.27,.53,Fh,.03).box(.05,.5,.62,.58,.27,0,Fh,.02).box(.4,.07,.04,0,.55,.56,zh,.02).box(.25,.07,.04,-.07,.4,.56,Rh,.02).box(.5,.05,.14,0,1.05,0,Lh,.02)},tank:e=>{e.cyl(.34,.34,1.15,0,.22,0,zh).ball(.34,0,1.37,0,zh,[1,.7,1]).ball(.34,0,.22,0,zh,[1,.6,1]).cyl(.36,.38,.12,0,0,0,Rh).ring(.345,.03,0,.45,0,Q).ring(.345,.03,0,1.15,0,Q).cyl(.09,.12,.2,0,1.55,0,Lh).ring(.13,.03,0,1.79,0,Rh).lit(.6).cyl(.13,.13,.05,0,.78,.33,Vh,[Math.PI/2,0,0]).lit(0)},suit:e=>{e.box(1.6,.12,.12,0,1.45,.08,Lh,.04).ball(.42,0,.95,.42,Fh).ball(.33,0,.95,.55,`#f7b04f`,[1,.85,.75]).box(.95,1.05,.55,0,-.35,.38,Fh,.22).box(.5,.3,.1,0,.05,.66,Ih,.04).ring(.36,.06,0,.62,.4,zh);for(let t of[-1,1])e.box(.3,1,.34,t*.6,-.35,.36,Fh,.14,[0,0,t*.16]).ball(.15,t*.7,-.42,.38,zh).box(.38,.95,.42,t*.24,-1.15,.36,Fh,.16).box(.42,.24,.6,t*.24,-1.38,.42,zh,.1).box(.32,.08,.36,t*.6,.25,.36,zh,.03);for(let[t,n]of[[-.12,Wh],[0,Vh],[.12,Uh]])e.lit(.8).ball(.04,t,.2,.72,n).lit(0)},toolbox:e=>{e.box(1,.5,.55,0,0,0,Uh,.07).box(1.04,.12,.59,0,.42,0,Rh,.04).tube([[-.3,.52,0],[-.25,.75,0],[.25,.75,0],[.3,.52,0]],.04,Lh);for(let t of[-.28,.28])e.box(.13,.17,.05,t,.33,.29,Lh,.02);e.box(.34,.18,.03,0,.12,.28,Q,.02)},rocket:e=>{e.cyl(.4,.45,.1,0,0,0,Lh).turn([[0,0],[.18,0],[.28,.35],[.29,.75],[.17,1.15],[0,1.4]],0,.3,0,Fh).turn([[.2,0],[.13,.17],[0,.33]],0,1.4,0,zh).ring(.11,.03,0,1,.27,Lh,[0,0,0]).lit(.7).ball(.1,0,1,.25,Vh,[1,1,.4]).lit(0).cyl(.14,.18,.15,0,.17,0,Rh);for(let t=0;t<3;t++){let n=t*2.094;e.box(.06,.5,.32,Math.sin(n)*.35,.15,Math.cos(n)*.35,zh,.025,[-.25,n,0])}},airlock:e=>{e.box(2.4,4.2,.2,0,-2.1,.1,Lh,.1).box(2,3.8,.12,0,-1.92,.22,Fh,.3).box(.06,3.7,.05,0,-1.87,.29,Lh,.02).cyl(.42,.42,.08,0,.71,.3,Lh,[Math.PI/2,0,0]).lit(.5).cyl(.32,.32,.04,0,.73,.35,`#5a7fd8`,[Math.PI/2,0,0]).lit(0);for(let t=0;t<8;t++)e.box(.17,.3,.04,-.84+t*.24,-1.55,.29,t%2?Rh:Uh,.01,[0,0,-.5]);for(let t of[-1,1])e.box(.1,.8,.12,t*.2,-.85,.32,zh,.04);e.lit().box(.9,.12,.06,0,1.92,.22,Gh,.04).lit(0),Jh(e,1.1,3.8,-1.9,.21,Rh)},lightbar:e=>e.box(2.4,.3,.14,0,-.15,.08,Lh,.06).lit().box(2.2,.17,.1,0,-.085,.15,Vh,.05).lit(0).box(.12,.34,.2,-1.15,-.17,.11,Fh,.05).box(.12,.34,.2,1.15,-.17,.11,Fh,.05),"s-mug":e=>e.cyl(.17,.15,.32,0,0,0,Hh).cyl(.18,.18,.05,0,.32,0,Q).cyl(.022,.022,.25,.04,.34,0,zh,[0,0,-.2]).ball(.06,0,.17,.155,Uh,[1,1,.3]).ring(.09,.025,.2,.16,0,Hh,[0,0,0]),"food-tube":e=>e.cyl(.13,.08,.5,0,.07,0,Gh).box(.28,.06,.07,0,.56,0,Ih,.02).cyl(.07,.07,.09,0,0,0,zh).box(.16,.18,.03,0,.26,.105,Q,.01).ball(.045,0,.35,.13,`#ef5f52`,[1,1,.4]),"s-scope":e=>{for(let t=0;t<3;t++){let n=t*2.094+.5;e.tube([[0,1.3,0],[Math.sin(n)*.6,0,Math.cos(n)*.6]],.05,Lh).ball(.07,Math.sin(n)*.6,.05,Math.cos(n)*.6,Rh)}e.ball(.15,0,1.35,0,Rh);let t=[-.9,0,0];e.cyl(.27,.27,1.2,0,1.05,0,Fh,t).cyl(.3,.3,.16,0,2.02,-.47,Hh,t).cyl(.29,.29,.12,0,1.27,.46,Hh,t).cyl(.07,.07,.26,.2,1.2,.5,Rh,t).cyl(.06,.06,.5,.2,1.72,0,zh,t)},drone:e=>{e.ball(.32,0,.42,0,Fh,[1.1,.7,1.1]).lit().ball(.12,0,.42,.3,Vh,[1,1,.5]).lit(0);for(let t=0;t<4;t++){let n=t*1.571+.785,r=Math.sin(n)*.55,i=Math.cos(n)*.55;e.tube([[0,.45,0],[r,.52,i]],.035,Lh).cyl(.05,.05,.12,r,.48,i,zh).ring(.23,.025,r,.6,i,Ih).box(.4,.015,.05,r,.6,i,Lh,.005,[0,t,0])}for(let t of[-1,1])e.tube([[t*.2,.3,-.2],[t*.28,.03,-.2],[t*.28,.03,.25]],.025,Rh)},"s-flag":e=>{e.ball(.32,0,.02,0,Kh,[1.2,.4,1.1]).cyl(.04,.04,2.6,0,.05,0,Ih).ball(.07,0,2.68,0,Uh);for(let t=0;t<6;t++)e.box(.2,.75,.04,.12+t*.18,1.8,Math.sin(t*1.1)*.05,Hh,.015,[0,Math.cos(t*1.1)*-.3,0]);let t=(t,n,r)=>e.ball(r,t,n,.06,Q,[1,.9,.35]);t(.55,2.08,.13);for(let[e,n]of[[.38,2.24],[.49,2.32],[.62,2.32],[.73,2.24]])t(e,n,.055);e.spin(.4)},"rug-o":e=>{e.cyl(2.2,2.21,.05,0,0,0,Fh).cyl(2.05,2.05,.05,0,.01,0,`#4b4f8f`).cyl(1.98,1.98,.05,0,.018,0,`#5b60a8`);for(let[t,n]of[[1.55,Vh],[1.05,Wh]])e.ring(t,.02,0,.07,0,n);e.ball(.5,0,.075,0,Uh,[1,.02,1]).ball(.2,1.05,.08,.1,zh,[1,.05,1]).ball(.25,-1.1,.08,1.1,Bh,[1,.05,1]).ball(.16,-.5,.08,-1.46,Gh,[1,.05,1]);for(let t=0;t<14;t++){let n=t*2.4;e.ball(.04,Math.sin(n)*(.7+t%5*.27),.075,Math.cos(n)*(.7+t%5*.27),Q,[1,.3,1])}},moonrock:e=>{e.cyl(.5,.58,.25,0,0,0,Fh).cyl(.5,.5,.04,0,.24,0,Rh).ball(.38,0,.6,0,Kh,[1.05,.9,.95]).ball(.2,.25,.42,.15,Kh);for(let[t,n,r,i]of[[-.1,.72,.31,.1],[.17,.58,.34,.07],[0,.92,.08,.09],[-.26,.5,.24,.06]])e.ball(i,t,n,r,`#7f7b94`,[1,1,.6]);e.lit(.7).cone(.07,.25,.22,.78,.05,`#c9a8ff`,[0,0,-.5]).cone(.05,.18,.28,.7,-.08,`#c9a8ff`,[0,0,-.8]).lit(0)},"s-laptop":e=>{e.box(.8,.06,.55,0,0,0,Ih,.025).box(.68,.015,.28,0,.055,-.04,Rh,.005).box(.8,.55,.05,0,.05,-.32,Ih,.025,[-.25,0,0]),qh(e,.7,.44,0,.11,-.295,`#5a6fe0`,[-.25,0,0]),e.lit().ball(.1,.1,.36,-.28,Uh,[1,1,.2]).box(.25,.03,.02,-.15,.25,-.265,Vh,.006,[-.25,0,0]).lit(0)},"s-helmet":e=>{e.ball(.42,0,.42,0,Fh).ball(.34,0,.42,.14,`#f7b04f`,[1,.8,.95]).ring(.3,.06,0,.07,0,Lh).ball(.05,-.13,.55,.44,Q,[1.6,1,.4]);for(let t of[-1,1])e.cyl(.1,.1,.08,t*.42,.38,0,zh,[0,0,Math.PI/2]);e.cyl(.015,.015,.25,.42,.45,0,Lh).ball(.035,.42,.72,0,zh)},dish:e=>{e.cyl(.35,.42,.2,0,0,0,Rh).cyl(.09,.12,.6,0,.15,0,Lh);let t=e.parts.length;e.turn([[0,0],[.35,.08],[.65,.3],[.62,.32],[.33,.12],[0,.05]],0,0,0,Fh).ring(.64,.03,0,.31,0,zh).cyl(.025,.025,.55,0,.03,0,Lh).lit().ball(.08,0,.6,0,Wh).lit(0);for(let n of e.parts.slice(t))n.rotateX(.8),n.rotateY(.7),n.translate(0,.85,0)}},Xh=`#9a6a48`,Zh=`#7d5138`,Qh=`#c08a5a`,$h=`#f0cf9c`,eg=`#e2725b`,tg=`#7fb8d8`,ng=`#f4dcb0`,rg=`#8fae5d`,ig=`#a27bb8`,ag={trunk:e=>{e.turn([[0,0],[1.25,0],[.95,.35],[.8,1.2],[.74,3],[.8,5],[.95,6.3],[0,6.3]],0,0,0,Xh);for(let t=0;t<12;t++){let n=t/12*$,r=.5+t*5%7*.75;e.box(.07,1.1,.06,Math.sin(n)*.79,r,Math.cos(n)*.79,Zh,.025,[0,n,0])}for(let t=0;t<5;t++){let n=t*1.256+.4;e.ball(.35,Math.sin(n)*1.02,.08,Math.cos(n)*1.02,Xh,[.7,.55,1.2],[0,n,0])}e.ball(.3,.5,3.1,.55,Zh,[1,1.3,.35],[0,.75,0]).ball(.22,.54,3.1,.59,`#4b2f27`,[1,1.3,.3],[0,.75,0]),e.tube([[.4,4.6,.3],[1.1,5.2,.6],[1.5,5.9,.75]],.17,Xh).tube([[.2,4.3,.5],[.5,5.1,1.2],[.55,5.8,1.55]],.17,Xh);for(let[t,n,r,i]of[[0,6.3,0,1.05],[1.3,6.15,.6,.75],[.5,6.1,1.4,.75],[-.5,6.1,.7,.65],[.6,6.2,-.6,.65]])e.ball(i,t,n,r,i>.7?X:Z,[1,.72,1]);for(let t=0;t<16;t++)e.leaf(.45+Math.sin(t*2.4)*1.35,5.95,.45+Math.cos(t*2.4)*1.35,.42,.13,1.6,t*2.4,t%2?Z:X)},branch:e=>{e.tube([[-1.7,.25,.1],[-.7,.05,.3],[.4,.12,.35],[1.6,-.25,.3]],.1,Xh).tube([[-.4,.06,.3],[.1,.45,.35],[.7,.65,.35]],.06,Xh).tube([[.3,.1,.35],[.7,-.3,.4],[1,-.65,.35]],.05,Xh);for(let[t,n,r]of[[-.9,.3,.42],[0,.42,.45],[.8,.62,.42],[1.4,0,.42],[.9,-.55,.34],[.35,-.12,.3]])e.ball(r,t,n,.3,t>.5?Z:X,[1.15,.72,.55]);for(let t=0;t<22;t++){let n=t/21,r=-1.3+n*2.9,i=.35+Math.sin(t*2.1)*.42-n*.2;e.leaf(r,i,.42,.36,.11,.8,t*1.9,t%3?Z:`#a9cf72`)}for(let[t,n]of[[-.6,.1],[.35,.25],[1.2,-.2]])e.ball(.09,t,n,.58,eg)},hammock:e=>{for(let t of[-1,1])e.cyl(.1,.13,2.4,t*1.75,0,0,Zh,[0,0,-t*.12]).cyl(.35,.4,.12,t*1.62,0,0,Xh).tube([[t*1.86,2.2,0],[t*1.5,1.75,0],[t*1.25,1.5,0]],.03,q);for(let t=0;t<13;t++){let n=(t-6)/6,r=.75+n*n*.72,i=1.25-Math.abs(n)*.55;e.box(.23,.06,i,n*1.25,r,0,t%2?eg:q,.025,[0,0,n*.82]).ball(.07,n*1.25,r+.02,i/2,J).ball(.07,n*1.25,r+.02,-i/2,J)}e.box(.6,.25,.75,-.75,1.05,0,tg,.12,[0,0,-.45]),e.toRight()},"h-ladder":e=>{for(let t of[-1,1])e.cyl(.075,.085,4.6,t*.45,0,0,Qh,[-.2,0,0]);for(let t=0;t<7;t++){let n=.4+t*.6;e.cyl(.055,.055,1.05,0,n-.52,.46-n*.2,Xh,[0,0,Math.PI/2]);for(let t of[-1,1])e.ring(.1,.03,t*.45,n,.46-n*.2,ng)}e.toRight()},scope:e=>{for(let t=0;t<3;t++){let n=t*2.094;e.tube([[0,1.5,0],[Math.sin(n)*.55,0,Math.cos(n)*.55]],.05,Zh)}e.ball(.13,0,1.55,0,Y);let t=[.95,0,0];e.cyl(.19,.16,1.1,0,1.25,.1,tg,t).cyl(.23,.22,.28,0,1.98,.52,Y,t).cyl(.13,.13,.3,0,1.13,-.46,Y,t).cyl(.18,.18,.02,0,2.2,.64,`#d6f1fa`,t),e.spin(-.6)},stump:e=>{e.turn([[0,0],[1.05,0],[.88,.2],[.84,.95],[.9,1.02],[0,1.02]],0,0,0,Xh).cyl(.87,.87,.04,0,1,0,$h);for(let t of[.65,.45,.25,.09])e.ring(t,.018,0,1.04,0,Qh);for(let t=0;t<9;t++){let n=t/9*$;e.box(.05,.65,.04,Math.sin(n)*.86,.2,Math.cos(n)*.86,Zh,.02,[0,n,0])}e.ball(.16,.8,.35,.45,eg,[1,.5,1]).ball(.12,.72,.55,.55,q,[1,.5,1])},"log-seat":e=>{e.cyl(.5,.52,.75,0,0,0,Xh).cyl(.46,.46,.03,0,.74,0,$h);for(let t of[.32,.18])e.ring(t,.014,0,.77,0,Qh);for(let t=0;t<6;t++){let n=t*1.05;e.box(.04,.45,.03,Math.sin(n)*.5,.15,Math.cos(n)*.5,Zh,.015,[0,n,0])}},teepee:e=>{let t=3.1;for(let n=0;n<8;n++)if(n!==0){let r=new Fo(.16,1.55,t,6,1,!0,n/8*$-$/8/2+.02,$/8-.04);e.add(r,n%2?q:ng,[0,t/2,0]).add(r.clone(),`#d9b98c`,[0,t/2,0],[0,0,0],[.97,1,.97]);let i=e.parts.at(-1),a=i.attributes.position,o=i.attributes.normal;for(let e=0;e<a.count;e+=3){let t=[a.getX(e+1),a.getY(e+1),a.getZ(e+1)];a.setXYZ(e+1,a.getX(e+2),a.getY(e+2),a.getZ(e+2)),a.setXYZ(e+2,t[0],t[1],t[2])}for(let e=0;e<o.count;e++)o.setXYZ(e,-o.getX(e),-o.getY(e),-o.getZ(e))}for(let t=0;t<4;t++){let n=(t+.5)*Math.PI/2;e.tube([[Math.sin(n)*1.55,0,Math.cos(n)*1.55],[-Math.sin(n)*.32,3.75,-Math.cos(n)*.32]],.05,Zh)}e.ring(.22,.05,0,2.95,0,eg).cyl(1.35,1.35,.06,0,0,0,tg);for(let t=0;t<7;t++){let n=.75+t/6*($-1.5);e.ball(.09,Math.sin(n)*1.32,.55,Math.cos(n)*1.32,[eg,J,tg][t%3])}e.box(.8,.2,.5,.2,.08,-.55,eg,.09,[0,.3,0]),e.spin(.45)},"h-map":e=>{e.box(2.3,1.6,.05,0,-.8,.05,ng,.02);for(let t of[-1,1])e.cyl(.07,.07,2.5,0,t*.82-1.25,.08,Xh,[0,0,Math.PI/2]);e.ball(.42,-.45,.2,.075,rg,[1.2,.7,.05]).ball(.35,.5,-.25,.075,rg,[1.1,.9,.05]).ball(.15,.7,.42,.075,tg,[1.8,.6,.05]);for(let t=0;t<7;t++)e.box(.1,.035,.02,-.7+t*.2,.2-Math.sin(t)*.14-t*.06,.1,eg,.008,[0,0,-.4]);for(let t of[.8,-.8])e.box(.28,.06,.02,.62,-.25,.11,eg,.01,[0,0,t]);e.cone(.1,.24,-.5,.18,.09,X,void 0,[1,1,.3]).cone(.1,.24,-.28,.25,.09,X,void 0,[1,1,.3])},birdhouse:e=>{e.box(.95,1,.75,0,-.55,.42,tg,.05);for(let t of[-1,1])e.box(.85,.1,.98,t*.33,.55,.45,eg,.04,[0,0,-t*.72]);e.cyl(.2,.2,.04,0,-.02,.8,`#4b2f27`,[Math.PI/2,0,0]).ring(.21,.035,0,0,.81,q,[0,0,0]).cyl(.03,.03,.25,0,-.42,.9,Zh,[Math.PI/2,0,0]).ball(.13,0,-.18,.98,J,[1,.95,1.2]).ball(.1,0,-.02,1.05,J).cone(.03,.08,0,-.06,1.16,eg,[Math.PI/2,0,0]).ball(.018,.05,.01,1.13,Jf).ball(.018,-.05,.01,1.13,Jf)},"h-lantern":e=>{e.cyl(.26,.29,.1,0,0,0,Y).lit(.95).cyl(.2,.22,.42,0,.1,0,`#ffe3a0`).lit(0);for(let t=0;t<4;t++){let n=t*Math.PI/2;e.cyl(.018,.018,.44,Math.sin(n)*.24,.09,Math.cos(n)*.24,Y)}e.turn([[.28,0],[.12,.16],[0,.2]],0,.52,0,Y).ring(.17,.02,0,.82,0,Y,[0,0,0])},"h-mug":e=>e.cyl(.19,.17,.34,0,0,0,eg).cyl(.165,.165,.02,0,.33,0,`#7a4630`).ring(.19,.014,0,.33,0,Q).ring(.1,.028,.22,.17,0,eg,[0,0,0]).box(.1,.08,.1,.02,.32,.04,Q,.03).box(.09,.08,.09,-.07,.32,-.04,`#fbdfe0`,.03),backpack:e=>{e.box(1,1.15,.6,0,.02,0,rg,.22).box(1.02,.5,.66,0,.72,.02,`#a9c274`,.2).box(.66,.42,.2,0,.18,.34,`#a9c274`,.09).box(.09,.45,.06,-.25,.5,.36,Xh,.02).box(.09,.45,.06,.25,.5,.36,Xh,.02);for(let t of[-1,1])e.ball(.05,t*.25,.62,.4,Y).box(.18,.5,.35,t*.55,.12,0,Xh,.08);e.cyl(.2,.2,1.2,0,.72,-.05,eg,[0,0,Math.PI/2]).cyl(.13,.13,1.24,0,.7,-.05,q,[0,0,Math.PI/2]).ring(.12,.03,0,1.18,-.2,Xh,[0,0,0])},shrooms:e=>{e.ball(.55,0,.05,0,rg,[1.1,.4,.95]),[[0,0,.9,.42],[.36,.2,.55,.27],[-.34,.16,.42,.22]].forEach(([t,n,r,i],a)=>{e.cyl(i*.32,i*.42,r,t,.05,n,q).ball(i,t,r,n,a===1?J:eg,[1,.62,1]);for(let a=0;a<6;a++)e.ball(i*.15,t+Math.sin(a*1.05)*i*.62,r+i*.42,n+Math.cos(a*1.05)*i*.62,Q,[1,.6,1]);e.ball(i*.17,t,r+i*.6,n,Q,[1,.5,1])});for(let t=0;t<5;t++)e.leaf(Math.sin(t*1.3)*.45,.1,Math.cos(t*1.3)*.4,.4,.05,.4,t*1.3,Z)},bunting:e=>{e.tube([[-1.9,.35,.06],[-.95,.02,.06],[0,-.1,.06],[.95,.02,.06],[1.9,.35,.06]],.02,Zh);for(let t=0;t<9;t++){let n=-1.6+t*.4,r=-.1+(n/1.9)**2*.44;e.add(new Fo(.19,.01,.44,3),[eg,J,tg,q,ig][t%5],[n,r-.22,.08],[0,0,n*.1],[1,1,.15])}},owl:e=>{let t=`#a9794f`,n=`#f3dcb5`;e.ball(.62,0,.78,0,t,[1,1.15,.92]).ball(.46,0,.68,.24,n,[.95,1.1,.8]).ball(.6,0,1.55,0,t,[1.1,.88,.95]);for(let r of[-1,1])e.ball(.28,r*.25,1.58,.36,n,[1,1,.65]).ball(.13,r*.23,1.6,.52,`#3d2a30`,[1,1.1,.5]).ball(.045,r*.23+.04,1.66,.58,Q).cone(.13,.32,r*.4,1.92,.02,t,[0,0,-r*.45]).ball(.34,r*.6,.85,0,`#8d6240`,[.38,1.25,.8],[0,0,r*.2]).ball(.1,r*.2,.06,.32,J,[1,.6,1.5]);e.cone(.09,.2,0,1.36,.6,J,[Math.PI-.5,0,0]);for(let n=0;n<6;n++)e.ball(.07,-.2+n%3*.2,.62+Math.floor(n/3)*.22,.6,t,[1,.6,.3]);e.ring(.4,.1,0,1.12,.05,eg).box(.2,.42,.1,.25,.65,.55,eg,.04,[-.2,.2,.1]),e.spin(.5)},squirrel:e=>{let t=`#d98647`,n=`#fff0d8`;e.ball(.5,0,.58,0,t,[.95,1.15,.92]).ball(.35,0,.55,.2,n,[.85,1.1,.8]).ball(.5,0,1.35,.08,t,[1.1,.9,.98]).ball(.24,0,1.24,.42,n,[1.25,.7,.7]);for(let n of[-1,1])e.cone(.13,.36,n*.3,1.7,.02,t,[0,0,-n*.2]).ball(.17,n*.27,.1,.2,t,[.9,.55,1.5]).ball(.13,n*.27,.72,.4,t,[.7,1.3,.8],[-.8,0,-n*.4]);e.face(1.38,.5,.75).ball(.05,0,1.31,.6,`#5a3b3b`,[1.2,.8,.7]),[[0,.35,-.55,.3],[0,.75,-.8,.38],[0,1.25,-.88,.42],[0,1.72,-.7,.38],[0,1.95,-.42,.26]].forEach(([n,r,i,a],o)=>e.ball(a,n,r,i,o%2?`#e59a5c`:t)),e.ball(.17,0,.72,.6,`#a8713f`,[.9,1.1,.9]).ball(.17,0,.83,.6,`#7d5138`,[1.05,.55,1.05]).cyl(.02,.02,.1,0,.9,.6,`#7d5138`),e.spin(.5)},"rug-h":e=>{for(let[t,n,r]of[[1,`#5f9d55`,0],[.93,`#8cc06a`,.012]])e.ball(1,0,.03+r,0,n,[2.5*t,.04,1.75*t]).ball(.6,2.1*t,.03+r,0,n,[1.3*t,.05,.6*t]);e.box(4.6,.03,.07,.15,.07,0,`#d6eaa8`,.012);for(let t=0;t<5;t++)for(let n of[-1,1])e.box(1.15-Math.abs(t-1.5)*.18,.03,.05,-1.35+t*.75+.3,.07,n*.46,`#d6eaa8`,.012,[0,-n*.85,0])},cushion:e=>{e.ball(.62,0,.24,0,J,[1,.38,1]).cyl(.4,.4,.03,0,.43,0,q).ball(.08,0,.47,0,eg,[1,.6,1]);for(let t=0;t<10;t++){let n=t/10*$;e.ball(.07,Math.sin(n)*.62,.22,Math.cos(n)*.62,eg)}},guitar:e=>{let t=[-.22,0,0];e.cyl(.52,.52,.24,0,.42,.18,`#d99350`,[Math.PI/2-.22,0,0]).cyl(.4,.4,.24,0,1.08,.04,`#d99350`,[Math.PI/2-.22,0,0]).cyl(.17,.17,.02,0,.98,.21,`#4b2f27`,[Math.PI/2-.22,0,0]).box(.15,1.5,.08,0,1.3,-.14,Zh,.03,t).box(.25,.4,.08,0,2.7,-.38,Zh,.04,t).box(.36,.07,.05,0,.42,.33,Zh,.02,t);for(let n of[-.045,0,.045])e.box(.012,2.25,.012,n,.48,.03,q,.004,t);for(let t of[-1,1])for(let n of[2.8,2.95])e.ball(.035,t*.16,n,-.4,Y);e.spin(.4)},apples:e=>{e.turn([[0,0],[.42,0],[.55,.55],[.5,.55],[.48,.4],[0,.4]],0,0,0,Qh).ring(.47,.03,0,.18,0,Zh).ring(.54,.035,0,.5,0,Zh).tube([[-.53,.5,0],[-.4,1.05,0],[0,1.25,0],[.4,1.05,0],[.53,.5,0]],.035,Zh);for(let t=0;t<9;t++){let n=t*2.4,r=t?.17+t/9*.2:0,i=.68-r*.4;e.ball(.17,Math.sin(n)*r*1.1,i,Math.cos(n)*r*1.1,t%3?`#e05a4e`:`#b8cf5a`,[1,.9,1]).cyl(.012,.012,.08,Math.sin(n)*r*1.1,i+.13,Math.cos(n)*r*1.1,Zh)}}},og={...qp,...Rp,...rm,...up,..._h,...ag,..._m,...ah,...Gm,...Ph,...Yh,...Cp,...Mm,...Lp},sg={cat:.6,barista:.35},cg=e=>e.startsWith(`rug`);function lg(e){let t=new Gf;if(!og[e])throw Error(`no model "${e}"`);og[e](t);let n=Bf(t.parts);sg[e]&&n.rotateY(sg[e]),n.computeBoundingBox(),n.computeBoundingSphere();let r=n.attributes.position,i=n.attributes.normal,a=n.attributes.color,{min:o,max:s}=n.boundingBox,c=s.y-o.y;if(!cg(e))for(let e=0;e<r.count;e++){let t=Math.max(0,1-(r.getY(e)-o.y)/Math.min(.9,c*.45)),n=Math.max(0,-i.getY(e)),s=1-.2*t*t-.28*n;a.setXYZ(e,a.getX(e)*(.35+.65*s),a.getY(e)*s,a.getZ(e)*(s-.03*t))}return n}var ug=(e,t,n)=>{let r=Object.assign(document.createElement(`canvas`),{width:e,height:t});n(r.getContext(`2d`));let i=new ko(r);return i.colorSpace=Un,i.anisotropy=4,i},dg=e=>()=>(e=e*16807%0x7fffffff)/0x7fffffff,fg=(e,t,n,r,i)=>{e.fillStyle=i,e.beginPath(),e.arc(t,n,r,0,7),e.fill()},pg=(e,t,n,r,i,a)=>ug(e,t,o=>{if(e===n&&t===r)i(o);else{let a=Object.assign(document.createElement(`canvas`),{width:n,height:r});i(a.getContext(`2d`));for(let i=0;i*n<e;i++)for(let e=0;e*r<t;e++)o.save(),o.translate(i%2?(i+1)*n:i*n,e%2?(e+1)*r:e*r),o.scale(i%2?-1:1,e%2?-1:1),o.drawImage(a,0,0),o.restore()}a?.(o)}),mg=({kind:e,tones:t,line:n},r=10,i=10)=>pg(Math.round(r*102.4),Math.round(i*102.4),1024,1024,r=>{let i=dg(7),a=()=>t[Math.floor(i()*t.length)];r.fillStyle=n,r.fillRect(0,0,1024,1024);let o=(e,t,n,o)=>{r.fillStyle=a(),r.beginPath(),r.roundRect(e+1.2,t+1.2,n-2.4,o-2.4,3),r.fill(),r.strokeStyle=`rgba(110,64,42,.16)`,r.lineWidth=1.2;for(let a=0;a<2;a++){let a=.25+i()*.5;r.beginPath(),n>o?(r.moveTo(e+8,t+o*a),r.lineTo(e+n-8,t+o*(a+.06))):(r.moveTo(e+n*a,t+8),r.lineTo(e+n*(a+.06),t+o-8)),r.stroke()}};if(e===`herringbone`){r.translate(512,512),r.rotate(Math.PI/4);for(let e=-30;e<30;e++)for(let t=-5;t<6;t++){let n=e*42+t*168,r=e*42-t*168;o(n,r,168,42),o(n,r+42,42,168)}}if(e===`planks`)for(let e=0;e<12;e++)for(let t=-(e*397%340);t<1024;t+=340)o(e*85.4,t,85.4,340);if(e===`tiles`)for(let e=0;e<10;e++)for(let n=0;n<10;n++){let i=e*102.4,a=n*102.4;r.fillStyle=t[(e+n)%2],r.beginPath(),r.roundRect(i+2,a+2,98.4,98.4,7),r.fill(),t[2]&&(e+n)%2&&fg(r,i+51,a+51,11,t[2])}if(e===`metal`)for(let e=0;e<6;e++)for(let t=0;t<6;t++){let i=1024/6,o=e*i,s=t*i;r.fillStyle=a(),r.beginPath(),r.roundRect(o+3,s+3,164.66666666666666,164.66666666666666,14),r.fill(),r.strokeStyle=`rgba(255,255,255,.5)`,r.lineWidth=3,r.stroke();for(let e of[20,150.66666666666666])for(let t of[20,150.66666666666666])fg(r,o+e,s+t,5,n)}if(e===`sand`){r.fillStyle=t[0],r.fillRect(0,0,1024,1024),r.lineWidth=9,r.lineCap=`round`;for(let e=0;e<26;e++){r.strokeStyle=t[1],r.beginPath();for(let t=-20;t<1060;t+=20)r.lineTo(t,e*42+Math.sin(t/90+e*.7)*13+Math.sin(t/37+e)*3);r.stroke()}for(let e=0;e<260;e++)fg(r,i()*1024,i()*1024,2+i()*3,e%5?n:`#ffffff`)}if(e===`carpet`)for(let e=0;e<16;e++)for(let n=0;n<16;n++){let i=e*64+32,a=n*64+32;r.fillStyle=t[0],r.save(),r.translate(i,a),r.rotate(Math.PI/4),r.fillRect(-21,-21,42,42),r.fillStyle=t[1],r.fillRect(-12,-12,24,24),r.restore(),fg(r,i,a,4,t[2])}},n=>{e===`carpet`&&(n.strokeStyle=t[1],n.lineWidth=16,n.strokeRect(28,28,n.canvas.width-56,n.canvas.height-56))}),hg=(e,t=10,n=7)=>{let r=Math.round(t*100),i=Math.round(n*100),a=Object.assign(document.createElement(`canvas`),{width:1e3,height:700});return gg(a.getContext(`2d`),e),ug(r,i,e=>{for(let t=0;t*1e3<r;t++)for(let n=0;n*700<i;n++)e.save(),e.translate(t%2?(t+1)*1e3:t*1e3,n%2?i-n*700:i-(n+1)*700),e.scale(t%2?-1:1,n%2?-1:1),e.drawImage(a,0,0),e.restore();let t=e.createLinearGradient(0,0,200,0);t.addColorStop(0,`rgba(90,50,80,.16)`),t.addColorStop(1,`rgba(90,50,80,0)`),e.fillStyle=t,e.fillRect(0,0,200,i)})},gg=(e,{kind:t,a:n,b:r,bits:i,low:a,trim:o})=>{let s=dg(11);e.fillStyle=n,e.fillRect(0,0,1e3,700);let c=(t,n)=>{let r=e.createLinearGradient(0,0,0,700);r.addColorStop(0,t),r.addColorStop(1,n),e.fillStyle=r,e.fillRect(0,0,1e3,700)};if(t===`flowers`){for(let t=0;t<20;t++)e.fillStyle=t%2?n:r,e.fillRect(t*50,0,50,700);for(let t=0;t<20;t+=2)for(let n=0;n<15;n++){let r=t*50+25,a=28+n*48+(t%4?24:0);for(let t=0;t<5;t++)fg(e,r+Math.sin(t*1.257)*4.6,a-Math.cos(t*1.257)*4.6,3.4,i[0]);fg(e,r,a,2.6,i[1])}}if(t===`dots`)for(let t=0;t<17;t++)for(let n=0;n<12;n++)fg(e,t*62+(n%2?31:0),n*60+22,7,i[(t+n)%i.length]);if(t===`stars`){c(n,r);for(let t=0;t<110;t++){let n=s()*1e3,r=s()*700,a=2+s()*5,o=i[t%i.length];if(t%4)fg(e,n,r,a*.5,o);else{e.fillStyle=o,e.beginPath();for(let t=0;t<8;t++){let i=t%2?a*.7:a*2;e.lineTo(n+Math.sin(t*.785)*i,r-Math.cos(t*.785)*i)}e.fill()}}}if(t===`clouds`){c(n,r);for(let[t,n,r]of[[180,130,1],[560,80,.8],[840,200,1.1],[390,260,.7]])for(let[a,o,s]of[[-46,8,30],[-12,-10,40],[34,0,34],[66,12,22]])fg(e,t+a*r,n+o*r,s*r,i[0]);i.slice(1).forEach((t,n)=>{e.fillStyle=t,e.beginPath(),e.moveTo(0,700);for(let t=0;t<=1e3;t+=10)e.lineTo(t,470+n*70+Math.sin(t/(120-n*22)+n*2)*34-Math.abs(Math.sin(t/22+n))*14);e.lineTo(1e3,700),e.fill()})}if(t===`planks`)for(let t=0;t<10;t++){e.fillStyle=[n,r,...i][Math.floor(s()*(2+i.length))],e.fillRect(t*100,0,98,700),e.strokeStyle=`rgba(70,35,30,.14)`,e.lineWidth=2;for(let n=0;n<3;n++){let r=t*100+18+n*28;e.beginPath();for(let i=0;i<=700;i+=20)e.lineTo(r+Math.sin(i/70+t*2+n)*5,i);e.stroke()}e.fillStyle=`rgba(70,35,30,.25)`,e.fillRect(t*100+97,0,3,700)}if(t===`brick`)for(let t=0;t<18;t++)for(let n=-1;n<11;n++)e.fillStyle=[r,...i][Math.floor(s()*(1+i.length))],e.beginPath(),e.roundRect(n*100+(t%2?50:0)+2,t*40+2,96,36,5),e.fill();if(t===`waves`){c(n,r),e.lineWidth=5;for(let t=0;t<9;t++){e.strokeStyle=i[t%i.length],e.globalAlpha=.5,e.beginPath();for(let n=0;n<=1e3;n+=10)e.lineTo(n,50+t*78+Math.sin(n/60+t)*13);e.stroke()}e.globalAlpha=.6;for(let t=0;t<40;t++)e.strokeStyle=i[0],e.lineWidth=2.5,e.beginPath(),e.arc(s()*1e3,s()*640,4+s()*10,0,7),e.stroke();e.globalAlpha=1}if(t===`metal`)for(let t=0;t<5;t++)for(let a=0;a<4;a++){let o=t*200,s=a*175;e.fillStyle=(t+a)%2?n:r,e.beginPath(),e.roundRect(o+4,s+4,192,167,18),e.fill(),e.strokeStyle=`rgba(255,255,255,.45)`,e.lineWidth=3,e.stroke();for(let t of[22,178])for(let n of[22,153])fg(e,o+t,s+n,5,i[0]);(t*3+a)%4==1&&(e.fillStyle=i[1],e.beginPath(),e.roundRect(o+50,s+128,100,14,7),e.fill())}if(a){let t=e.createLinearGradient(0,440,0,700);t.addColorStop(0,a[0]),t.addColorStop(1,a[1]),e.fillStyle=t,e.fillRect(0,440,1e3,260);for(let t=0;t<10;t++){let n=t*100+14;e.fillStyle=a[1],e.fillRect(n,474,72,180),e.globalAlpha=.35,e.fillStyle=`#ffffff`,e.fillRect(n+3,477,69,177),e.globalAlpha=1,e.fillStyle=a[0],e.globalAlpha=.8,e.fillRect(n+6,480,63,171),e.globalAlpha=1}e.fillStyle=`rgba(120,80,50,.25)`,e.fillRect(0,446,1e3,5),e.fillStyle=o,e.fillRect(0,426,1e3,20)}e.fillStyle=o,e.fillRect(0,672,1e3,28),e.fillStyle=`rgba(120,80,50,.25)`,e.fillRect(0,670,1e3,3)},_g=(e,t=1)=>(e.wrapS=bt,e.repeat.x=t,e),vg=(e,t,n,r,i,a)=>{e.fillStyle=a,e.beginPath(),e.moveTo(0,256);for(let a=0;a<=t;a+=8)e.lineTo(a,n-Math.sin(a/t*Math.PI*2*i)*r-Math.sin(a/t*Math.PI*2*(i*2+1))*r*.4);e.lineTo(t,256),e.fill()},yg={"t-window":()=>{let e=1024,t=.42,n=_g(ug(e,256,t=>{let n=t.createLinearGradient(0,0,0,256);n.addColorStop(0,`#24305f`),n.addColorStop(1,`#8a78b5`),t.fillStyle=n,t.fillRect(0,0,e,256);let r=dg(5);for(let n=0;n<90;n++)t.fillStyle=`#fff6d8`,t.globalAlpha=.4+r()*.6,t.beginPath(),t.arc(r()*e,r()*130,.8+r()*1.6,0,7),t.fill();t.globalAlpha=1,t.fillStyle=`#fff2c4`,t.beginPath(),t.arc(230,62,25,0,7),t.fill(),t.fillStyle=`#2d3868`,t.beginPath(),t.arc(241,55,21,0,7),t.fill(),vg(t,e,160,22,2,`#6a64a0`),vg(t,e,190,15,3,`#4e5790`)}),t),r=_g(ug(e,256,t=>{let n=dg(9);vg(t,e,218,9,2,`#34476f`);for(let e=0;e<18;e++){let r=20+e*57,i=46+n()*44;t.fillStyle=`#2a3b60`;for(let e=0;e<3;e++)t.beginPath(),t.moveTo(r,222-i+e*i*.2),t.lineTo(r-13-e*4,222-i*.5+e*i*.22),t.lineTo(r+13+e*4,222-i*.5+e*i*.22),t.fill()}for(let e of[330,370,770])t.fillStyle=`#3c3552`,t.fillRect(e,192,30,30),t.beginPath(),t.moveTo(e-6,193),t.lineTo(e+15,176),t.lineTo(e+36,193),t.fill(),t.fillStyle=`#ffd36b`,t.fillRect(e+6,200,8,9),t.fillRect(e+18,200,7,9)}),t),i=new Zs(3.7,2.3);return[{geo:i,tex:n,at:[0,.05,.13],speed:.012},{geo:i,tex:r,at:[0,.05,.15],speed:.075,clear:!0}]},"s-window":()=>{let e=ug(1024,512,e=>{let t=e.createRadialGradient(560,260,30,512,256,620);t.addColorStop(0,`#3d3a85`),t.addColorStop(1,`#12163c`),e.fillStyle=t,e.fillRect(0,0,1024,512);let n=dg(3);for(let t=0;t<190;t++)e.fillStyle=t%6?`#ffffff`:`#ffd98a`,e.globalAlpha=.35+n()*.65,e.beginPath(),e.arc(n()*1024,n()*512,.8+n()*2.2,0,7),e.fill()}),t=_g(ug(1024,512,e=>{let t=dg(21);e.fillStyle=`#4aa6de`,e.fillRect(0,0,1024,512);let n=(n,r,i,a,o=1)=>{e.fillStyle=a;for(let a=0;a<9;a++){let a=(t()-.5)*i*1.7,s=(t()-.5)*i*1.5*o,c=i*(.25+t()*.3);for(let t of[-1024,0,1024])e.beginPath(),e.ellipse(n+a+t,r+s,c,c*o,0,0,7),e.fill()}};for(let[e,t,r]of[[130,190,90],[200,340,70],[480,170,80],[540,310,95],[760,170,120],[880,350,60],[690,230,60]])n(e,t,r,`#6fbf6b`),n(e+12,t-8,r*.6,`#a9cf72`);e.fillStyle=`#f4fbff`,e.fillRect(0,0,1024,42),e.fillRect(0,474,1024,38),e.globalAlpha=.85;for(let e=0;e<15;e++)n(t()*1024,80+t()*350,34,`#ffffff`,.3);e.globalAlpha=1})),n=new ec(1.42,48,32);return n.scale(1,1,.12),[{geo:new Po(1.98,48).scale(1.32,1,1),tex:e,at:[0,0,.12],speed:0},{geo:n,tex:t,at:[.35,-.2,.15],speed:-.022}]}},bg=new Map;function xg(e,t=bg){return yg[e]?(t.has(e)||t.set(e,yg[e]()),t.get(e).map(e=>{let t=new co(e.geo,new Xa({map:e.tex,transparent:!!e.clear}));return t.position.set(...e.at),t})):[]}function Sg(e,t){for(let n of bg.get(e)??[])n.tex.offset.x=(n.tex.offset.x+n.speed*t)%1}var Cg={day:{sky:[`#fff8ee`,1.28],sun:[`#fff1c8`,1.62],env:.3},evening:{sky:[`#a99bdc`,.7],sun:[`#b7a4ff`,.4],env:.12},dusk:{sky:[`#ffcfae`,.95],sun:[`#ffb27a`,.9],env:.18},night:{sky:[`#8c93dc`,.62],sun:[`#8f9dff`,.36],env:.1}},wg=e=>{let t=Cg[e.life.mood];return{sky:new G(t.sky[0]),skyPower:t.sky[1],sun:new G(t.sun[0]),sunPower:t.sun[1],env:t.env}};function Tg(e){let t={live:{value:0},time:{value:0},mode:{value:0}};return e.onBeforeCompile=e=>{e.uniforms.uLive=t.live,e.uniforms.uTime=t.time,e.uniforms.uMode=t.mode,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float lit; varying float vLit; varying vec3 vSpot;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vLit = lit; vSpot = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uLive, uTime, uMode; varying float vLit; varying vec3 vSpot;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
      if (vLit > 0.01 && uLive > 0.0) {
        vec3 c = vColor.rgb; float k = 1.0;
        if (uMode > 1.5) c = 0.55 + 0.45 * cos(6.2832 * (uTime * 0.12 + (vSpot.x + vSpot.y + vSpot.z) * 0.13 + vec3(0.0, 0.33, 0.67)));
        else if (uMode > 0.5) k = 0.62 + 0.38 * sin(uTime * 1.9 + vSpot.x * 2.1 + vSpot.y * 2.9);
        diffuseColor.rgb = mix(diffuseColor.rgb, c * 0.35, uLive * vLit); totalEmissiveRadiance += c * vLit * uLive * k * (vLit > 0.99 ? 1.7 : 1.0);
      }`)},e.customProgramCacheKey=()=>`glow`,t}var Eg=class{room;effects;puffs=[];flyers=[];lamps=[];constructor(e,t){this.room=t,this.effects=t.life.effects;let n=ug(64,64,e=>{let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,`rgba(255,255,255,.9)`),t.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=t,e.fillRect(0,0,64,64)}),r=ug(64,64,e=>{let t=e.createRadialGradient(32,32,14,32,32,29);t.addColorStop(0,`rgba(255,255,255,.12)`),t.addColorStop(.8,`rgba(255,255,255,.35)`),t.addColorStop(1,`rgba(255,255,255,.95)`),e.fillStyle=t,e.beginPath(),e.arc(32,32,29,0,7),e.fill(),e.fillStyle=`#fff`,e.beginPath(),e.ellipse(22,20,7,4,-.7,0,7),e.fill()});for(let n of t.life.lights){let t=new $c(n.color,0,16,1.5);e.add(t),this.lamps.push({light:t,at:n.at,host:n.host,power:n.power})}for(let t of this.effects){if(t.kind===`steam`||t.kind===`bubbles`)for(let i=0,a=t.n??3;i<a;i++){let o=new Ua(new ka({map:t.kind===`steam`?n:r,color:t.color??`#ffffff`,transparent:!0,depthWrite:!1,opacity:0}));o.visible=!1,e.add(o),this.puffs.push({e:t,s:o,n:i,of:a})}if(t.kind===`fly`)for(let n=0;n<t.n;n++){let r=this.flyer(t.what,t.colors[n%t.colors.length],n);r.group.visible=!1,e.add(r.group),this.flyers.push(r)}}}flyer(e,t,n){let r=new gi,i=[],a=(e,t=.25)=>new hc({color:e,emissive:e,emissiveIntensity:t,side:2}),o=(e,t,n,i,o,s)=>{let c=new co(e,a(t,s));return c.position.set(n,i,o),r.add(c),c};if(e===`butterfly`){let e=new fs;e.moveTo(0,0),e.bezierCurveTo(.08,.34,.46,.4,.42,.14),e.bezierCurveTo(.4,.02,.2,0,.1,-.02),e.bezierCurveTo(.34,-.06,.34,-.34,.16,-.32),e.bezierCurveTo(.04,-.3,0,-.1,0,0);let n=new Qs(e,8);n.rotateX(-Math.PI/2);for(let e of[1,-1]){let r=o(n,t,0,0,0);r.scale.x=e,i.push(r);let s=new co(new ec(.05,8,6),a(`#fff6e8`));s.position.set(.27,.005,-.17),s.scale.y=.15,r.add(s)}o(new ec(.05,10,8),`#5a3b46`,0,.01,0).scale.set(.7,.7,3.4),r.scale.setScalar(1.25)}else if(e===`fish`){o(new ec(.3,20,14),t,0,0,0).scale.set(.5,.78,1.15),o(new ec(.24,16,12),`#fff1dc`,0,-.06,-.06).scale.set(.52,.72,1.1);for(let e of[-.08,.12])o(new ec(.305,16,12),`#fff6e8`,0,0,e).scale.set(.5,.74,.13);let e=new fs;e.moveTo(0,0),e.quadraticCurveTo(.2,.26,.32,.24),e.quadraticCurveTo(.22,0,.32,-.24),e.quadraticCurveTo(.2,-.26,0,0);let n=new Qs(e,6);n.rotateY(-Math.PI/2),i.push(o(n,t,0,0,.28));let r=o(n,t,0,.16,-.06);r.rotation.x=-.9,r.scale.setScalar(.6);for(let e of[1,-1])o(new ec(.05,8,6),`#3d2a30`,e*.115,.06,-.24,0),o(new ec(.017,6,5),`#ffffff`,e*.155,.08,-.26)}else o(new ec(e===`star`?.05:.07,10,8),t,0,0,0,1.6);return{group:r,parts:i,seed:n*2.399+.7,what:e}}path(e,t,n){let[r,i]=be(this.room),a=r/10,o=i/10,s=e.seed,c=t*(e.what===`fish`?.32:.36)+s*3;return n.set(r/2+(.6+Math.sin(c+s)*(2.4+s%1.5))*a,(e.what===`fish`?4.3:3.7)+Math.sin(c*1.7+s*2)*1.2+s*1.7%1.2,i/2+(.6+Math.cos(c*(e.what===`fish`?1:1.31)+s)*(2.4+s*1.3%1.5))*o)}frame(e,t,n,r,i){for(let e of this.lamps){let t=i(e.host);e.light.intensity=t?n*e.power:0,t&&e.light.position.set(...e.at).applyAxisAngle(Dg,t.yaw).add(t.p)}let a=n>.02&&!r,o=new U,s=new U;for(let{e,s:r,n:o,of:s}of this.puffs){let c=a?i(e.host):null;if(r.visible=!!c,!c)continue;let l=e.kind===`bubbles`,u=(t/(l?3.4:2.8)+o/s)%1;r.position.set(...e.at).applyAxisAngle(Dg,c.yaw).add(c.p),r.position.y+=u*(e.rise??1.3),r.position.x+=Math.sin(u*5+o)*.13,l&&(r.position.z+=Math.cos(u*6+o*2)*.2),r.material.opacity=Math.sin(u*Math.PI)*(l?.85:.62)*n,r.scale.setScalar((l?.14+o*7%4*.05:.3+u*.45)*(e.size??1))}for(let e of this.flyers)if(e.group.visible=a,a){if(this.path(e,t,o),this.path(e,t+.12,s),e.group.position.copy(o),e.group.scale.setScalar(n*(e.what===`butterfly`?.95:1)),(e.what===`butterfly`||e.what===`fish`)&&e.group.rotation.set(0,Math.atan2(o.x-s.x,o.z-s.z),0),e.what===`butterfly`){let n=.35+Math.sin(t*11+e.seed*5)*.75;e.parts[0].rotation.z=n,e.parts[1].rotation.z=-n}e.what===`fish`&&(e.parts[0].rotation.y=Math.sin(t*7+e.seed*5)*.5),(e.what===`firefly`||e.what===`star`)&&e.group.scale.setScalar(n*(.6+.4*Math.sin(t*2.2+e.seed*9)))}if(a){for(let t of this.effects)if(t.kind===`scroll`)for(let r of t.sprites)Sg(r,e/1e3*n)}}},Dg=new U(0,1,0),Og={vertexColors:!0,roughness:.62,clearcoat:.35,clearcoatRoughness:.35},kg=[.85,2.6],Ag=new G(`#ffb347`),jg=.3,Mg=(e,t)=>{let n=new Xa({color:e,side:2,toneMapped:!1,stencilWrite:!0,stencilRef:1,stencilFunc:517,stencilZPass:Jn});return n.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <begin_vertex>`,`vec3 transformed = position + normal * ${t.toFixed(3)};`)},n.customProgramCacheKey=()=>`outline${t}`,n},Ng=e=>e===`left`?Math.PI/2:0,Pg=class{room;calm;canvas;az=Math.PI/4;el=.6;zoom=1;spin=0;pan=[0,0];zoomTo=null;gl;scene=new wi;cam=new Zc(26,1,1,120);items=new Map;ghosts=[];sample=new gi;geo=new Map;walls;hemi=new zc(`#fff8ee`,`#d9b9a0`,1.3);sun=new nl(`#fff1dc`,1.5);fill=new rl(`#ffffff`,.25);life;mood;kitten=new gi;kittenMesh;kittenHop=0;kittenGlow;eve=0;w=1;h=1;ring=new gi;ringFor=null;seen=``;rayc=new xl;busy=!0;moved=!0;warm=!1;constructor(e,t){this.room=e,this.calm=t,this.gl=new Lf({antialias:!0,alpha:!0,stencil:!0}),this.canvas=this.gl.domElement,this.gl.shadowMap.enabled=!0,this.gl.shadowMap.type=2,this.gl.shadowMap.autoUpdate=!1;let n=new ql(this.gl);this.scene.environment=n.fromScene(new Rf,.04).texture,this.scene.environmentIntensity=.28,n.dispose();let[r,i]=be(e),a=this.sun,o=a.shadow.camera,s=10*Math.max(1,(r+i)/20,e.height/7);a.position.set(r/2+4.5,15,i/2+7.5),a.target.position.set(r/2,1,i/2),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),o.left=o.bottom=-s,o.right=o.top=s,o.near=1,o.far=40,a.shadow.normalBias=.05,a.shadow.radius=4,a.shadow.intensity=.55,this.scene.add(this.hemi,a,a.target,this.fill),this.mood=wg(e),this.life=new Eg(this.scene,e),this.walls=this.shell();let c=[Mg(`#ffffff`,.07),Mg(`#ff8a1f`,.13)];for(let t of e.stickers){this.geo.has(t.sprite)||this.geo.set(t.sprite,lg(t.sprite));let n=this.geo.get(t.sprite),r=new mc({...Og,emissive:Ag,emissiveIntensity:0}),i=Tg(r),a=new Set;for(let n of e.life.effects)`sprites`in n&&n.sprites.includes(t.sprite)&&(a.add(n.kind),n.kind===`lit`&&(i.mode.value={steady:0,twinkle:1,rgb:2}[n.mode]));let o=new co(n,r),s=new gi;o.castShadow=!cg(t.sprite),o.receiveShadow=!0,o.userData.id=t.id;let l=new gi;c.forEach((e,t)=>{let r=new co(n,e);r.renderOrder=4+t,l.add(r)}),l.visible=!1,r.stencilRef=1,r.stencilFunc=519,r.stencilZPass=Jn,o.add(l,...xg(t.sprite)),s.add(o),s.visible=!1,this.scene.add(s),this.items.set(t.id,{def:t,group:s,mesh:o,goal:null,hover:0,lift:0,show:0,squash:0,glow:0,glowGoal:0,edge:l,chosen:0,yaw:0,roll:0,wall:null,shine:i,does:a});let u=new gi,d=new co(n,new Xa({colorWrite:!1})),f=new co(n,new hc({color:`#2f8a84`,transparent:!0,opacity:0,depthWrite:!1}));d.renderOrder=1,f.renderOrder=2,d.material.polygonOffset=!0,d.material.polygonOffsetFactor=1,d.material.polygonOffsetUnits=1,u.add(d,f),this.scene.add(u),this.ghosts.push({def:t,group:u,pre:d,fill:f});let p=new co(n,new mc({...Og})),m=t.parent&&e.stickers.find(e=>e.id===t.parent);p.position.set(...t.target),m&&p.position.add(new U(...m.target)),p.rotation.y=Ng(t.wall),p.castShadow=!cg(t.sprite),p.receiveShadow=!0,p.userData.wall=t.wall;let h=xg(t.sprite);h.length&&p.add(...h),this.sample.add(p)}this.sample.visible=!1,this.scene.add(this.sample);let l=(e,t)=>new Xa({color:e,transparent:!0,opacity:t,depthTest:!1,depthWrite:!1}),u=new co(new tc(1,.035,8,64),l(`#fff6e8`,.9));u.rotation.x=Math.PI/2,u.renderOrder=10,this.ring.add(u);for(let e=0;e<8;e++){let t=new co(new ec(.055,12,8),l(`#fff6e8`,.9));t.position.set(Math.sin(e*Math.PI/4),0,Math.cos(e*Math.PI/4)),t.renderOrder=11,this.ring.add(t)}let d=new co(new ec(.15,20,14),l(`#ffb347`,1));d.name=`knob`,d.renderOrder=12,this.ring.add(d),this.ring.visible=!1,this.scene.add(this.ring);let f=lg(`kitten-${e.kitten.dress??e.id}`),p=this.kittenMesh=new co(f,new mc({...Og}));this.kittenGlow=Tg(p.material),p.castShadow=p.receiveShadow=!0,this.kitten.add(p),this.kitten.visible=!1,this.scene.add(this.kitten)}shell(){let[e,t]=be(this.room),n=this.room.height,r=new pc({color:this.room.look.edge,roughness:.7}),i=mg(this.room.look.floor,e,t),a=new co(new No(e+jg*2,.6,t+jg*2),r);a.position.set(e/2,-.31,t/2),a.receiveShadow=!0;let o=new co(new Zs(e,t),new pc({map:i,roughness:.65}));o.rotation.x=-Math.PI/2,o.position.set(e/2,.001,t/2),o.receiveShadow=!0,this.scene.add(a,o);let s=hg(this.room.look.wall,e,n),c=e===t?s.clone():hg(this.room.look.wall,t,n);c.wrapS=bt,c.repeat.x=-1,c.offset.x=1,c.needsUpdate=!0;let l=i=>{let a=new gi,o=r.clone(),l=new pc({map:i===`back`?s:c,roughness:.85}),u=i===`back`?e:t,d=new co(new No(i===`back`?u+jg*2:u+jg,n+jg,jg),o),f=new co(new Zs(u,n),l);return d.position.set(i===`back`?u/2:-u/2-jg/2,n/2+jg/2,-.154),f.position.set(i===`back`?u/2:-u/2,n/2,.002),f.receiveShadow=!0,a.add(d,f),a.rotation.y=Ng(i),this.scene.add(a),{group:a,mats:[o,l],k:1}};return{left:l(`left`),back:l(`back`)}}resize(e,t){this.w=Math.max(1,e),this.h=Math.max(1,t),this.gl.setPixelRatio(Math.min(devicePixelRatio||1,2)),this.gl.setSize(this.w,this.h,!0),this.cam.aspect=this.w/this.h,this.busy=!0,this.aim()}aim(){this.el=Math.max(.12,Math.min(1.35,this.el)),this.zoom=Math.max(kg[0],Math.min(kg[1],this.zoom)),this.pan=this.pan.map((e,t)=>{let n=Math.max(0,this.zoom-1)*(t?this.h:this.w)/2;return Math.max(-n,Math.min(n,e))}),this.cam.setViewOffset(this.w,this.h,-this.pan[0],-this.pan[1],this.w,this.h);let e=Math.tan(this.cam.fov*Math.PI/360),[t,n]=be(this.room),r=this.room.height/7,i=(t+n)/20,a=2.5*r,o=Math.max(7.9*i/(e*this.cam.aspect),5.9*(i+r)/2/e)/this.zoom+3.5*i;this.cam.position.set(t/2+o*Math.cos(this.el)*Math.sin(this.az),a+o*Math.sin(this.el),n/2+o*Math.cos(this.el)*Math.cos(this.az)),this.cam.lookAt(t/2,a,n/2),this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld()}turn(e,t){this.az-=e*y.turn,this.el+=t*y.turn*.7,this.aim(),this.busy=!0}pinch(e,t=this.w/2,n=this.h/2,r=0,i=0){this.zoomTo=null,this.scale(e,t,n,r,i)}scale(e,t,n,r=0,i=0){let a=this.zoom;this.zoom=Math.max(kg[0],Math.min(kg[1],a*e));let o=this.zoom/a,s=t-this.w/2,c=n-this.h/2;this.pan=[s-(s-this.pan[0])*o+r,c-(c-this.pan[1])*o+i],this.aim(),this.busy=!0}step(e){this.zoomTo=Math.max(kg[0],Math.min(kg[1],(this.zoomTo??this.zoom)*(e>0?1.35:1/1.35)))}canZoom(e){let t=this.zoomTo??this.zoom;return e>0?t<kg[1]-.01:t>kg[0]+.01}onKnob(e,t){let n=this.ring.getObjectByName(`knob`).getWorldPosition(new U),[r,i]=this.screen(n.toArray());return!!this.ringFor&&Math.hypot(r-e,i-t)<24}aimRay(e,t){return this.rayc.setFromCamera(new H(e/this.w*2-1,1-t/this.h*2),this.cam),this.rayc}ray(e,t){let{origin:n,direction:r}=this.aimRay(e,t).ray;return{o:n.toArray(),d:r.toArray()}}screen(e){let t=new U(...e).project(this.cam);return[(t.x+1)/2*this.w,(1-t.y)/2*this.h]}box(e){let{min:t,max:n}=e.geometry.boundingBox,r=[],i=[];for(let a=0;a<8;a++){let[o,s]=this.screen(new U(a&1?n.x:t.x,a&2?n.y:t.y,a&4?n.z:t.z).applyMatrix4(e.matrixWorld).toArray());r.push(o),i.push(s)}return[Math.min(...r),Math.min(...i),Math.max(...r),Math.max(...i)]}pick(e,t,n=y.reach){let r=new Map;for(let i of this.items.values())if(i.goal&&i.group.visible){let[a,o,s,c]=this.box(i.mesh);e>a-n&&e<s+n&&t>o-n&&t<c+n&&r.set(i.mesh,Math.max(s-a,c-o))}if(!r.size)return null;let i=[...r.keys()],a=(n,r)=>this.aimRay(e+Math.cos(r)*n,t+Math.sin(r)*n).intersectObjects(i,!1)[0]?.object,o=a(0,0),s=o?r.get(o):1/0,c=e=>o?e<s*.6?Math.min((y.small-e)/2,s*.1):0:n,l=Math.min(n,Math.max(...i.map(e=>e===o?0:c(r.get(e)))));for(let e=5;e<=l;e+=5){let t,n=1/0;for(let i=0;i<12;i++){let s=a(e,i*Math.PI/6);s&&s!==o&&e<=c(r.get(s))&&r.get(s)<n&&(t=s,n=r.get(s))}if(t)return t.userData.id}return o?.userData.id??null}ringAngle(e,t,n=!1){let r=this.ringFor;if(!r)return null;let i=this.aimRay(e,t).ray,a=(r.at.y-i.origin.y)/i.direction.y;if(!(a>0))return null;let o=i.origin.x+i.direction.x*a-r.at.x,s=i.origin.z+i.direction.z*a-r.at.z,c=Math.atan2(o,s);if(n)return c;let[l,u]=this.screen([r.at.x+Math.sin(c)*r.r,r.at.y,r.at.z+Math.cos(c)*r.r]);return Math.hypot(l-e,u-t)<24?c:null}land(e){this.items.get(e).squash=1}glow(e,t,n){let r=this.items.get(e);r.glow=t,r.glowGoal=n,this.busy=!0}icon(e,t,n,r=560){let i=r/n,a=new el(-i/2,i/2,i/2,-i/2,.1,60),o=new wi,s=new co(this.geo.get(e),new mc({...Og,side:2})),c=xg(e);c.length&&s.add(...c),s.rotation.y=Ng(t),s.updateMatrixWorld();let l=s.geometry.boundingBox.getCenter(new U).applyMatrix4(s.matrixWorld),u=this.sun.clone();u.castShadow=!1,u.position.set(4,9,7),u.target.position.set(0,0,0),o.add(s,this.hemi.clone(),u,this.fill.clone()),o.environment=this.scene.environment,o.environmentIntensity=.28,a.position.copy(l).add(new U(20,17,20)),a.lookAt(l),this.gl.setPixelRatio(1),this.gl.setSize(r,r,!1),this.gl.render(o,a);let d=Object.assign(document.createElement(`canvas`),{width:r,height:r});return d.getContext(`2d`).drawImage(this.gl.domElement,0,0),s.material.dispose(),d}snap(e,t,n=!1){let r={w:this.w,h:this.h,az:this.az,el:this.el,zoom:this.zoom,pan:this.pan};Object.assign(this,{w:e,h:t,az:Math.PI/4,el:.6,zoom:1,pan:[0,0]}),this.gl.setPixelRatio(1),this.gl.setSize(e,t,!1),this.cam.aspect=e/t,this.cam.zoom=n?.84:.94,this.aim();for(let e of[`left`,`back`]){let t=this.walls[e];t.group.visible=!0,t.k=1;for(let e of t.mats)e.transparent=!1,e.opacity=1}for(let e of this.items.values())e.group.visible=!!e.goal;let i=this.kitten.visible;n&&(this.kitten.visible=!1),this.gl.shadowMap.needsUpdate=!0,this.gl.render(this.scene,this.cam),this.kitten.visible=i;let a=Object.assign(document.createElement(`canvas`),{width:e,height:t});return a.getContext(`2d`).drawImage(this.gl.domElement,0,0),Object.assign(this,r),this.cam.zoom=1,this.moved=!0,this.resize(r.w,r.h),a}onKitten(e,t){if(!this.kitten.visible||this.eve<.5)return!1;let[n,r]=this.screen(this.kitten.localToWorld(new U(0,.45,0)).toArray());if(Math.hypot(n-e,r-t)>34)return!1;for(let n of[0,8,16])for(let r=0;r<(n?8:1);r++){let i=[this.kittenMesh,...[...this.items.values()].filter(e=>e.goal&&e.group.visible).map(e=>e.mesh)];if(this.aimRay(e+Math.cos(r*.785)*n,t+Math.sin(r*.785)*n).intersectObjects(i,!1)[0]?.object===this.kittenMesh)return!0}return!1}switched=new Set;interact(e){this.switched.has(e)?this.switched.delete(e):this.switched.add(e),this.calm||this.land(e),this.busy=!0}hop(){this.kittenHop=1,this.busy=!0}dispose(){this.gl.dispose(),this.gl.forceContextLoss()}ease(e,t,n){return Math.abs(t-e)<.0015?t:(this.busy=!0,e+(t-e)*n)}frame(e,t,n){let r=e/16.7,i=1-.82**r,a=1-(1-y.follow)**r;n.evening||this.switched.clear();let o=`${n.night}|${n.held}|${n.silhouettes}|${n.finished}|${n.evening}|${n.selected}|${n.snapped}`;if(o!==this.seen&&(this.seen=o,this.busy=this.moved=!0),Math.abs(this.spin)>.02?(this.turn(this.spin*r,0),this.spin*=y.spin**r):this.spin=0,this.zoomTo!==null){let e=this.ease(this.zoom,this.zoomTo,this.calm?1:i);this.scale(e/this.zoom,this.w/2,this.h/2),e===this.zoomTo&&(this.zoomTo=null)}let s=Te(this.cam.position.toArray());for(let e of[`left`,`back`]){let t=this.walls[e];t.k=this.ease(t.k,+!!s[e],i),t.group.visible=t.k>.02;for(let e of t.mats)e.transparent=t.k<1,e.opacity=t.k}let c=e=>!e||this.walls[e].k>.5;for(let e of this.items.values()){let i=n.placed.find(t=>t.id===e.def.id),o=!!i&&(n.held===i.id||n.along.includes(i.id));if(i){let t=z(i,n.placed),r=new U(...t.p),o=i.wall?Ng(i.wall):t.rot,s=i.wall?i.rot:0;e.goal||(e.group.position.copy(r),e.yaw=o,e.roll=s,this.moved=!0);let c=o-Ee(o-e.yaw),l=this.ease(c,o,a);l!==e.yaw&&(e.yaw=l,this.moved=!0);let u=this.ease(s-Ee(s-e.roll),s,a);u!==e.roll&&(e.roll=u,this.moved=!0),e.goal=r,e.wall=i.wall}let s=this.ease(e.show,+!!i,a);if(s!==e.show&&(e.show=s,this.moved=!0),!i&&e.show<.02&&(e.goal=null,e.show=0),e.group.visible=!!e.goal&&!n.finished&&c(e.wall),!e.goal)continue;e.lift=this.ease(e.lift,o?n.snapped?.06:y.hover:0,a);let l=e.goal.clone();e.wall===`left`?l.x+=e.lift:e.wall===`back`?l.z+=e.lift:l.y+=e.lift,e.group.position.distanceToSquared(l)>1e-5?(e.group.position.lerp(l,a),this.busy=this.moved=!0):e.group.position.copy(l),e.group.rotation.set(0,e.yaw,e.roll),e.squash=this.ease(e.squash,0,1-.9**r);let u=Math.sin(e.squash*Math.PI)*.09,d=e.show*(o?1.04:1),f=0,p=0,m=0;if(n.evening&&!this.calm){let n=(i?.seq??0)*1.3;e.does.has(`breathe`)&&(p=Math.sin(t*2.3+n)*.014),e.does.has(`sway`)&&(f=Math.sin(t*1.3+n)*.035),e.does.has(`float`)&&(m=(.16+Math.sin(t*1.1+n)*.1)*this.eve),e.glowGoal>0&&(f=Math.sin(t*2.1+(i?.seq??0))*.02)}e.mesh.scale.set(d*(1+u-p/2),d*(1-u*1.6+p),d*(1+u-p/2)),e.mesh.rotation.z=f,e.mesh.position.y=m,u>.001&&(this.moved=!0),e.glow=this.ease(e.glow,e.glowGoal,1-.965**r),e.chosen=this.ease(e.chosen,+(n.selected===e.def.id||n.held===e.def.id),a),e.edge.visible=e.mesh.material.stencilWrite=e.chosen>.5;let h=this.switched.has(e.def.id);e.shine.live.value=h?0:this.eve,e.shine.time.value=this.calm?0:t,e.mesh.material.emissiveIntensity=e.glow*.4+e.chosen*.1+(e.does.has(`warm`)?h?0:this.eve*.55:h?.38:0)}for(let e of this.ghosts){let t=Be(e.def,n.placed),r=t?.p,a=!r||n.placed.some(t=>t.id!==n.held&&this.items.get(t.id).def.sprite===e.def.sprite&&t.wall===(e.def.wall??null)&&Math.hypot(...De(t,n.placed).map((e,t)=>e-r[t]))<.75),o=n.held&&this.items.get(n.held).def.sprite===e.def.sprite,s=e.fill.material,l=!n.silhouettes||a||n.finished||n.evening?0:o?.72:.27;s.opacity=this.ease(s.opacity,l,i),t&&(e.group.position.set(...t.p),e.group.rotation.y=e.def.wall?Ng(e.def.wall):t.rot),e.group.visible=s.opacity>.01&&c(e.def.wall)}let l=n.selected?this.items.get(n.selected):null;if(this.ring.visible=!!l?.goal&&!l.wall&&!n.finished&&!n.held,this.ringFor=null,this.ring.visible){let e=Math.max(1.15,Math.hypot(...l.def.half)+.2),t=l.group.position;this.ringFor={at:t.clone(),r:e},this.ring.position.copy(t),this.ring.position.y+=.05,this.ring.children.forEach((t,n)=>{n?t.name===`knob`?t.position.set(Math.sin(l.yaw+Math.PI/4)*e,0,Math.cos(l.yaw+Math.PI/4)*e):t.position.normalize().multiplyScalar(e):t.scale.setScalar(e)})}this.sample.visible=n.finished;for(let e of this.sample.children)e.visible=c(e.userData.wall);this.eve=this.ease(this.eve,+!!n.evening,1-.95**r);let u=this.mood,d=(e,t)=>e+(t-e)*this.eve;this.hemi.intensity=d(1.3,u.skyPower),this.sun.intensity=d(1.5,u.sunPower),this.sun.color.set(`#fff1dc`).lerp(u.sun,this.eve),this.hemi.color.set(`#fff8ee`).lerp(u.sky,this.eve),this.scene.environmentIntensity=d(.28,u.env),n.night&&(this.hemi.color.set(`#8eabff`),this.sun.color.set(`#adcaff`),this.sun.intensity=.58,this.hemi.intensity=.85,this.scene.environmentIntensity=.11);let f=e=>{let t=this.items.get(e);return t?.goal?{p:t.goal,yaw:t.yaw}:null};this.life.frame(e,t,this.eve,this.calm,e=>this.switched.has(e)?null:f(e));let p=this.room.kitten,m=p.host?f(p.host):{p:new U,yaw:0},h=this.kitten,g=h.visible;if(h.visible=!!m&&(this.room.id===`home`||this.eve>.05)&&!n.finished,h.visible!==g&&(this.moved=!0),m&&h.visible){this.kittenHop=this.ease(this.kittenHop,0,1-.94**r),this.kittenHop&&(this.moved=!0),h.position.set(...p.at).applyAxisAngle(new U(0,1,0),m.yaw).add(m.p),h.position.y+=Math.abs(Math.sin(this.kittenHop*Math.PI*2))*.3,h.rotation.set(0,m.yaw+p.turn,0),p.float&&!this.calm&&(h.position.y+=Math.sin(t*.8)*.25,h.position.x+=Math.sin(t*.5)*.3,h.rotation.set(Math.sin(t*.6)*.25,p.turn+Math.sin(t*.35)*.5,Math.sin(t*.45)*.35));let e=this.calm?0:Math.sin(t*2)*.02,n=(p.size??1)*(this.room.id===`home`?1:Math.min(1,this.eve*1.5));h.scale.set(n*(1-e/2),n*(1+e),n*(1-e/2)),this.kittenGlow.live.value=this.eve,this.kittenGlow.time.value=t}n.evening&&!this.calm&&(this.busy=!0),this.busy&&=(this.moved&&=(this.gl.shadowMap.needsUpdate=!0,!1),this.gl.render(this.scene,this.cam),this.warm||(this.warm=!0,this.gl.compile(this.scene,this.cam)),!1)}},Fg=.5,Ig=.7,Lg=74,Rg=7,zg=(e,t)=>Object.assign(document.createElement(`canvas`),{width:Math.max(1,Math.ceil(e)),height:Math.max(1,Math.ceil(t))});function Bg(e){let{data:t}=e.getContext(`2d`,{willReadFrequently:!0}).getImageData(0,0,e.width,e.height),n=e.width,r=n,i=n,a=0,o=0;for(let s=0;s<e.height;s++)for(let e=0;e<n;e++)t[(s*n+e)*4+3]>20&&(r=Math.min(r,e),a=Math.max(a,e),i=Math.min(i,s),o=Math.max(o,s));let s=a-r+1+20,c=o-i+1+20,l=t=>{let n=zg(s,c),a=n.getContext(`2d`,{willReadFrequently:!0});for(let t=0;t<28;t++)a.drawImage(e,10-r+Math.cos(t/28*6.2832)*Rg,10-i+Math.sin(t/28*6.2832)*Rg);return a.globalCompositeOperation=`source-in`,a.fillStyle=t,a.fillRect(0,0,s,c),n},u=l(`#ffffff`),d=u.getContext(`2d`);d.globalCompositeOperation=`source-over`,d.drawImage(e,10-r,10-i);let f=d.createLinearGradient(0,0,s*.6,c);f.addColorStop(0,`rgba(255,255,255,.3)`),f.addColorStop(.4,`rgba(255,255,255,0)`),d.globalCompositeOperation=`source-atop`,d.fillStyle=f,d.fillRect(0,0,s,c);let p=l(`#f4f8f7`),m=p.getContext(`2d`).getImageData(0,0,p.width,p.height);return{front:u,back:p,shade:l(`#8fbab2`),dark:l(`#3b2030`),w:s,h:c,solid:(e,t)=>e>=0&&t>=0&&e<m.width&&t<m.height&&m.data[((t|0)*m.width+(e|0))*4+3]>40}}var Vg=class{room;canvas=zg(1,1);scroll=0;speed=0;dragging=!1;top=0;g=this.canvas.getContext(`2d`);icons=new Map;slots=new Map;w=1;h=1;dpr=1;wide=0;busy=!0;free={id:``,x:0,y:0,k:0,goal:0};constructor(e,t){this.room=e;for(let n of e.stickers)this.icons.has(n.sprite)||this.icons.set(n.sprite,Bg(t(n,Lg)))}icon(e){return this.icons.get(this.room.stickers.find(t=>t.id===e).sprite)}get empty(){return this.slots.size===0}resize(e,t,n){this.w=e,this.h=t,this.top=n,this.dpr=Math.min(devicePixelRatio||1,2.5),this.canvas.width=Math.round(e*this.dpr),this.canvas.height=Math.round(t*this.dpr),this.canvas.style.cssText=`width:${e}px;height:${t}px`,this.busy=!0}arrange(e,t=!1){let n=this.h-this.top,r=n>185?2:1,i=(n-24)/r,a=Array(r).fill(18);for(let n of this.room.stickers){if(e.has(n.id)){this.slots.delete(n.id);continue}let r=this.icon(n.id),o=a.indexOf(Math.min(...a)),s=Math.min(.42,i*.9/r.h,128/r.w),c=Math.max(r.w*s,48),l=a[o]+c/2,u=this.top+14+i*(o+.5),d=this.slots.get(n.id);a[o]+=c+13,d&&!t?Object.assign(d,{gx:l,gy:u,gs:s}):this.slots.set(n.id,{x:l,y:t?u:u+24,s:t?s:s*.6,gx:l,gy:u,gs:s,fold:0,foldGoal:0,pop:0,dir:[0,-1]})}this.wide=Math.max(...a)+6,this.busy=!0}pick(e,t){let n=null,r=y.tray;for(let[i,a]of this.slots){let o=this.icon(i),s=e-this.scroll-a.x,c=t-a.y;if(o.solid(s/a.s+o.w/2,c/a.s+o.h/2))return i;let l=Math.hypot(Math.max(Math.abs(s)-o.w*a.s/2,0),Math.max(Math.abs(c)-o.h*a.s/2,0))+Math.hypot(s,c)*.02;l<r&&(r=l,n=i)}return n}fold(e,t,n=[0,-1]){let r=this.slots.get(e);r&&(r.foldGoal=t,t&&(r.dir=n),this.busy=!0)}center(e){let t=this.slots.get(e);return[t.x+this.scroll,t.y]}carry(e,t=0,n=0){e&&this.free.id!==e&&(this.free={id:e,x:t,y:n,k:e?this.free.k:0,goal:1}),this.free.goal=+!!e,e&&(this.free.x=t,this.free.y=n),this.busy=!0}draw(e,t,n,r,i,a,o,s=1){let c=this.g;c.save(),c.translate(t,n),c.scale(r,r);let l=t=>c.drawImage(t,-e.w/2,-e.h/2);if(c.globalAlpha=s*(i>.01?.1:.2-o*.06),c.save(),c.translate(4+o*16,7+o*34),l(e.dark),c.restore(),c.globalAlpha=s,i<=.01)l(e.front);else{let[t,n]=a,r=(Math.abs(t)*e.w+Math.abs(n)*e.h)/2,o=-r+i*r*1.25,u=3e3,d=(e,r)=>[t*e-n*r,n*e+t*r];c.beginPath(),[d(o,-3e3),d(o,u),d(u,u),d(u,-3e3)].forEach(([e,t],n)=>n?c.lineTo(e,t):c.moveTo(e,t)),c.closePath(),c.clip(),l(e.front);let f=(e,r,i)=>{c.save(),c.globalAlpha=i*s,c.transform(1-2*t*t,-2*t*n,-2*t*n,1-2*n*n,2*e*t,2*e*n),l(r),c.restore()};f(o+9,e.shade,.55),f(o,e.back,1)}c.restore()}frame(e){let t=e/16.7,n=1-.76**t,r=(e,t)=>Math.abs(t-e)<.002?t:(this.busy=!0,e+(t-e)*n),i=Math.min(0,this.w-this.wide);this.dragging||(Math.abs(this.speed)>.1?(this.scroll+=this.speed*t,this.speed*=.94**t,this.busy=!0):this.speed=0,this.scroll=r(this.scroll,Math.max(i,Math.min(0,this.scroll))));for(let e of this.slots.values())e.x=r(e.x,e.gx),e.y=r(e.y,e.gy),e.s=r(e.s,e.gs),e.fold=e.foldGoal>e.fold?e.foldGoal:r(e.fold,e.foldGoal),e.pop=r(e.pop,+(e.foldGoal>0));if(this.free.k=r(this.free.k,this.free.goal),!this.busy)return;this.busy=!1;let a=this.g;a.setTransform(this.dpr,0,0,this.dpr,0,0),a.clearRect(0,0,this.w,this.h),a.fillStyle=`#d3ebe5`,a.beginPath(),a.roundRect(0,this.top,this.w,this.h,18),a.fill(),a.strokeStyle=`rgba(255,255,255,.75)`,a.lineWidth=1.5,a.beginPath(),a.roundRect(7,this.top+7,this.w-14,this.h,12),a.stroke();for(let[e,t]of this.slots)t.fold<=.01&&t.pop<=.01&&this.draw(this.icon(e),t.x+this.scroll,t.y,t.s,0,t.dir,0);let o=(e,t,n)=>Math.min(Math.max(e,t+6),n-t-6);for(let[e,t]of this.slots)if(t.fold>.01||t.pop>.01){let n=this.icon(e),r=t.s*(1+Fg*t.pop),i=t.x+this.scroll,a=t.y;this.draw(n,i+(o(i,n.w*r/2,this.w)-i)*t.pop,a+(o(a,n.h*r/2,this.h)-a)*t.pop,r,t.fold,t.dir,t.pop*.3)}if(this.free.id&&this.free.k>.02){let e=this.icon(this.free.id);this.draw(e,this.free.x,this.free.y,Ig*(.7+.3*this.free.k),0,[0,-1],1,this.free.k)}}},Hg=`M12 2l3 6.6 7.1.8-5.3 4.8 1.5 7L12 17.6 5.7 21.2l1.5-7L1.9 9.4 9 8.6z`,Ug=e=>[1,2,3].map(t=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${Hg}" fill="${t<=e?`#f2b632`:`#b4d9d1`}" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"/></svg>`).join(``),Wg=(e,t=!1)=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"${t?` style="transform:scaleX(-1)"`:``}><path d="${e}"/></svg>`,Gg=`M4 4v6h6M4.6 10A8.2 8.2 0 1 1 4.5 15`,Kg=class{rotate;box=document.createElement(`div`);q=e=>this.box.querySelector(e);seen=``;constructor(e,t,n){this.rotate=n,this.box.className=`hud`,e.append(this.box),this.box.addEventListener(`click`,e=>{let n=e.target.closest(`[data-a]`)?.dataset.a;n&&t(n)})}set hidden(e){this.box.hidden=e}build(e){this.seen=``,this.box.innerHTML=`
      <header><button data-a="menu" class="icon" aria-label="${P(`hud.menu`)}">${Wg(`M4 6h16M4 12h16M4 18h16`)}</button><h1>${e}</h1><output></output><button data-a="music">${P(`hud.music`)}</button></header>
      <div class="zoom"><button data-a="night" class="icon"></button><button data-a="zoomOut" class="icon" aria-label="${P(`zoom.out`)}">${Wg(`M5 12h14`)}</button><button data-a="zoomIn" class="icon" aria-label="${P(`zoom.in`)}">${Wg(`M5 12h14M12 5v14`)}</button></div>
      <p class="tip" aria-live="polite"></p>
      <div class="rotate" hidden><button class="icon" data-r="1" aria-label="${P(`rotate.left`)}">${Wg(Gg)}</button><span></span><button class="icon" data-r="-1" aria-label="${P(`rotate.right`)}">${Wg(Gg,!0)}</button></div>
      <nav><button data-a="undo">${P(`hud.undo`)}</button><button data-a="silhouettes">${P(`hud.silhouettes`)}</button><button data-a="finished">${P(`hud.finished`)}</button></nav>
      <section class="panel" id="done" hidden><button class="main" data-a="done">${P(`hud.done`)}</button><p>${P(`hud.doneNote`)}</p></section>
      <section class="panel" id="result" hidden aria-live="polite"><div class="stars" role="img"></div><p></p><div class="row"><button class="main" data-a="next">${P(`result.next`)}</button><button data-a="card">${P(`result.card`)}</button></div><div class="row small"><button data-a="more">${P(`result.more`)}</button><button data-a="again">${P(`result.again`)}</button></div></section>`;for(let e of this.box.querySelectorAll(`[data-r]`))this.repeat(e,Number(e.dataset.r))}repeat(e,t){let n=0,r=!1,i=()=>clearTimeout(n),a=()=>{e.isConnected&&e.offsetParent&&(this.rotate(t,!1),n=window.setTimeout(a,110))};e.addEventListener(`pointerdown`,e=>{e.button||(i(),r=!0,this.rotate(t,!0),n=window.setTimeout(a,400))}),e.addEventListener(`pointerup`,i);for(let t of[`pointerleave`,`pointercancel`])e.addEventListener(t,()=>{i()});e.addEventListener(`click`,()=>{r||this.rotate(t,!0),r=!1}),e.addEventListener(`contextmenu`,e=>e.preventDefault())}layout(e,t){this.q(`nav`).style.top=`${e}px`,this.box.style.setProperty(`--bar`,`${e}px`);for(let e of this.box.querySelectorAll(`.panel`))e.style.height=`${t}px`}tip(e){let t=this.q(`.tip`);e&&(t.textContent=e),t.style.opacity=e?`1`:`0`}show(e){let t=JSON.stringify(e);if(t===this.seen)return;this.seen=t;let n=e.result,r=(e,t)=>this.q(`[data-a=${e}]`).setAttribute(`aria-pressed`,String(t)),i=this.q(`[data-a=night]`);if(i.textContent=e.night?`☀`:`☾`,i.setAttribute(`aria-label`,P(e.night?`studio.day`:`studio.night`)),this.q(`[data-a=silhouettes]`).hidden=e.creative,this.q(`[data-a=finished]`).textContent=P(e.creative?`studio.preview`:`hud.finished`),this.q(`#result`).classList.toggle(`preview`,e.creative),this.q(`#result .stars`).hidden=e.creative,this.q(`#result p`).hidden=e.creative,this.q(`[data-a=again]`).hidden=e.creative,this.q(`[data-a=more]`).textContent=P(e.creative?`studio.edit`:`result.more`),this.q(`output`).textContent=P(`hud.count`,{placed:e.placed,all:e.all}),this.q(`[data-a=undo]`).disabled=!e.canUndo||!!n,this.q(`[data-a=silhouettes]`).disabled=this.q(`[data-a=finished]`).disabled=!!n,this.q(`[data-a=zoomIn]`).disabled=!e.zoomIn,this.q(`[data-a=zoomOut]`).disabled=!e.zoomOut,r(`silhouettes`,e.silhouettes),r(`finished`,e.finished),r(`music`,e.music),e.creative&&!e.placed&&(this.q(`[data-a=finished]`).disabled=!0),this.q(`#done`).hidden=e.creative||e.placed<e.all||e.busy||!!n,this.q(`#result`).hidden=!n,this.box.classList.toggle(`carrying`,e.busy),this.box.classList.toggle(`turning`,e.angle!==null),this.q(`.rotate`).hidden=e.angle===null,e.angle!==null&&(this.q(`.rotate span`).textContent=`${e.angle}°`),n){this.q(`[data-a=next]`).hidden=!n.next,this.q(`[data-a=card]`).classList.toggle(`main`,!n.next);let e=this.q(`[data-a=card]`);e.classList.toggle(`gold`,n.gold),e.textContent=P(n.gold?`result.gold`:`result.card`);let t=this.q(`.stars`);t.innerHTML=Ug(n.stars),t.setAttribute(`aria-label`,P(`result.stars`,{n:n.stars})),this.q(`#result p`).textContent=n.pct===100?P(`result.perfect`):P(`result.accuracy`,{pct:n.pct})}}},qg=`<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><ellipse cx="12" cy="16" rx="5.2" ry="4.4"/><ellipse cx="5" cy="10.4" rx="2.1" ry="2.8"/><ellipse cx="9.4" cy="6" rx="2.1" ry="2.9"/><ellipse cx="14.6" cy="6" rx="2.1" ry="2.9"/><ellipse cx="19" cy="10.4" rx="2.1" ry="2.8"/></svg>`,Jg=class{host;page=null;note=null;asking=!1;box=Object.assign(document.createElement(`div`),{className:`menu`,hidden:!0,tabIndex:-1});constructor(e,t){this.host=t,e.append(this.box),this.box.addEventListener(`click`,e=>{let n=e.target.closest(`button`),r=n?.dataset;if(r){if((`buy`in r||`restore`in r)&&this.ask(`buy`in r),r.doc){let e=t.services.legal,n=e[r.doc];n&&e.open(n)}if(`adprivacy`in r&&t.services.ads?.privacy?.()?.().catch(()=>{}),r.go&&(this.note=null,this.page===`random`&&t.random.leave(),r.go===`random`&&t.random.open(),this.show(r.go)),`roll`in r&&(t.random.roll(),this.show(`random`),this.box.querySelector(`[data-roll]`)?.focus()),`home`in r&&t.studio(),r.free&&t.studio(Number(r.free)),r.adopt&&t.studio(void 0,r.adopt),`play`in r&&t.play(),`secrets`in r&&this.box.querySelector(`h3`)?.scrollIntoView({block:`start`}),r.level&&t.play(t.levels()[Number(r.level)].room),r.lang&&(t.language(r.lang),this.show(`settings`),this.box.querySelector(`[data-lang=${r.lang}]`)?.focus()),r.set){let e=r.set;t.settings[e]=!t.settings[e],n.setAttribute(`aria-checked`,String(t.settings[e])),t.changed()}}}),this.box.addEventListener(`input`,e=>{let n=e.target,r=Number(n.value)/100,i=t.settings;n.name===`music`?(i.music=r>0,i.musicVolume=r):i.soundVolume=r,n.style.setProperty(`--v`,`${n.value}%`),t.changed()}),this.box.addEventListener(`keydown`,e=>{e.key===`Escape`&&this.back()})}async ask(e){let t=this.host.services.purchases;if(t&&!this.asking){this.asking=!0,this.note=null,this.show(`noads`);try{if(e){let e=await t.buy();this.note=e===`pending`?`noAds.pending`:e===`failed`?`noAds.failed`:null}else await t.restore?.()||(this.note=`noAds.nothing`)}catch{this.note=e?`noAds.failed`:`noAds.nothing`}this.asking=!1,this.page===`noads`&&this.show(`noads`)}}docs(){let{legal:e,ads:t}=this.host.services,n=(e,t)=>`<button class="link" ${e}>${P(t)}</button>`;return[e.terms&&n(`data-doc="terms"`,`legal.terms`),e.privacy&&n(`data-doc="privacy"`,`legal.privacy`),t?.privacy?.()&&n(`data-adprivacy`,`legal.ads`)].filter(Boolean).join(``)}back(){return!this.page||this.page===`main`?!1:(this.page===`random`&&this.host.random.leave(),this.show(`main`),!0)}layout(e){this.box.style.setProperty(`--bar`,`${e}px`)}show(e){if(this.page=e,this.box.hidden=!e,!e)return;let{host:t}=this,n=t.settings,r=e=>`<div class="menu-head"><button data-go="main">${P(`menu.back`)}</button><h2>${P(e)}</h2></div>`;if(this.box.dataset.page=e,e===`main`&&(this.box.innerHTML=`<div class="logo">Roombox</div><div class="menu-main"><button class="main" data-play>${P(t.started()?`menu.continue`:`menu.play`)}</button><div class="row"><button data-go="random">${P(`menu.random`)}</button><button data-go="studio">${P(`menu.studio`)}</button></div><div class="row"><button data-go="levels">${P(`menu.levels`)}</button><button data-go="settings">${P(`menu.settings`)}</button></div>${t.services.purchases?`<button class="link" data-go="noads">${P(`menu.noAds`)}</button>`:t.version?`<small>v${t.version}</small>`:``}</div>`),e===`studio`){let e=t.levels().map((e,t)=>e.need&&!e.open?``:`<button class="studio-room" data-free="${t}"><img alt="" loading="lazy" src="${e.cover??``}">${P(`room.${e.room.id}`)}</button>`).join(``);this.box.innerHTML=`${r(`menu.studio`)}<div class="menu-body"><div class="row"><button class="main" data-home>${P(`room.home`)}</button><button data-go="cats">${P(`menu.cats`)}</button></div><p>${P(`studio.home`)}</p><h3>${P(`studio.free`)}</h3><p>${P(`studio.note`)}</p><div class="studio-grid">${e}</div></div>`}if(e===`cats`){let e=P(`studio.names`).split(`,`),n=t.levels(),i=n.map((t,n)=>`<button class="pet" data-adopt="${t.room.id}" ${t.kitten?``:`disabled`}>${qg}<b>${t.kitten?e[n]:`?`}</b><small>${!t.need||t.open?P(`room.${t.room.id}`):P(`levels.secret`)}</small>${t.kitten?P(`studio.adopt`):``}</button>`).join(``);this.box.innerHTML=`${r(`menu.cats`).replace(`data-go="main"`,`data-go="studio"`)}<div class="menu-body"><p>${P(`studio.cats`)} · ${n.filter(e=>e.kitten).length}/${n.length}</p><div class="studio-grid">${i}</div></div>`}if(e===`random`){let e=t.random.state(),n=e=>e.toLocaleString(t.lang());this.box.innerHTML=`<div class="logo small">${e.title}</div><div class="menu-main"><p><b>${P(`random.about`,{w:n(e.w),d:n(e.d),n:e.items})}</b>${e.replaces?`<br>${P(`random.replaces`)}`:``}</p><button class="main" data-play>${P(e.started?`menu.continue`:`random.build`)}</button><div class="row"><button data-go="main">${P(`menu.back`)}</button><button data-roll>${P(`random.other`)}</button></div></div>`}if(e===`levels`){let e=t.levels(),n=e.filter(e=>!e.need),i=n.filter(e=>e.kitten).length,a=e.map((e,t)=>{let n=!!e.need&&!e.open,r=P(n?`levels.secret`:`room.${e.room.id}`),i=e.open?P(`hud.count`,{placed:e.placed,all:e.room.stickers.length}):e.need?P(`levels.secretNeed`,{n:e.found,all:e.need}):P(`levels.locked`);return`<button class="level${e.gold?` gold`:``}${n?` veiled`:``}" data-level="${t}"${e.open?``:` disabled`}><span class="photo" style="background-color:${e.room.look.card[1]}">${n?qg:e.cover?`<img src="${e.cover}" alt="" loading="lazy">`:``}${e.kitten?`<i>${qg}</i>`:``}</span><span class="level-text"><small>${e.need?n?``:P(`levels.secret`):P(`levels.level`,{n:t+1})}</small><b>${r}</b><small>${i}${e.gold?` · ✦ 100%`:``}</small></span>${n?``:`<span class="stars" role="img" aria-label="${P(`result.stars`,{n:e.stars})}">${Ug(e.stars)}</span>`}</button>`}),o=n.length;this.box.innerHTML=`${r(`menu.levels`).replace(`</h2>`,`</h2><button class="cats" data-secrets aria-label="${P(`levels.kittens`,{n:i,all:o})}. ${P(`levels.secrets`)}">${qg}${i}/${o}</button>`)}<div class="menu-body">${a.slice(0,o).join(``)}<h3>${P(`levels.secrets`)}</h3>${a.slice(o).join(``)}<p>${P(`levels.more`)}</p></div>`}if(e===`noads`){let e=t.services.purchases,n=e?.adsRemoved(),i=e?.price(),a=this.asking?` disabled`:``;this.box.innerHTML=`${r(`menu.noAds`)}<div class="menu-body noads">${n?`<p>${P(`noAds.thanks`)}</p>`:`<p>${P(`noAds.about`)}</p>${i?`<button class="main" data-buy${a}>${P(`noAds.buy`,{price:i})}</button>`:`<p>${P(`noAds.wait`)}</p>`}${e?.restore?`<button data-restore${a}>${P(`noAds.restore`)}</button>`:``}`}<p role="status">${this.note&&!n?P(this.note):``}</p>${this.docs()}</div>`}if(e===`settings`){let e=(e,t,n)=>`<label class="line"><span>${P(t)}</span><input type="range" name="${e}" min="0" max="100" step="5" value="${Math.round(n*100)}" style="--v:${Math.round(n*100)}%"></label>`,i=(e,t)=>`<button class="line" role="switch" data-set="${e}" aria-checked="${n[e]}"><span>${P(t)}</span><i></i></button>`;this.box.innerHTML=`${r(`menu.settings`)}<div class="menu-body">${e(`music`,`settings.music`,n.music?n.musicVolume:0)}${e(`sounds`,`settings.sounds`,n.soundVolume)}${i(`silhouettes`,`settings.shapes`)}${t.haptics?i(`haptics`,`settings.haptics`):``}<div class="line"><span>${P(`settings.language`)}</span><span class="langs">${pe.map(e=>`<button data-lang="${e.code}" aria-pressed="${e.code===t.lang()}">${e.name}</button>`).join(``)}</span></div>${t.services.purchases?`<button class="line" data-go="noads"><span>${P(`menu.noAds`)}</span></button>`:``}${this.docs()}${t.version?`<p>v${t.version}</p>`:``}</div>`}this.box.focus({preventScroll:!0})}},Yg={w:1080,h:1350,border:44,picture:{w:992,h:1040}};function Xg(e,t,n,r,i,a,o){let[s,c]=t.look.card,l=e.createRadialGradient(r+a/2,i+o*.42,a*.08,r+a/2,i+o*.42,Math.max(a,o)*.72);l.addColorStop(0,s),l.addColorStop(1,c),e.fillStyle=l,e.fillRect(r,i,a,o),e.drawImage(n,r,i,a,o)}async function Zg(e,t,n,r=!1){let{w:i,h:a,border:o,picture:s}=Yg,c=Object.assign(document.createElement(`canvas`),{width:i,height:a}),l=c.getContext(`2d`);if(l.fillStyle=`#fff6e8`,l.fillRect(0,0,i,a),l.save(),l.beginPath(),l.roundRect(o,o,s.w,s.h,34),l.clip(),Xg(l,e,n,o,o,s.w,s.h),l.restore(),r){let e=l.createLinearGradient(0,0,i,a);[`#995818`,`#efba50`,`#fff1a8`,`#ad6617`,`#f5cc66`].forEach((t,n)=>e.addColorStop(n/4,t)),l.strokeStyle=e;for(let[e,t]of[[15,14],[29,3]])l.lineWidth=t,l.beginPath(),l.roundRect(e,e,i-e*2,a-e*2,56-e),l.stroke();l.fillStyle=e;for(let e of[392,688])l.beginPath(),l.moveTo(e,1234),l.lineTo(e+8,1253),l.lineTo(e+24,1260),l.lineTo(e+8,1267),l.lineTo(e,1286),l.lineTo(e-8,1267),l.lineTo(e-24,1260),l.lineTo(e-8,1253),l.fill()}try{await document.fonts.load(`900 76px Nunito`,t)}catch{}l.fillStyle=`#4a2f33`,l.textBaseline=`alphabetic`;let u=84;do l.font=`900 ${--u}px Nunito, ui-rounded, system-ui, sans-serif`;while(l.measureText(t).width>i-o*2-40);return l.textAlign=`center`,l.fillText(t,i/2,1206),l.font=`700 38px Nunito, ui-rounded, system-ui, sans-serif`,l.globalAlpha=.6,l.fillText(`Roombox`,i/2,1274),new Promise(e=>c.toBlob(e,`image/png`))}var Qg=Object.assign({"./covers/bedroom.jpg":e,"./covers/cat-cafe.jpg":t,"./covers/cloud-castle.jpg":n,"./covers/coffee-shop.jpg":r,"./covers/flower-shop.jpg":i,"./covers/gamer-room.jpg":a,"./covers/mushroom-house.jpg":o,"./covers/night-train.jpg":s,"./covers/potion-shop.jpg":c,"./covers/ramen-shop.jpg":l,"./covers/sea-palace.jpg":u,"./covers/space-station.jpg":d,"./covers/treehouse.jpg":f});function $g(e,t,n={}){_(n,t.launchQuery());let r=t.storage,i=he(new URLSearchParams(t.launchQuery()).get(`lang`),r.get(F.lang),t.locale()),a=new yt,o=ge(r),s=matchMedia(`(prefers-reduced-motion: reduce)`).matches,c=e=>F.room(e.id,e.version),l=e=>{o.haptics&&t.haptics.impact(e)},u=r.get(`roombox.night`)===`1`,d=()=>ht(qe(r),fe.find(e=>e.id===r.get(`roombox.resident`)&&Ze(r).includes(e.id))?.id),f=e=>e.id===et,p=e=>f(e)?P(`room.random`,{n:e.seed??0}):P(`room.${e.id.replace(/^free-/,``)}`),m,h,g,b,x=Object.assign(document.createElement(`div`),{className:`stage`,tabIndex:0});x.setAttribute(`role`,`application`),e.append(x);let S={t:`idle`},C=!1,w=!1,T=null,E=``,D=0,O=null,k=!1,A=!1,j=new Map,ee=new Kg(e,Se,me),M=()=>r.set(F.settings,JSON.stringify(o)),N=()=>r.set(c(m),h.save()),te=()=>new Set([...h.placed.map(e=>e.id),...S.t===`held`?[S.id,...S.kids.map(e=>e.id)]:[]]),ne=()=>{let e=O&&!w&&!T?h.find(O):null;return e?(Math.round(e.rot*180/Math.PI)%360+360)%360:null},re=()=>{e.classList.toggle(`night`,u),b.canvas.style.visibility=T&&m.creative?`hidden`:``,ee.show({creative:!!m.creative,night:u,placed:h.placed.length,all:m.stickers.length,canUndo:h.canUndo,busy:S.t===`held`||S.t===`ad`,finished:w,silhouettes:o.silhouettes,music:o.music,result:T,angle:ne(),zoomIn:g.canZoom(1),zoomOut:g.canZoom(-1)}),ee.tip(T&&m.creative?P(`studio.tap`):T?E||P(Ze(r).includes(m.id)?`tip.kittenAgain`:`tip.kitten`):w?``:O?P(h.find(O)?.wall?`tip.rotateWall`:`tip.rotate`):h.placed.length?k?!A&&h.placed.length>2?P(`tip.move`):``:P(`tip.turn`):P(`tip.peel`))},ie=()=>{let e=x.clientWidth,t=x.clientHeight;if(!e||!t)return;let n=Math.max(140,Math.min(250,t*.3));D=Math.min(t-n-58,56+e*1.12),g.resize(e,D),g.canvas.style.top=`0`,b.resize(e,t,D+58),ee.layout(D+4,t-D-58),Ee.layout(D),b.arrange(te(),!0),re()},ae=e=>{let t=x.getBoundingClientRect();return[e.clientX-t.left,e.clientY-t.top]},oe=()=>{let[e,t]=[...j.values()];return Math.hypot(e[0]-t[0],e[1]-t[1])},se=()=>{let[e,t]=[...j.values()];return[(e[0]+t[0])/2,(e[1]+t[1])/2]};function ce(e,t,n){let r=h.snapshot(),i=Pe(e,r),o=h.find(e);O=null,S={t:`held`,id:e,off:t,at:n,spot:o??null,before:r,kids:i,yaw:o?z(o,r).rot:0,snapped:!1},a.snap(),l(`light`),le(n)}function le(e){if(S.t!==`held`)return;S.at=e;let t=S,n=e[0]+t.off[0],r=e[1]+t.off[1];t.spot=e[1]>b.top+10||r>D?null:ze(m,h.def(t.id),g.ray(n,r),h.placed.filter(e=>e.id!==t.id&&!t.kids.some(t=>t.id===e.id)),t.yaw);let i=h.def(t.id),o=!!t.spot&&m.stickers.some(e=>e.sprite===i.sprite&&(e.parent??null)===t.spot.parent&&(e.wall??null)===t.spot.wall&&e.target.every((e,n)=>e===t.spot.p[n]));if(o&&!t.snapped&&(l(`light`),a.rustle()),t.snapped=o,t.spot){h.put(t.id,t.spot);for(let e of t.kids)h.put(e.id,e);b.carry(null)}else h.remove(t.id),b.carry(t.id,e[0],e[1]-y.lift*.6)}function pe(e){let t=h.find(e);t&&(O===e?(h.remember(h.snapshot()),h.rotate(e,Ae(t.rot+Math.PI/4)),a.rustle(),l(`light`),N()):(O=e,a.rustle(),l(`light`)),re())}function me(e,t){let n=O&&S.t===`idle`?h.find(O):null;n&&(t&&h.remember(h.snapshot()),h.rotate(n.id,je(n.rot,e)),a.rustle(),l(`light`),N(),re())}function _e(){if(g.hop(),a.purr(),l(`medium`),m.creative||f(m))E=P(`tip.randomKitten`);else if(Qe(r,m.id)){let e=$e(ue,Ze(r)),t=de.find(t=>t.need===e);E=ue.includes(m)?t?P(`tip.secretOpen`,{room:P(`room.${t.room.id}`)}):P(`tip.kittenFound`,{n:e,all:ue.length}):P(`tip.secretKitten`)}re()}function be(){if(S.t!==`held`)return;let e=S;S={t:`idle`},b.carry(null),(e.spot||e.before.some(t=>t.id===e.id))&&h.remember(e.before),e.before.some(t=>t.id===e.id)&&(A=!0),e.spot&&(g.land(e.id),a.land(h.placed.length),l(`medium`)),b.arrange(te()),N(),re()}x.addEventListener(`pointerdown`,e=>{if(e.button||j.size&&[`maybe`,`peel`,`held`,`spin`,`scroll`].includes(S.t))return;let t=ae(e);j.set(e.pointerId,t);try{x.setPointerCapture(e.pointerId)}catch{}if(j.size===2&&(S.t===`turn`||S.t===`press`))S.t===`press`&&clearTimeout(S.timer),S={t:`pinch`,d:oe(),at:se()},g.spin=0;else if(S.t===`idle`){if(t[1]>b.top){b.speed=0;let e=w||T?null:b.pick(...t);e?(S={t:`maybe`,id:e,at:t},b.fold(e,.1),a.rustle()):(S={t:`scroll`,x:t[0]},b.dragging=!0)}else{g.spin=0;let e=w||T?null:g.pick(...t),n=O&&!w&&!T&&(e!==O||g.pick(...t,12)!==O||g.onKnob(...t))?g.ringAngle(...t):null;if(n!==null&&O){S={t:`spin`,id:O,from:n,rot:h.find(O).rot,before:h.snapshot()};return}if(!e){S={t:`turn`,at:t,tap:!0};return}S={t:`press`,id:e,at:t,timer:window.setTimeout(()=>window.setTimeout(()=>{if(S.t!==`press`)return;let e=g.screen(De(h.find(S.id),h.placed));ce(S.id,[e[0]-S.at[0],e[1]-S.at[1]],S.at),re()},25),y.hold)}}}}),x.addEventListener(`pointermove`,e=>{let t=j.get(e.pointerId);if(!t)return;let n=ae(e),r=n[0]-t[0],i=n[1]-t[1];if(j.set(e.pointerId,n),S.t===`pinch`){if(j.size>1){let e=oe(),t=se();g.pinch(e/S.d,...S.at,t[0]-S.at[0],t[1]-S.at[1]),S.d=e,S.at=t,re()}}else if(S.t===`scroll`)b.scroll+=n[0]-S.x,b.speed=n[0]-S.x,S.x=n[0],b.arrange(te());else if(S.t===`spin`){let e=g.ringAngle(...n,!0);if(e===null)return;let t=h.find(S.id).rot,r=Ae(S.rot+e-S.from);r!==t&&r===Ae(r+1e-4)&&(l(`light`),a.rustle()),h.rotate(S.id,r),re()}else if(S.t===`maybe`){let e=n[0]-S.at[0],t=n[1]-S.at[1];if(Math.hypot(e,t)<y.slop)return;Math.abs(e)>Math.abs(t)*1.1||t>0?(b.fold(S.id,0),S={t:`scroll`,x:n[0]},b.dragging=!0):S={t:`peel`,id:S.id,at:S.at,tick:0}}else if(S.t===`peel`){let e=n[0]-S.at[0],t=Math.min(-1,n[1]-S.at[1]),r=Math.hypot(e,t),i=r/y.peel;if(i>=1){ce(S.id,[0,-y.lift],n),b.arrange(te()),re();return}Math.floor(i*4)!==S.tick&&(S.tick=Math.floor(i*4),a.rustle()),b.fold(S.id,.1+.9*i,[e/r,t/r])}else if(S.t===`press`)Math.hypot(n[0]-S.at[0],n[1]-S.at[1])>y.slop&&(clearTimeout(S.timer),S={t:`turn`,at:n,tap:!1});else if(S.t===`turn`){if(S.tap&&Math.hypot(n[0]-S.at[0],n[1]-S.at[1])<y.slop)return;S.tap=!1,g.turn(r,i),g.spin=r,!k&&h.placed.length&&(k=!0,re())}else le(n)});let xe=e=>{if(j.delete(e.pointerId)&&S.t!==`ad`){if(S.t===`pinch`)j.size||(S={t:`idle`});else if(!j.size){if((S.t===`maybe`||S.t===`peel`)&&b.fold(S.id,0),S.t===`press`){clearTimeout(S.timer);let t=S.id;S={t:`idle`},e.type===`pointerup`&&pe(t)}if(S.t===`spin`&&(h.find(S.id).rot!==S.rot&&(h.remember(S.before),N()),S={t:`idle`},re()),S.t===`turn`&&S.tap&&T&&e.type===`pointerup`){if(g.onKitten(...S.at))_e();else{let e=g.pick(...S.at);e&&(g.interact(e),a.land(h.placed.length),l(`light`))}}S.t===`turn`&&S.tap&&(w||O)&&(w=!1,O=null,re()),b.dragging=!1,S.t===`held`?be():S={t:`idle`}}}};x.addEventListener(`pointerup`,xe),x.addEventListener(`pointercancel`,xe),x.addEventListener(`contextmenu`,e=>e.preventDefault()),x.addEventListener(`wheel`,e=>{e.preventDefault(),e.clientY-x.getBoundingClientRect().top>b.top?b.speed=-(Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY)*.12:(g.pinch(Math.exp(-e.deltaY*.0012),...ae(e)),re())},{passive:!1}),x.addEventListener(`keydown`,e=>{let t={ArrowLeft:8,ArrowRight:-8}[e.key];t&&(g.spin=t,e.preventDefault()),e.key.toLowerCase()===`r`&&O&&S.t===`idle`&&pe(O),e.key===`Escape`&&(O=null,re())});function Se(e){if(S.t===`idle`){if(e===`night`)u=!u,r.set(`roombox.night`,u?`1`:`0`),re();else if(e===`zoomIn`||e===`zoomOut`)g.step(e===`zoomIn`?1:-1),re();else if(e!==`music`&&e!==`silhouettes`&&(O=null),e===`menu`)ke();else if(e===`music`&&(o.music=!o.music,o.music&&!o.musicVolume&&(o.musicVolume=1,a.volume(1,o.soundVolume)),a.music(o.music),M()),e===`silhouettes`&&(o.silhouettes=!o.silhouettes,M()),e===`finished`&&m.creative&&(e=`done`),e===`finished`&&(w=!w),e===`undo`&&h.undo()&&(b.arrange(te()),N()),e===`done`&&m.creative)T={pct:0,gold:!1,stars:0,next:!1},a.done(),re();else{if(e===`done`){let e=h.score(),n=!C,i={pct:e.total,gold:e.total===100||qe(r)[m.id]===100,stars:Ke(e.total),next:f(m)||ue.indexOf(m)>=0&&ue.indexOf(m)<ue.length-1};C=!0,E=``,w=!1,a.done(),f(m)||Je(r,m.id,e.total);for(let[t,n]of Object.entries(e.each))g.glow(t,+(n>=100),n>=100?0:.6);if(n&&t.ads&&!t.purchases?.adsRemoved()&&ve(r)){I(()=>{T=i,re()});return}T=i}if(e===`next`&&f(m))Te(),L(),ie(),x.focus({preventScroll:!0});else if(e===`next`){let e=ue[ue.indexOf(m)+1];e&&(Ne(e),ie(),x.focus({preventScroll:!0}))}else if(e===`card`){let e=`roombox-${f(m)?`room-${m.seed}`:m.id}.png`;Zg(m,p(m),g.snap(Yg.picture.w,Yg.picture.h),T?.gold).then(n=>n&&t.share(n,e))}else{if(e===`more`||e===`again`){T=null;for(let e of m.stickers)g.glow(e.id,0,0)}e===`again`&&(C=!1,h.reset(),b.scroll=0,b.arrange(te()),N()),re()}}}}async function I(e){S={t:`ad`},re(),await new Promise(e=>setTimeout(e,v.delay*1e3));let n=!1;a.pause();try{n=await Promise.race([t.ads.showInterstitial(`room_done`),new Promise(e=>setTimeout(()=>e(!1),12e4))])}catch{}a.resume(),n&&ye(r),j.clear(),S={t:`idle`},e()}let Ce=!1,we=null;function Te(){let e=$e(ue,Ze(r)),t=[...ue,...de.filter(t=>e>=t.need).map(e=>e.room)],n=m.seed;for(;n===m.seed;)n=1+Math.floor(Math.random()*99999);Ce=!0,Ne(ut(n,t),!0)}function L(){Ce&&(Ce=!1,dt(r,m),N(),r.set(F.last,et))}let Ee=new Jg(e,{services:t,settings:o,version:t.version,haptics:t.input.touchFirst,lang:()=>i,studio:(e,t)=>{t&&Ze(r).includes(t)&&r.set(`roombox.resident`,t),Ne(e===void 0?d():mt(fe[e])),Ee.show(null),x.inert=ee.hidden=!1,ie(),x.focus({preventScroll:!0})},started:()=>h.placed.length>0,levels:()=>{let e=qe(r),t=Ze(r),n=$e(ue,t);return fe.map((i,a)=>{let o=de.find(e=>e.room===i)?.need,s=new pt(i);return s.load(r.get(c(i))),{room:i,need:o,found:n,open:o?n>=o:Xe(ue,a,e),placed:s.placed.length,gold:e[i.id]===100,stars:Ye(e,i.id),cover:Qg[`./covers/${i.id}.jpg`],kitten:t.includes(i.id)}})},random:{open:()=>{if(we=m,Ce=!1,!f(m)){let e=ft(r);e?Ne(e):Te()}ie()},roll:()=>{Te(),ie()},leave:()=>{let e=Ce&&f(we)?ft(r)??ue[0]:we;(Ce||e!==m)&&Ne(e),Ce=!1,ie()},state:()=>{let e=Ce?ft(r):null,t=e&&new pt(e);return t?.load(r.get(c(e))),{title:p(m),w:m.size,d:m.depth??m.size,items:m.stickers.length,started:h.placed.length>0,replaces:!!t&&t.placed.length>0&&!t.full}}},play:e=>{L(),e&&e!==m?Ne(e):(g.pinch(1),Object.assign(g,R)),g.turn(0,0),Ee.show(null),x.inert=ee.hidden=!1,ie(),x.focus({preventScroll:!0})},changed:()=>{M(),a.volume(o.musicVolume,o.soundVolume),a.music(o.music)},language:e=>{i=he(e),r.set(F.lang,i),Me(),ie()}});t.purchases?.onChange(()=>{(Ee.page===`main`||Ee.page===`noads`)&&Ee.show(Ee.page)});let R={az:Math.PI/4,el:.6,zoom:1,pan:[0,0]},Oe=0;function ke(){R={az:g.az,el:g.el,zoom:g.zoom,pan:g.pan},Oe=performance.now(),Object.assign(g,{az:Math.PI/4,el:.6,zoom:1,pan:[0,0],spin:0}),g.turn(0,0),O=null,x.inert=ee.hidden=!0,Ee.show(`main`)}function Me(){document.documentElement.lang=i,x.setAttribute(`aria-label`,P(`stage.label`)),ee.build(p(m))}function Ne(e,t=!1){g?.dispose(),C=!1,m=e,h=new pt(e),t||(h.load(r.get(c(e))),r.set(F.last,e.id)),g=new Pg(e,s);let n=g;b=new Vg(e,(e,t)=>n.icon(e.sprite,e.wall,t)),x.replaceChildren(g.canvas,b.canvas),w=!1,T=null,O=null,Me()}let Fe=fe.find(e=>`free-`+e.id===r.get(F.last));Ne(r.get(F.last)===`home`?d():Fe?mt(Fe):(r.get(F.last)===`random`?ft(r):null)??fe.find(e=>e.id===r.get(F.last))??ue[0]),a.volume(o.musicVolume,o.soundVolume),a.music(o.music),ke(),new ResizeObserver(ie).observe(x),ie();for(let e of[`pointerup`,`keydown`])addEventListener(e,()=>a.wake());t.lifecycle.onPause(()=>a.pause()),t.lifecycle.onResume(()=>a.resume()),t.lifecycle.onBack(()=>Ee.page?Ee.back():(S.t===`idle`&&ke(),!0));let Ie=performance.now(),Le=e=>{let t=Math.max(0,Math.min(50,e-Ie));Ie=e,Ee.page!==`main`&&Ee.page!==`random`||s||(g.az=Math.PI/4+Math.sin((e-Oe)/5e3)*.4,g.turn(0,0)),g.frame(t,e/1e3,{placed:h.placed,held:S.t===`held`?S.id:null,snapped:S.t===`held`&&S.snapped,selected:O,along:S.t===`held`?S.kids.map(e=>e.id):[],night:u,silhouettes:!m.creative&&o.silhouettes,finished:w||!!Ee.page&&!m.creative,evening:!!T&&!Ee.page}),b.frame(t),requestAnimationFrame(Le)};requestAnimationFrame(Le),new URLSearchParams(t.launchQuery()).has(`debug`)&&Object.assign(window,{__debug:{get session(){return h},get view(){return g},get sheet(){return b},get room(){return m},rooms:fe,random:e=>{Ce=!0,Ne(ut(e),!0),L(),ie()},openRoom:e=>{Ne(e),ie()},fill:()=>{h.reset();for(let e of m.stickers)h.put(e.id,{p:[...e.target],rot:0,wall:e.wall??null,parent:e.parent??null});b.arrange(te(),!0),re()},act:Se,cover:()=>{let e=Object.assign(document.createElement(`canvas`),{width:720,height:480}),t=g.snap(720,480,!0);return Xg(e.getContext(`2d`),m,t,0,0,720,480),e.toDataURL(`image/jpeg`,.86)},target:e=>{let t=Ve(h.def(e),h.placed);return t&&g.screen(t)},lift:y}})}export{$g as createGame};