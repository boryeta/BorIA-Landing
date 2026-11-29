import{a as e,f as t,i as n,l as r,s as i,t as a}from"./index-dbqiE94f.js";import{A as o,C as s,F as c,M as l,N as u,P as d,S as f,T as p,_ as m,a as h,b as g,c as _,d as v,f as y,g as b,h as x,i as S,j as ee,l as C,m as w,n as T,p as te,r as E,s as D,t as O,u as k,v as A,w as j,x as ne}from"./kick-C6ZEdQoK.js";import{n as M,r as N,t as P}from"./RoundedBox-C_G6Nn6f.js";var F=parseInt(`186`.replace(/\D+/g,``)),I=class extends p{constructor(e=new l){super({uniforms:{inputBuffer:new o(null),depthBuffer:new o(null),resolution:new o(new l),texelSize:new o(new l),halfTexelSize:new o(new l),kernel:new o(0),scale:new o(1),cameraNear:new o(0),cameraFar:new o(1),minDepthThreshold:new o(0),maxDepthThreshold:new o(1),depthScale:new o(0),depthToBlurRatioBias:new o(.25)},fragmentShader:`#include <common>
        #include <dithering_pars_fragment>      
        uniform sampler2D inputBuffer;
        uniform sampler2D depthBuffer;
        uniform float cameraNear;
        uniform float cameraFar;
        uniform float minDepthThreshold;
        uniform float maxDepthThreshold;
        uniform float depthScale;
        uniform float depthToBlurRatioBias;
        varying vec2 vUv;
        varying vec2 vUv0;
        varying vec2 vUv1;
        varying vec2 vUv2;
        varying vec2 vUv3;

        void main() {
          float depthFactor = 0.0;
          
          #ifdef USE_DEPTH
            vec4 depth = texture2D(depthBuffer, vUv);
            depthFactor = smoothstep(minDepthThreshold, maxDepthThreshold, 1.0-(depth.r * depth.a));
            depthFactor *= depthScale;
            depthFactor = max(0.0, min(1.0, depthFactor + 0.25));
          #endif
          
          vec4 sum = texture2D(inputBuffer, mix(vUv0, vUv, depthFactor));
          sum += texture2D(inputBuffer, mix(vUv1, vUv, depthFactor));
          sum += texture2D(inputBuffer, mix(vUv2, vUv, depthFactor));
          sum += texture2D(inputBuffer, mix(vUv3, vUv, depthFactor));
          gl_FragColor = sum * 0.25 ;

          #include <dithering_fragment>
          #include <tonemapping_fragment>
          #include <${F>=154?`colorspace_fragment`:`encodings_fragment`}>
        }`,vertexShader:`uniform vec2 texelSize;
        uniform vec2 halfTexelSize;
        uniform float kernel;
        uniform float scale;
        varying vec2 vUv;
        varying vec2 vUv0;
        varying vec2 vUv1;
        varying vec2 vUv2;
        varying vec2 vUv3;

        void main() {
          vec2 uv = position.xy * 0.5 + 0.5;
          vUv = uv;

          vec2 dUv = (texelSize * vec2(kernel) + halfTexelSize) * scale;
          vUv0 = vec2(uv.x - dUv.x, uv.y + dUv.y);
          vUv1 = vec2(uv.x + dUv.x, uv.y + dUv.y);
          vUv2 = vec2(uv.x + dUv.x, uv.y - dUv.y);
          vUv3 = vec2(uv.x - dUv.x, uv.y - dUv.y);

          gl_Position = vec4(position.xy, 1.0, 1.0);
        }`,blending:0,depthWrite:!1,depthTest:!1}),this.toneMapped=!1,this.setTexelSize(e.x,e.y),this.kernel=new Float32Array([0,1,2,2,3])}setTexelSize(e,t){this.uniforms.texelSize.value.set(e,t),this.uniforms.halfTexelSize.value.set(e,t).multiplyScalar(.5)}setResolution(e){this.uniforms.resolution.value.copy(e)}},re=class{constructor({gl:e,resolution:t,width:n=500,height:r=500,minDepthThreshold:i=0,maxDepthThreshold:a=1,depthScale:o=0,depthToBlurRatioBias:s=.25}){this.renderToScreen=!1,this.renderTargetA=new c(t,t,{minFilter:x,magFilter:x,stencilBuffer:!1,depthBuffer:!1,type:w}),this.renderTargetB=this.renderTargetA.clone(),this.convolutionMaterial=new I,this.convolutionMaterial.setTexelSize(1/n,1/r),this.convolutionMaterial.setResolution(new l(n,r)),this.scene=new j,this.camera=new k,this.convolutionMaterial.uniforms.minDepthThreshold.value=i,this.convolutionMaterial.uniforms.maxDepthThreshold.value=a,this.convolutionMaterial.uniforms.depthScale.value=o,this.convolutionMaterial.uniforms.depthToBlurRatioBias.value=s,this.convolutionMaterial.defines.USE_DEPTH=o>0;let u=new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),d=new Float32Array([0,0,2,0,0,2]),f=new C;f.setAttribute(`position`,new _(u,3)),f.setAttribute(`uv`,new _(d,2)),this.screen=new A(f,this.convolutionMaterial),this.screen.frustumCulled=!1,this.scene.add(this.screen)}render(e,t,n){let r=this.scene,i=this.camera,a=this.renderTargetA,o=this.renderTargetB,s=this.convolutionMaterial,c=s.uniforms;c.depthBuffer.value=t.depthTexture;let l=s.kernel,u=t,d,f,p;for(f=0,p=l.length-1;f<p;++f)d=f&1?o:a,c.kernel.value=l[f],c.inputBuffer.value=u.texture,e.setRenderTarget(d),e.render(r,i),u=d;c.kernel.value=l[f],c.inputBuffer.value=u.texture,e.setRenderTarget(this.renderToScreen?null:n),e.render(r,i)}},ie=class extends g{constructor(e={}){super(e),this._tDepth={value:null},this._distortionMap={value:null},this._tDiffuse={value:null},this._tDiffuseBlur={value:null},this._textureMatrix={value:null},this._hasBlur={value:!1},this._mirror={value:0},this._mixBlur={value:0},this._blurStrength={value:.5},this._minDepthThreshold={value:.9},this._maxDepthThreshold={value:1},this._depthScale={value:0},this._depthToBlurRatioBias={value:.25},this._distortion={value:1},this._mixContrast={value:1},this.setValues(e)}onBeforeCompile(e){var t;(t=e.defines)!=null&&t.USE_UV||(e.defines.USE_UV=``),e.uniforms.hasBlur=this._hasBlur,e.uniforms.tDiffuse=this._tDiffuse,e.uniforms.tDepth=this._tDepth,e.uniforms.distortionMap=this._distortionMap,e.uniforms.tDiffuseBlur=this._tDiffuseBlur,e.uniforms.textureMatrix=this._textureMatrix,e.uniforms.mirror=this._mirror,e.uniforms.mixBlur=this._mixBlur,e.uniforms.mixStrength=this._blurStrength,e.uniforms.minDepthThreshold=this._minDepthThreshold,e.uniforms.maxDepthThreshold=this._maxDepthThreshold,e.uniforms.depthScale=this._depthScale,e.uniforms.depthToBlurRatioBias=this._depthToBlurRatioBias,e.uniforms.distortion=this._distortion,e.uniforms.mixContrast=this._mixContrast,e.vertexShader=`
        uniform mat4 textureMatrix;
        varying vec4 my_vUv;
      ${e.vertexShader}`,e.vertexShader=e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
        my_vUv = textureMatrix * vec4( position, 1.0 );
        gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );`),e.fragmentShader=`
        uniform sampler2D tDiffuse;
        uniform sampler2D tDiffuseBlur;
        uniform sampler2D tDepth;
        uniform sampler2D distortionMap;
        uniform float distortion;
        uniform float cameraNear;
			  uniform float cameraFar;
        uniform bool hasBlur;
        uniform float mixBlur;
        uniform float mirror;
        uniform float mixStrength;
        uniform float minDepthThreshold;
        uniform float maxDepthThreshold;
        uniform float mixContrast;
        uniform float depthScale;
        uniform float depthToBlurRatioBias;
        varying vec4 my_vUv;
        ${e.fragmentShader}`,e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>

      float distortionFactor = 0.0;
      #ifdef USE_DISTORTION
        distortionFactor = texture2D(distortionMap, vUv).r * distortion;
      #endif

      vec4 new_vUv = my_vUv;
      new_vUv.x += distortionFactor;
      new_vUv.y += distortionFactor;

      vec4 base = texture2DProj(tDiffuse, new_vUv);
      vec4 blur = texture2DProj(tDiffuseBlur, new_vUv);

      vec4 merge = base;

      #ifdef USE_NORMALMAP
        vec2 normal_uv = vec2(0.0);
        vec4 normalColor = texture2D(normalMap, vUv * normalScale);
        vec3 my_normal = normalize( vec3( normalColor.r * 2.0 - 1.0, normalColor.b,  normalColor.g * 2.0 - 1.0 ) );
        vec3 coord = new_vUv.xyz / new_vUv.w;
        normal_uv = coord.xy + coord.z * my_normal.xz * 0.05;
        vec4 base_normal = texture2D(tDiffuse, normal_uv);
        vec4 blur_normal = texture2D(tDiffuseBlur, normal_uv);
        merge = base_normal;
        blur = blur_normal;
      #endif

      float depthFactor = 0.0001;
      float blurFactor = 0.0;

      #ifdef USE_DEPTH
        vec4 depth = texture2DProj(tDepth, new_vUv);
        depthFactor = smoothstep(minDepthThreshold, maxDepthThreshold, 1.0-(depth.r * depth.a));
        depthFactor *= depthScale;
        depthFactor = max(0.0001, min(1.0, depthFactor));

        #ifdef USE_BLUR
          blur = blur * min(1.0, depthFactor + depthToBlurRatioBias);
          merge = merge * min(1.0, depthFactor + 0.5);
        #else
          merge = merge * depthFactor;
        #endif

      #endif

      float reflectorRoughnessFactor = roughness;
      #ifdef USE_ROUGHNESSMAP
        vec4 reflectorTexelRoughness = texture2D( roughnessMap, vUv );
        reflectorRoughnessFactor *= reflectorTexelRoughness.g;
      #endif

      #ifdef USE_BLUR
        blurFactor = min(1.0, mixBlur * reflectorRoughnessFactor);
        merge = mix(merge, blur, blurFactor);
      #endif

      vec4 newMerge = vec4(0.0, 0.0, 0.0, 1.0);
      newMerge.r = (merge.r - 0.5) * mixContrast + 0.5;
      newMerge.g = (merge.g - 0.5) * mixContrast + 0.5;
      newMerge.b = (merge.b - 0.5) * mixContrast + 0.5;

      diffuseColor.rgb = diffuseColor.rgb * ((1.0 - min(1.0, mirror)) + newMerge.rgb * mixStrength);
      `)}get tDiffuse(){return this._tDiffuse.value}set tDiffuse(e){this._tDiffuse.value=e}get tDepth(){return this._tDepth.value}set tDepth(e){this._tDepth.value=e}get distortionMap(){return this._distortionMap.value}set distortionMap(e){this._distortionMap.value=e}get tDiffuseBlur(){return this._tDiffuseBlur.value}set tDiffuseBlur(e){this._tDiffuseBlur.value=e}get textureMatrix(){return this._textureMatrix.value}set textureMatrix(e){this._textureMatrix.value=e}get hasBlur(){return this._hasBlur.value}set hasBlur(e){this._hasBlur.value=e}get mirror(){return this._mirror.value}set mirror(e){this._mirror.value=e}get mixBlur(){return this._mixBlur.value}set mixBlur(e){this._mixBlur.value=e}get mixStrength(){return this._blurStrength.value}set mixStrength(e){this._blurStrength.value=e}get minDepthThreshold(){return this._minDepthThreshold.value}set minDepthThreshold(e){this._minDepthThreshold.value=e}get maxDepthThreshold(){return this._maxDepthThreshold.value}set maxDepthThreshold(e){this._maxDepthThreshold.value=e}get depthScale(){return this._depthScale.value}set depthScale(e){this._depthScale.value=e}get depthToBlurRatioBias(){return this._depthToBlurRatioBias.value}set depthToBlurRatioBias(e){this._depthToBlurRatioBias.value=e}get distortion(){return this._distortion.value}set distortion(e){this._distortion.value=e}get mixContrast(){return this._mixContrast.value}set mixContrast(e){this._mixContrast.value=e}},L=t(r()),R=L.forwardRef(({mixBlur:e=0,mixStrength:t=1,resolution:n=256,blur:r=[0,0],minDepthThreshold:i=.9,maxDepthThreshold:a=1,depthScale:o=0,depthToBlurRatioBias:s=.25,mirror:l=0,distortion:p=1,mixContrast:g=1,distortionMap:_,reflectorOffset:v=0,...b},C)=>{S({MeshReflectorMaterialImpl:ie});let T=D(({gl:e})=>e),E=D(({camera:e})=>e),O=D(({scene:e})=>e);r=Array.isArray(r)?r:[r,r];let k=r[0]+r[1]>0,A=r[0],j=r[1],M=L.useRef(null);L.useImperativeHandle(C,()=>M.current,[]);let[P]=L.useState(()=>new f),[F]=L.useState(()=>new u),[I]=L.useState(()=>new u),[R]=L.useState(()=>new u),[z]=L.useState(()=>new m),[B]=L.useState(()=>new u(0,0,-1)),[V]=L.useState(()=>new d),[H]=L.useState(()=>new u),[U]=L.useState(()=>new u),[W]=L.useState(()=>new d),[G]=L.useState(()=>new m),[K]=L.useState(()=>new ne),q=L.useCallback(()=>{var e;let t=M.current.parent||((e=M.current)==null||(e=e.__r3f.parent)==null?void 0:e.object);if(!t||(I.setFromMatrixPosition(t.matrixWorld),R.setFromMatrixPosition(E.matrixWorld),z.extractRotation(t.matrixWorld),F.set(0,0,1),F.applyMatrix4(z),I.addScaledVector(F,v),H.subVectors(I,R),H.dot(F)>0))return;H.reflect(F).negate(),H.add(I),z.extractRotation(E.matrixWorld),B.set(0,0,-1),B.applyMatrix4(z),B.add(R),U.subVectors(I,B),U.reflect(F).negate(),U.add(I),K.position.copy(H),K.up.set(0,1,0),K.up.applyMatrix4(z),K.up.reflect(F),K.lookAt(U),K.far=E.far,K.updateMatrixWorld(),K.projectionMatrix.copy(E.projectionMatrix),G.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),G.multiply(K.projectionMatrix),G.multiply(K.matrixWorldInverse),G.multiply(t.matrixWorld),P.setFromNormalAndCoplanarPoint(F,I),P.applyMatrix4(K.matrixWorldInverse),V.set(P.normal.x,P.normal.y,P.normal.z,P.constant);let n=K.projectionMatrix;W.x=(Math.sign(V.x)+n.elements[8])/n.elements[0],W.y=(Math.sign(V.y)+n.elements[9])/n.elements[5],W.z=-1,W.w=(1+n.elements[10])/n.elements[14],V.multiplyScalar(2/V.dot(W)),n.elements[2]=V.x,n.elements[6]=V.y,n.elements[10]=V.z+1,n.elements[14]=V.w},[E,v]),[J,Y,X,Z]=L.useMemo(()=>{let r={minFilter:x,magFilter:x,type:w},u=new c(n,n,r);u.depthBuffer=!0,u.depthTexture=new te(n,n),u.depthTexture.format=y,u.depthTexture.type=ee;let d=new c(n,n,r);return[u,d,new re({gl:T,resolution:n,width:A,height:j,minDepthThreshold:i,maxDepthThreshold:a,depthScale:o,depthToBlurRatioBias:s}),{mirror:l,textureMatrix:G,mixBlur:e,tDiffuse:u.texture,tDepth:u.depthTexture,tDiffuseBlur:d.texture,hasBlur:k,mixStrength:t,minDepthThreshold:i,maxDepthThreshold:a,depthScale:o,depthToBlurRatioBias:s,distortion:p,distortionMap:_,mixContrast:g,"defines-USE_BLUR":k?``:void 0,"defines-USE_DEPTH":o>0?``:void 0,"defines-USE_DISTORTION":_?``:void 0}]},[T,A,j,G,n,l,k,e,t,i,a,o,s,p,_,g]);return h(()=>{var e;let t=M.current.parent||((e=M.current)==null||(e=e.__r3f.parent)==null?void 0:e.object);if(!t)return;t.visible=!1;let n=T.xr.enabled,r=T.shadowMap.autoUpdate;q(),T.xr.enabled=!1,T.shadowMap.autoUpdate=!1,T.setRenderTarget(J),T.state.buffers.depth.setMask(!0),T.autoClear||T.clear(),T.render(O,K),k&&X.render(T,J,Y),T.xr.enabled=n,T.shadowMap.autoUpdate=r,t.visible=!0,T.setRenderTarget(null)}),L.createElement(`meshReflectorMaterialImpl`,N({attach:`material`,key:`key`+Z[`defines-USE_BLUR`]+Z[`defines-USE_DEPTH`]+Z[`defines-USE_DISTORTION`],ref:M},Z,b))}),z=class extends p{constructor(){super({uniforms:{time:{value:0},pixelRatio:{value:1}},vertexShader:`
        uniform float pixelRatio;
        uniform float time;
        attribute float size;  
        attribute float speed;  
        attribute float opacity;
        attribute vec3 noise;
        attribute vec3 color;
        varying vec3 vColor;
        varying float vOpacity;

        void main() {
          vec4 modelPosition = modelMatrix * vec4(position, 1.0);
          modelPosition.y += sin(time * speed + modelPosition.x * noise.x * 100.0) * 0.2;
          modelPosition.z += cos(time * speed + modelPosition.x * noise.y * 100.0) * 0.2;
          modelPosition.x += cos(time * speed + modelPosition.x * noise.z * 100.0) * 0.2;
          vec4 viewPosition = viewMatrix * modelPosition;
          vec4 projectionPostion = projectionMatrix * viewPosition;
          gl_Position = projectionPostion;
          gl_PointSize = size * 25. * pixelRatio;
          gl_PointSize *= (1.0 / - viewPosition.z);
          vColor = color;
          vOpacity = opacity;
        }
      `,fragmentShader:`
        varying vec3 vColor;
        varying float vOpacity;
        void main() {
          float distanceToCenter = distance(gl_PointCoord, vec2(0.5));
          float strength = 0.05 / distanceToCenter - 0.1;
          gl_FragColor = vec4(vColor, strength * vOpacity);
          #include <tonemapping_fragment>
          #include <${F>=154?`colorspace_fragment`:`encodings_fragment`}>
        }
      `})}get time(){return this.uniforms.time.value}set time(e){this.uniforms.time.value=e}get pixelRatio(){return this.uniforms.pixelRatio.value}set pixelRatio(e){this.uniforms.pixelRatio.value=e}},B=e=>e&&e.constructor===Float32Array,V=e=>[e.r,e.g,e.b],H=e=>e instanceof l||e instanceof u||e instanceof d,U=e=>Array.isArray(e)?e:H(e)?e.toArray():[e,e,e];function W(e,t,n){return L.useMemo(()=>{if(t!==void 0){if(B(t))return t;if(t instanceof v){let n=Array.from({length:e*3},()=>V(t)).flat();return Float32Array.from(n)}if(H(t)||Array.isArray(t)){let n=Array.from({length:e*3},()=>U(t)).flat();return Float32Array.from(n)}return Float32Array.from({length:e},()=>t)}return Float32Array.from({length:e},n)},[t])}var G=L.forwardRef(({noise:e=1,count:t=100,speed:n=1,opacity:r=1,scale:i=1,size:a,color:o,children:s,...c},l)=>{L.useMemo(()=>S({SparklesImplMaterial:z}),[]);let u=L.useRef(null),d=D(e=>e.viewport.dpr),f=U(i),p=L.useMemo(()=>Float32Array.from(Array.from({length:t},()=>f.map(b.randFloatSpread)).flat()),[t,...f]),m=W(t,a,Math.random),g=W(t,r),_=W(t,n),y=W(t*3,e),x=W(o===void 0?t*3:t,B(o)?o:new v(o),()=>1);return h(e=>{u.current&&u.current.material&&(u.current.material.time=e.clock.elapsedTime)}),L.useImperativeHandle(l,()=>u.current,[]),L.createElement(`points`,N({key:`particle-${t}-${JSON.stringify(i)}`},c,{ref:u}),L.createElement(`bufferGeometry`,null,L.createElement(`bufferAttribute`,{attach:`attributes-position`,args:[p,3]}),L.createElement(`bufferAttribute`,{attach:`attributes-size`,args:[m,1]}),L.createElement(`bufferAttribute`,{attach:`attributes-opacity`,args:[g,1]}),L.createElement(`bufferAttribute`,{attach:`attributes-speed`,args:[_,1]}),L.createElement(`bufferAttribute`,{attach:`attributes-color`,args:[x,3]}),L.createElement(`bufferAttribute`,{attach:`attributes-noise`,args:[y,3]})),s||L.createElement(`sparklesImplMaterial`,{transparent:!0,pixelRatio:d,depthWrite:!1}))}),K=i(),q=a.length,J=3.4,Y=3.1,X=Y*.625,Z=`#07060a`,Q=-(q-1)*J,ae=e=>e%2?1:-1,$={vertex:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragment:`
    uniform float uTime; uniform float uOff; varying vec2 vUv;
    void main(){
      float d = fract(vUv.x * 0.7 + vUv.y * 0.45 - uTime * 0.08 + uOff);
      float band = smoothstep(0.0, 0.06, d) * (1.0 - smoothstep(0.06, 0.16, d));
      float edge = smoothstep(0.0, 0.02, vUv.x) * smoothstep(0.0, 0.02, 1.0 - vUv.x);
      gl_FragColor = vec4(vec3(1.0, 0.95, 0.9), band * 0.16 * edge);
    }`};function oe({i:t,tex:r,lite:i}){let a=ae(t),o=(0,L.useRef)(null),s=(0,L.useRef)(null),c=(0,L.useMemo)(()=>new p({uniforms:{uTime:{value:0},uOff:{value:t*.37}},vertexShader:$.vertex,fragmentShader:$.fragment,transparent:!0,depthWrite:!1,blending:2}),[t]),{size:l}=D(),d=l.width/l.height<.8,f=(0,L.useMemo)(()=>new u(a*(d?.14:2.35),.2+(t%3-1)*(d?.12:.22),-t*J),[t,a,d]),m=d?.6:1;return h(r=>{let i=n.smooth*(q-1),l=1-e(0,1.1,Math.abs(i-t)),u=e(.15,.9,i-t),p=r.clock.elapsedTime;o.current&&(o.current.position.set(f.x+a*(u*2.6-l*.35),f.y+Math.sin(p*.6+t)*.04,f.z+l*.25),o.current.rotation.y=-a*((d?.22:.5)-l*(d?.14:.18)+u*.5),o.current.scale.setScalar(m*(1+l*.05))),s.current&&s.current.color.setScalar((.32+l*.78)*(1-u*.75)),c.uniforms.uTime.value=p}),(0,K.jsxs)(`group`,{ref:o,children:[(0,K.jsx)(P,{args:[3.2,2.0375,.08],radius:.035,smoothness:i?2:4,position:[0,0,-.045],children:(0,K.jsx)(`meshStandardMaterial`,{color:`#121014`,metalness:.85,roughness:.28})}),(0,K.jsxs)(`mesh`,{children:[(0,K.jsx)(`planeGeometry`,{args:[Y,X]}),(0,K.jsx)(`meshBasicMaterial`,{ref:s,map:r,toneMapped:!1})]}),(0,K.jsx)(`mesh`,{position:[0,0,.002],material:c,children:(0,K.jsx)(`planeGeometry`,{args:[Y,X]})})]})}function se({cap:e}){let t=(0,L.useMemo)(()=>a.map(t=>`/gallery/${e.lite?`m`:`t`}/${t.key}.webp`),[e.lite]),n=M(t),{gl:r}=D();(0,L.useMemo)(()=>{n.forEach(e=>{e.colorSpace=s,e.anisotropy=Math.min(8,r.capabilities.getMaxAnisotropy())})},[n,r]);let i=-Q+14,o=Q/2;return(0,K.jsxs)(K.Fragment,{children:[a.map((t,r)=>(0,K.jsx)(oe,{i:r,tex:n[r],lite:e.lite},t.key)),[-2.1,2.1].map(e=>(0,K.jsxs)(`mesh`,{position:[e,3.3,o],children:[(0,K.jsx)(`boxGeometry`,{args:[.05,.05,i]}),(0,K.jsx)(`meshBasicMaterial`,{color:new v(`#ffd2a8`).multiplyScalar(2.2),toneMapped:!1})]},e)),[-3.9,3.9].map(e=>(0,K.jsxs)(`mesh`,{position:[e,-1.24,o],children:[(0,K.jsx)(`boxGeometry`,{args:[.04,.02,i]}),(0,K.jsx)(`meshBasicMaterial`,{color:new v(`#d2683f`).multiplyScalar(2),toneMapped:!1})]},e)),(0,K.jsxs)(`mesh`,{rotation:[-Math.PI/2,0,0],position:[0,-1.25,o],children:[(0,K.jsx)(`planeGeometry`,{args:[14,i]}),e.lite?(0,K.jsx)(`meshStandardMaterial`,{color:`#0d0b0e`,metalness:.6,roughness:.45}):(0,K.jsx)(R,{blur:[160,50],resolution:1024,mixBlur:1,mixStrength:60,roughness:.6,depthScale:1.1,minDepthThreshold:.4,maxDepthThreshold:1.4,color:`#0c0a0d`,metalness:.6,mirror:1})]}),(0,K.jsx)(G,{count:e.lite?120:320,scale:[8,4,i],position:[0,.6,o],size:e.lite?2:2.6,speed:.25,opacity:.5,color:`#ffd9b0`})]})}function ce(){let{camera:e,pointer:t,size:r}=D(),i=(0,L.useRef)(new u),a=(0,L.useRef)(0);return h((o,s)=>{a.current+=(n.progress-a.current)*(1-.001**s),n.smooth=a.current;let c=a.current*(q-1),l=-Math.cos(Math.PI*c),d=r.width/r.height<.8,f=d?4.7:4.3,p=f-c*J;e.position.set(-l*(d?0:.45)+t.x*.25,.35+t.y*.15,p),i.current.lerp(new u(l*(d?.08:1.35),.15,p-f),1-.02**s),e.lookAt(i.current)}),null}function le({cap:e,active:t,onReady:n}){let[r]=(0,L.useState)(e.dpr),i=(0,L.useRef)(null);return O(i),(0,K.jsxs)(E,{ref:i,dpr:r,frameloop:t?`always`:`never`,camera:{fov:e.lite?62:48,near:.1,far:40,position:[0,.35,4.3]},gl:{antialias:!0,powerPreference:`high-performance`},onCreated:e=>{e.scene.background=new v(Z);let t=0,r=()=>{e.advance(performance.now()),++t===3?n?.():setTimeout(r,16)};setTimeout(r,60)},style:{position:`absolute`,inset:0},"aria-hidden":!0,children:[(0,K.jsx)(`fog`,{attach:`fog`,args:[Z,5,e.lite?16:22]}),(0,K.jsx)(`ambientLight`,{intensity:.25}),(0,K.jsx)(`pointLight`,{position:[0,2,2],intensity:6,distance:10,color:`#ffd2b0`}),(0,K.jsx)(T,{}),(0,K.jsx)(ce,{}),(0,K.jsx)(L.Suspense,{fallback:null,children:(0,K.jsx)(se,{cap:e})})]})}export{le as default};