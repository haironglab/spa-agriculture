const entries = [
  ['干香菇如何泡发？','先用清水冲掉表面的浮尘，再用干净的温水浸泡，直到菇柄也变软。泡菇水静置后，取上层清液煮汤，香味更浓。','Rehydrating shiitake','Rinse off any dust, then soak in clean warm water until the stems soften. Let the liquid settle and add the clear portion to your soup before boiling.'],
  ['羊肚菌的清洗要点','羊肚菌表面的凹槽容易藏沙。沿菌柄纵向剖开，用流水轻轻冲洗内部与菌盖，检查褶皱后充分煮熟，切勿生食。','Cleaning morels','Split morels lengthwise, rinse inside and out under running water and check the folds for grit. Cook thoroughly and never eat raw.'],
  ['鲜平菇如何保存？','暂时不吃的平菇无需提前清洗。用干净纸袋包装，放入冰箱冷藏，尽快烹调，减少水汽积聚对质地的影响。','Storing oyster mushrooms','Leave the mushrooms unwashed until needed. Refrigerate in a clean paper bag and use promptly to avoid excess moisture.']
]
export default function News({ en }) {
  return <section className="page"><div className="wrap section"><div className="kicker">Journal</div><h2>{en ? 'Mushroom notes' : '菌菇资讯'}</h2>
    {entries.map(([title, text, name, body]) => <details key={name}><summary>{en ? name : title}</summary><p>{en ? body : text}</p></details>)}
  </div></section>
}
