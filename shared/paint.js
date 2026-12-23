// Living painting: moves a still picture with WebGL, and flies a camera over it. No libraries.
(function () {
  const FS = `precision highp float; varying vec2 v; uniform sampler2D uI,uA,uB; uniform vec2 uS,uV,uC,uP; uniform float uZ,uT,uW,uDark,uHover,uRt,uMix,uPal; uniform vec2 uM,uR; uniform vec3 uC0[5]; uniform sampler2D uPl,uSp; uniform float uG,uWF,uWS,uFx,uWH,uWN,uDeep; uniform vec2 uWK; uniform sampler2D uBd; uniform vec3 uBl; uniform vec4 uBu[10]; uniform vec4 uPB; uniform vec2 uWP,uWA,uWB;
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
      dc+=step(.35,hc)*ln*(strand*mix(vec3(.10,.55,.55),vec3(.75,.42,.18),step(.75,hc))+rung*vec3(.10,.32,.34))*.55; }
    c=mix(c,dc,smoothstep(uS.y-60.-170.*uG,uS.y+10.,px.y));
    if(uG>.001){ // the whale you steer: f points along its body, n across it
      vec2 w=px-uWP,f=uWA,n0=vec2(-f.y,f.x); float L=uWB.x,s0=dot(w,f),q=s0/(.5*L),v0=dot(w,n0); float S1=s0,y1=0.,d1=0.;
      for(int i=0;i<4;i++){ float sc=min(S1,.2*L),tk=.5-sc/L,am=(.105+.040*tk*tk)*(.26+.74*uWS),wv=uWH-tk*3.3; // one slow wave rolls through the whole body: the head is stiff and leads, the back arches, the tail follows
        d1=am*3.3*cos(wv)-.08*tk*(.26+.74*uWS)*sin(wv); y1=L*am*sin(wv)+d1*(S1-sc); float qb=2.*S1/L; y1+=uWN*qb*qb*L*.13; d1+=uWN*qb*.52; float tr=clamp(.62-S1/L,0.,1.2),st=uWF*(.10+.90*uWS)*.20; y1+=st*L*tr*tr; d1-=st*2.*tr; S1=clamp(s0+(v0-y1)*d1,-L,L); } // the painted tail is raised: relax it, so the back can arch too
      v0=(v0-y1)*sqrt(1.+d1*d1); s0=S1; q=s0/(.5*L); float tl=clamp(.5-.5*q,0.,1.15); f=normalize(f+n0*d1); n0=vec2(-f.y,f.x);
      v0-=max(0.,tl-.80)*L*(.08+.40*uWS)*sin(uWH-4.1);   // the flukes hinge at the end of the tail
      float th=max(.6,abs(uWF)),side=smoothstep(-.22,.22,uWF),bd=0.,hi=0.,up=0.,belly=0.; vec3 sp=vec3(0.); vec2 F=vec2(uFx*uWK.x,uWK.y),B=vec2(-uFx*uWK.y,uWK.x);
      for(int i=0;i<2;i++){ float sg=i==0?1.:-1.,wt=i==0?side:1.-side; if(wt<.004) continue; float vv=v0*sg/th,s1=s0; float fin=smoothstep(.09,.24,vv/L)*smoothstep(.42,.12,abs(q)); s1+=fin*L*(.030*uWS+.035*sin(uWH*.5+.8)); vv-=fin*L*.022*sin(uWH*.5);   // the fins trail and scull
        vec2 sq=(s1*F+vv*B)/uWB+.5,se=min(sq,1.-sq); float ok=wt*smoothstep(0.,.02,min(se.x,se.y)); if(ok<=0.) continue; sp+=ok*texture2D(uSp,sq).rgb;
        vec2 b0=texture2D(uBd,sq).rg,ex=vec2(L*.008/uWB.x,0.),ey=vec2(0.,L*.008/uWB.y); vec2 gr=vec2(texture2D(uBd,sq+ex).g-texture2D(uBd,sq-ex).g,texture2D(uBd,sq+ey).g-texture2D(uBd,sq-ey).g);
        bd+=ok*b0.r; hi+=ok*b0.g; up+=ok*(f.y*dot(gr,F)+n0.y*dot(gr,B)*sg); belly+=ok*smoothstep(-.02,.13,vv/L); }
      if(bd>.004){ // skin: round, lit from above, pale below, with light from the waves running over its back
        float lt=clamp(.40+2.3*up+.16*hi,0.,1.),sk=n(vec2(s0,v0)*.045)*.6+n(vec2(s0,v0)*.13)*.4; vec3 skin=mix(vec3(.018,.060,.095),vec3(.20,.44,.52),lt*lt)*(.78+.42*sk); skin=mix(skin,mix(vec3(.07,.15,.19),vec3(.52,.70,.72),lt),belly*.42);
        float ca=1.-abs(2.*n(px*.024+vec2(t*.5,-t*.3))-1.),cb=1.-abs(2.*n(px*.031-vec2(t*.4,t*.25)+9.)-1.); skin+=vec3(.30,.50,.50)*pow(ca*cb,5.)*smoothstep(.38,.8,lt)*un*exp(-max(0.,px.y-uW)*.0022);
        skin+=vec3(.05,.24,.26)*pow(1.-hi,2.)*.55; skin*=mix(mix(1.30,1.,uDark),.62,dk); c=mix(c,skin,min(1.,bd)*.93*uG); }
      float sl=dot(sp,vec3(.3,.59,.11)); if(sl>.002){ float f2=n(vec2(s0,v0)*.0075+vec2(t*.12,0.)); float k2=clamp(f2*6.2-.6,0.,4.99); vec3 p2=k2<1.?uC0[0]:k2<2.?uC0[1]:k2<3.?uC0[2]:k2<4.?uC0[3]:uC0[4];
        sp=mix(sp,p2*sl*2.1,uPal); sp*=1.+.55*dk; sp*=1.25+.7*pow(.5+.5*sin(s0*.021-t*2.6+f2*5.),6.); float air=(1.-un)*(1.-uDark); c=mix(c,vec3(.10,.42,.47),smoothstep(.02,.3,sl)*.92*air*uG*(1.-bd)); c+=sp*uG*mix(1.-air*.8,.78,min(1.,bd)); }
      c+=uG*un*vec3(.03,.10,.11)*exp(-dot(w,w)/(L*L*.16))*(.35+.65*dk);
      for(int i=0;i<10;i++){ vec4 q4=uBu[i]; if(q4.w<=0.) continue; float dd=length(px-q4.xy); c+=uG*un*q4.w*vec3(.55,.85,.88)*(.16*smoothstep(q4.z,q4.z-1.5,dd)+.5*smoothstep(1.8,.3,abs(dd-q4.z+1.))); } // bubbles
      if(uBl.z<2.6){ vec2 m2=px-uBl.xy; float ag=uBl.z,uy=-m2.y-ag*ag*6.,hh=210.*(1.-exp(-ag*3.4)),wd=9.+max(uy,0.)*.27+ag*20.; float mist=exp(-m2.x*m2.x/(wd*wd))*smoothstep(-4.,16.,uy)*smoothstep(hh,hh*.35,uy)*(.35+1.*n(m2*.055+vec2(ag,ag*4.)))*exp(-ag*1.35); c=mix(c,mix(vec3(1.),vec3(.72,.86,.90),uDark),clamp(mist*.95*uG,0.,.85)); } }
    gl_FragColor=vec4(c,1.); }`;
  const VS = 'attribute vec2 p; varying vec2 v; void main(){ v=p*.5+.5; gl_Position=vec4(p,0.,1.); }';
  const ez = (t) => t * t * t * (t * (t * 6 - 15) + 10);
  const rgb = (x) => [1, 3, 5].map((i) => parseInt(x.slice(i, i + 2), 16) / 255);

  function create(canvas, o) {
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, preserveDrawingBuffer: !!o.keep, powerPreference: 'high-performance' });
    if (!gl) throw new Error('no webgl');
    const sh = (ty, s) => { const k = gl.createShader(ty); gl.shaderSource(k, s); gl.compileShader(k); if (!gl.getShaderParameter(k, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(k)); return k; };
    const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'p'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'p'), 2, gl.FLOAT, false, 0, 0);
    const loc = {}, U = (n) => loc[n] || (loc[n] = gl.getUniformLocation(pr, n));
    const [IW, IH] = o.size, deep = o.deep || 1200; let ready = false, dead = false, still = !!o.still;
    const tex = (i, img) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); };
    const max = gl.getParameter(gl.MAX_TEXTURE_SIZE);
    const load = (u) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = u; });
    const loaded = Promise.all(o.images.map(load)).then((im) => { if (dead) return; im.forEach((x, i) => { if (!x) return; if (x.width > max) { const k = document.createElement('canvas'); k.width = max; k.height = Math.round(x.height * max / x.width); k.getContext('2d').drawImage(x, 0, 0, k.width, k.height); x = k; } tex(i, x); }); ready = true; canvas.style.opacity = 1; draw(clock, 0); });
    canvas.style.opacity = 0;
    ['uI', 'uA', 'uB', 'uPl', 'uSp', 'uBd'].forEach((n, i) => gl.uniform1i(U(n), i)); gl.uniform2f(U('uS'), IW, IH); gl.uniform1f(U('uW'), o.water); gl.uniform1f(U('uDark'), o.dark ? 1 : 0);
    let W = 0, H = 0, ratio = 1, base = 1, clock = 8, target = 0, pos = 0, from = null, k = 1, dur = 3, last = 0, raf = 0, slow = 0;
    const cam = { x: IW / 2, y: IH / 2, z: 1, low: 0 }, m = { x: 0, y: 0, sx: 0, sy: 0, on: 0, h: 0 }, R = { x: -999, y: -999, t: 9 };
    const WB = o.whale || { box: [0, 0, 10, 10], face: 1, pitch: 0 }, [bx0, by0, bx1, by1] = WB.box;
    gl.uniform4f(U('uPB'), bx0 - 60, by0 - 60, bx1 - bx0 + 120, by1 - by0 + 120); gl.uniform2f(U('uWB'), bx1 - bx0, by1 - by0); gl.uniform1f(U('uFx'), WB.face); gl.uniform1f(U('uDeep'), deep); gl.uniform2f(U('uWK'), Math.cos(WB.pitch), Math.sin(WB.pitch));
    const g = { on: false, mix: 0, x: 0, y: 0, vx: 0, vy: 0, a: 0, om: 0, v: 0, roll: 1, up: 1, ph: 0, eff: 0, bend: 0, keys: new Set(), aim: null };
    const bub = Array.from({ length: 10 }, () => ({ x: 0, y: 0, r: 0, a: 0 })), blow = { x: 0, y: 0, t: 9 }, LEN = bx1 - bx0; let nextB = 0, bubT = 0;
    const bubble = (x, y, r) => { Object.assign(bub[nextB], { x, y, r, a: 1 }); nextB = (nextB + 1) % bub.length; };
    const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a)), ease = (dt, k) => 1 - Math.exp(-dt * k), clamp = (x, a, b) => Math.max(a, Math.min(b, x));
    // a: where the nose points, v: speed along the body, ph: the stroke of the tail, eff: how hard it swims, roll: 1 or -1 is the side we see
    function swim(dt) {
      const wet = g.y > o.water + 24, K = g.keys, kx = (K.has('ArrowRight') || K.has('d') ? 1 : 0) - (K.has('ArrowLeft') || K.has('a') ? 1 : 0), ky = (K.has('ArrowDown') || K.has('s') ? 1 : 0) - (K.has('ArrowUp') || K.has('w') ? 1 : 0); let want = 0, to = Math.cos(g.a) < 0 ? Math.PI : 0;
      if (kx || ky) { want = 640; to = Math.atan2(ky, kx); } else if (g.aim) { const [tx, ty] = toPic(g.aim[0], g.aim[1]), dx = tx - g.x, dy = ty - g.y, q = Math.hypot(dx, dy); if (q > 70) { want = Math.min(700, 90 + q * 1.9); to = Math.atan2(dy, dx); } }
      if (!want && wet) { if (g.x < 420) to = 0; else if (g.x > IW - 420) to = Math.PI; to += .12 * Math.sin(g.ph * .35) * (Math.cos(to) < 0 ? -1 : 1); } // at rest it drifts, it never freezes
      let off = wrap(to - g.a); if (Math.abs(off) > 2.7) off = Math.abs(off) * (Math.abs(g.om) > .5 ? Math.sign(g.om) : (g.y < o.water + 260 ? 1 : -1) * (Math.cos(g.a) < 0 ? -1 : 1)); // about turn: dive under near the surface, else loop up
      if (wet) { g.om += (clamp(off * 3.6, -1, 1) * (want ? 3.1 : .9) - g.om) * ease(dt, 6.5); if (Math.abs(off) < .3 && want) g.om *= 1 - ease(dt, 3);
        const push = Math.max(48, want * (.45 + .55 * Math.max(0, Math.cos(off)))); g.v += (push - g.v) * ease(dt, push > g.v ? 2.1 : .8); // it speeds up with strokes and slows down in a long glide
        const go = g.v * (1 + .09 * g.eff * Math.sin(2 * g.ph)), e = ease(dt, 7); g.vx += (Math.cos(g.a) * go - g.vx) * e; g.vy += (Math.sin(g.a) * go - g.vy) * e;
        const hard = want ? clamp(.42 + (push - g.v) / 420 + Math.abs(g.om) * .08 + g.v / 2600, .35, 1) : .12; g.eff += (hard - g.eff) * ease(dt, 2.6); }
      else { g.vy += 980 * dt; g.om = clamp(wrap(Math.atan2(g.vy, g.vx) - g.a) * 3, -2.6, 2.6); g.v = Math.hypot(g.vx, g.vy); g.eff += (.3 - g.eff) * ease(dt, 3); }
      g.a = wrap(g.a + g.om * dt); g.ph += dt * (1.3 + 2.5 * g.eff); g.bend += (clamp(g.om / 2.6, -1, 1) - g.bend) * ease(dt, 5);
      const cs = Math.cos(g.a); if (g.up * cs < -.12) g.up = -g.up; g.roll += (g.up - g.roll) * ease(dt, 5.5);
      g.x += g.vx * dt; g.y += g.vy * dt; if (g.x < 170) { g.x = 170; g.vx = Math.max(0, g.vx); } if (g.x > IW - 170) { g.x = IW - 170; g.vx = Math.min(0, g.vx); } const floor = IH + deep - 430; if (g.y > floor) { g.y = floor; g.vy = Math.min(0, g.vy); } if (g.y < 150) { g.y = 150; g.vy = Math.max(0, g.vy); }
      const now = g.y > o.water + 24; if (now !== wet) { R.x = g.x; R.y = o.water; R.t = 0; if (o.onsplash) o.onsplash(Math.abs(g.vy)); if (now) for (let i = 0; i < 7; i++) bubble(g.x + (Math.random() - .5) * LEN * .5, o.water + 30 + Math.random() * 90, 4 + Math.random() * 9); }
      // it breathes out when its head comes up, and leaves bubbles when it swims hard
      const nod = LEN * .1 * (.26 + .74 * g.eff) * Math.sin(g.ph - .8), hx = g.x + Math.cos(g.a) * LEN * .27 - Math.sin(g.a) * nod, hy = g.y + Math.sin(g.a) * LEN * .27 + Math.cos(g.a) * nod - LEN * .07; blow.t += dt; if (blow.t > 4.5 && hy < o.water + 6 && hy > o.water - 120 && g.vy <= 60) Object.assign(blow, { x: hx, y: Math.min(hy, o.water) + 4, t: 0 });
      bubT -= dt; if (now && g.eff > .5 && bubT < 0) { bubT = .16 + Math.random() * .2; bubble(g.x - Math.cos(g.a) * LEN * .3 + (Math.random() - .5) * 40, g.y - Math.sin(g.a) * LEN * .3 + (Math.random() - .5) * 40, 3 + Math.random() * 6); }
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
    const toPic = (x, y) => [cam.x + (x * .5) * W / cam.z, cam.y + (y * .5) * H / cam.z];
    function draw(t, dt) {
      size(); if (!W) return;
      g.mix += ((g.on ? 1 : 0) - g.mix) * (1 - Math.exp(-dt * (g.on ? 9 : 5))); if (g.mix < .003 && !g.on) g.mix = 0;
      if (g.on) { for (let i = 0, q = Math.max(1, Math.ceil(dt / .02)); i < q; i++) swim(dt / q); chase(dt); }
      else if (still) { pos = target; Object.assign(cam, pose(pos)); }
      else if (k < 1) { k = Math.min(1, k + dt / dur); Object.assign(cam, mix(from, pose(target), ez(k))); if (k === 1) pos = target; }
      else if (Math.abs(target - pos) > 1.4) { from = { ...cam }; k = 0; dur = 2.6; }
      else { pos += (target - pos) * (1 - Math.exp(-dt * 5.5)); Object.assign(cam, pose(pos)); }
      const q = 1 - Math.exp(-dt * 4); m.sx += (m.x - m.sx) * q; m.sy += (m.y - m.sy) * q; m.h += (m.on - m.h) * q; R.t += dt; palOn += (palTo - palOn) * (1 - Math.exp(-dt * 2.6));
      if (o.onmove) o.onmove(cam, W, H, pos, t, g);
      if (!ready) return;
      const [px, py] = toPic(m.sx, m.sy); gl.uniform2f(U('uV'), W, H); gl.uniform2f(U('uC'), cam.x, cam.y); gl.uniform1f(U('uZ'), cam.z); gl.uniform1f(U('uT'), t); gl.uniform2f(U('uP'), still || g.on ? 0 : m.sx * 26, still || g.on ? 0 : m.sy * 16); gl.uniform2f(U('uM'), px, py); gl.uniform1f(U('uHover'), still ? 0 : m.h); gl.uniform2f(U('uR'), R.x, R.y); gl.uniform1f(U('uRt'), R.t); gl.uniform1f(U('uPal'), palOn); gl.uniform1f(U('uG'), g.mix); gl.uniform2f(U('uWP'), g.x, g.y); gl.uniform2f(U('uWA'), Math.cos(g.a), Math.sin(g.a)); gl.uniform1f(U('uWF'), g.roll); gl.uniform1f(U('uWS'), g.eff); gl.uniform1f(U('uWH'), g.ph % (4 * Math.PI)); gl.uniform1f(U('uWN'), g.bend); gl.uniform3f(U('uBl'), blow.x, blow.y, blow.t); gl.uniform4fv(U('uBu[0]'), bub.flatMap((b) => [b.x, b.y, b.r, Math.max(0, b.a)])); gl.uniform3fv(U('uC0[0]'), pal.flat());
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    function loop(n) { if (dead) return; raf = requestAnimationFrame(loop); const raw = (n - last) / 1000; last = n; const dt = Math.max(0, Math.min(raw, .2)); clock += Math.min(dt, .05); draw(clock, dt); slow = slow * .95 + (raw > .026 && raw < .5 ? .05 : 0); if (slow > .6 && ratio > .7) { ratio = Math.max(.65, ratio * .82); fit(); slow = 0; } }
    const api = {
      loaded, to(x) { target = x; if (still) draw(clock, 0); }, start() { cancelAnimationFrame(raf); last = performance.now(); if (still && !g.on) draw(clock, 0); else raf = requestAnimationFrame(loop); }, stop() { cancelAnimationFrame(raf); }, still(v) { still = v; api.start(); },
      move(x, y) { m.x = x; m.y = y; m.on = 1; }, leave() { m.on = 0; m.x = m.y = 0; }, tap(x, y) { const p = toPic(x, y); R.x = p[0]; R.y = p[1]; R.t = 0; },
      play(on) { if (on === g.on) return; if (on) { Object.assign(g, { on: true, x: (bx0 + bx1) / 2, y: (by0 + by1) / 2, vx: 0, vy: 0, a: Math.atan2(Math.sin(WB.pitch), WB.face * Math.cos(WB.pitch)), om: 0, v: 40, roll: WB.face, up: WB.face, ph: 0, eff: 0, bend: 0, aim: null }); g.keys.clear(); blow.t = 3; bub.forEach((b) => { b.a = 0; }); R.x = g.x; R.y = o.water; R.t = 0; } else { g.on = false; g.mix = still ? 0 : g.mix; from = { ...cam }; k = 0; dur = 2.4; pos = target; } api.start(); },
      aim(x, y) { g.aim = x == null ? null : [x, y]; }, key(k1, down) { if (down) { g.keys.add(k1); g.aim = null; } else g.keys.delete(k1); }, screen(x, y) { return [(x - cam.x) * cam.z + W / 2, (y - cam.y) * cam.z + H / 2]; }, state: g,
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
    function swimUI(cam, W, H, g) { const nose = (cfg.whale.box[2] - cfg.whale.box[0]) * .36, hx = g.x + nose * Math.cos(g.a), hy = g.y + nose * Math.sin(g.a);
      lamps.forEach((e, i) => { const x = +e.dataset.lx, y = +e.dataset.ly; e.style.transform = `translate(${((x - cam.x) * cam.z + W / 2).toFixed(1)}px,${((y - cam.y) * cam.z + H / 2).toFixed(1)}px)`; if (g.on && !found.has(i) && (Math.hypot(x - hx, y - hy) < 105 || Math.hypot(x - g.x, y - g.y) < 90)) { found.add(i); e.classList.add('got'); $('[data-found]').forEach((f) => { f.textContent = found.size; }); if (sndOn) sounds().chime(found.size - 1); say(e.dataset.say, +e.dataset.i); if (found.size === lamps.length) { art.palette(cfg.party); setTimeout(() => { if (art.state.on) say('You found every light. The sea is yours now.', null); }, 5200); } } }); }
    function fly(cam, W, H, t, playing) { if (!moz) return; const ph = W < 900, still = calm.matches, x = +(ph ? moz.dataset.px : moz.dataset.mx) + (still ? 0 : 5 * Math.sin(t * .7)), y = +(ph ? moz.dataset.py : moz.dataset.my) + (still ? 0 : 4 * Math.cos(t * .9)), sx = (x - cam.x) * cam.z + W / 2, sy = (y - cam.y) * cam.z + H / 2, seen = !playing && sx > 20 && sx < W - 20 && sy > 70 && sy < H - 20 && !(now > 0); moz.style.transform = `translate(${sx.toFixed(1)}px,${sy.toFixed(1)}px)`; moz.style.visibility = seen ? 'visible' : 'hidden';
      if (fx) { const loud = performance.now() < loudTill, d = mouse && seen ? Math.hypot(mouse[0] - sx, mouse[1] - sy) : 9e9, vol = loud ? .10 : sndOn ? .07 * Math.exp(-d * d / 26000) : 0; fx.buzz(vol, sx / W * 2 - 1, 470 + 26 * Math.sin(t * 2.1) + 18 * Math.sin(t * 5.3)); } }
    function play(on) { if (!art || !layer) return; root.dataset.play = on ? 1 : 0; layer.hidden = !on; if (on) { found.clear(); lamps.forEach((e) => e.classList.remove('got')); $('[data-found]').forEach((f) => { f.textContent = 0; }); note.hidden = true; if (bite) bite.hidden = true; hint.hidden = false; clearTimeout(hintT); hintT = setTimeout(() => { hint.hidden = true; }, 9000); if (menu) menu.open = false; art.play(true); if (sndOn) sounds().splash(500); layer.focus({ preventScroll: true }); } else { art.play(false); if (!$1('[data-pal][aria-pressed=true]')) art.palette(null); sc.focus({ preventScroll: true }); } }
    const onmove = (cam, W, H, pos, t, g) => { swimUI(cam, W, H, g); fly(cam, W, H, t, g.on); pins(pinsE, cam, W, H, pos); if (mark) mark.style.top = (pos / (secs.length - 1) * 100).toFixed(2) + '%'; if (blip) { blip.style.left = (cam.x / cfg.size[0] * 100).toFixed(1) + '%'; blip.style.top = (cam.y / cfg.size[1] * 100).toFixed(1) + '%'; } };
    try { art = create(cv, { ...cfg, still: calm.matches, onmove, onsplash: (v) => { if (sndOn) sounds().splash(v); } }); art.loaded.catch(() => {}); art.start(); } catch (e) { cv.style.display = 'none'; }
    // one page at a time: a tab shows its section, and Back (ours or the browser's) returns to the last one
    let cur = 0, part = '', depth = (history.state && history.state.n) || 0;
    const title = document.title, fromHash = () => { const [id, p] = location.hash.slice(1).split('/'), i = Math.max(0, secs.findIndex((s) => s.id === id)); return [i, p && [...secs[i].querySelectorAll('[data-sub]')].some((e) => e.dataset.sub === p) ? p : '']; };
    function show(i, p = '') { cur = i; part = p; secs.forEach((s, k) => { s.hidden = k !== i; }); secs[i].querySelectorAll('[data-sub]').forEach((e) => { e.hidden = e.dataset.sub !== p; }); sc.scrollTop = 0; if (!calm.matches && sc.animate) sc.animate([{ opacity: 0 }, { opacity: 0, offset: p ? .1 : .4 }, { opacity: 1 }], { duration: p ? 500 : 1100, easing: 'ease-out' }); if (cfg.links) document.title = i ? secs[i].dataset.name + ', Loukas Theodosiou' : title; sc.focus({ preventScroll: true }); follow(); rows(); }
    const go = (i, p = '') => { if (art && art.state.on) play(false); i = Math.max(0, Math.min(secs.length - 1, i)); if (menu) menu.open = false; if (i === cur && p === part) return; if (cfg.links) history.pushState({ n: ++depth }, '', i ? '#' + secs[i].id + (p ? '/' + p : '') : location.pathname); show(i, p); };
    const back = () => { if (cfg.links && depth > 0) history.back(); else go(part ? cur : 0); };
    if (cfg.links) on(window, 'popstate', (e) => { depth = (e.state && e.state.n) || 0; if (art && art.state.on) play(false); if (menu) menu.open = false; show(...fromHash()); });
    // rows of cards that slide sideways, with a line that shows how far along you are
    function rows() { $('[data-row]').forEach((r) => { if (!r.clientWidth) return; const box = r.parentElement.querySelector('[data-slider]'), all = r.scrollWidth, w = r.clientWidth, more = all > w + 4; box.hidden = !more; if (!more) return; const bar = box.querySelector('i'); bar.style.width = w / all * 100 + '%'; bar.style.left = r.scrollLeft / all * 100 + '%'; const [l, n] = box.querySelectorAll('button'); l.disabled = r.scrollLeft < 4; n.disabled = r.scrollLeft > all - w - 4; }); }
    $('[data-row]').forEach((r) => { on(r, 'scroll', rows, { passive: true }); on(r, 'wheel', (e) => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && r.scrollWidth > r.clientWidth + 4) { e.preventDefault(); r.scrollLeft += e.deltaY; } }, { passive: false }); });
    function follow() { const x = cur, at = cur; if (art) art.to(x); if (at === now) return; now = at; if (bite) bite.hidden = true; seen.add(at); root.dataset.at = at; $('[data-cur]').forEach((e) => e.setAttribute('aria-current', String(+e.dataset.cur === at || +e.dataset.also === at))); $('[data-title]').forEach((e) => { e.textContent = secs[at].dataset.name; }); $('[data-level]').forEach((e) => { e.textContent = at + 1; }); $('[data-hp]').forEach((e) => { e.style.opacity = +e.dataset.hp <= Math.ceil(seen.size / secs.length * $('[data-hp]').length) ? 1 : .22; }); }
    const ro = new ResizeObserver(() => { if (art) art.resize(); follow(); rows(); }); ro.observe(root); off.push(() => ro.disconnect());
    on(root, 'click', (e) => { const q = (s) => e.target.closest(s), g = q('[data-go]'), st = q('[data-step]'), pk = q('[data-pick]'), pl = q('[data-pal],[data-reset]'), so = q('[data-sound]');
      if (q('[data-swim]')) { play(true); return; } if (q('[data-back]')) { back(); return; } const op = q('[data-open]'), sl = q('[data-slide]'); if (op) { e.preventDefault(); go(cur, op.dataset.open); return; } if (sl) { const r = sl.closest('[data-slider]').parentElement.querySelector('[data-row]'); r.scrollBy({ left: +sl.dataset.slide * r.clientWidth * .75, behavior: calm.matches ? 'auto' : 'smooth' }); return; } const tb = q('[data-tab]'); if (tb) { const same = (e, k) => e.dataset[k] === tb.dataset.tab; $('[data-tab]').filter((e) => same(e, 'tab')).forEach((e) => e.setAttribute('aria-pressed', String(e === tb))); $('[data-part]').filter((e) => same(e, 'part')).forEach((e) => { e.hidden = e.dataset.n !== tb.dataset.n; }); sc.scrollTop = 0; return; } if (q('[data-stop]')) { play(false); return; } if (q('[data-note-go]')) { go(+noteGo.dataset.goto); return; }
      if (q('[data-moz]')) { const s = sounds(); if (s) loudTill = performance.now() + 3600; if (bite) bite.hidden = false; return; } if (q('[data-bite-close]')) { bite.hidden = true; return; }
      if (g) { e.preventDefault(); go(+g.dataset.go); } else if (menu && !q('[data-menu]')) menu.open = false;
      if (st) go(now + +st.dataset.step);
      if (pk) { picked = picked === +pk.dataset.pick ? -1 : +pk.dataset.pick; $('[data-pick]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.pick === picked))); $('[data-told]').forEach((p) => { p.hidden = +p.dataset.told !== picked; }); }
      if (pl) { $('[data-pal]').forEach((b) => b.setAttribute('aria-pressed', String(b === pl))); if (art) art.palette(pl.dataset.pal ? JSON.parse(pl.dataset.pal) : null); }
      if (so) { if (!snd) snd = sea(); sndOn = !sndOn; snd.set(sndOn); sounds(); $('[data-sound]').forEach((b) => b.setAttribute('aria-pressed', String(sndOn))); } }, true);
    const KEYS = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd'];
    on(root, 'keyup', (e) => { if (art) art.key(e.key, false); });
    // the message form: it writes the email, the visitor sends it from their own email
    $('[data-mail]').forEach((fm) => on(fm, 'submit', (e) => { e.preventDefault(); const d = new FormData(fm), to = fm.dataset.mail + '@' + fm.dataset.atHost, name = d.get('name').trim(), text = d.get('message').trim(), said = fm.querySelector('.said'); if (!name || !text) { said.textContent = 'Please write your name and a message.'; return; }
      const su = encodeURIComponent('Website: ' + d.get('topic') + ', from ' + name), body = encodeURIComponent((text + '\n\n' + name).replace(/\r?\n/g, '\r\n')), web = e.submitter && e.submitter.value === 'gmail';
      if (web) window.open('https://mail.google.com/mail/?view=cm&fs=1&to=' + to + '&su=' + su + '&body=' + body, '_blank', 'noopener'); else location.href = 'mailto:' + to + '?subject=' + su + '&body=' + body;
      said.textContent = 'Now press send in your email. If nothing opened, write to ' + to; }));
    on(root, 'keydown', (e) => { if (art && art.state.on) { if (e.key === 'Escape') { play(false); return; } if (KEYS.includes(e.key)) { e.preventDefault(); art.key(e.key, true); } return; }
      if (e.key === ' ' && now === 0 && cfg.space && !e.target.closest('a,button,summary')) { e.preventDefault(); play(true); return; } if (e.key === 'Escape' && bite && !bite.hidden) { bite.hidden = true; moz.firstElementChild.focus(); return; } if (e.key === 'Escape' && menu && menu.open) { menu.open = false; menu.firstElementChild.focus(); } });
    if (art) { const xy = (e) => { const r = root.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 2 - 1, (e.clientY - r.top) / r.height * 2 - 1]; }; const aim = (e) => { if (art.state.on) { if (e.type === 'pointerdown' && e.target.closest('button,.bar')) return; art.aim(...xy(e)); } }; on(root, 'pointermove', (e) => { const r = root.getBoundingClientRect(); mouse = [e.clientX - r.left, e.clientY - r.top]; art.move(...xy(e)); aim(e); }); let liftT = 0; on(root, 'pointerdown', (e) => { clearTimeout(liftT); aim(e); }); if (layer) on(layer, 'pointerup', (e) => { if (e.pointerType === 'touch') { clearTimeout(liftT); liftT = setTimeout(() => art.aim(null), 1400); } }); on(root, 'pointerleave', () => art.leave()); on(root, 'pointerdown', (e) => { if (!e.target.closest('a,button,summary,[data-card]')) art.tap(...xy(e)); }); on(calm, 'change', () => art.still(calm.matches)); on(document, 'visibilitychange', () => { if (document.hidden) { art.stop(); if (fx) fx.stop(); if (snd) snd.set(false); } else { art.start(); if (sndOn) { sounds(); snd.set(true); } } }); }
    if (cfg.links) { show(...fromHash()); }
    if (!cfg.links) show(0); return { go, art, destroy() { off.forEach((f) => f()); if (art) art.destroy(); if (snd) snd.close(); if (fx) fx.close(); clearTimeout(hintT); } };
  }
  window.LivingPainting = { site, create, pins, sea };
})();
