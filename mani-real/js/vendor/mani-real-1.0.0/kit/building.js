import*as _ from"three";import{rng as M}from"./kit.js";const v=_,C=[["山茶咖啡","CAMELLIA COFFEE","#20372d","#f1e7d0"],["木作家居","WOOD & HOME","#c4ab86","#35261a"],["小满茶铺","XIAOMAN TEA","#553823","#f3e3c3"],["蓝天房产","LANTIAN REALTY","#1d4a80","#ffffff"],["老街面馆","NOODLES SINCE 1986","#86190f","#ffd98a"],["灯下灯饰","LIGHTING","#1b1b1d","#ffcf87"],["暖暖甜品","WARM DESSERT","#e6d6be","#6e4026"],["云朵民宿","CLOUD HOUSE","#dcdfe1","#28405c"],["城市书房","CITY LIBRARY","#34393e","#f2f2ee"],["素白婚纱","BRIDAL","#e4ddd3","#80602f"],["花时间花店","FLORA","#e2dccc","#2f5638"],["一间摄影","STUDIO ONE","#0f1012","#f4f4f4"],["晨光面包房","BAKERY","#b57a24","#fff6e3"],["好眠家纺","BEDDING","#2a3c5e","#e9eef7"],["四季小馆","FOUR SEASONS","#2a2320","#e2b25a"],["明月理发","BARBER SHOP","#741c28","#f7efe6"]];let w;function O(){if(w)return w;const o=document.createElement("canvas"),c=M(4);o.width=2048,o.height=1536;const e=o.getContext("2d");return e.textBaseline="middle",C.forEach(([p,m,y,a],n)=>{const f=n%2*1024,i=1344-Math.floor(n/2)*192,h=e.createLinearGradient(0,i,0,i+192);e.fillStyle=y,e.fillRect(f,i,1024,192),h.addColorStop(0,"#ffffff1c"),h.addColorStop(1,"#0000002e"),e.fillStyle=h,e.fillRect(f,i,1024,192);for(let s=0;s<40;s++)e.fillStyle=`rgba(0,0,0,${c()*.05})`,e.fillRect(f+c()*1020,i,1+c()*5,60+c()*130);e.strokeStyle="#00000050",e.lineWidth=6,e.strokeRect(f+3,i+3,1018,186),e.fillStyle=a,e.shadowColor="#0009",e.shadowOffsetY=5,e.shadowBlur=5;const l=n%3===1?'"Songti SC","SimSun",serif':'"PingFang SC","Microsoft YaHei",sans-serif';e.letterSpacing="14px",n%3===2?(e.beginPath(),e.arc(f+170,i+96,56,0,7),e.fill(),e.shadowColor="transparent",e.fillStyle=y,e.textAlign="center",e.font=`800 66px ${l}`,e.fillText(p[0],f+177,i+98),e.fillStyle=a,e.shadowColor="#0009",e.textAlign="left",e.font=`700 104px ${l}`,e.fillText(p,f+270,i+100,700)):(e.textAlign="center",e.font=`800 98px ${l}`,e.fillText(p,f+519,i+80,900),e.shadowOffsetY=2,e.letterSpacing="10px",e.font='600 28px "Helvetica Neue",Arial,sans-serif',e.fillText(m,f+517,i+156)),e.shadowColor="transparent"}),w=new v.CanvasTexture(o),w.colorSpace=v.SRGBColorSpace,w.anisotropy=8,w}function D({unit:o=1,night:c=0,win:e="#ffcf94",lit:p=.45}={}){const m=new v.MeshStandardMaterial({roughness:1,metalness:1,shadowSide:v.DoubleSide}),y={night:{value:c},win:{value:new v.Color(e)},uUnit:{value:o},lit:{value:p},uSign:{value:O()},uSkin:{value:null}};return Object.defineProperty(m.userData,"U",{value:y}),m.onBeforeCompile=a=>{Object.assign(a.uniforms,y),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aB;uniform float uUnit;varying vec3 vBp,vBn,vBs,vBv;flat varying vec4 vB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      {mat4 mm=modelMatrix;
      #ifdef USE_INSTANCING
      mm=mm*instanceMatrix;
      #endif
      vec3 ms=vec3(length(mm[0].xyz),length(mm[1].xyz),length(mm[2].xyz));vBs=ms*uUnit;vBp=(position+vec3(0.,.5,0.))*vBs;vBn=normal;vB=aB;
      vec3 wv=(mm*vec4(position,1.)).xyz-cameraPosition;vBv=vec3(dot(wv,mm[0].xyz)/ms.x,dot(wv,mm[1].xyz)/ms.y,dot(wv,mm[2].xyz)/ms.z);}`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vBp,vBn,vBs,vBv;flat varying vec4 vB;uniform float night,lit;uniform vec3 win;uniform sampler2D uSign;
        float bRo,bMe;vec3 bEm,bT;vec2 bTi;
        #ifdef SKIN
        uniform highp sampler2DArray uSkin;vec2 bDh=vec2(0.);
        #endif
        float bh(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
        float bn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(bh(vec3(i,1.)),bh(vec3(i+vec2(1,0),1.)),f.x),mix(bh(vec3(i+vec2(0,1),1.)),bh(vec3(i+vec2(1,1),1.)),f.x),f.y);}
        // 一排等距窗洞在宽 w 的一段里占几成
        float cvr(float x,float T,float a,float b,float w){vec2 q=x+vec2(-.5,.5)*w,i=floor(q/T);q=i*(b-a)+clamp(q-i*T-a,0.,b-a);return clamp((q.y-q.x)/w,0.,1.);}
        float bl(float a,float b,float x,float w){return smoothstep(a-w,a+w,x)*smoothstep(b+w,b-w,x);}
        // 房间：视线穿过玻璃后打到哪面墙
        vec3 room(vec3 q,vec3 v,vec2 b,float r,out float lamp){vec3 t=vec3(((v.x>0.?b.x:0.)-q.x)/v.x,((v.y>0.?b.y-.25:.12)-q.y)/v.y,(3.5+3.*r)/max(v.z,1e-3));float m=min(t.x,min(t.y,t.z));vec3 h=q+v*m;lamp=0.;
          vec3 wall=mix(vec3(.72,.68,.6),mix(vec3(.45,.55,.6),vec3(.65,.45,.35),fract(r*17.)),step(.6,fract(r*7.))*.6),c;
          if(m==t.y){c=v.y>0.?vec3(.8):vec3(.33,.25,.18);if(v.y>0.){lamp=bl(b.x*.3,b.x*.7,h.x,.05)*bl(1.,2.,mod(h.z,2.6),.05);}}
          else if(m==t.z){c=wall*.8;c=mix(c,vec3(.2,.16,.13),step(.55,fract(r*31.))*bl(b.x*.55,b.x*.8,h.x,.02)*step(h.y,2.1));c=mix(c,vec3(.25,.3,.32),step(fract(r*31.),.4)*bl(b.x*.2,b.x*.55,h.x,.02)*bl(1.1,1.9,h.y,.02));}
          else c=wall*.62;
          c*=mix(1.,.45,smoothstep(0.,6.,h.z));if(h.y<.95)c*=mix(1.,.45,step(.35,fract(r*13.+floor((m==t.x?h.z:h.x)*1.1)*.37)));return c;}
        void bldg(inout vec3 c){
          vec3 n=normalize(vBn),p=vBp;float ty=vB.x,sd=vB.y,H=vBs.y;bEm=vec3(0.);bTi=vec2(0.);bMe=0.;bRo=.85;bT=vec3(1,0,0);
          float g0=bn(p.xz*.6+p.y*.31+sd*37.);
          if(ty>8.5){c=mix(vec3(.42,.43,.44),vec3(.6,.6,.58),fract(sd*7.));bRo=.5;bMe=.35;float l=smoothstep(.3,.5,abs(fract(p.y*7.)-.5));if(abs(n.y)<.5)c*=.7+.3*mix(l,.6,smoothstep(.02,.08,fwidth(p.y)));c*=.75+.4*g0;return;}
          vec3 pal=fract(sd*3.)<.34?vec3(.62,.56,.47):fract(sd*3.)<.67?vec3(.52,.51,.49):vec3(.68,.65,.6);
          if(ty>1.5&&ty<2.5)pal=fract(sd*5.)<.5?vec3(.40,.17,.11):fract(sd*5.)<.75?vec3(.5,.33,.2):vec3(.33,.2,.15);
          if(ty>2.5&&ty<3.5)pal=mix(vec3(.58),vec3(.72,.7,.66),fract(sd*9.));if(ty>3.5)pal=fract(sd*7.)<.5?vec3(.74,.72,.68):vec3(.56,.47,.38);
          if(ty<.5)pal=vec3(.14,.16,.18);
          pal*=c;
          if(n.y>.5){vec2 e=vBs.xz*.5-abs(p.xz);float ed=min(e.x,e.y),k=fract(sd*23.7);vec3 rf=vec3(.3,.29,.28);if(H<60.&&ty>.5)rf=k<.16?vec3(.17,.25,.19):k<.3?vec3(.33,.15,.10):k<.37?vec3(.14,.23,.37):k<.6?vec3(.43,.42,.4):rf; // 绿防水、红瓦、蓝彩钢、浅水泥
            c=mix(rf*(.7+.6*g0)*(.85+.3*bn(p.xz*5.)),pal*.9,smoothstep(.42,.38,ed));c*=mix(.45,1.,smoothstep(.38,1.1,ed)+smoothstep(.42,.38,ed));bRo=.95;return;}
          if(n.y<-.5)return;
          vec3 T=vec3(n.z,0.,-n.x);bT=T;float W=abs(n.x)>.5?vBs.z:vBs.x,u=dot(p,T)+W*.5,y=p.y,gh=vB.z,fh=vB.w;vec3 V=normalize(vBv);V=vec3(dot(V,T),V.y,max(-dot(V,n),1e-3));
          float bT0=ty<.5?1.6:ty<1.5?3.1:ty<2.5?2.7:ty<3.5?2.2:4.2,bw=W/max(1.,floor(W/bT0+.5)),px=0.,face=n.x*2.+n.z*5.;
          float shop=step(y,gh),fl=shop>.5?-1.:floor((y-gh)/fh),cx,x0,x1,y0,y1,d,fr;vec3 fc;
          if(shop>.5){bw=W/max(1.,floor(W/5.5+.5));fh=gh;}
          cx=floor(u/bw);px=u-cx*bw;float py=shop>.5?y:y-gh-fl*fh,r=bh(vec3(cx+face*57.,fl,sd*917.)),r2=fract(r*43.);
          if(shop>.5){x0=.25;x1=bw-.25;y0=.3;y1=gh-1.15;d=.35;fr=.05;fc=vec3(.05);}
          else if(ty<.5){x0=.035;x1=bw-.035;y0=.85;y1=fh-.035;d=.05;fr=0.;fc=vec3(.1);}
          else if(ty<1.5){x0=bw*.22;x1=bw*.78;y0=.8;y1=fh-.55;d=.28;fr=.055;fc=vec3(.09);}
          else if(ty<2.5){x0=bw*.27;x1=bw*.73;y0=.85;y1=fh-.5;d=.13;fr=.07;fc=vec3(.75);}
          else if(ty<3.5){x0=.0;x1=bw;y0=.95;y1=fh-.35;d=.2;fr=.04;fc=vec3(.12);}
          else{x0=.22;x1=bw-.0;y0=.14;y1=fh-.22;d=1.25;fr=.06;fc=vec3(.2);}
          vec2 gx=dFdx(vec2(u,y)),gy=dFdy(vec2(u,y)),fu=max(vec2(fwidth(u),fwidth(y)),1e-4);float fw=max(fu.x,fu.y),far=smoothstep(.25,.9,fw/min(x1-x0,y1-y0)*1.6),top=step(H-.75,y)+(shop<.5?step(H-.55,gh+(fl+1.)*fh):0.);
          // 墙面
          vec3 wl=pal*(.86+.26*g0);
          #ifdef SKIN
          // 真砖、真混凝土、真抹灰的扫描：只取明暗和凹凸，颜色还是每栋楼自己的
          {float ly=ty>1.5&&ty<2.5?0.:ty>3.5?2.:1.,tl=ly<.5?.5:.34;vec2 q=vec2(u+sd*7.,y)*tl;vec4 t=textureGrad(uSkin,vec3(q,ly),gx*tl,gy*tl);wl*=t.rgb*2.;
           if(fw<.03&&ty>.5){float hs=(ly<.5?.02:.01)*smoothstep(.03,.012,fw);bDh=vec2(textureGrad(uSkin,vec3(q+gx*tl,ly),gx*tl,gy*tl).a,textureGrad(uSkin,vec3(q+gy*tl,ly),gx*tl,gy*tl).a)*hs-t.a*hs;}}
          if(ty>1.5&&ty<2.5){}
          #else
          if(ty>1.5&&ty<2.5){float k=smoothstep(.05,.012,fw);vec2 b=vec2(u/.23,y/.077);b.x+=.5*mod(floor(b.y),2.);vec2 e=fract(b);float mo=max(step(e.x,.05),step(e.y,.16));wl=mix(wl,mix(wl*(.75+.5*bh(vec3(floor(b),3.))),vec3(.5,.47,.42)*c,mo),k);}
          #endif
          else{float jx=abs(mod(u+bw*.5,bw)-bw*.5),jy=abs(py-.02);wl*=1.-.35*smoothstep(.02+fw,.0,min(jx,jy))*smoothstep(.12,.02,fw);}
          wl*=1.-.28*smoothstep(.55,.9,bn(vec2(u*2.3,y*.12)+sd*9.))-.35*smoothstep(1.6,0.,y);
          wl*=1.-.4*smoothstep(1.6,0.,H-y)*bn(vec2(u*3.,2.));
          c=wl;bRo=.88;
          if(top>.5){c*=1.-.35*bl(H-.83,H-.72,y,.02);return;}
          if(shop>.5&&fract(sd*11.)<.25&&H>12.)return;
          if(shop>.5&&py>y1&&py<gh-.25){float in_=bl(x0,x1,px,.02);vec2 sz=vec2((gh-.25-y1)*5.33,gh-.25-y1),sc=1./(sz*vec2(2.,8.)),st=(vec2(px-(x0+x1)*.5,py-y1)+vec2(sz.x*.5,0.))/sz,id=vec2(floor(fract(r*61.)*2.),floor(fract(r*83.)*8.));
            vec3 sg=textureGrad(uSign,(vec2(clamp(st.x,.01,.99),clamp(st.y,.01,.99))+id)/vec2(2.,8.),dFdx(vec2(u,y))*sc,dFdy(vec2(u,y))*sc).rgb;c=mix(c,sg,in_);bRo=mix(bRo,.42,in_);bEm+=sg*in_*night*.9;return;}
          // 窗台和窗楣
          if(ty>.5&&ty<2.5&&shop<.5){float s=bl(x0-.09,x1+.09,px,.01+fw)*bl(y0-.13,y0,py,.01+fw);c=mix(c,vec3(.6,.58,.54)*pal/max(max(pal.r,pal.g),pal.b)*1.2,s*(1.-far));c*=1.-.35*bl(x0-.05,x1+.05,px,.05)*smoothstep(y0-.5,y0-.13,py)*step(py,y0-.13)*(1.-far);}
          if(ty>1.5&&ty<2.5&&shop<.5&&r2>.72){float a=bl(x1+.1,x1+.62,px,.01+fw)*bl(y0-.1,y0+.42,py,.01+fw);c=mix(c,vec3(.68,.68,.66)*(.6+.4*step(.2,length(vec2(px-x1-.33,py-y0-.16)))),a*(1.-far));}
          vec2 P=vec2(px,py);float in_=step(x0,px)*step(px,x1)*step(y0,py)*step(py,y1);
          float oc=(ty<.5||ty>2.5&&ty<3.5)&&fract(r*3.3)<.75?1.:0.,av_=lit*mix(.25,1.,night),
            // 办公楼的灯成片亮：一层一层、三四扇窗一起
            on=step(1.-av_*mix(1.,mix(.2,1.8,bh(vec3(fl,sd*91.,3.))),step(.5,ty<.5||ty>2.5&&ty<3.5?1.:0.)),oc>.5?bh(vec3(floor(cx/3.)+face*57.,fl,sd*417.)):fract(r*7.7)),gn=shop>.5?1.:on;vec3 lc=win*mix(vec3(1.),vec3(.75,.95,1.25),step(oc>.5?.35:.72,fract(r*19.)));
          vec3 av=mix(vec3(.05),pal*.2,.2);
          if(ty<.5&&shop<.5&&in_<.5){float mu=max(step(px,.035)+step(bw-.035,px),step(fh-.035,py)+step(py,.035));c=mix(vec3(.10,.13,.15),vec3(.35),mu*(1.-far));bRo=mix(.12,.35,mu);bMe=.75;bTi=(vec2(fract(r*5.),fract(r*3.))-.5)*.02*(1.-mu);}
          if(in_>.5){
            vec2 e=vec2((V.x>0.?x1-px:x0-px)/V.x,(V.y>0.?y1-py:y0-py)/V.y);float tz=d/V.z;
            if(min(e.x,e.y)<tz&&far<.98){float k=e.x<e.y?.62:(V.y>0.?.45:.95);c=mix(wl*k*mix(.55,1.,1.-min(1.,min(e.x,e.y)*V.z/d)),av,far);if(ty>3.5&&shop<.5)c=mix(vec3(.5)*k,av,far);bRo=.9;}
            else{vec2 q=P+V.xy*tz;float ed=min(min(q.x-x0,x1-q.x),min(q.y-y0,y1-q.y)),mid=(x0+x1)*.5,mu=min(ed-fr,(ty<.5||shop>.5&&bw<4.)?9.:abs(q.x-mid)-fr*.45);if(ty>1.5&&ty<2.5)mu=min(mu,abs(q.y-mix(y0,y1,.62))-.03);if(ty>3.5)mu=min(mu,abs(abs(q.x-mid)-(x1-x0)*.25)-.03);
              float fk=1.-smoothstep(0.,.008+fw,mu),lamp;vec3 rm=room(vec3(q.x,q.y+.0,0.),V,vec2(bw,fh),r,lamp);
              float cu=0.;vec3 cc=mix(vec3(.75,.73,.68),vec3(.55,.5,.45),fract(r*23.));if(shop<.5){float k=fract(r*29.);if(k<.38){float w=(x1-x0)*mix(.12,.5,fract(r*37.));cu=max(step(q.x,x0+w),step(x1-w,q.x));cc*=.72+.28*sin(q.x*42.);}else if(k<.6){float dn=mix(y1,y0,fract(r*41.)*.9);cu=step(dn,q.y)*step(.22,fract(q.y*17.));cc=vec3(.7);}}
              float day=1.-night;vec3 il=rm*(gn*lc*mix(.35,1.5,night)+day*.10)+lamp*gn*lc*mix(.8,5.,night);il=mix(il,cc*(gn*lc*night*.55+day*.05),cu);
              vec3 fa=lc*gn*mix(.05,.55,night)+day*.02;il=mix(il,fa,far);
              c=mix(ty<.5?vec3(.30,.38,.42):vec3(.42,.46,.48),vec3(.0),0.);bMe=ty<.5?.62:.30;bRo=.05;bTi=(vec2(fract(r*5.),fract(r*3.))-.5)*(ty<.5?.03:.016);
              c=mix(c,cc,cu*.35);bEm+=il*(1.-fk)*(ty<.5?.75:1.);
              c=mix(c,fc,fk*(1.-far));bRo=mix(bRo,.45,fk);bMe*=1.-fk;
              float sh=smoothstep(.0,.35,y1-q.y+.05);c*=mix(1.,mix(.55,1.,sh),step(.1,d));}
            if(ty>3.5&&shop<.5&&py<1.15&&far<.98){c=mix(c,vec3(.35,.42,.44),.55);bRo=.06;bMe=.35;bEm*=.6;if(py>1.08){c=vec3(.5);bMe=.8;bRo=.3;}}
          }
          else if(ty>3.5&&shop<.5&&(py<y0||py>y1))c=vec3(.66,.65,.62)*(.8+.3*g0);
          // 远处：窗缝、楼板细到一两个像素就按面积混色，不然会跳成鱼鳞纹
          float lo=smoothstep(.16,.5,fw);
          if(lo>0.&&shop<.5){float cv=cvr(u,bw,x0,x1,fu.x)*cvr(y-gh,fh,y0,y1,fu.y),ce=smoothstep(.4,1.2,max(fu.x/bw,fu.y/fh)),z=step(ty,.5);
            vec3 fa=(lc*mix(on,av_,ce)*mix(.05,.55*mix(mix(.25,1.1,fract(r*5.3)),.6,ce),night)+(1.-night)*.02)*mix(1.,.75,z);
            c=mix(c,mix(z>.5?vec3(.10,.13,.15):ty>3.5?vec3(.66,.65,.62)*(.8+.3*g0):wl,z>.5?vec3(.30,.38,.42):vec3(.42,.46,.48),cv),lo);
            bRo=mix(bRo,mix(mix(.88,.12,z),.05,cv),lo);bMe=mix(bMe,mix(.75*z,mix(.3,.62,z),cv),lo);bEm=mix(bEm,fa*cv,lo);bTi*=1.-ce;}
        }`).replace("#include <color_fragment>",`#include <color_fragment>
bldg(diffuseColor.rgb);diffuseColor.rgb*=mix(1.,.45,night);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=bRo;").replace("#include <metalnessmap_fragment>","float metalnessFactor=bMe;").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        normal=normalize(normal+vec3(bTi,0.));
        #ifdef SKIN
        {vec3 sx=dFdx(vViewPosition),sy=dFdy(vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);vec3 gd=sign(dt)*(bDh.x*r1+bDh.y*r2);normal=normalize(abs(dt)*normal+gd*step(abs(bTi.x)+abs(bTi.y),0.));}
        #endif`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=bEm;`)},m.customProgramCacheKey=()=>"bldg",m}function I(o,{unit:c=1,night:e=0,win:p,lit:m,roof:y=!0}={}){const a=[],n=new v.Object3D,f=new v.Color;o.forEach((t,d)=>{const g=t.seed??d*.618034%1,r=M(Math.floor(g*1e6)+1),z=t.type??Math.floor(r()*5),B=u=>u/c,x={...t,y:t.y||0,seed:g,type:z};if(y&&t.h*c>38&&r()<.6&&!t.y){const u=.45+r()*.35,b=.66+r()*.2;a.push({...x,h:t.h*u},{...x,y:x.y+t.h*u,h:t.h*(1-u),w:t.w*b,d:t.d*b,up:1}),Object.assign(x,{w:t.w*b,d:t.d*b})}else a.push(x);if(y){const u=x.y+t.h,b=Math.cos(t.ry||0),R=Math.sin(t.ry||0),A=Math.min(4,1+Math.floor(x.w*c*x.d*c/90));for(let S=0;S<A;S++){const T=Math.min(x.w*.4,B(S?1.6+r()*2.4:3.5+r()*2)),E=Math.min(x.d*.4,B(S?1.4+r()*2:3+r()*2)),q=(r()-.5)*(x.w-T)*.75,k=(r()-.5)*(x.d-E)*.75;a.push({x:t.x+q*b+k*R,z:t.z-q*R+k*b,y:u,w:T,d:E,h:B(S?1+r()*1.6:2.6+r()),ry:t.ry,type:9,seed:r()})}}});const i=new v.BoxGeometry(1,1,1),h=new Float32Array(a.length*4),l=D({unit:c,night:e,win:p,lit:m}),s=new v.InstancedMesh(i,l,a.length);return a.forEach((t,d)=>{n.position.set(t.x,t.y+t.h/2,t.z),n.rotation.y=t.ry||0,n.scale.set(t.w,t.h,t.d),n.updateMatrix(),s.setMatrixAt(d,n.matrix),s.setColorAt(d,f.set(t.tone||"#ffffff")),h.set([t.type,t.seed,t.up?0:4.4,t.type===0?3.9:t.type===2?3.1:3.3],d*4)}),i.setAttribute("aB",new v.InstancedBufferAttribute(h,4)),s.castShadow=s.receiveShadow=!0,s.U=l.userData.U,s.list=o,s.computeBoundingSphere(),s}function H({n:o=14,gap:c=1.5,seed:e=7,maxH:p=5,night:m=1,hole:y=0,unit:a=20,win:n}={}){const f=M(e),i=[];for(let l=-o;l<=o;l++)for(let s=-o;s<=o;s++){const t=l*c,d=s*c,g=Math.hypot(t,d);if(g<y||f()<.08)continue;const r=.4+Math.pow(f(),2.4)*p*Math.exp(-g*g/(o*c*o*c*.5))+f()*.5,z=Math.min(1.35,c/1.5);i.push({x:t+(f()-.5)*.25,h:r,z:d+(f()-.5)*.25,w:(.55+f()*.5)*z,d:(.55+f()*.5)*z,seed:f(),type:r*a>45?f()<.6?0:f()<.5?3:1:Math.floor(f()*4)+1})}const h=N(i,{unit:a,night:m,win:n});return h.list=i.map(l=>[l.x,l.h,l.z,l.w,l.d,l.seed]),h}function N(...o){const c=I(...o);return c?.isObject3D&&(c.name||="Buildings"),c}function F(...o){const c=H(...o);return c?.isObject3D&&(c.name||="City"),c}export{N as buildings,F as city,D as facadeMaterial};
