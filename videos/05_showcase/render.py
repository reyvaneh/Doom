from pathlib import Path
import subprocess,json,tempfile,shutil,time
root=Path(__file__).resolve().parent
def call(operation,**args):
 with tempfile.NamedTemporaryFile(mode='w',suffix='.json',delete=False,encoding='utf8') as f:
  json.dump(args,f);fn=f.name
 try:
  out=subprocess.check_output(['node','D:/Dev/GH Projects/Katana/scripts/local-tool.mjs',operation,'--file',fn],encoding='utf8')
  return json.loads(out)
 finally: Path(fn).unlink()
p=call('project_create',name='Team DOOM | Final showcase',preset='editorial',brief='3:55 introductory guide. One narrator added after picture lock. Real PowerPoint slides, hardware tutorial sound, live Castle Doom captures and verified Lexue thread.')
p=call('project_get',projectId=p['id'])
scenes=[]; ids=[];start=0
def media(name):
 asset=call('asset_import',filePath=str(root/'assets'/name))['asset']['id'];ids.append(asset);return asset
for i,shot in enumerate(json.loads((root/'shots.json').read_text())):
 s=shot['source'];asset=media(s);end=shot['end']
 scenes.append(dict(id='shot'+str(i),title=Path(s).stem,start=start,duration=end-start,layout='custom',showFrame=False,background='#133a2e',assetIds=[asset],layers=[dict(id='picture',type='video' if s.endswith('.mp4') else 'image',assetId=asset,x=50,y=50,width=100,height=100,animation='none',fit='contain')]))
 start=end
click=media('click.wav');audio=[dict(assetId=media('tutorial.wav'),role='sfx',start=56,volume=.82)]+[dict(assetId=click,role='sfx',start=t,volume=.55) for t in [25,92,128,153,187,213]]
timeline=dict(width=1600,height=900,fps=24,duration=235,accent='#d8ed75',scenes=scenes,audio=audio,captions=False)
p=call('project_update',projectId=p['id'],expectedRevision=p['revision'],timeline=timeline,assetIds=ids)
exp=call('project_export',projectId=p['id']);shutil.copyfile(exp['filePath'],root/'Showcase-edit.json')
job=call('render_export',projectId=p['id'],expectedRevision=p['revision'])
print('Rendering',job['id'],flush=True)
while True:
 j=call('job_get',jobId=job['id'])
 if j['status'] in ['done','completed','succeeded','failed','cancelled']:
  print(j,flush=True);break
 print(j['status'],j.get('progress'),flush=True);time.sleep(15)
if 'result' in j and j['result'] and 'filename' in j['result']:shutil.copyfile(Path(exp['filePath']).parent/j['result']['filename'],root/'Team_DOOM_Showcase_Picture_Cut.mp4')

