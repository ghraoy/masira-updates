/* bg3d.js: background with depth (2.5D parallax).
   A colour image plus a depth map; the shader shifts each pixel by its depth,
   so near parts move more than far ones. Slow automatic drift + phone tilt + pointer.
   Bg3D(canvas,{img,depth,amp}) ; ?t=<sec> freezes time (for screenshots). */
(function(){
var VS="attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;v.y=1.-v.y;gl_Position=vec4(p,0.,1.);}";
var FS="precision mediump float;varying vec2 v;uniform sampler2D C,D;uniform vec2 o,a;uniform float s;"+
 "void main(){vec2 u=(v-.5)*vec2(a.x,1.)/1.07+.5;float d=texture2D(D,u).r;"+
 "vec2 q=u+o*(d-.45)*s;gl_FragColor=texture2D(C,clamp(q,.001,.999));}";
function load(src){return new Promise(function(r,j){var i=new Image();i.crossOrigin="anonymous";i.onload=function(){r(i)};i.onerror=j;i.src=src})}
var tilt={x:0,y:0},ptr={x:0,y:0};
addEventListener("deviceorientation",function(e){if(e.gamma==null)return;tilt.x=Math.max(-1,Math.min(1,e.gamma/25));tilt.y=Math.max(-1,Math.min(1,(e.beta-45)/25))});
addEventListener("pointermove",function(e){ptr.x=e.clientX/innerWidth*2-1;ptr.y=e.clientY/innerHeight*2-1});
var RM=matchMedia("(prefers-reduced-motion:reduce)").matches,FT=+(new URLSearchParams(location.search).get("t")||NaN);
window.Bg3D=function(cv,opt){
  var gl=cv.getContext("webgl",{premultipliedAlpha:false,antialias:false});if(!gl)return null;
  function sh(t,s){var x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);return x}
  var pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);
  var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  var lp=gl.getAttribLocation(pr,"p");gl.enableVertexAttribArray(lp);gl.vertexAttribPointer(lp,2,gl.FLOAT,false,0,0);
  function tex(img,u){var t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,t);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,img)}
  var uo=gl.getUniformLocation(pr,"o"),ua=gl.getUniformLocation(pr,"a"),us=gl.getUniformLocation(pr,"s"),amp=opt.amp||.05,iw=720,ih=1280;
  gl.uniform1i(gl.getUniformLocation(pr,"C"),0);gl.uniform1i(gl.getUniformLocation(pr,"D"),1);
  var sm={x:0,y:0},t0=performance.now(),run=true;
  function size(){var r=cv.getBoundingClientRect(),dp=Math.min(2,devicePixelRatio||1);cv.width=r.width*dp;cv.height=r.height*dp;gl.viewport(0,0,cv.width,cv.height);
    /* cover: crop the image's width to the canvas aspect */ gl.uniform2f(ua,(r.width/r.height)/(iw/ih),1)}
  function frame(now){if(!run)return;var t=isNaN(FT)?(now-t0)/1000:FT;
    var tx=Math.sin(t*.42)*.55+Math.sin(t*.17)*.25,ty=Math.cos(t*.31)*.35;
    if(RM){tx=ty=0}
    var gx=tx+tilt.x*.8+ptr.x*.5,gy=ty+tilt.y*.6+ptr.y*.3;sm.x+=(gx-sm.x)*.06;sm.y+=(gy-sm.y)*.06;if(!isNaN(FT)){sm.x=gx;sm.y=gy}
    gl.uniform2f(uo,sm.x,sm.y);gl.uniform1f(us,amp);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
    if(isNaN(FT)&&!RM)requestAnimationFrame(frame)}
  Promise.all([load(opt.img),load(opt.depth)]).then(function(x){iw=x[0].naturalWidth;ih=x[0].naturalHeight;tex(x[0],0);tex(x[1],1);size();cv.style.opacity=1;requestAnimationFrame(frame)});
  addEventListener("resize",size);
  document.addEventListener("visibilitychange",function(){if(document.hidden)run=false;else if(!run){run=true;requestAnimationFrame(frame)}});
  return {stop:function(){run=false}};
};
})();
