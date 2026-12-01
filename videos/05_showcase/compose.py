from pathlib import Path
from PIL import Image,ImageDraw,ImageFont,ImageOps
import qrcode,json,numpy as np,wave
root=Path(__file__).resolve().parent
a=root/'assets'; frames=a/'cards';frames.mkdir(exist_ok=True)
paper='#f5f1e6';ink='#172922';pine='#133a2e';accent='#d8ed75'
def font(size,name='segoeui'):return ImageFont.truetype('C:/Windows/Fonts/'+name+'.ttf',size)
def write(x,y,s,size=36,col=ink,name='segoeui'):
 d.multiline_text((x,y),s,font=font(size,name),fill=col,spacing=10)
def place(name,box,crop=None):
 source=Image.open(a/(name+'.png')).convert('RGB')
 if crop:source=source.crop(crop)
 x,y,w,h=box;source=ImageOps.contain(source,(w,h),Image.Resampling.LANCZOS)
 frame.paste(source,(x+(w-source.width)//2,y+(h-source.height)//2))
def card(section,dark=False):
 global frame,d
 frame=Image.new('RGB',(1600,900),pine if dark else paper);d=ImageDraw.Draw(frame)
 c=paper if dark else pine
 write(68,38,'TEAM DOOM',24,c,'segoeuib');d.line((68,91,1532,91),fill=c,width=2)
 write(1532-d.textlength(section,font=font(24)),38,section,24,c)
shots=[]
def add(end,name):
 shots.append(dict(end=end,source=name))
def save(end,name):
 frame.save(frames/(name+'.png'));add(end,'cards/'+name+'.png')
def gallery(end,key,title,source,crop=None):
 card(key);write(68,108,title,56,ink,'georgia');place(source,(68,210,1464,640),crop);save(end,source+str(end))
card('Project showcase',True)
write(68,169,'How a robot vacuum',80,paper,'georgia');write(68,275,'gets home',120,accent,'georgia')
write(72,510,'Hardware, networks and behaviorist AI',39,paper)
write(72,610,'A beginner’s guide',30,paper)
place('slide3',(1040,178,490,500),(572,254,1024,687));save(10,'opening')
card('The collection');write(68,111,'Four ways to follow the same machine',59,ink,'georgia')
for i,(name,lab) in enumerate([('slide3','Slides'),('slide10','Tutorials'),('map','Study guide'),('bank','Test bank')]):
 x=68+(i%2)*740;y=220+(i//2)*312
 if i==1:
  import subprocess
  subprocess.run(['ffmpeg','-y','-loglevel','error','-ss','3','-i',str(a/'tutorial.mp4'),'-frames:v','1',str(a/'excerpt.png')],check=True);name='excerpt'
 place(name,(x,y,530,220));write(x+12,y+221,lab,30,ink,'segoeuib')
save(25,'collection')
gallery(35,'Slides','Body, voice & brain','slide3')
gallery(46,'Slides','The body senses its surroundings','slide3',(20,250,1045,810))
gallery(56,'Slides','The network carries the command','slide3',(555,240,1550,800))
add(64,'tutorial.mp4')
def compare(end,highlight):
 card('Hardware tutorial');write(68,130,'One photo. Two places to keep it.',68,ink,'georgia')
 for i,(label,line,foot,color) in enumerate([('Storage','The saved photo','Stays on the SSD when the power goes off.','#bcdff3'),('Memory','The open copy','RAM holds the version you’re editing.','#f4cd80')]):
  x=68+747*i; y=308
  d.rounded_rectangle((x,y,x+710,734),radius=12,fill=color if i<=highlight else '#e4e2d8')
  write(x+40,y+35,label.upper(),28,ink,'segoeuib');write(x+40,y+133,line,52,ink,'georgia');write(x+40,y+268,foot,29)
 save(end,'memory'+str(end))
compare(76,0);compare(92,1)
gallery(101,'Study guide','Choose a chapter on the campaign map','map')
gallery(111,'Study guide','Mission 1 opens inside a computer','mission')
add(121,'fight.mp4')
gallery(128,'Study guide','Answer the guardian’s question','fightquestion',(225,190,1080,710))
gallery(136,'Study guide','A correct answer blocks the hit','dodge')
gallery(143,'Test bank','Find a question to practise','bank')
gallery(153,'Test bank  /  TF17','Did the vacuum learn to go home?','question')
gallery(167,'Test bank  /  TF17','A fixed rule could do this','answer')
gallery(178,'Armoury','Before training, every move starts at zero','before')
gallery(185,'Armoury','Find the charger in the grid','before',(12,210,570,555))
add(194,'train.mp4')
gallery(203,'Armoury','After 100 episodes, compare the values','after')
card('Armoury');write(68,120,'Follow the route it learned',68,ink,'georgia')
place('after',(65,260,800,530),(5,200,567,566))
write(950,300,'Start',46,ink,'georgia');write(950,390,'Move right to the dirt.',38)
d.line((950,475,1450,475),fill='#91aa72',width=3);write(950,514,'Then move down',44,ink,'georgia');write(950,600,'to reach the dock.',38);save(213,'route')
card('Hardware, Networks & Behaviorist AI',True)
write(68,110,'Start here',88,accent,'georgia');write(70,250,'Lexue  ›  Learning Center',45,paper,'segoeuib')
write(70,329,'DOOM -- Network, Hardware, Behaviorist AI',36,paper)
write(70,425,'Open the Stage 2 Complete Release reply.',33,paper)
write(70,489,'Download and extract the Study Guide & Test Bank ZIP.',32,paper)
write(70,573,'Open in Chrome or Edge',27,accent,'segoeuib')
write(70,624,'DOOM_Stage2_Study_Guide_Interactive.html',38,paper)
write(70,737,'Pick Mission 1. The guide works offline.',32,paper)
qr=qrcode.make('https://lexue.bit.edu.cn/mod/forum/discuss.php?d=280875').convert('RGB').resize((320,320),Image.Resampling.NEAREST)
frame.paste(qr,(1190,340));write(1205,685,'Scan for the thread',28,paper);save(235,'start-here')
(root/'shots.json').write_text(json.dumps(shots,indent=2),encoding='utf-8')
sr=24000
t=np.arange(2000)/sr
pulse=(.10*np.sin(2*np.pi*780*t)*np.exp(-90*t)+.07*np.sin(2*np.pi*410*t)*np.exp(-70*t))*np.minimum(1,t/.007)
with wave.open(str(a/'click.wav'),'wb') as f:
 f.setparams((1,2,sr,0,'NONE','not compressed'));f.writeframes((pulse*32767).astype('<i2').tobytes())

