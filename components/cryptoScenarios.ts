export type CryptoMode = 'adversary' | 'rsa' | 'mac' | 'signature' | 'replay' | 'nonce' | 'dh' | 'mitm' | 'tls'
type Tone = 'blue' | 'green' | 'red'
export interface CryptoBox { id:string; x:number; y:number; w:number; h:number; title:string; lines:string[]; active:boolean; tone:Tone; size:number }
export interface CryptoArrow { d:string; active:boolean; label:string; x:number; y:number }
export interface CryptoScene { boxes:CryptoBox[]; arrows:CryptoArrow[]; lifelines:{x:number;y1:number;y2:number}[] }
interface CryptoDefinition { context:string; message?:string; caption:[string,string] }

const message='to=Bob&amount=100&memo=loan'
export const cryptoDiagrams:Record<CryptoMode,CryptoDefinition>={
  adversary:{
    context:'Dolev–Yao 模型：Eve 控制中间网络，诚实端点的秘密密钥未泄露',
    caption:['攻击者可以控制报文，密码操作视为理想工具','Eve 可以窃听、拦截、延迟、替换和重放报文；没有 Bob 的私钥，就不能从合法密文 x 解出 m。'],
  },
  rsa:{
    context:'算术示例：p=61，q=53，n=3233，e=17，d=2753；小参数不具备安全性',
    caption:['Alice 用公钥加密，Bob 用私钥解密','加密：65^17 mod 3233 = 2790。解密：2790^2753 mod 3233 = 65。网络中只发送密文 c。'],
  },
  mac:{
    context:'Alice、Bob 已安全共享鉴别密钥 s',
    message:'m = '+message+'    m′ = to=Bob&amount=100',
    caption:['截短报文，保留原标签，校验会失败','Alice 发送 (m,t)，t=HMAC_s(m)。Eve 改成 m′ 后，Bob 重算 HMAC_s(m′)，发现与 t 不匹配并拒绝。'],
  },
  signature:{
    context:'Alice 使用签名私钥 sk_A，Bob 持有可信的 Alice 公钥 pk_A',
    message:'m = '+message+'    m′ = to=Bob&amount=900&memo=loan',
    caption:['同一份签名能验证原消息，不能授权改后的消息','Alice 生成 σ=Sign(sk_A,m)。Bob 对原消息验签通过；Eve 改金额却沿用 σ，改后消息的验签失败。'],
  },
  replay:{
    context:'没有新鲜性检查的协议，可能重复接受同一份合法请求',
    message:'m = '+message,
    caption:['重放保持消息和标签原样，MAC 仍然可能通过','Bob 首次验证后执行一次。Eve 再发同一份 (m,t)，若协议不检查新鲜性，Bob 就可能再次执行。'],
  },
  nonce:{
    context:'Bob 发出本次挑战 N，完整应答绑定 sid、N 和 m',
    message:'m = '+message,
    caption:['既验证标签，也检查并消耗 nonce','Bob 验证并消耗新鲜的 N。旧应答即使标签正确，也会因 N 已用而被拒绝。'],
  },
  dh:{
    context:'DH 算术示例：p=23，g=5；小参数不具备安全性',
    caption:['双方计算同一个共享秘密，再派生会话密钥','Alice 算 19^6 mod 23 = 2，Bob 算 8^15 mod 23 = 2。用 KDF 从 z=2 和会话上下文派生密钥 k。'],
  },
  mitm:{
    context:'未认证的 DH：Eve 用自己的 T=21 替换 A、B，分别与两边共享秘密',
    caption:['Eve 不用求出 a、b，也能建立两条不同的加密通道','Alice–Eve 的共享秘密为 18，Eve–Bob 的为 7。Eve 分别派生密钥，解密 Alice 的报文后再加密给 Bob。'],
  },
  tls:{
    context:'简化的 TLS 1.3 完整握手，默认认证服务器身份',
    caption:['认证本次握手，再用会话密钥保护应用数据','临时 DH 建立共享秘密，证书和签名绑定服务器身份，Finished 确认握手密钥，AEAD 保护应用数据。'],
  },
}

