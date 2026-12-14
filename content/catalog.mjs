// These are editorial directory entries, not claims that files have been published.
// Set repository to an approved HTTPS URL only after checking ownership and privacy.
export const courses = [
 {slug:'circuits',title:'电路',en:'Circuit Theory',category:'基础课程',icon:'wave',summary:'从电路模型到动态响应，建立分析电气系统的第一套方法。',tags:['电路分析','复习资料','课件'],outline:['电路模型与基本定律','等效变换与网络分析','动态电路与正弦稳态','二端口网络'],repository:null},
 {slug:'physics',title:'大学物理',en:'University Physics',category:'基础课程',icon:'orbit',summary:'梳理电磁学与物理基础，把公式放回具体的问题中理解。',tags:['电磁学','习题','课件'],outline:['静电场','稳恒磁场','电磁感应','量子物理基础'],repository:null},
 {slug:'microprocessors',title:'微机原理',en:'Microprocessor Systems',category:'专业课程',icon:'chip',summary:'从指令与程序到接口，让计算机如何控制外部设备变得清楚。',tags:['汇编','接口技术','实验'],outline:['处理器与指令系统','汇编程序','存储与接口','实验记录'],repository:null},
 {slug:'machines',title:'电机学',en:'Electrical Machines',category:'专业课程',icon:'orbit',summary:'理解电与磁如何转化为运动，梳理电机的模型与运行特性。',tags:['电机','复习','试题'],outline:['电磁能量转换','变压器','异步电机','同步与直流电机'],repository:null},
 {slug:'power-electronics',title:'电力电子技术',en:'Power Electronics',category:'专业课程',icon:'bolt',summary:'沿着器件、拓扑与控制，认识电能变换的基本问题。',tags:['变换器','MATLAB','仿真'],outline:['功率器件','整流与逆变','直流变换','控制与波形分析'],repository:null},
 {slug:'embedded',title:'嵌入式控制及应用',en:'Embedded Systems',category:'专业课程',icon:'code',summary:'从外设配置到控制逻辑，把硬件与软件连接成一个系统。',tags:['STM32','Cortex-M3','开发板'],outline:['GPIO 与中断','定时器与通信','ADC 与 DMA','应用调试'],repository:null},
 {slug:'control',title:'现代控制理论',en:'Modern Control',category:'实验实践',icon:'wave',summary:'以状态空间模型为起点，用计算与实验理解系统行为。',tags:['MATLAB','状态空间','实验脚本'],outline:['状态空间描述','系统响应','能控性与能观性','反馈设计'],repository:null},
 {slug:'sensors',title:'传感器与检测技术',en:'Sensors & Measurement',category:'实验实践',icon:'scan',summary:'从物理量到电信号，关注测量方法、误差与实验记录。',tags:['检测','传感器','实验'],outline:['测量误差','应变与位移','温度测量','光电检测'],repository:null}
];
export const projects = [
 {slug:'inverter',title:'单相桥式逆变电路',en:'Single-phase bridge inverter',category:'电力电子',icon:'wave',summary:'从主电路到控制策略，整理一个逆变器项目的建模、仿真与分析过程。',tags:['MOSFET','Simulink','SPWM'],outline:['主电路与器件选择','驱动和保护电路','方波、SPWM 与 PR 控制','波形与谐波分析'],repository:null,featured:true},
 {slug:'digital-clock',title:'数字时钟与逻辑设计',en:'Digital logic design',category:'数字电路',icon:'chip',summary:'围绕计时、显示与控制，整理数字逻辑课程设计的实现思路。',tags:['Multisim','Quartus','数字逻辑'],outline:['功能划分','计时与显示逻辑','仿真与验证','设计说明'],repository:null},
 {slug:'substation',title:'变电所设计与计算',en:'Substation design',category:'电力系统',icon:'bolt',summary:'将负荷、短路计算与设备选择连接起来，形成完整的工程设计记录。',tags:['负荷计算','继电保护','CAD'],outline:['设计边界与负荷','短路计算','设备与保护','图纸与文档'],repository:null},
 {slug:'embedded-control',title:'嵌入式控制项目',en:'Embedded control',category:'嵌入式',icon:'code',summary:'为后续开发保留的项目空间，逐步补充控制程序、硬件说明与调试记录。',tags:['STM32','控制','开发中'],outline:['项目需求','硬件接口','控制程序','测试记录'],repository:null}
];
export const researchTopics = ['AI 与能源','电力系统','储能与调度','电力电子','科研方法'];
// Add verified metadata and legal full-text / DOI links; never invent publications.
export const papers = [];
