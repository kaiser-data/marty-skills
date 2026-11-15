"""Fetch every entry of an Apart sprint and its public judge reviews.
Usage: python3 fetch_reviews.py <name> </sprints/...-sprint-path> <out_dir>
Writes <out_dir>/reviews2.json: [{slug,title,reviews:[...],place}]; place = 1st..4th if announced."""
import sys,os,re,html,json,time,urllib.request,concurrent.futures as cf
name,url,D=sys.argv[1],sys.argv[2],sys.argv[3]
os.makedirs(D+'/p',exist_ok=True)
def get(u):
    for a in range(3):
        try: return urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=30).read().decode('utf-8','ignore')
        except Exception: time.sleep(2)
    return ''
s=get('https://apartresearch.com'+url)
slugs=sorted(set(re.findall(r'/sprints/projects/[a-z0-9-]+',s)))
place={}
for m in re.finditer(r'(1st|2nd|3rd|4th) place',s):
    sl=re.findall(r'/sprints/projects/[a-z0-9-]+',s[max(0,m.start()-1500):m.start()+200])
    if sl: place[sl[-1]]=m.group(1)
def one(sl):
    fn=D+'/p/'+sl.split('/')[-1]+'.html'
    if not os.path.exists(fn): open(fn,'w').write(get('https://apartresearch.com'+sl))
    p=open(fn).read()
    i=p.find('id="reviews"'); j=p.find('Cite this project',i); seg=p[i:j] if i>0 else ''
    seg=re.sub(r'<dialog.*?</dialog>','',seg,flags=re.S)
    revs=[re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>',' ',x))).strip() for x in re.findall(r'<li class="project-review[^"]*">(.*?)</li>',seg,flags=re.S)]
    t=html.unescape((re.search(r'<title>(.*?)</title>',p) or [0,''])[1])
    return {'slug':sl.split('/')[-1],'title':t,'reviews':[r for r in revs if r],'place':place.get(sl)}
with cf.ThreadPoolExecutor(4) as ex: out=list(ex.map(one,slugs))
json.dump(out,open(D+'/reviews2.json','w'))
from collections import Counter
print(name,len(out),"entries",sorted(Counter(len(o['reviews']) for o in out).items()),"placed:",{o['place']:len(o['reviews']) for o in out if o['place']})
