import json,re,statistics as S,sys
W=json.load(open('timeline/words.json')); W=W['words'] if isinstance(W,dict) else W
for w in W: w['n']=re.sub(r"[^a-z0-9']","",w['word'].lower())
P=json.load(open(sys.argv[1]))
prev=-1; st=[]
for i,(sid,c,scene,ex) in enumerate(P):
    if i==0: st.append(0); prev=0; continue
    t=next(w['start'] for w in W if w['start']>prev+0.05 and w['n']==c); st.append(t-0.12); prev=t
D=round(W[-1]['end']+1.2,2); shots=[]
for i,(sid,c,scene,ex) in enumerate(P):
    s0=round(st[i],2); s1=round(st[i+1],2) if i+1<len(P) else D
    line=' '.join(w['word'] for w in W if s0-0.05<=w['start']<s1-0.05)
    d={'id':sid,'start':s0,'end':s1,'line':line,'scene':scene,'capY':0.78}; d.update(ex); shots.append(d)
dur=[x['end']-x['start'] for x in shots]
print(len(shots),'shots median',round(S.median(dur),2),'min',round(min(dur),2),'max',round(max(dur),2),'total',D)
music=[{'start':0,'end':shots[6]['start'],'mood':'playful','intensity':0.45},{'start':shots[6]['start'],'end':shots[25]['start'],'mood':'hopeful','intensity':0.5},{'start':shots[25]['start'],'end':shots[28]['start'],'mood':'calm','intensity':0.35},{'start':shots[28]['start'],'end':D,'mood':'playful','intensity':0.5}]
json.dump({'title':'The Fridge Made of Clay','duration':D,'music':music,'shots':shots},open('story/shots.json','w'),indent=1)
for x in shots: print(x['id'],x['start'],x['end'],x['line'][:60])
