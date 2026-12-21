// EDIT ME: placeholder values (email, phone, links, dates, counts) are marked below.
export const profile={name:'Naveen JP',email:'you@example.com',phone:'+91 00000 00000',location:'Bengaluru, India',
github:'https://github.com/naveenjp0303',githubUser:'naveenjp0303',linkedin:'https://www.linkedin.com/in/naveen-jp-247a38325/',url:'https://naveenjp.vercel.app'}
export const nav=[['About','#about'],['Skills','#skills'],['Projects','#projects'],['Experience','#experience'],['Writing','#blog'],['Contact','#contact']]
export const stats=[{label:'Projects built',value:6,suffix:'+'},{label:'Languages',value:3},{label:'Technologies',value:20,suffix:'+'},{label:'CGPA',value:8.42,decimals:2}]
export const skills={
'Programming':['Python','Java','SQL','Embedded C'],
'AI':['Machine Learning','Deep Learning','Computer Vision','NLP','MediaPipe','OpenCV'],
'IoT & Hardware':['ESP32','Arduino','Raspberry Pi','Firebase','MQTT','BLE'],
'Tools':['Power BI','Git','MATLAB','VS Code']}
export const projects=[
{id:'aura-m',title:'AURA-M',tags:['AI','Embedded'],hue:'from-violet-600/40 to-sky-500/20',time:'2026 · Major project',
blurb:'AI wearable robotic assistant using Raspberry Pi, cameras, MediaPipe, IMU and AI.',stack:['Raspberry Pi','MediaPipe','IMU','OpenCV','Python'],
features:['Camera-based perception on a wearable','IMU-aided motion sensing','On-device AI inference'],challenge:'Running vision and sensor fusion in real time on limited wearable hardware.'},
{id:'transformer',title:'Transformer Health Monitoring',tags:['IoT','Data'],hue:'from-sky-600/40 to-indigo-500/20',time:'Add dates',
blurb:'ESP32 + predictive maintenance + Firebase + Power BI.',stack:['ESP32','Firebase','Power BI','MQTT'],
features:['Live sensor telemetry to the cloud','Health dashboard in Power BI','Early-warning for faults'],challenge:'Reliable streaming and meaningful thresholds from noisy sensor data.'},
{id:'justice-bot',title:'Justice Bot',tags:['AI'],hue:'from-fuchsia-600/40 to-violet-500/20',time:'Add dates',
blurb:'AI legal chatbot using NLP.',stack:['Python','NLP'],features:['Plain-language legal Q&A','Intent understanding with NLP'],challenge:'Keeping answers grounded and clear for non-experts.'},
{id:'pdm',title:'Predictive Maintenance',tags:['AI','Data'],hue:'from-indigo-600/40 to-cyan-500/20',time:'Add dates',
blurb:'Machine learning model for induction motor failure prediction.',stack:['Python','Machine Learning','MATLAB'],features:['Failure prediction from motor data','Model evaluation and comparison'],challenge:'Building reliable features from limited fault data.'},
{id:'energy',title:'Industrial Energy Analytics Dashboard',tags:['Data'],hue:'from-emerald-600/30 to-sky-500/20',time:'Add dates',
blurb:'Power BI + Python for industrial energy insight.',stack:['Power BI','Python','SQL'],features:['Consumption trends and KPIs','Python data cleaning pipeline'],challenge:'Turning raw meter data into decisions people can act on.'},
{id:'dialysis',title:'Earthquake Stabilized Dialysis System',tags:['IoT','Embedded'],hue:'from-rose-600/30 to-violet-500/20',time:'Add dates',
blurb:'IoT based stabilization system.',stack:['ESP32','Sensors','IoT'],features:['Vibration sensing','Automated stabilization response'],challenge:'Fast, safe response to sudden motion.'}]
export const experience=[{title:'IoT Intern',org:'Eduphoenix Private Limited (Phoenix Solutions), Bengaluru',time:'Jul – Aug 2025',
tags:['ESP32','Firebase','BLE','WiFi','Embedded Programming','Sensors','Automation']}]
export const education=[{title:'B.Tech, Electrical & Electronics Engineering',org:'REVA University, Bangalore',time:'2023 – present · CGPA 8.42/10',
tags:['Control Systems','Power Systems','Embedded Systems','Machine Learning']}] // EDIT coursework
export const achievements=[['Smart India Hackathon','Trophy'],['Technical Hackathons','Zap'],['MATLAB Certification','Award'],['Google Cloud','Cloud'],['Java Programming','Terminal']]
