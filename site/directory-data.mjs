export const github = 'https://github.com/0xpwnd69-py';
const live = 'https://0xpwnd69-py.github.io';
export const projects = [
  {id:'warden',name:'Warden',key:'Review',kind:'Python',area:'Secrets in Git',intro:'A secret scanner that fits into a local Git workflow.',detail:'The interesting question is what a change introduces. Warden can review staged changes or a pair of commits and export findings in SARIF for code review.',repo:'warden',extra:['Release',github+'/warden/releases/tag/v1.1.0']},
  {id:'nightwire',name:'Nightwire',key:'Connect',kind:'Python',area:'Android devices',intro:'A browser workstation for an Android device connected over wireless ADB.',detail:'Device logs can be filtered and exported with their timestamps intact. That file is the handoff between inspecting a device in Nightwire and comparing runs in Logwake.',repo:'Nightwire',extra:['Capture study','/studies/android/']},
  {id:'hex8',name:'hex8',key:'Emulate',kind:'JavaScript',area:'Virtual machines',intro:'A CHIP-8 emulator with the machine state sitting beside the display.',detail:'Load a cartridge, step through its instructions, and compare the registers and memory with what just appeared on the screen. The debugger makes a tiny virtual machine tangible.',repo:'hex8',extra:['Run it',live+'/hex8/']},
  {id:'basinroom',name:'Basinroom',key:'Simulate',kind:'JavaScript',area:'Terrain & water',intro:'A studio for sending the same storm over two different landscapes.',detail:'Edit the elevation, ground cover, or outlets and replay both runs. In the courtyard example the rain garden reduces discharge, yet the deepest remaining pool grows deeper.',repo:'basinroom',extra:['Run it',live+'/basinroom/'],study:'/studies/basinroom/'},
  {id:'logwake',name:'Logwake',key:'Compare',kind:'JavaScript',area:'Log analysis',intro:'Two Android captures, lined up at the same moment in a scenario.',detail:'The browser and CLI share a comparison engine. A marker aligns the runs so you can trace a changed error group back to its source line and export a counts-only report.',repo:'logwake',extra:['Try the sample',live+'/logwake/'],study:'/studies/android/'},
  {id:'0xkit',name:'0xKit',key:'Transform',kind:'JavaScript',area:'Browser utilities',intro:'A local workbench for the small jobs that interrupt a coding session.',detail:'Format JSON, compare text, or test a regular expression. The individual tools run in the browser so the input can stay on your machine.',repo:'0xkit',extra:['Open tools',live+'/0xkit/']},
  {id:'minecontrol',name:'MineControl',key:'Operate',kind:'Node.js',area:'Bot operations',intro:'A local control panel for a Mineflayer bot.',detail:'The panel serves a signed-in dashboard and streams status over an authenticated WebSocket. Its dependency lockfile makes clean installs reproducible.',repo:'MineControl'}
];
export const channels = [
 ['Email','govindaparajuli169@gmail.com','mailto:govindaparajuli169@gmail.com'],
 ['Email · 0xPwnd','0xpwnd69@gmail.com','mailto:0xpwnd69@gmail.com'],
 ['WhatsApp','+977 9743432543','https://wa.me/9779743432543'],
 ['Phone','+977 9743432543','tel:+9779743432543'],
 ['Telegram','+977 9743432543','https://t.me/+9779743432543'],
 ['Instagram','@govinda_parajuli.py','https://www.instagram.com/govinda_parajuli.py/'],
 ['GitHub','0xPwnd69-py',github],
 ['X / Twitter','@0xPwnd404','https://x.com/0xPwnd404']
];