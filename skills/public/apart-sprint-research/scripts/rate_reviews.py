"""Infer rubric scores (impact, execution, presentation; 1-5) from each public judge critique.
Usage: LLM_API_KEY=... python3 rate_reviews.py <dir with reviews2.json> <model id> <out.json>
Run with two different models and average; calibrate on a past sprint with announced winners."""
import json,sys,os,re,concurrent.futures as cf
from openai import OpenAI
D,MODEL,OUT=sys.argv[1],sys.argv[2],sys.argv[3]
key=os.environ["LLM_API_KEY"]  # e.g. a Nebius Token Factory key
cl=OpenAI(base_url=os.environ.get("LLM_BASE_URL","https://api.tokenfactory.nebius.com/v1"),api_key=key,timeout=60)
RUB="""Judges of an AI-safety research hackathon scored each project 1-5 (0.1 steps) on three criteria, then wrote a short public critique. You see only the critique. Infer the scores the judge most likely gave.
Impact Potential & Innovation: 1 negligible; 2 limited, generic approach; 3 moderate, some novelty; 4 significant, original approach others could build on; 5 exceptional, genuinely novel, opens a direction.
Execution Quality: 1 seriously flawed; 2 weak, significant gaps; 3 competent given the short duration; 4 strong, thorough, convincing validation; 5 exceptional, rigorous, unusually robust.
Presentation & Clarity: 1 incomprehensible; 2 hard to follow; 3 clear enough; 4 well presented; 5 exceptionally clear.
Judges' public critiques are often polite; weigh concrete praise and concrete criticism, not tone alone. If a criterion is not mentioned, infer from the overall tone.
Return only JSON: {"impact": x, "execution": y, "presentation": z}"""
R=json.load(open(D+'/reviews2.json'))
jobs=[(o['slug'],k,r) for o in R for k,r in enumerate(o['reviews'])]
def rate(j):
    for a in range(4):
        try:
            m=cl.chat.completions.create(model=MODEL,temperature=0,max_tokens=4000,messages=[{"role":"system","content":RUB},{"role":"user","content":"Critique:\n"+j[2]}])
            t=m.choices[0].message.content or ""
            d=json.loads(re.findall(r'\{[^{}]*\}',t)[-1])
            return dict(slug=j[0],k=j[1],**{x:float(d[x]) for x in ("impact","execution","presentation")})
        except Exception as e: err=str(e)[:100]
    return dict(slug=j[0],k=j[1],err=err)
with cf.ThreadPoolExecutor(12) as ex: res=list(ex.map(rate,jobs))
json.dump(res,open(OUT,'w')); print(MODEL,len(res),"rated,",sum('err' in r for r in res),"errors")
