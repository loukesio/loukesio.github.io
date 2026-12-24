// Living painting: moves a still picture with WebGL, and flies a camera over it. No libraries.
(function () {
  const FS = `precision highp float; varying vec2 v; uniform sampler2D uI,uA,uB; uniform vec2 uS,uV,uC,uP; uniform float uZ,uT,uW,uDark,uHover,uRt,uMix,uPal; uniform vec2 uM,uR; uniform vec3 uC0[5]; uniform sampler2D uPl; uniform sampler2D uSu; uniform float uSn,uSv; uniform vec3 uSum[6]; uniform float uG,uDeep; uniform vec3 uBl; uniform vec4 uBu[10]; uniform vec4 uPB; uniform vec2 uWP,uWB;
  float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
  float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
  float dots(vec2 p,float s,float sp){ p/=s; float c=floor(p.x); p.y+=uT*sp*(.6+.8*h(vec2(c,3.))); vec2 i=floor(p),f=fract(p)-.5; float r=h(i+7.); if(r<.80) return 0.; vec2 o=vec2(h(i+1.)-.5,h(i+2.)-.5)*.6; o.x+=.12*sin(uT*1.3+r*40.); float d=length(f-o); float q=.05+.10*h(i+5.); return smoothstep(q,q*.55,d)*.75-.45*smoothstep(q*.7,q*.3,d); }
  void main(){
    vec2 px=uC+(vec2(v.x,1.-v.y)*uV-.5*uV)/uZ;              // where on the picture this pixel looks
    vec3 b0=texture2D(uB,px/uS).rgb; px+=uP*(b0.b-.35);        // near things shift more than far things
    vec2 q=px/uS; vec3 a=texture2D(uA,q).rgb,b=texture2D(uB,q).rgb; a.g*=1.-uG; float t=uT; vec2 d=vec2(0.);
    d.y+=a.r*(7.*sin(t*.75)+2.5*sin(t*1.35+1.)); d.x+=a.r*3.*sin(t*.42); d.y+=a.r*(px.x-uM.x)*.0075*sin(t*.6+.8);
    d.y+=a.g*(13.*sin(t*.9-px.x*.0062)+4.*sin(t*.5)); d.x+=a.g*16.*sin(t*.31);
    d.x+=a.b*(11.*sin(t*.8+px.y*.012+px.x*.004)+4.*sin(t*1.7+px.x*.02)); d.y+=a.b*4.*sin(t*.63+px.x*.013);
    d.y+=b.r*(4.5*sin(px.x*.016+t*1.3)+2.6*sin(px.x*.041-t*1.9)+1.4*sin(px.x*.09+t*2.6)); d.x+=b.r*3.*sin(px.y*.09+t*1.1);
    float un=smoothstep(uW-10.,uW+50.,px.y);
    d+=un*(1.-max(max(a.r,a.g),a.b))*vec2(1.6*sin(px.y*.03+t),1.2*sin(px.x*.025+t*.8));
    vec2 rv=px-uR; float rd=length(rv); float ring=exp(-pow((rd-uRt*330.)/46.,2.))*exp(-uRt*1.5)*15.; d+=rv/(rd+1.)*ring*(.25+.75*max(un,b.r));
    vec2 hv=px-uM; float hd=length(hv); float ho=0.;
    vec2 s=(px+d)/uS; vec3 c=texture2D(uI,s).rgb; if(uG>.001){ vec2 pq=(s*uS-uPB.xy)/uPB.zw,e=min(pq,1.-pq); c=mix(c,texture2D(uPl,pq).rgb,uG*smoothstep(0.,.03,min(e.x,e.y))); } float l=dot(c,vec3(.3,.59,.11));
    // the data whale: lines of light run along it, and it takes the colours of a palette
    vec3 a2=texture2D(uA,s).rgb; a2.g*=1.-uG; float g=smoothstep(.12,.5,a2.g); float teal=clamp((min(c.g,c.b)-c.r)*2.4,0.,1.); float lit=smoothstep(mix(.50,.30,uDark),mix(.80,.72,uDark),l)*g*max(teal,.35);
    float f=n(s*uS*.0075+vec2(t*.12,0.)); float k=clamp(f*6.2-.6,0.,4.99); vec3 pc=k<1.?uC0[0]:k<2.?uC0[1]:k<3.?uC0[2]:k<4.?uC0[3]:uC0[4];
    float nearM=exp(-hd*hd/16000.)*uHover;
    c=mix(c,pc*(.30+l*1.35),g*uPal*smoothstep(mix(.47,.16,uDark),mix(.70,.42,uDark),l)*max(teal,.45));
    float run=pow(.5+.5*sin(px.x*.021-t*2.1+f*5.),6.); float tw=step(.86,h(floor(px/5.)+floor(t*3.)))*smoothstep(.4,.7,l);
    c+=c*lit*(run*.55+tw*.8+nearM*1.3);
    c+=c*b.g*(.13*sin(t*1.7)+.08*sin(t*5.3+1.)+.05*sin(t*11.))*1.1+b.g*vec3(1.,.72,.38)*.045*(1.+sin(t*1.7))*uDark;
    float ray=n(vec2((px.x+(px.y-uW)*.42)*.0085+t*.05,t*.09))*n(vec2((px.x+(px.y-uW)*.42)*.024-t*.07,3.)); c+=un*smoothstep(.22,.75,ray)*exp(-(px.y-uW)*.0032)*mix(vec3(.10,.17,.15),vec3(.09,.26,.26),uDark)*.85;
    float bub=dots(px,58.,.55)+.7*dots(px+31.,33.,.42); c+=un*max(bub,0.)*(1.-g)*mix(vec3(.20),vec3(.10,.22,.22),uDark);
    c+=un*exp(-hd*hd/26000.)*uHover*mix(vec3(.05),vec3(.02,.07,.07),uDark);
    if(uDark>.5){ float st=step(.9965,h(floor(px/7.)))*(1.-smoothstep(500.,700.,px.y))*smoothstep(.36,.12,l); vec2 fp=fract(px/7.)-.5; c+=st*smoothstep(.34,.0,length(fp))*(.35+.35*sin(t*2.+h(floor(px/7.)+2.)*30.)); }
    // below the painting: open deep water, darker and darker, with DNA that glows in the distance
    float dk=clamp((px.y-uS.y)/uDeep,0.,1.); vec3 dc=mix(mix(vec3(.10,.25,.34),vec3(.03,.085,.13),uDark),vec3(.013,.042,.072),smoothstep(0.,.85,dk));
    if(px.y>uS.y-240.){ dc+=vec3(.10,.30,.32)*(.7*max(dots(px,46.,.25),0.)+.5*max(dots(px+17.,27.,.18),0.))*(1.-.5*dk);
      float ci=floor(px.x/430.),hc=h(vec2(ci,9.)),cx=(ci+.3+.4*hc)*430.,y0=uS.y+uDeep*(.18+.55*h(vec2(ci,4.))),ln=smoothstep(330.,210.,abs(px.y-y0)),tw2=px.y*.021+hc*6.+t*.35,xx=px.x-cx-10.*sin(px.y*.006+t*.4);
      float s1=34.*sin(tw2),s2=-s1; float strand=exp(-abs(xx-s1)*.42)+exp(-abs(xx-s2)*.42)+.18*exp(-abs(xx)*.03); float rung=step(abs(xx),abs(s1))*smoothstep(2.2,.6,abs(mod(px.y,19.)-9.5));
      hc*=1.-uSn*step(2.5,ci)*step(ci,4.5);   // the equations take the place of two DNA strands
      dc+=step(.35,hc)*ln*(strand*mix(vec3(.10,.55,.55),vec3(.75,.42,.18),step(.75,hc))+rung*vec3(.10,.32,.34))*.55;
      for(int i=0;i<6;i++){ vec3 e=uSum[i]; if(e.z<1.) continue; float fi=float(i); vec2 r=(px-e.xy-vec2(6.*sin(t*.23+fi*2.),9.*sin(t*.31+fi*1.7)))/vec2(e.z,e.z*.28889)+.5;   // equations that drift and shimmer
        if(r.x>0.&&r.x<1.&&r.y>0.&&r.y<1.){ float m=texture2D(uSu,vec2(r.x,(r.y+fi)/6.)).r; dc+=uSv*m*mix(vec3(.30,.82,.82),vec3(.92,.62,.32),step(.5,mod(fi,3.)-1.))*(.62+.16*sin(t*.7+fi*1.9)+.18*sin(px.x*.012-t*.9)); } } }
    c=mix(c,dc,smoothstep(uS.y-60.-170.*uG,uS.y+10.,px.y));
    if(uG>.001){ // around the whale you steer: its glow, bubbles and breath. The whale itself is the 3D body below
      vec2 w=px-uWP; float L=uWB.x;
      c+=uG*un*vec3(.03,.10,.11)*exp(-dot(w,w)/(L*L*.16))*(.35+.65*dk);
      for(int i=0;i<10;i++){ vec4 q4=uBu[i]; if(q4.w<=0.) continue; float dd=length(px-q4.xy); c+=uG*un*q4.w*vec3(.55,.85,.88)*(.16*smoothstep(q4.z,q4.z-1.5,dd)+.5*smoothstep(1.8,.3,abs(dd-q4.z+1.))); } // bubbles
      if(uBl.z<2.6){ vec2 m2=px-uBl.xy; float ag=uBl.z,uy=-m2.y-ag*ag*6.,hh=210.*(1.-exp(-ag*3.4)),wd=9.+max(uy,0.)*.27+ag*20.; float mist=exp(-m2.x*m2.x/(wd*wd))*smoothstep(-4.,16.,uy)*smoothstep(hh,hh*.35,uy)*(.35+1.*n(m2*.055+vec2(ag,ag*4.)))*exp(-ag*1.35); c=mix(c,mix(vec3(1.),vec3(.72,.86,.90),uDark),clamp(mist*.95*uG,0.,.85)); } }
    gl_FragColor=vec4(c,1.); }`;
  const VS = 'attribute vec2 p; varying vec2 v; void main(){ v=p*.5+.5; gl_Position=vec4(p,0.,1.); }';
  // the whale in 3D. Its body is blown up from the painting: images/a_body.png says how round it is, and both sides wear the painted skin
  // body space: x to the nose, y to the belly, z out of its side. The wave bends it, then it rolls, pitches and turns (uR3)
  const WV = `precision highp float; attribute vec4 aU; attribute vec4 aZ; uniform vec2 uWB,uK,uWP,uC,uV; uniform float uFx,uZ,uWS,uWH,uWN,uWL; uniform mat3 uR3; varying vec2 vU,vO,vP; varying vec3 vN,vM; varying float vS;
  void main(){ float L=uWB.x; vec2 u=aU.xy/vec2(860.,490.),r=(u-.5)*uWB,F=vec2(uFx*uK.x,uK.y),D=vec2(-uFx*uK.y,uK.x); float X=dot(r,F),Y=dot(r,D),Z=aU.z*L/860.; vO=vec2(X,Y); vU=u; vS=aZ.w; vM=vec3(aZ.xy,aZ.z);
    float fin=abs(aU.w); X-=fin*L*(.030*uWS+.035*sin(uWH*.5+.8)); Y+=fin*L*.035*sin(uWH*.5); Z+=sign(aU.w)*fin*L*.030*cos(uWH*.5);                             // the fins trail and scull
    float tk=clamp(.5-X/L,0.,1.2),es=.32+.68*uWS,am=(.062+.030*tk+.105*tk*tk)*es,ap=(.030+.210*tk)*es,kd=tk+.3,wv=uWH-4.9*tk*tk/kd,kp=4.9*(tk*tk+.6*tk)/(kd*kd);   // one smooth wave: small at the head, growing through the back to the tail
    float q=2.*X/L,tr=clamp(.62-X/L,0.,1.2),st=(.10+.90*uWS)*.20,fk=max(0.,tk-.68); float y1=L*(am*sin(wv)+uWN*q*q*.13+st*tr*tr),d1=am*kp*cos(wv)-ap*sin(wv)+uWN*q*.52-2.*st*tr;
    float hh=inversesqrt(1.+d1*d1); Y+=fk*fk*L*(.20+.70*uWS)*sin(uWH-4.5); vec2 nb=vec2(dot(aZ.xy,F),dot(aZ.xy,D)); vN=uR3*vec3(nb.x*hh-nb.y*d1*hh,nb.x*d1*hh+nb.y*hh,aZ.z); vec3 P=vec3(X-Y*d1*hh,y1+Y*hh,Z+uWL*q*q*L*.15);                       // the tail beats; in a turn the body curves sideways
    P=uR3*P; float ps=1./(1.-P.z/(3.4*L)); vP=uWP+P.xy*ps; vec2 e=(vP-uC)*uZ/uV*2.; gl_Position=vec4(e.x,-e.y,-P.z/(2.*L),1.); }`;
  const WF = `precision highp float; varying vec2 vU,vO,vP; varying vec3 vN,vM; varying float vS; uniform sampler2D uSp,uBd; uniform vec2 uWB; uniform float uT,uW,uIH,uDeep,uDark,uG,uPal,uCy,uPre; uniform vec3 uC0[5];
  float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
  float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
  void main(){ if(uPre>.5){ if(vS>.001) discard; gl_FragColor=vec4(0.); return; }
    float L=uWB.x,t=uT,bd=step(vS,.001),mk=texture2D(uBd,vU).r; vec2 se=min(vU,1.-vU); vec3 sp=texture2D(uSp,vU).rgb*smoothstep(0.,.02,min(se.x,se.y));
    if(bd<.5){ for(int i=0;i<8;i++){ float an=float(i)*.785; mk=max(mk,max(texture2D(uBd,vU+vec2(cos(an),sin(an)*1.755)*.012).r,texture2D(uBd,vU+vec2(cos(an),sin(an)*1.755)*.024).r)); } sp*=(1.-smoothstep(.0,.5,mk))*smoothstep(.15,.7,abs(uCy)); if(dot(sp,vec3(1.))<.01) discard; }
    vec3 N=normalize(vN); if(N.z<0.) N=-N; float flank=smoothstep(.10,.55,abs(normalize(vM).z));       // the painted dots belong on its sides; over the back and belly it has specks of its own
    float un=smoothstep(uW-10.,uW+50.,vP.y),dk=clamp((vP.y-uIH)/uDeep,0.,1.),lt=clamp(.44+.62*dot(N,vec3(.12,-.86,.49)),0.,1.),belly=smoothstep(.10,.75,vM.y),rim=pow(1.-N.z,2.5),sk=n(vO*.045)*.6+n(vO*.13)*.4;   // lit from above, pale below
    vec3 skin=mix(vec3(.014,.050,.080),vec3(.21,.46,.54),lt*lt)*(.78+.42*sk); skin=mix(skin,mix(vec3(.06,.14,.18),vec3(.52,.70,.72),lt),belly*.45);
    float ca=1.-abs(2.*n(vP*.024+vec2(t*.5,-t*.3))-1.),cb=1.-abs(2.*n(vP*.031-vec2(t*.4,t*.25)+9.)-1.); skin+=vec3(.30,.50,.50)*pow(ca*cb,5.)*smoothstep(.45,.85,lt)*un*exp(-max(0.,vP.y-uW)*.0022);        // light from the waves runs over its back
    skin+=vec3(.05,.26,.28)*rim*.75; skin*=mix(mix(1.30,1.,uDark),.62,dk);
    float sl=dot(sp,vec3(.3,.59,.11)),f2=n(vO*.0075+vec2(t*.12,0.)),k2=clamp(f2*6.2-.6,0.,4.99); vec3 p2=k2<1.?uC0[0]:k2<2.?uC0[1]:k2<3.?uC0[2]:k2<4.?uC0[3]:uC0[4];
    sp=mix(sp,p2*sl*2.1,uPal)*(1.+.55*dk)*(1.25+.7*pow(.5+.5*sin(vO.x*.021-t*2.6+f2*5.),6.))*mix(1.,flank*(.35+.65*smoothstep(.05,.5,N.z)),bd);
    vec2 g1=vec2(vO.x,atan(vM.z,-vM.y)*L*.075)/(L*.013),gi=floor(g1); float gr=h(gi+3.),gd=length(fract(g1)-.5-.5*vec2(h(gi+1.)-.5,h(gi+2.)-.5)); sp+=bd*(1.-.8*flank)*step(.72,gr)*smoothstep(.26,.04,gd)*mix(vec3(.30,.85,.85),p2,uPal)*(.45+.45*sin(t*1.7+gr*50.))*smoothstep(.08,.4,N.z);
    float A=bd*.97; gl_FragColor=vec4((skin*A+sp*mix(1.,.80,bd))*uG,A*uG); }`;
  // the splash: drops (small, bright) and foam (large, soft)
  const DV = 'precision highp float; attribute vec4 aD; uniform vec2 uC,uV; uniform float uZ,uQ; varying float vA,vR; void main(){ vec2 e=(aD.xy-uC)*uZ/uV*2.; gl_Position=vec4(e.x,-e.y,0.,1.); vR=aD.z; vA=aD.w; gl_PointSize=max(2.,aD.z*2.*uZ*uQ); }';
  const DF = 'precision highp float; varying float vA,vR; uniform float uDark; void main(){ vec2 p=gl_PointCoord*2.-1.; float d=length(p),foam=step(14.,vR),a=mix(smoothstep(1.,.45,d),exp(-d*d*3.2)*smoothstep(1.,.7,d),foam)*vA; float hi=(1.-foam)*smoothstep(.55,.0,length(p-vec2(-.25,-.3))); vec3 c=mix(vec3(.93,.98,1.),vec3(.56,.80,.86),uDark)+hi*.4; gl_FragColor=vec4(c*a,a); }';
  // the body, from nose to tail: middle x, y, the direction of its back, and half its height
  const BODY = [[807.48,268.5,0.01,-1.0,0.2],[803.4,269.97,0.01,-1.0,12.5],[798.29,270.71,-0.0,-1.0,17.75],[789.98,270.34,-0.02,-1.0,22.75],[777.19,270.32,-0.05,-1.0,28.97],[761.1,269.8,-0.08,-1.0,33.75],[736.07,269.99,-0.12,-0.99,40.99],[711.11,271.77,-0.14,-0.99,48.28],[686.31,274.79,-0.15,-0.99,55.21],[661.77,279.13,-0.14,-0.99,61.0],[637.26,283.64,-0.13,-0.99,66.31],[612.63,287.58,-0.09,-1.0,70.16],[587.77,289.74,-0.05,-1.0,71.78],[562.83,291.19,-0.01,-1.0,72.45],[537.81,291.35,0.05,-1.0,73.12],[512.8,289.82,0.11,-0.99,72.54],[487.96,286.44,0.16,-0.99,71.57],[463.29,281.9,0.22,-0.98,69.98],[439.08,275.38,0.28,-0.96,68.39],[415.37,267.28,0.33,-0.94,66.73],[392.38,257.36,0.38,-0.92,65.46],[369.93,246.45,0.43,-0.9,63.09],[346.0,238.19,0.49,-0.87,55.73],[320.74,230.96,0.54,-0.84,44.62],[298.69,217.78,0.59,-0.8,38.25],[279.3,201.0,0.64,-0.77,31.65],[262.28,181.93,0.68,-0.74,23.64],[244.28,164.33,0.7,-0.71,19.3],[226.66,146.56,0.71,-0.71,19.02],[212.95,125.06,0.7,-0.71,24.51]];
  const ez = (t) => t * t * t * (t * (t * 6 - 15) + 10);
  const rgb = (x) => [1, 3, 5].map((i) => parseInt(x.slice(i, i + 2), 16) / 255);

  function create(canvas, o) {
    const gl = canvas.getContext('webgl', { antialias: true, alpha: false, preserveDrawingBuffer: !!o.keep, powerPreference: 'high-performance' });
    if (!gl) throw new Error('no webgl');
    const sh = (ty, s) => { const k = gl.createShader(ty); gl.shaderSource(k, s); gl.compileShader(k); if (!gl.getShaderParameter(k, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(k)); return k; };
    const pr = gl.createProgram(); gl.bindAttribLocation(pr, 0, 'p'); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const loc = {}, U = (n) => loc[n] || (loc[n] = gl.getUniformLocation(pr, n));
    const [IW, IH] = o.size, deep = o.deep || 1200; let ready = false, dead = false, still = !!o.still;
    const tex = (i, img) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); };
    const max = gl.getParameter(gl.MAX_TEXTURE_SIZE);
    const load = (u) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = u; });
    const loaded = Promise.all(o.images.map(load)).then((im) => { if (dead) return; im.forEach((x, i) => { if (!x) return; if (x.width > max) { const k = document.createElement('canvas'); k.width = max; k.height = Math.round(x.height * max / x.width); k.getContext('2d').drawImage(x, 0, 0, k.width, k.height); x = k; } tex(i, x); }); if (o.whale) body(); ready = true; canvas.style.opacity = 1; draw(clock, 0); });
    canvas.style.opacity = 0;
    ['uI', 'uA', 'uB', 'uPl'].forEach((n, i) => gl.uniform1i(U(n), i)); gl.uniform1i(U('uSu'), 6); gl.uniform1f(U('uSn'), o.sums ? 1 : 0); gl.uniform3fv(U('uSum[0]'), [0, 1, 2, 3, 4, 5].flatMap((i) => (o.sums && o.sums[i]) || [0, 0, 0])); gl.uniform2f(U('uS'), IW, IH); gl.uniform1f(U('uW'), o.water); gl.uniform1f(U('uDark'), o.dark ? 1 : 0);
    // the 3D whale: a round body, two fins and two flukes, closed forms wearing the painted skin. Places are in pixels of a_body.png (860 x 490)
    const wp = gl.createProgram(); gl.bindAttribLocation(wp, 0, 'aU'); gl.bindAttribLocation(wp, 1, 'aZ'); gl.attachShader(wp, sh(gl.VERTEX_SHADER, WV)); gl.attachShader(wp, sh(gl.FRAGMENT_SHADER, WF)); gl.linkProgram(wp); if (!gl.getProgramParameter(wp, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(wp));
    const wl = {}, V = (n) => wl[n] || (wl[n] = gl.getUniformLocation(wp, n)), vb = gl.createBuffer(), ib = gl.createBuffer(); let count = 0;
    function body() { const v = [], ix = [], SEG = 32, cr = (a, b, c, d, t) => b + .5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
      const smooth = (R, n) => { const out = []; for (let i = 0; i < R.length - 1; i++) for (let k = 0; k < n; k++) out.push(R[i].map((_, c) => cr(R[Math.max(0, i - 1)][c], R[i][c], R[i + 1][c], R[Math.min(R.length - 1, i + 2)][c], k / n))); out.push(R[R.length - 1]); return out; };
      // rings of points: ring(i, angle) gives x, y, z, and how much of a fin it is
      const tube = (N, ring) => { const at = v.length / 8, p = []; for (let i = 0; i < N; i++) for (let k = 0; k <= SEG; k++) p.push(ring(i, k / SEG * 2 * Math.PI)); const id = (i, k) => Math.max(0, Math.min(N - 1, i)) * (SEG + 1) + (k + SEG) % SEG;
        for (let i = 0; i < N; i++) for (let k = 0; k <= SEG; k++) { const q = p[i * (SEG + 1) + k], a = p[id(i + 1, k)], b = p[id(i - 1, k)], c = p[id(i, k + 1)], d = p[id(i, k - 1)], e = [0, 1, 2].map((n) => a[n] - b[n]), f = [0, 1, 2].map((n) => c[n] - d[n]); let nn = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]]; const mid = [0, 1, 2].map((n) => (p[id(i, 0)][n] + p[id(i, SEG / 2)][n]) / 2), l = Math.hypot(...nn) || 1, s = nn[0] * (q[0] - mid[0]) + nn[1] * (q[1] - mid[1]) + nn[2] * (q[2] - mid[2]) < 0 ? -1 : 1; nn = nn.map((x) => x / l * s); v.push(q[0], q[1], q[2], q[3], nn[0], nn[1], nn[2], 0); }
        for (let i = 0; i < N - 1; i++) for (let k = 0; k < SEG; k++) { const a = at + i * (SEG + 1) + k, b = a + SEG + 1; ix.push(a, a + 1, b, b, a + 1, b + 1); } };
      const B = smooth(BODY, 3); tube(B.length, (i, a) => { const [x, y, nx, ny, r] = B[i], c = Math.cos(a) * r, w = r * (.98 + .10 * Math.sin(Math.PI * Math.min(1, i / B.length * 2.4))); return [x + nx * c, y + ny * c, Math.sin(a) * w, 0]; });
      // a blade: middle line x, y, half its width, and how far out it reaches (z)
      const blade = (R, s, thick, isFin) => { const Q = smooth(R, 5); tube(Q.length, (i, a) => { const [x, y, r, z] = Q[i], n = Q[Math.min(Q.length - 1, i + 1)], b = Q[Math.max(0, i - 1)], dx = n[0] - b[0], dy = n[1] - b[1], l = Math.hypot(dx, dy) || 1, c = Math.cos(a) * r; return [x - dy / l * c, y + dx / l * c, s * z + Math.sin(a) * thick * Math.min(1, r / 14), isFin ? s * i / Q.length : 0]; }); };
      for (const s of [1, -1]) blade([[544, 318, 13, 46], [522, 347, 23, 66], [493, 371, 26, 92], [461, 392, 25, 119], [429, 410, 20, 144], [399, 423, 13, 164], [370, 428, 2, 178]], s, 7, true);
