#include <stdio.h>
#include <math.h>
#include <stdlib.h>
#include <string.h>
#include <stdint.h>
typedef void* E;typedef void* V;typedef int I;typedef unsigned U;
extern E eglGetDisplay(E);extern I eglInitialize(E,I*,I*),eglChooseConfig(E,I*,E*,I,I*),eglBindAPI(U),eglMakeCurrent(E,E,E,E);
extern E eglCreateContext(E,E,E,I*),eglCreatePbufferSurface(E,E,I*);
extern I eglGetError();
extern I napi_get_cb_info(E,V,size_t*,V*,V*,V*),napi_get_value_double(E,V,double*),napi_create_double(E,double,V*),napi_get_value_string_utf8(E,V,char*,size_t,size_t*),napi_create_string_utf8(E,char*,size_t,V*),napi_get_typedarray_info(E,V,I*,size_t*,V*,V*,size_t*),napi_create_function(E,char*,size_t,V(*)(E,V),V,V*),napi_set_named_property(E,V,char*,V);
extern const char* glGetString(U);
extern I glGetError(),glGetUniformLocation(U,const char*),glGetAttribLocation(U,const char*),glCheckFramebufferStatus(U);
extern U glCreateShader(U),glCreateProgram();
extern void glGetProgramiv(U,U,I*),glGetShaderiv(U,U,I*),glShaderSource(U,I,const char**,I*),glGetShaderInfoLog(U,I,I*,char*),glGetProgramInfoLog(U,I,I*,char*);
extern void glUniform1f(I,float),glUniform2f(I,float,float),glUniform3f(I,float,float,float),glUniform4f(I,float,float,float,float),glClearColor(float,float,float,float),glClearDepthf(float),glPolygonOffset(float,float),glTexParameterf(U,U,float),glBlendColor(float,float,float,float);
#define init2(A) (I[])A
static void startGL(I w,I h){
 setenv("EGL_PLATFORM","surfaceless",1);E d=eglGetDisplay(0);I n;
 if(!eglInitialize(d,0,0))abort();
 eglBindAPI(0x30a0);E config;
 I a[]={0x3033,1,0x3040,0x40,0x3024,8,0x3023,8,0x3022,8,0x3021,8,0x3025,24,0x3038};
 if(!eglChooseConfig(d,a,&config,1,&n)||!n)abort();
 E c=eglCreateContext(d,config,0,(I[]){0x3098,3,0x3038});
 E s=eglCreatePbufferSurface(d,config,(I[]){0x3057,w,0x3056,h,0x3038});if(!eglMakeCurrent(d,s,s,c))abort();
 fprintf(stderr,"%s %s\n",glGetString(0x1F02),glGetString(0x1F01));}
