# Run after every data.js change (Mac only): python3 tools/refresh_search_text.py
# Copies the text from data.js into the pages so search engines can read it without JavaScript.

import tempfile,datetime,subprocess,json,re,html,os,glob
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')); S='./'; U='https://janceellee.github.io/nicole-echague/'
js='var window={};\n'+open(S+'data.js').read()+'\nJSON.stringify({c:window.CASES,w:window.WEBSITES,k:window.SKILLS,s:window.SYSTEMS,i:window.INTEGRATIONS})'
tmp=tempfile.mkdtemp()+'/e.js'; open(tmp,'w').write(js)
D=json.loads(subprocess.run(['osascript','-l','JavaScript',tmp],capture_output=True,text=True,check=True).stdout)
e=lambda x:html.escape(str(x))
T={'belkin-membership':'WooCommerce Membership Website with Salesforce','fulfillment-switch':'Salesforce to 3PL Warehouse API Integration','partner-invoicing':'Salesforce Partner Portal Invoicing and Price Books','patient-email':'Salesforce Bulk Email with Opt-Outs','invoice-automation':'Salesforce Invoice Automation with Apex','ai-concierge':'Intercom Fin AI Texting with Salesforce','phone-panel':'Twilio Phone and SMS Panel in Salesforce','partner-portals':'Salesforce Experience Cloud Partner Portals','ehr-sync':'EHR to Salesforce Integration','lead-automation':'Salesforce Speed-to-Lead Automation','intake-forms':'Website Forms to Salesforce Integration','sms-guardrails':'SMS Quiet Hours in Salesforce','qr-tracking':'QR Code Scan Tracking in Salesforce','concierge-queue':'Salesforce Task Automation and Email Alerts','order-error-report':'Zapier Failed-Order Report in Google Sheets'}
li=lambda xs:''.join(f'<li>{e(x)}</li>' for x in xs)
for c in D['c']:
    f=S+f"case-{c['id']}.html"; x=open(f).read(); t=T[c['id']]+' | Nicole Echague'; u=U+f"case-{c['id']}.html"
    x=re.sub(r'<title>.*?</title>',lambda m:f'<title>{e(t)}</title>',x)
    x=re.sub(r'(property="og:title" content=")[^"]*',lambda m:m.group(1)+e(t),x)
    x=re.sub(r'\n?<script type="application/ld\+json">.*?</script>','',x,flags=re.S)
    ld=[{"@context":"https://schema.org","@type":"Article","headline":T[c['id']],"description":c['summary'],"image":U+f"assets/og/{c['id']}.jpg","datePublished":c['released'],"author":{"@type":"Person","name":"Nicole Echague","url":U},"mainEntityOfPage":u},
        {"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":U},{"@type":"ListItem","position":2,"name":"Builds","item":U+"work.html"},{"@type":"ListItem","position":3,"name":c['title'],"item":u}]}]
    x=x.replace('</head>','<script type="application/ld+json">'+json.dumps(ld,ensure_ascii=False).replace('</','<\\/')+'</script>\n</head>')
    body=f'''<div class="wrap"><div class="case-hero"><p><a href="work.html">Builds</a></p><h1>{e(c['title'])}</h1><p>{e(c['summary'])}</p></div><article class="case-main"><h2>What wasn't working</h2><p>{e(c['problem'])}</p><h2>How I worked through it</h2><ol>{li(c['approach'])}</ol><h2>Components</h2><ul>{li(b['type']+': '+b['name'] for b in c['build'])}</ul><h2>What changed</h2><ul>{li(c['outcome'])}</ul><h2>Lesson learned</h2><p>{e(c['lesson'])}</p><h2>Stack</h2><p>{e(', '.join(c['stack']))}</p><h2>Related projects</h2><ul>'''+''.join(f'<li><a href="case-{o["id"]}.html">{e(o["title"])}</a></li>' for o in sorted([o for o in D["c"] if o is not c],key=lambda o:-len(set(o["categories"])&set(c["categories"])))[:3])+'''</ul><p><a href="contact.html">Tell me what\'s slowing you down</a></p></article></div>'''
    x,n=re.subn(r'(<main data-page="case"[^>]*>).*?(</main>)',lambda m:m.group(1)+body+m.group(2),x,flags=re.S); assert n==1
    open(f,'w').write(x)
def fill(page,i,h):
    p=S+page; x=open(p).read(); pat=r'(<div[^>]*id="%s"[^>]*>)(?:<!--s-->.*?<!--/s-->)?(</div>)'%i
    x,n=re.subn(pat,lambda m:m.group(1)+'<!--s-->'+h+'<!--/s-->'+m.group(2),x,flags=re.S); assert n==1,(page,i); open(p,'w').write(x)
fill('work.html','work-grid',''.join(f'<a class="card" href="case-{c["id"]}.html"><h3>{e(c["title"])}</h3><p>{e(c["summary"])}</p></a>' for c in sorted(D['c'],key=lambda c:c['released'],reverse=True)))
fill('websites.html','sites-grid',''.join(f'<article><img src="{w["shot"]}" alt="Home page of the {e(w["title"])} website" loading="lazy" width="1440" height="900"><h3>{e(w["title"])}</h3><p>{e(w["client"])}. {e(w["blurb"])}</p></article>' for w in D['w']))
fill('skills.html','skill-groups',''.join(f'<div><h3>{e(g["group"])}</h3><ul>{li(i["name"] for i in g["items"])}</ul></div>' for g in D['k']))
fill('systems.html','sys-grid',''.join(f'<div><b>{e(s["title"])}</b><p>{e(s["text"])}</p></div>' for s in D['s']))
fill('systems.html','int-grid',''.join(f'<div><h3>{e(x["title"])}</h3><p>{e(x["from_"])} to {e(x["to"])}. {e(x["text"])}</p></div>' for x in D['i']))
p=S+'site.js'; x=open(p).read(); x=x.replace('      document.title = `${c.title} · ${S.name}`;\n',''); open(p,'w').write(x)
p=S+'sitemap.xml'; x=open(p).read(); x=re.sub(r'(</loc>)(<lastmod>.*?</lastmod>)?',r'\1<lastmod>'+datetime.date.today().isoformat()+r'</lastmod>',x); open(p,'w').write(x)
for f in sorted(glob.glob(S+'case-*.html')):
    s=open(f).read(); json.loads(re.search(r'ld\+json">(.*?)</script>',s,re.S).group(1)); print(os.path.basename(f),len(re.sub('<[^>]+>',' ',s[s.index('<main'):]).split()),re.search('<title>(.*?)</title>',s).group(1))