blade([[232, 144, 12, 0], [204, 126, 19, 14], [168, 121, 23, 38], [130, 115, 20, 64], [92, 105, 13, 88], [56, 92, 1, 106]], 1, 5, false); blade([[232, 144, 12, 0], [214, 116, 19, 14], [212, 94, 23, 38], [216, 74, 20, 64], [221, 58, 13, 88], [224, 44, 1, 106]], -1, 5, false);
      const at = v.length / 8; for (let j = 0; j <= 12; j++) for (let i = 0; i <= 24; i++) v.push(i / 24 * 860, j / 12 * 490, 0, 0, 0, 0, 1, 1); for (let j = 0; j < 12; j++) for (let i = 0; i < 24; i++) { const a = at + j * 25 + i, b = a + 25; ix.push(a, a + 1, b, b, a + 1, b + 1); } // the loose sparks around it
      gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(ix), gl.STATIC_DRAW); count = ix.length;
      gl.useProgram(wp); gl.uniform1i(V('uSp'), 4); gl.uniform1i(V('uBd'), 5); gl.uniform2f(V('uWB'), bx1 - bx0, by1 - by0); gl.uniform2f(V('uK'), Math.cos(WB.pitch), Math.sin(WB.pitch)); gl.uniform1f(V('uFx'), WB.face); gl.uniform1f(V('uW'), o.water); gl.uniform1f(V('uIH'), IH); gl.uniform1f(V('uDeep'), deep); gl.uniform1f(V('uDark'), o.dark ? 1 : 0); gl.useProgram(pr); }
    function whale(t) { if (!count || g.mix < .001) return; const cy = Math.cos(g.yaw), sy = Math.sin(g.yaw), cp = Math.cos(g.th), sp = Math.sin(g.th), cr = Math.cos(g.roll), sr = Math.sin(g.roll);
      gl.useProgram(wp); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 32, 0); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 32, 16);
      gl.uniformMatrix3fv(V('uR3'), false, [cp * cy, sp, cp * sy, -sp * cr * cy - sr * sy, cp * cr, -sp * cr * sy + sr * cy, sp * sr * cy - cr * sy, -cp * sr, sp * sr * sy + cr * cy]);
      gl.uniform2f(V('uV'), W, H); gl.uniform2f(V('uC'), cam.x, cam.y); gl.uniform1f(V('uZ'), cam.z); gl.uniform2f(V('uWP'), g.x, g.y); gl.uniform1f(V('uT'), t); gl.uniform1f(V('uG'), g.mix); gl.uniform1f(V('uPal'), palOn); gl.uniform3fv(V('uC0[0]'), pal.flat()); gl.uniform1f(V('uWS'), g.eff); gl.uniform1f(V('uWH'), g.ph % (4 * Math.PI)); gl.uniform1f(V('uWN'), g.bend); gl.uniform1f(V('uWL'), g.lat); gl.uniform1f(V('uCy'), cy);
      gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true); gl.clear(gl.DEPTH_BUFFER_BIT); gl.colorMask(false, false, false, false); gl.uniform1f(V('uPre'), 1); gl.drawElements(gl.TRIANGLES, count, gl.UNSIGNED_SHORT, 0); // first its shape, then its skin
      gl.colorMask(true, true, true, true); gl.depthMask(false); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.uniform1f(V('uPre'), 0); gl.drawElements(gl.TRIANGLES, count, gl.UNSIGNED_SHORT, 0);
      gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.disableVertexAttribArray(1); gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); }
    const dp = gl.createProgram(); gl.bindAttribLocation(dp, 0, 'aD'); gl.attachShader(dp, sh(gl.VERTEX_SHADER, DV)); gl.attachShader(dp, sh(gl.FRAGMENT_SHADER, DF)); gl.linkProgram(dp); const dl = ['uC', 'uV', 'uZ', 'uQ', 'uDark'].map((n) => gl.getUniformLocation(dp, n)), db = gl.createBuffer(), DROPS = 460, drops = [], dd = new Float32Array(DROPS * 4);
    const drop = (x, y, vx, vy, r, a, life) => { if (drops.length >= DROPS) drops.shift(); drops.push({ x, y, vx, vy, r, a, life, t: 0 }); };
    function spray(t) { if (!drops.length) return; drops.forEach((d, i) => { const k = d.t / d.life; dd[i * 4] = d.x; dd[i * 4 + 1] = d.y; dd[i * 4 + 2] = d.r * (d.r > 14 ? 1 + k * .9 : 1); dd[i * 4 + 3] = d.a * Math.min(1, d.t * 14) * (1 - k * k) * g.mix; });
      gl.useProgram(dp); gl.bindBuffer(gl.ARRAY_BUFFER, db); gl.bufferData(gl.ARRAY_BUFFER, dd, gl.DYNAMIC_DRAW); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0); gl.uniform2f(dl[0], cam.x, cam.y); gl.uniform2f(dl[1], W, H); gl.uniform1f(dl[2], cam.z); gl.uniform1f(dl[3], ratio); gl.uniform1f(dl[4], o.dark ? 1 : 0);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.drawArrays(gl.POINTS, 0, drops.length); gl.disable(gl.BLEND); gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); }
    let W = 0, H = 0, ratio = 1, base = 1, clock = 8, target = 0, pos = 0, from = null, k = 1, dur = 3, last = 0, raf = 0, slow = 0;
    const cam = { x: IW / 2, y: IH / 2, z: 1, low: 0 }, m = { x: 0, y: 0, sx: 0, sy: 0, on: 0, h: 0 }, R = { x: -999, y: -999, t: 9 };
    const WB = o.whale || { box: [0, 0, 10, 10], face: 1, pitch: 0 }, [bx0, by0, bx1, by1] = WB.box;
    gl.uniform4f(U('uPB'), bx0 - 60, by0 - 60, bx1 - bx0 + 120, by1 - by0 + 120); gl.uniform2f(U('uWB'), bx1 - bx0, by1 - by0); gl.uniform1f(U('uDeep'), deep);
    const g = { on: false, mix: 0, x: 0, y: 0, vx: 0, vy: 0, yaw: 0, yv: 0, th: 0, tv: 0, dir: 1, fx: 1, fy: 0, v: 0, roll: 0, ph: 0, eff: 0, bend: 0, lat: 0, wet: 0, keys: new Set(), aim: null, held: false, idle: 0, rest: 0 };
    const bub = Array.from({ length: 10 }, () => ({ x: 0, y: 0, r: 0, a: 0 })), blow = { x: 0, y: 0, t: 9 }, LEN = bx1 - bx0; let nextB = 0, bubT = 0;
    const bubble = (x, y, r) => { Object.assign(bub[nextB], { x, y, r, a: 1 }); nextB = (nextB + 1) % bub.length; };
    const ease = (dt, k) => 1 - Math.exp(-dt * k), clamp = (x, a, b) => Math.max(a, Math.min(b, x));
    // yaw: 0 swims right, half a turn swims left, in between the nose points at you. th: nose up or down. yv, tv: how fast these change
    // v: speed along the body, ph: the stroke of the tail, eff: how hard it swims, lat: how much the body curves in a turn
    function swim(dt) {
      const wet = g.y > o.water + 24, K = g.keys, kx = (K.has('ArrowRight') || K.has('d') ? 1 : 0) - (K.has('ArrowLeft') || K.has('a') ? 1 : 0), ky = (K.has('ArrowDown') || K.has('s') ? 1 : 0) - (K.has('ArrowUp') || K.has('w') ? 1 : 0); let want = 0, ux = 0, uy = 0;
      g.idle += dt; if (g.aim && !g.held && g.idle > 2) g.aim = null; // the mouse lies still: nobody is steering
      if (kx || ky) { want = 520; const q = Math.hypot(kx, ky); ux = kx / q; uy = ky / q; } else if (g.aim) { const [tx, ty] = toPic(g.aim[0], g.aim[1]), dx = tx - g.x, dy = ty - g.y, q = Math.hypot(dx, dy); if (q > 70) { want = Math.min(560, 80 + q * 1.5); ux = dx / q; uy = dy / q; } }
      // soft edges: the closer she comes, the slower she goes that way, so she never bumps into the end of the painting
      const floor = IH + deep - 430, side0 = 430, room = (d) => clamp(d / 420, 0, 1), left = room(g.x - side0), right = room(IW - side0 - g.x), down = room(floor - g.y);
      if (want) { const sx = ux * (ux < 0 ? left : right), sy = uy * (uy > 0 ? down : 1); want *= Math.min(1, .12 + Math.hypot(sx, sy)); if (uy > 0) uy = sy; }
      if (wet) { if (want && Math.abs(ux) > .22) g.dir = Math.sign(ux); if (!want) { if (g.x < 820) g.dir = 1; else if (g.x > IW - 820) g.dir = -1; } }
      // left alone, it cruises just under the surface and makes a long, soft dive now and then
      g.rest = want ? 0 : g.rest + dt; const home = o.water + 100 + 130 * (1 - Math.cos(g.rest * .13)), off = home - g.y;
      let to = want ? Math.max(-1.5, Math.min(1.5, Math.atan2(uy, Math.abs(ux)))) : clamp(off / 420, -.38, .38) + .04 * Math.sin(g.ph * .35); if (!wet) to = Math.atan2(g.vy, Math.abs(g.vx) + 60); // at rest it drifts, it never freezes
      const face = (g.dir > 0 ? .30 : Math.PI - .30) + .10 * Math.sin(g.ph * .31), side = Math.abs(Math.cos(g.yaw)), wy = wet ? (want ? 2.8 : 1.7) : 1.6, wt = wet ? 3.7 : 5; // it shows you a little of its face, and about turn it swings its nose past you
      g.yv += (wy * wy * (face - g.yaw) - 2 * wy * g.yv) * dt; g.yaw += g.yv * dt; g.tv += (wt * wt * (to * (.45 + .55 * side) - g.th) - 2 * wt * g.tv) * dt; g.th += g.tv * dt; g.fx = Math.cos(g.yaw) * Math.cos(g.th); g.fy = Math.sin(g.th);
      if (wet) { const leap = uy < -.5 && g.y - o.water < 620 && g.y - o.water > 0, push = Math.max(44 + Math.min(80, Math.abs(off) * .14), want * (.55 + .45 * side) * (leap ? 1.35 : 1)); g.v += (push - g.v) * ease(dt, push > g.v ? 1.6 : .9); // it speeds up with strokes and slows down in a long glide
        const go = g.v * (1 + .05 * g.eff * Math.sin(2 * g.ph)), e = ease(dt, 5); g.vx += (g.fx * go - g.vx) * e; g.vy += (g.fy * go - g.vy) * e;
        const hard = want ? clamp(.42 + (push - g.v) / 420 + Math.abs(g.yv) * .10 + g.v / 2600, .35, 1) : .12; g.eff += (hard - g.eff) * ease(dt, 1.6); }
      else { g.vy += 800 * dt; g.v = Math.hypot(g.vx, g.vy); g.eff += (.3 - g.eff) * ease(dt, 3); }
      g.ph += dt * (1.3 + 2.5 * g.eff); g.bend += (clamp(g.tv / 2.4, -1, 1) - g.bend) * ease(dt, 3); g.lat += (clamp(g.yv / 2.6, -1.1, 1.1) - g.lat) * ease(dt, 4); g.roll += (-.42 * g.lat + .05 * Math.sin(g.ph * .5) - g.roll) * ease(dt, 4);
      g.x += g.vx * (g.vx < 0 ? left : right) * dt; g.y += g.vy * (wet && g.vy > 0 ? down : 1) * dt; g.x = clamp(g.x, side0, IW - side0); g.y = Math.min(g.y, floor); if (g.y < 150) { g.y = 150; g.vy = Math.max(0, g.vy); }
      const now = g.y > o.water + 24; if (now !== wet) { if (!now && g.vy < -330) { g.vy = Math.min(g.vy, -800); if (Math.abs(g.vx) < 210) g.vx = 210 * g.dir; } /* a real leap, in an arc */ R.x = g.x; R.y = o.water; R.t = 0; if (o.onsplash) o.onsplash(Math.abs(g.vy)); if (now) for (let i = 0; i < 7; i++) bubble(g.x + (Math.random() - .5) * LEN * .5, o.water + 30 + Math.random() * 90, 4 + Math.random() * 9); }
      // the splash: where its body cuts the surface, water flies up. Softer on the way out, bigger on the way in
      const R1 = Math.random, far = o.water - g.y, cut = clamp(far / (Math.abs(g.fy) < .2 ? .2 * (g.fy < 0 ? -1 : 1) : g.fy), -LEN * .36, LEN * .36), force = clamp((Math.abs(g.vy) - 170) / 480, 0, 1);
      if (Math.abs(far) < LEN * (.34 * Math.abs(g.fy) + .09) && force > 0) { const x = g.x + cut * g.fx, down = g.vy > 0, wide = LEN * (.06 + .09 * (1 - Math.abs(cut) / (LEN * .36)) + .10 * (1 - Math.abs(g.fy))); g.wet += dt * (down ? 520 : 300) * (.3 + force);
        for (; g.wet > 1; g.wet--) { const s = R1() < .5 ? -1 : 1, z = R1(), up = (down ? 170 + 470 * z * R1() + 90 * z : 120 + 330 * z * R1()) * (.5 + .6 * force); if (R1() < .13) drop(x + s * wide * (.3 + 1.1 * R1()), o.water - 14 * R1(), s * 70 * R1(), -(40 + 90 * R1()) * force, 26 + 34 * R1(), down ? .42 : .30, .8 + .6 * R1()); else drop(x + s * wide * (.5 + .8 * R1()), o.water + 2, s * (20 + 210 * R1()) * (.5 + .6 * force) + g.vx * .18, -up, 2.2 + 5.6 * R1() * R1(), .7 + .3 * R1(), 1.9); } }
      if (!now && R1() < dt * 48) { const s = (R1() - .5) * LEN * .6; drop(g.x + s * g.fx, g.y + s * g.fy + 34, g.vx * .7 + 30 * (R1() - .5), g.vy * .7, 2 + 3 * R1(), .85, 1.6); } // water runs off it in the air
      // it breathes out when its head comes up, and leaves bubbles when it swims hard
      const nod = LEN * .073 * (.32 + .68 * g.eff) * Math.sin(g.ph - .5), hx = g.x + g.fx * LEN * .27, hy = g.y + g.fy * LEN * .27 + nod - LEN * .07; blow.t += dt; if (blow.t > 4.5 && hy < o.water + 6 && hy > o.water - 120 && g.vy <= 60) Object.assign(blow, { x: hx, y: Math.min(hy, o.water) + 4, t: 0 });
      bubT -= dt; if (now && g.eff > .5 && bubT < 0) { bubT = .16 + Math.random() * .2; bubble(g.x - g.fx * LEN * .3 + (Math.random() - .5) * 40, g.y - g.fy * LEN * .3 + (Math.random() - .5) * 40, 3 + Math.random() * 6); }
      for (let i = drops.length - 1; i >= 0; i--) { const d = drops[i]; d.t += dt; if (d.r <= 14) d.vy += 980 * dt; else { d.vy *= 1 - dt * 2; d.vx *= 1 - dt * 1.5; } d.x += d.vx * dt; d.y += d.vy * dt; if (d.t > d.life || (d.r <= 14 && d.vy > 0 && d.y > o.water + 8)) drops.splice(i, 1); }
      for (const b of bub) if (b.a > 0) { b.y -= (50 + b.r * 6) * dt; b.x += Math.sin(b.y * .05 + b.r) * 14 * dt; b.a -= dt * .4; if (b.y < o.water + 8) b.a = 0; } }
    function chase(dt) { const cover = Math.max(W / IW, H / IH), z = cover * (W < 900 ? 1.12 : 1.5), e = ease(dt, 3), f = Math.exp(Math.log(cam.z) + (Math.log(z) - Math.log(cam.z)) * e), mx = W / f / 2 + 12, my = H / f / 2 + 12; cam.z = f; cam.x += (g.x + g.vx * .32 - cam.x) * e; cam.y += (g.y + g.vy * .42 - cam.y) * e; cam.x = Math.max(mx, Math.min(IW - mx, cam.x)); cam.y = Math.max(my, Math.min(IH + deep - my, cam.y)); cam.low = 0; }
    let pal = [0, 0, 0, 0, 0].map(() => [1, 1, 1]), palOn = 0, palTo = 0;
    function size() { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || (w === W && h === H)) return; W = w; H = h; base = Math.min(window.devicePixelRatio || 1, 2) * (o.ratio || 1); ratio = Math.min(base, 2600 / w); fit(); }
    function fit() { canvas.width = Math.round(W * ratio); canvas.height = Math.round(H * ratio); gl.viewport(0, 0, canvas.width, canvas.height); }
    // a view: x,y = point on the picture, z = zoom, at = where on the screen that point sits (wide, phone)
    function solve(i) { const s = o.views[i], ph = W < 900, cover = Math.max(W / IW, H / IH) * 1.02, z = cover * (ph ? s.pz || Math.max(1, s.z * .72) : s.z), at = ph ? s.pat || [.5, .27] : s.at || [.5, .5];
      let x = s.x + (.5 - at[0]) * W / z, y = s.y + (.5 - at[1]) * H / z; const mx = W / z / 2, my = H / z / 2, e = 14; x = Math.max(mx + e, Math.min(IW - mx - e, x)); y = Math.max(my + e, Math.min(ph && i ? IH - e - .07 * H / z : IH - my - e, y)); return { x, y, z, low: ph && i ? 1 : 0 }; }
    function pose(t) { t = Math.max(0, Math.min(o.views.length - 1, t)); const i = Math.min(o.views.length - 2, Math.floor(t)), e = ez(t - i), a = solve(i), b = solve(i + 1); return mix(a, b, e); }
    function mix(a, b, e) { const far = Math.hypot(a.x - b.x, a.y - b.y) / IW, lz = Math.log(a.z) + (Math.log(b.z) - Math.log(a.z)) * e, dip = 1 - Math.min(.32, far * .55) * Math.sin(Math.PI * e), min = Math.max(W / IW, H / IH) * 1.012, z = Math.max(min, Math.exp(lz) * dip); let x = a.x + (b.x - a.x) * e, y = a.y + (b.y - a.y) * e; const mx = W / z / 2 + 10, my = H / z / 2 + 10; return { x: Math.max(mx, Math.min(IW - mx, x)), y: Math.max(my, Math.min(IH - my + (a.low * (1 - e) + b.low * e) * (.43 * H / z) + Math.max(0, a.y + H / a.z / 2 - IH) * (1 - e), y)), z, low: a.low * (1 - e) + b.low * e }; }
    // looking deeper on the first page: 0 is the surface, 1 is the bottom of the deep water
    let sumsOn = 0, dive = 0, diveTo = 0, flat = cam.y; const sink = () => { flat = cam.y; cam.y += dive * (IH + deep - H / cam.z / 2 - 12 - cam.y); };
    const toPic = (x, y) => [cam.x + (x * .5) * W / cam.z, cam.y + (y * .5) * H / cam.z];
    function draw(t, dt) {
      size(); if (!W) return;
      g.mix += ((g.on ? 1 : 0) - g.mix) * (1 - Math.exp(-dt * (g.on ? 9 : 5))); if (g.mix < .003 && !g.on) g.mix = 0;
      dive = still ? diveTo : dive + (diveTo - dive) * (1 - Math.exp(-dt * 1.9)); if (Math.abs(diveTo - dive) < .0005) dive = diveTo; g.dive = dive;
      if (g.on) { for (let i = 0, q = Math.max(1, Math.ceil(dt / .02)); i < q; i++) swim(dt / q); chase(dt); }
      else if (still) { pos = target; Object.assign(cam, pose(pos)); }
      else if (k < 1) { k = Math.min(1, k + dt / dur); Object.assign(cam, mix(from, pose(target), ez(k))); if (k === 1) pos = target; }
      else if (Math.abs(target - pos) > 1.4) { from = { ...cam, y: flat }; k = 0; dur = 2.6; }
      else { pos += (target - pos) * (1 - Math.exp(-dt * 5.5)); Object.assign(cam, pose(pos)); }
      if (!g.on) sink();
      sumsOn += ((g.on || target === 0 ? 1 : 0) - sumsOn) * (still ? 1 : 1 - Math.exp(-dt * 3)); // equations only on the first page and in the swim
      const q = 1 - Math.exp(-dt * 4); m.sx += (m.x - m.sx) * q; m.sy += (m.y - m.sy) * q; m.h += (m.on - m.h) * q; R.t += dt; palOn += (palTo - palOn) * (1 - Math.exp(-dt * 2.6));
      if (o.onmove) o.onmove(cam, W, H, pos, t, g);
      if (!ready) return;
      const [px, py] = toPic(m.sx, m.sy); gl.uniform2f(U('uV'), W, H); gl.uniform2f(U('uC'), cam.x, cam.y); gl.uniform1f(U('uZ'), cam.z); gl.uniform1f(U('uT'), t); gl.uniform2f(U('uP'), still || g.on ? 0 : m.sx * 26, still || g.on ? 0 : m.sy * 16); gl.uniform2f(U('uM'), px, py); gl.uniform1f(U('uHover'), still ? 0 : m.h); gl.uniform2f(U('uR'), R.x, R.y); gl.uniform1f(U('uRt'), R.t); gl.uniform1f(U('uPal'), palOn); gl.uniform1f(U('uSv'), sumsOn); gl.uniform1f(U('uG'), g.mix); gl.uniform2f(U('uWP'), g.x, g.y); gl.uniform3f(U('uBl'), blow.x, blow.y, blow.t); gl.uniform4fv(U('uBu[0]'), bub.flatMap((b) => [b.x, b.y, b.r, Math.max(0, b.a)])); gl.uniform3fv(U('uC0[0]'), pal.flat());
      gl.drawArrays(gl.TRIANGLES, 0, 3); whale(t); spray(t);
    }
    function loop(n) { if (dead) return; raf = requestAnimationFrame(loop); const raw = (n - last) / 1000; last = n; const dt = Math.max(0, Math.min(raw, .2)); clock += Math.min(dt, .05); slow = slow * .95 + (raw > .026 && raw < .5 ? .05 : 0); if (slow > .6 && ratio > .7) { ratio = Math.max(.65, ratio * .82); fit(); slow = 0; } draw(clock, dt); } // draw last: changing the size clears the canvas
    const api = {
      loaded, to(x) { target = x; if (still) draw(clock, 0); }, start() { cancelAnimationFrame(raf); last = performance.now(); if (still && !g.on) draw(clock, 0); else raf = requestAnimationFrame(loop); }, stop() { cancelAnimationFrame(raf); }, still(v) { still = v; api.start(); },
      move(x, y) { m.x = x; m.y = y; m.on = 1; }, leave() { m.on = 0; m.x = m.y = 0; }, tap(x, y) { const p = toPic(x, y); R.x = p[0]; R.y = p[1]; R.t = 0; },
      deep(v) { diveTo = v; if (still) draw(clock, 0); },
      play(on) { if (on === g.on) return; dive = diveTo = 0; if (on) { Object.assign(g, { on: true, x: (bx0 + bx1) / 2, y: (by0 + by1) / 2, vx: 0, vy: 0, yaw: WB.face > 0 ? 0 : Math.PI, yv: 0, th: WB.pitch, tv: 0, dir: WB.face, v: 40, roll: 0, ph: 0, eff: 0, bend: 0, lat: 0, aim: null, rest: 0 }); g.keys.clear(); drops.length = 0; g.wet = 0; blow.t = 3; bub.forEach((b) => { b.a = 0; }); R.x = g.x; R.y = o.water; R.t = 0; } else { g.on = false; g.mix = still ? 0 : g.mix; from = { ...cam }; k = 0; dur = 2.4; pos = target; } api.start(); },
      aim(x, y, held) { g.aim = x == null ? null : [x, y]; g.held = !!held; g.idle = 0; }, key(k1, down) { if (down) { g.keys.add(k1); g.aim = null; } else g.keys.delete(k1); }, screen(x, y) { return [(x - cam.x) * cam.z + W / 2, (y - cam.y) * cam.z + H / 2]; }, state: g,
      palette(c) { if (c) { pal = [0, 1, 2, 3, 4].map((i) => rgb(c[i % c.length])); palTo = 1; } else palTo = 0; if (still) { palOn = palTo; draw(clock, 0); } },
      resize() { W = 0; draw(clock, 0); }, destroy() { dead = true; cancelAnimationFrame(raf); },
    };
    return api;
  }
  // things that stay pinned to the picture
  function pins(els, cam, W, H, pos) { const on = Math.max(0, 1 - Math.abs(pos) * 3); for (const e of els) { e.style.transform = `translate(${((+e.dataset.x - cam.x) * cam.z + W / 2).toFixed(1)}px,${((+e.dataset.y - cam.y) * cam.z + H / 2).toFixed(1)}px)`; e.style.opacity = on; e.style.visibility = on > .02 ? 'visible' : 'hidden'; } }
  // sound of the sea, made in the browser
  function sea() { const C = window.AudioContext || window.webkitAudioContext, x = new C(), len = x.sampleRate * 4, b = x.createBuffer(1, len, x.sampleRate), d = b.getChannelData(0); let l = 0; for (let i = 0; i < len; i++) { l = (l + .02 * (Math.random() * 2 - 1)) / 1.02; d[i] = l * 3.2; } const out = x.createGain(); out.gain.value = 0; out.connect(x.destination);
    for (const [f, sp, g] of [[420, .09, .5], [900, .13, .22]]) { const s = x.createBufferSource(); s.buffer = b; s.loop = true; s.playbackRate.value = .8 + sp; const lp = x.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = f; const v = x.createGain(); v.gain.value = g * .6; const w = x.createOscillator(), wg = x.createGain(); w.frequency.value = sp; wg.gain.value = g * .4; w.connect(wg); wg.connect(v.gain); s.connect(lp); lp.connect(v); v.connect(out); s.start(); w.start(); }
    return { set(on) { x.resume(); out.gain.cancelScheduledValues(x.currentTime); out.gain.linearRampToValueAtTime(on ? .55 : 0, x.currentTime + (on ? 1.6 : .4)); }, close() { x.close(); } }; }
  // small sounds, all made in the browser
  function noises() { const C = window.AudioContext || window.webkitAudioContext, x = new C(), out = x.createGain(); out.connect(x.destination); const pan = x.createStereoPanner ? x.createStereoPanner() : x.createGain(); pan.connect(out);
    const bz = x.createGain(); bz.gain.value = 0; bz.connect(pan); const bp = x.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1150; bp.Q.value = .6; bp.connect(bz); const A = x.createOscillator(), B = x.createOscillator(), ga = x.createGain(), gb = x.createGain(); A.type = 'sawtooth'; B.type = 'triangle'; ga.gain.value = .5; gb.gain.value = .35; A.connect(ga); B.connect(gb); ga.connect(bp); gb.connect(bp); const v = x.createOscillator(), vg = x.createGain(); v.frequency.value = 9; vg.gain.value = 9; v.connect(vg); vg.connect(A.frequency); vg.connect(B.frequency); A.frequency.value = 470; B.frequency.value = 940; A.start(); B.start(); v.start();
    return { wake() { x.resume(); }, buzz(vol, p, f) { const n = x.currentTime; bz.gain.setTargetAtTime(vol, n, .08); A.frequency.setTargetAtTime(f, n, .07); B.frequency.setTargetAtTime(f * 2, n, .07); if (pan.pan) pan.pan.setTargetAtTime(Math.max(-1, Math.min(1, p)), n, .06); },
      splash(p) { const n = x.currentTime, d = .9, b = x.createBuffer(1, x.sampleRate * d, x.sampleRate), q = b.getChannelData(0); for (let i = 0; i < q.length; i++) q[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / q.length, 2.6); const s = x.createBufferSource(); s.buffer = b; const lp = x.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(2600, n); lp.frequency.exponentialRampToValueAtTime(320, n + d); const g = x.createGain(); g.gain.value = .10 + .16 * Math.min(1, p / 600); s.connect(lp); lp.connect(g); g.connect(out); s.start(); },
      chime(i) { const n = x.currentTime, f = [392, 440, 523.25, 587.33, 659.25, 783.99, 880][i % 7]; for (const [m, a] of [[1, .13], [2.01, .035]]) { const s = x.createOscillator(), g = x.createGain(); s.frequency.value = f * m; g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(a, n + .03); g.gain.exponentialRampToValueAtTime(.0008, n + 1.9); s.connect(g); g.connect(out); s.start(n); s.stop(n + 2); } }, close() { x.close(); }, stop() { x.suspend(); } }; }
  // one site: scrolling, menu, buttons, pins, sound. Reads data- attributes from the page
  function site(root, cfg) {
    const $ = (q) => [...root.querySelectorAll(q)], $1 = (q) => root.querySelector(q), off = [], on = (t, e, f, op) => { t.addEventListener(e, f, op); off.push(() => t.removeEventListener(e, f, op)); };
    const cv = $1('canvas'), sc = $1('[data-scroll]'), menu = $1('[data-menu]'), secs = [...sc.querySelectorAll('section')], pinsE = $('[data-x]'), mark = $1('[data-mark]'), blip = $1('[data-blip]'), calm = matchMedia('(prefers-reduced-motion: reduce)'), seen = new Set([0]);
    let art = null, now = -1, picked = -1, snd = null, sndOn = false;
    const lamps = $('[data-lx]'), layer = $1('[data-play]'), note = $1('[data-note]'), noteText = $1('[data-note-text]'), noteGo = $1('[data-note-go]'), hint = $1('[data-hint]'), moz = $1('[data-moz]'), bite = $1('[data-bite]'), found = new Set(); let fx = null, loudTill = 0, mouse = null, hintT = 0;
    const sounds = () => { if (!fx) { try { fx = noises(); } catch (e) { return null; } } fx.wake(); return fx; };
    const say = (text, i) => { noteText.textContent = text; note.hidden = false; noteGo.hidden = i == null; if (i != null) { noteGo.dataset.goto = i; noteGo.textContent = 'Open ' + secs[i].dataset.name; } };
    function swimUI(cam, W, H, g) { const nose = (cfg.whale.box[2] - cfg.whale.box[0]) * .36, hx = g.x + nose * g.fx, hy = g.y + nose * g.fy;
      lamps.forEach((e, i) => { const x = +e.dataset.lx, y = +e.dataset.ly; e.style.transform = `translate(${((x - cam.x) * cam.z + W / 2).toFixed(1)}px,${((y - cam.y) * cam.z + H / 2).toFixed(1)}px)`; if (g.on && !found.has(i) && (Math.hypot(x - hx, y - hy) < 105 || Math.hypot(x - g.x, y - g.y) < 90)) { found.add(i); e.classList.add('got'); $('[data-found]').forEach((f) => { f.textContent = found.size; }); if (sndOn) sounds().chime(found.size - 1); say(e.dataset.say, +e.dataset.i); if (found.size === lamps.length) { art.palette(cfg.party); setTimeout(() => { if (art.state.on) say('You found every light. The sea is yours now.', null); }, 5200); } } }); }
    function fly(cam, W, H, t, playing) { if (!moz) return; const ph = W < 900, still = calm.matches, x = +(ph ? moz.dataset.px : moz.dataset.mx) + (still ? 0 : 5 * Math.sin(t * .7)), y = +(ph ? moz.dataset.py : moz.dataset.my) + (still ? 0 : 4 * Math.cos(t * .9)), sx = (x - cam.x) * cam.z + W / 2, sy = (y - cam.y) * cam.z + H / 2, seen = !playing && sx > 20 && sx < W - 20 && sy > 70 && sy < H - 20 && !(now > 0); moz.style.transform = `translate(${sx.toFixed(1)}px,${sy.toFixed(1)}px)`; moz.style.visibility = seen ? 'visible' : 'hidden';
      if (fx) { const loud = performance.now() < loudTill, d = mouse && seen ? Math.hypot(mouse[0] - sx, mouse[1] - sy) : 9e9, vol = loud ? .10 : sndOn ? .07 * Math.exp(-d * d / 26000) : 0; fx.buzz(vol, sx / W * 2 - 1, 470 + 26 * Math.sin(t * 2.1) + 18 * Math.sin(t * 5.3)); } }
    function play(on) { if (!art || !layer) return; root.dataset.play = on ? 1 : 0; layer.hidden = !on; deeper(0); if (on) { found.clear(); lamps.forEach((e) => e.classList.remove('got')); $('[data-found]').forEach((f) => { f.textContent = 0; }); note.hidden = true; if (bite) bite.hidden = true; hint.hidden = false; clearTimeout(hintT); hintT = setTimeout(() => { hint.hidden = true; }, 9000); if (menu) menu.open = false; art.play(true); if (sndOn) sounds().splash(500); layer.focus({ preventScroll: true }); } else { art.play(false); if (!$1('[data-pal][aria-pressed=true]')) art.palette(null); sc.focus({ preventScroll: true }); } }
    const onmove = (cam, W, H, pos, t, g) => { swimUI(cam, W, H, g); fly(cam, W, H, t, g.on); pins(pinsE, cam, W, H, pos); if (mark) mark.style.top = (g.dive * 100).toFixed(2) + '%'; if (blip) { blip.style.left = (cam.x / cfg.size[0] * 100).toFixed(1) + '%'; blip.style.top = (cam.y / cfg.size[1] * 100).toFixed(1) + '%'; } };
    try { art = create(cv, { ...cfg, still: calm.matches, onmove, onsplash: (v) => { if (sndOn) sounds().splash(v); } }); art.loaded.catch(() => {}); art.start(); } catch (e) { cv.style.display = 'none'; }
    // one page at a time: a tab shows its section, and Back (ours or the browser's) returns to the last one
    let cur = 0, part = '', depth = (history.state && history.state.n) || 0;
    // a row of tabs shows one part of a page
    const tab = (tb) => { const same = (e, k) => e.dataset[k] === tb.dataset.tab; $('[data-tab]').filter((e) => same(e, 'tab')).forEach((e) => e.setAttribute('aria-pressed', String(e === tb))); $('[data-part]').filter((e) => same(e, 'part')).forEach((e) => { e.hidden = e.dataset.n !== tb.dataset.n; }); sc.scrollTop = 0; films(); };
    // "moved" keeps links to pages that now live inside another page
    const title = document.title, fromHash = () => { let [id, p] = location.hash.slice(1).split('/'); const to = (cfg.moved || {})[id]; if (to) { id = to[0]; const t = to[1] && $1(`[data-tab="${id}"][data-n="${to[1]}"]`); if (t) tab(t); } const i = Math.max(0, secs.findIndex((s) => s.id === id)); return [i, p && [...secs[i].querySelectorAll('[data-sub]')].some((e) => e.dataset.sub === p) ? p : '']; };
    function show(i, p = '') { cur = i; part = p; secs.forEach((s, k) => { s.hidden = k !== i; }); secs[i].querySelectorAll('[data-sub]').forEach((e) => { e.hidden = e.dataset.sub !== p; }); sc.scrollTop = 0; if (!calm.matches && sc.animate) sc.animate([{ opacity: 0 }, { opacity: 0, offset: p ? .1 : .4 }, { opacity: 1 }], { duration: p ? 500 : 1100, easing: 'ease-out' }); if (cfg.links) document.title = i ? secs[i].dataset.name + ', Loukas Theodosiou' : title; sc.focus({ preventScroll: true }); follow(); rows(); films(); }
    // films play only while they are on the page, and never for people who asked for less motion
    const films = () => $('[data-film]').forEach((v) => { if (v.offsetParent && !calm.matches) v.play().catch(() => {}); else v.pause(); });
    const go = (i, p = '') => { if (art && art.state.on) play(false); i = Math.max(0, Math.min(secs.length - 1, i)); if (menu) menu.open = false; if (i === cur && p === part) return; if (cfg.links) history.pushState({ n: ++depth }, '', i ? '#' + secs[i].id + (p ? '/' + p : '') : location.pathname); show(i, p); };
    const back = () => { if (cfg.links && depth > 0) history.back(); else go(part ? cur : 0); };
    if (cfg.links) on(window, 'popstate', (e) => { depth = (e.state && e.state.n) || 0; if (art && art.state.on) play(false); if (menu) menu.open = false; show(...fromHash()); });
    // rows of cards that slide sideways, with a line that shows how far along you are
    function rows() { $('[data-row]').forEach((r) => { if (!r.clientWidth) return; const box = r.parentElement.querySelector('[data-slider]'), all = r.scrollWidth, w = r.clientWidth, more = all > w + 4; box.hidden = !more; if (!more) return; const bar = box.querySelector('i'); bar.style.width = w / all * 100 + '%'; bar.style.left = r.scrollLeft / all * 100 + '%'; const [l, n] = box.querySelectorAll('button'); l.disabled = r.scrollLeft < 4; n.disabled = r.scrollLeft > all - w - 4; }); }
    $('[data-row]').forEach((r) => { on(r, 'scroll', rows, { passive: true }); on(r, 'wheel', (e) => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && r.scrollWidth > r.clientWidth + 4) { e.preventDefault(); r.scrollLeft += e.deltaY; } }, { passive: false }); });
    const deeper = (v) => { $('[data-deep]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.deep === v))); root.dataset.deep = v; if (art) art.deep(v); };
    function follow() { const x = cur, at = cur; if (art) art.to(x); if (at === now) return; now = at; deeper(0); if (bite) bite.hidden = true; seen.add(at); root.dataset.at = at; $('[data-cur]').forEach((e) => e.setAttribute('aria-current', String(+e.dataset.cur === at || +e.dataset.also === at))); $('[data-title]').forEach((e) => { e.textContent = secs[at].dataset.name; }); $('[data-level]').forEach((e) => { e.textContent = at + 1; }); $('[data-hp]').forEach((e) => { e.style.opacity = +e.dataset.hp <= Math.ceil(seen.size / secs.length * $('[data-hp]').length) ? 1 : .22; }); }
    const ro = new ResizeObserver(() => { if (art) art.resize(); follow(); rows(); }); ro.observe(root); off.push(() => ro.disconnect());
    on(root, 'click', (e) => { const q = (s) => e.target.closest(s), g = q('[data-go]'), dp = q('[data-deep]'), pk = q('[data-pick]'), pl = q('[data-pal],[data-reset]'), so = q('[data-sound]');
      if (q('[data-swim]')) { play(true); return; } if (q('[data-back]')) { back(); return; } const op = q('[data-open]'), sl = q('[data-slide]'); if (op) { e.preventDefault(); go(cur, op.dataset.open); return; } if (sl) { const r = sl.closest('[data-slider]').parentElement.querySelector('[data-row]'); r.scrollBy({ left: +sl.dataset.slide * r.clientWidth * .75, behavior: calm.matches ? 'auto' : 'smooth' }); return; } const tb = q('[data-tab]'); if (tb) { tab(tb); return; } if (q('[data-stop]')) { play(false); return; } if (q('[data-note-go]')) { go(+noteGo.dataset.goto); return; }
      if (q('[data-moz]')) { const s = sounds(); if (s) loudTill = performance.now() + 3600; if (bite) bite.hidden = false; return; } if (q('[data-bite-close]')) { bite.hidden = true; return; }
      if (g) { e.preventDefault(); go(+g.dataset.go); } else if (menu && !q('[data-menu]')) menu.open = false;
      if (dp) deeper(+dp.dataset.deep);
      if (pk) { picked = picked === +pk.dataset.pick ? -1 : +pk.dataset.pick; $('[data-pick]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.pick === picked))); $('[data-told]').forEach((p) => { p.hidden = +p.dataset.told !== picked; }); }
      if (pl) { $('[data-pal]').forEach((b) => b.setAttribute('aria-pressed', String(b === pl))); if (art) art.palette(pl.dataset.pal ? JSON.parse(pl.dataset.pal) : null); }
      if (so) { if (!snd) snd = sea(); sndOn = !sndOn; snd.set(sndOn); sounds(); $('[data-sound]').forEach((b) => b.setAttribute('aria-pressed', String(sndOn))); } }, true);
    const KEYS = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd'];
    on(root, 'keyup', (e) => { if (art) art.key(e.key, false); });
    // the address is put together only when someone asks for it, so simple bots do not find it in the page
    $('[data-copy]').forEach((b) => on(b, 'click', async () => { const mail = b.dataset.copy + '@' + b.dataset.host, card = b.closest('[data-card]'), said = card.querySelector('.said');
      card.querySelector('.mailme').textContent = mail; try { await navigator.clipboard.writeText(mail); b.textContent = 'Copied'; said.textContent = 'Now paste it into a new email. I look forward to reading you.'; setTimeout(() => { b.textContent = 'Copy my email'; }, 4000); } catch (err) { said.textContent = 'Your browser did not let me copy it. Here is the address, so you can select it.'; } }));
    on(root, 'keydown', (e) => { if (art && art.state.on) { if (e.key === 'Escape') { play(false); return; } if (KEYS.includes(e.key)) { e.preventDefault(); art.key(e.key, true); } return; }
      if (e.key === ' ' && now === 0 && cfg.space && !e.target.closest('a,button,summary')) { e.preventDefault(); play(true); return; } if (e.key === 'Escape' && bite && !bite.hidden) { bite.hidden = true; moz.firstElementChild.focus(); return; } if (e.key === 'Escape' && menu && menu.open) { menu.open = false; menu.firstElementChild.focus(); } });
    if (art) { const xy = (e) => { const r = root.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 2 - 1, (e.clientY - r.top) / r.height * 2 - 1]; }; let from = null; const aim = (e) => { if (art.state.on) { if (e.type === 'pointerdown' && e.target.closest('button,.bar')) return;
      if (e.type === 'pointermove' && e.pointerType !== 'touch' && from && Math.hypot(e.clientX - from[0], e.clientY - from[1]) < 10) return; from = [e.clientX, e.clientY]; // a hand that trembles is not steering
      art.aim(...xy(e), e.pointerType === 'touch'); } }; on(root, 'pointermove', (e) => { const r = root.getBoundingClientRect(); mouse = [e.clientX - r.left, e.clientY - r.top]; art.move(...xy(e)); aim(e); }); let liftT = 0; on(root, 'pointerdown', (e) => { clearTimeout(liftT); aim(e); }); if (layer) on(layer, 'pointerup', (e) => { if (e.pointerType === 'touch') { clearTimeout(liftT); liftT = setTimeout(() => art.aim(null), 1400); } }); on(root, 'pointerleave', () => art.leave()); on(window, 'blur', () => { art.state.keys.clear(); art.aim(null); }); root.whale = art.state; // let go of everything when the window changes; the tests read root.whale
      on(root, 'pointerdown', (e) => { if (!e.target.closest('a,button,summary,[data-card]')) art.tap(...xy(e)); }); on(calm, 'change', () => { art.still(calm.matches); films(); }); on(document, 'visibilitychange', () => { if (document.hidden) { art.stop(); if (fx) fx.stop(); if (snd) snd.set(false); } else { art.start(); if (sndOn) { sounds(); snd.set(true); } } }); }
    if (cfg.links) { show(...fromHash()); }
    if (!cfg.links) show(0); return { go, art, destroy() { off.forEach((f) => f()); if (art) art.destroy(); if (snd) snd.close(); if (fx) fx.close(); clearTimeout(hintT); } };
  }
  window.LivingPainting = { site, create, pins, sea };
})();