static char tmp[1024*1024];
static void* ptr(E e,V a,size_t*sz){void*p=0;size_t l;I t;if(!napi_get_typedarray_info(e,a,&t,&l,&p,NULL,NULL)&&sz)*sz=l*(int[]){1,1,1,2,2,4,4,4,8,8,8}[t];return p;}
#define glv(n,...) if(!strcmp(k,#n)){extern void gl##n();gl##n(__VA_ARGS__);goto done;}
#define G(n,...) if(!strcmp(k,#n)){gl##n(__VA_ARGS__);goto done;}
#define GEN(name) if(!strcmp(k,"Gen"#name)){extern void glGen##name();glGen##name(1,&id);r=id;goto done;}
#define X(a) x[a]
#define A X(0)
#define B X(1)
#define C X(2)
#define D X(3)
#define H X(4)
#define F X(5)
#define a (float)f[0]
#define b (float)f[1]
#define c (float)f[2]
#define d (float)f[3]
#define h (float)f[4]
#define P(i) ptr(e,args[(i)+1],NULL)
static V call(E e,V info){
 size_t nc=14;V args[14]={0},out=NULL;napi_get_cb_info(e,info,&nc,args,NULL,NULL);
 char k[80];napi_get_value_string_utf8(e,args[0],k,sizeof k,NULL);
 double f[14]={0},r=0;long x[14]={0};
 for(int j=1;j<nc;j++){napi_get_value_double(e,args[j],f+j-1);x[j-1]=f[j-1];}
 U id=0;I g=0;
 if(!strcmp(k,"start")){startGL(A,B);goto done;}
 if(!strcmp(k,"CreateShader"))r=glCreateShader(A);
 if(!strcmp(k,"CreateProgram"))r=glCreateProgram();
 if(!strcmp(k,"GetError"))r=glGetError();
 if(!strcmp(k,"CheckFramebufferStatus"))r=glCheckFramebufferStatus(A);
 if(!strcmp(k,"GetShaderiv")){glGetShaderiv(A,B,&g);r=g;}
 if(!strcmp(k,"GetProgramiv")){glGetProgramiv(A,B,&g);r=g;}
 if(!strcmp(k,"GetShaderInfoLog")||!strcmp(k,"GetProgramInfoLog")){
  if(k[3]=='S')glGetShaderInfoLog(A,sizeof tmp,&g,tmp);else glGetProgramInfoLog(A,sizeof tmp,&g,tmp);
  napi_create_string_utf8(e,tmp,g,&out);return out;}
 if(!strcmp(k,"ShaderSource")||!strcmp(k,"GetUniformLocation")||!strcmp(k,"GetAttribLocation")){
  napi_get_value_string_utf8(e,args[2],tmp,sizeof tmp,NULL);const char*p=tmp;
  if(k[0]=='S')glShaderSource(A,1,&p,0);else r=(k[3]=='U'?glGetUniformLocation(A,p):glGetAttribLocation(A,p));goto done;}
 GEN(Buffers) GEN(Textures) GEN(Framebuffers) GEN(Renderbuffers) GEN(VertexArrays)
 glv(CompileShader,A) glv(AttachShader,A,B) glv(LinkProgram,A) glv(UseProgram,A) glv(DeleteShader,A)
 glv(BindBuffer,A,B) glv(BindTexture,A,B) glv(BindVertexArray,A) glv(BindFramebuffer,A,B) glv(BindRenderbuffer,A,B)
 glv(ActiveTexture,A) glv(TexImage2D,A,B,C,D,H,F,X(6),X(7),P(8))
 glv(TexSubImage2D,A,B,C,D,H,F,X(6),X(7),P(8)) glv(CopyTexSubImage2D,A,B,C,D,H,F,X(6),X(7))
 glv(PixelStorei,A,B) glv(GenerateMipmap,A) glv(TexParameteri,A,B,C) G(TexParameterf,A,B,c)
 glv(RenderbufferStorage,A,B,C,D) glv(FramebufferTexture2D,A,B,C,D,H) glv(FramebufferRenderbuffer,A,B,C,D)
 glv(Enable,A) glv(Disable,A) glv(CullFace,A) glv(FrontFace,A) glv(DepthMask,A) glv(DepthFunc,A) glv(ColorMask,A,B,C,D) glv(BlendFunc,A,B) glv(BlendFuncSeparate,A,B,C,D) glv(BlendEquation,A) glv(BlendEquationSeparate,A,B) glv(Clear,A) G(ClearColor,a,b,c,d) G(ClearDepthf,a) G(PolygonOffset,a,b)
 glv(Uniform1i,A,B) G(Uniform1f,A,b) G(Uniform2f,A,b,c) G(Uniform3f,A,b,c,d) G(Uniform4f,A,b,c,d,h)
 glv(Uniform2fv,A,1,P(1)) glv(Uniform3fv,A,1,P(1)) glv(Uniform4fv,A,1,P(1)) glv(UniformMatrix4fv,A,1,B,P(2)) glv(UniformMatrix3fv,A,1,B,P(2))
 glv(Viewport,A,B,C,D) glv(Scissor,A,B,C,D) glv(ReadBuffer,A) glv(ReadPixels,A,B,C,D,H,F,P(6))
 glv(EnableVertexAttribArray,A) glv(DisableVertexAttribArray,A) glv(VertexAttribPointer,A,B,C,D,H,F) glv(VertexAttribDivisor,A,B)
 glv(DrawArrays,A,B,C) glv(DrawElements,A,B,C,D) glv(DrawElementsInstanced,A,B,C,D,H) glv(DrawArraysInstanced,A,B,C,D) glv(BlitFramebuffer,A,B,C,D,H,F,X(6),X(7),X(8),X(9))
 if(!strcmp(k,"BufferData")){size_t sz=0;E p=ptr(e,args[2],&sz);extern void glBufferData();glBufferData(A,sz?sz:B,p,C);}
 if(!strcmp(k,"BufferSubData")){size_t sz=0;E p=ptr(e,args[3],&sz);extern void glBufferSubData();glBufferSubData(A,B,sz,p);}
 if(!strcmp(k,"DrawBuffers")){size_t sz=0;E p=ptr(e,args[1],&sz);extern void glDrawBuffers();glDrawBuffers(sz/4,p);}
 done:
 napi_create_double(e,r,&out);return out;
}
V napi_register_module_v1(E e,V exports){V fn;napi_create_function(e,"gl",2,call,0,&fn);napi_set_named_property(e,exports,"gl",fn);return exports;}
