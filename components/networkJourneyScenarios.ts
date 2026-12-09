export type NetworkJourney = 'dhcp' | 'dns' | 'http'
export type PacketKind = 'transport' | 'network' | 'link' | 'data' | 'bits'
export interface PacketPart { kind:PacketKind; label:string; x:number; w:number; removed:boolean; fresh:boolean }
export interface StackRow {
  index:number; name:string; protocol:string; y:number; active:boolean; reached:boolean
  parts:PacketPart[]; payload?:{x:number;w:number}; headerX?:number
}
export interface StackScene { sender:StackRow[]; receiver:StackRow[]; sending:number; receiving:number; crossing:boolean }
interface JourneyDefinition {
  context:string; sender:string; receiver:string; application:string; transport:'UDP'|'TCP'
  frames:[string,string][]
}
const makeFrames=(application:string,transport:'UDP'|'TCP',finish:string):[string,string][]=>[
  ['准备发送应用报文 D', '左侧从上往下封装，右侧从下往上解封装。每层把上一层的整体作为载荷。'],
  ['发送方：应用层生成报文', application+' 生成应用报文 D，交给传输层。'],
  ['发送方：加上 '+transport+' 头', '传输层把 D 作为载荷，在它前面加上 '+transport+' 头。'],
  ['发送方：再加 IP 头', '整个 '+transport+' 报文成为 IP 的载荷，网络层再把 IP 头加在最前面。'],
  ['发送方：再加链路层帧头', '整个 IP 数据报成为链路层的载荷，前面再加一个帧头。'],
  ['发送方：物理层编码成信号', '物理层把完整帧编码成比特信号，准备通过链路传送。'],
  ['信号到达接收方的物理层', '信号经链路与中间网络传送，接收方的物理层恢复出比特。'],
  ['接收方：链路层去掉帧头', '链路层处理并去掉帧头，把里面的 IP 数据报交给网络层。'],
  ['接收方：网络层去掉 IP 头', '网络层处理并去掉 IP 头，把里面的 '+transport+' 报文继续向上交。'],
  ['接收方：传输层去掉 '+transport+' 头', '传输层处理报文头，取出应用报文 D，交给对应的应用。'],
  ['接收方：应用层得到原来的 D', finish],
]
export const networkJourneys:Record<NetworkJourney,JourneyDefinition>={
  dhcp:{
    context:'D = 一份 DHCP 请求；这里专注一次请求的传输，响应交换两端后采用相同流程',
    sender:'发送方：设备',receiver:'接收方：DHCP 服务器',application:'DHCP',transport:'UDP',
    frames:makeFrames('DHCP','UDP','DHCP 服务处理地址申请；分配地址的响应也按同样的流程反向传送。'),
  },
  dns:{
    context:'D = 查询 lwlaymh.github.io 的 DNS 报文；本例使用 UDP',
    sender:'发送方：设备',receiver:'接收方：递归 DNS 解析器',application:'DNS',transport:'UDP',
    frames:makeFrames('DNS','UDP','DNS 服务继续逐级查找 IP，随后把答案按同样的流程返回设备。'),
  },
  http:{
    context:'D = 一份 HTTP 请求；假设 TCP 已经完成握手',
    sender:'发送方：浏览器所在设备',receiver:'接收方：Web 服务器',application:'HTTP',transport:'TCP',
    frames:makeFrames('HTTP','TCP','Web 服务处理 HTTP 请求，再把 HTTP 响应按同样的流程反向传送。'),
  },
}
export function buildNetworkJourney(mode:NetworkJourney,step:number):StackScene {
  const s=Math.max(0,Math.min(10,step)),lesson=networkJourneys[mode]
  const names=['1. 应用层','2. 传输层','3. 网络层','4. 链路层','5. 物理层']
  const protocols=[lesson.application,lesson.transport,'IP','WiFi / Ethernet','比特信号']
  const makeRows=(receiver:boolean):StackRow[]=>names.map((name,index)=>{
    const threshold=receiver?10-index:index+1
    const reached=s>=threshold,active=s===threshold
    const end=receiver?868:398
    const parts:PacketPart[]=[]
    if(reached){
      if(index===4)parts.push({kind:'bits',label:'01001011 …',x:end-222,w:222,removed:false,fresh:false})
      else {
        const headers:PacketKind[]=index===3?['link','network','transport']:index===2?['network','transport']:index===1?['transport']:[]
        let x=end-90-headers.length*44
        headers.forEach((kind,i)=>{
          parts.push({kind,label:kind==='link'?'帧头':kind==='network'?'IP头':lesson.transport+'头',
            x,w:44,removed:receiver&&i===0,fresh:!receiver&&active&&i===0})
          x+=44
        })
        parts.push({kind:'data',label:'D',x:end-90,w:90,removed:false,fresh:active&&index===0})
      }
    }
    const header=parts.find(p=>p.kind!=='data'&&p.kind!=='bits')
    return {
      index,name,protocol:protocols[index],y:40+index*52,active,reached,parts,
      ...(header?{headerX:header.x,payload:{x:header.x+44,w:end-header.x-44}}:{}),
    }
  })
  return {sender:makeRows(false),receiver:makeRows(true),sending:s>=1&&s<=5?s-1:-1,receiving:s>=6?10-s:-1,crossing:s===6}
}