export function buildCryptoDiagram(mode:CryptoMode):CryptoScene {
  const scene:CryptoScene={boxes:[],arrows:[],lifelines:[]}
  const A=135,E=450,B=765
  const participant=(id:string,x:number,title:string,lines:string[],active=false,tone:Tone='blue',height=112)=>{
    scene.boxes.push({id,x:x-125,y:12,w:250,h:height,title,lines,active,tone,size:20})
    scene.lifelines.push({x,y1:12+height,y2:291})
  }
  const flow=(from:number,to:number,y:number,label:string,active=false)=>{
    scene.arrows.push({d:'M'+from+' '+y+' H'+(to+(to>from?-10:10)),active,label,x:(from+to)/2,y:y-10})
  }
  if(mode==='adversary'){
    participant('alice',A,'Alice',['x = Enc_pkBob(m)'])
    participant('eve',E,'Eve',['记录：{x, x′}','sk_B：未知'],true,'red')
    participant('bob',B,'Bob',['收件：{x′}'],false,'green')
    flow(A,E,166,'x')
    flow(E,B,258,'x′',true)
  }
  if(mode==='rsa'){
    participant('alice',A,'Alice',['m = 65','pk_B = (3233,17)','c = 2790'])
    participant('eve',E,'Eve',['已知：pk_B','c = 2790','d_B：未知'],false,'red')
    participant('bob',B,'Bob',['pk_B = (3233,17)','d_B = 2753','m = 65'],true,'green')
    flow(B,A,168,'pk_B = (3233,17)')
    flow(A,B,259,'c = 2790')
  }
  if(mode==='mac'){
    participant('alice',A,'Alice',['s','m','t = HMAC_s(m)'])
    participant('eve',E,'Eve',['s：未知','报文：(m′,t)'],false,'red')
    participant('bob',B,'Bob',['s','收件：(m′,t)','校验：失败'],true,'red')
    flow(A,E,168,'(m,t)')
    flow(E,B,259,'(m′,t)',true)
  }
  if(mode==='signature'){
    participant('alice',A,'Alice',['sk_A','σ = Sign(sk_A,m)'])
    participant('eve',E,'Eve',['sk_A：未知','m′：amount=900'],false,'red')
    participant('bob',B,'Bob',['pk_A（归属已核验）','Verify(m,σ) = true','Verify(m′,σ) = false'],true,'green')
    flow(A,B,168,'(m,σ)')
    flow(E,B,259,'(m′,σ)',true)
  }
  if(mode==='replay'){
    participant('alice',A,'Alice',['请求次数：1','t = HMAC_s(m)'])
    participant('eve',E,'Eve',['记录：(m,t)'],false,'red')
    participant('bob',B,'Bob',['MAC：通过','执行次数：2','累计转账：200 元'],true,'red')
    flow(A,B,168,'(m,t)')
    flow(E,B,259,'(m,t)',true)
  }
  if(mode==='nonce'){
    participant('alice',A,'Alice',['s','sid = 7，N = 8F31…','t = HMAC_s(sid ‖ N ‖ m)'])
    participant('eve',E,'Eve',['记录：(sid,N,m,t)','s：未知'],true,'red')
    participant('bob',B,'Bob',['sid = 7，N = 8F31…','N 状态：已用','执行次数：1，本次拒绝'],true,'red')
    flow(B,A,160,'(sid=7, N=8F31…)')
    flow(A,B,216,'(sid,N,m,t)')
    flow(E,B,272,'(sid,N,m,t)',true)
  }
  if(mode==='dh'){
    participant('alice',A,'Alice',['a = 6','A = 8','z = 2','k = KDF(2,…)'],true)
    participant('bob',B,'Bob',['b = 15','B = 19','z = 2','k = KDF(2,…)'],true,'green')
    flow(A,B,169,'A = 8')
    flow(B,A,258,'B = 19')
  }
  if(mode==='mitm'){
    participant('alice',A,'Alice',['a = 6，A = 8','对端公值：T = 21','z_AE = 18'])
    participant('eve',E,'Eve',['x = 13，T = 21','z_AE = 18','z_EB = 7'],true,'red')
    participant('bob',B,'Bob',['b = 15，B = 19','对端公值：T = 21','z_EB = 7'],false,'green')
    flow(A,E,151,'A = 8')
    flow(E,B,183,'T = 21')
    flow(B,E,215,'B = 19')
    flow(E,A,247,'T = 21')
    flow(A,E,285,'Enc_kAE(m)',true)
    flow(E,B,285,'Enc_kEB(m)',true)
  }
  if(mode==='tls'){
    participant('client',A,'Alice 客户端',['信任根：已配置','服务器身份：已确认'],false,'blue',80)
    participant('server',B,'Bob 服务器',['Certificate_B','sk_B'],false,'green',80)
    const flows=[
      ['ClientHello(r_A,A)',true],
      ['ServerHello(r_B,B)',false],
      ['{Certificate_B, CertificateVerify_B, Finished_B}',false],
      ['{Finished_A}',true],
      ['ApplicationData（密文，标签）',true],
    ] as const
    flows.forEach(([label,forward],i)=>flow(forward?A:B,forward?B:A,130+i*39,label,i===4))
  }
  return scene
}
