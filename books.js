/* 汇总各册教材：content.js（一年级下册）+ data/*.js（其它册） */
const BOOKS = [
  {id:'g1a',grade:1,term:'上'},{id:'g1b',grade:1,term:'下'},
  {id:'g2a',grade:2,term:'上'},{id:'g2b',grade:2,term:'下'},
  {id:'g3a',grade:3,term:'上'},{id:'g3b',grade:3,term:'下'},
  {id:'g4a',grade:4,term:'上'},{id:'g4b',grade:4,term:'下'},
  {id:'g5a',grade:5,term:'上'},{id:'g5b',grade:5,term:'下'}
];
BOOKS.forEach(b=>{ b.units=BOOK_DATA[b.id]||[]; b.name=`${'一二三四五'[b.grade-1]}年级${b.term}册`; });
// 课文里出现但没登记的角色，给个默认头像，免得页面报错
BOOKS.forEach(b=>b.units.forEach(u=>u.lines.forEach(l=>{
  if(l.w && !CAST[l.w]) CAST[l.w]={name:l.w.replace(/([a-z])([A-Z])/g,'$1 $2'), em:'🙂', g:'f'};
})));
BOOKS.forEach(b=>b.units.forEach(u=>{ u.scene ||= [u.cover||'📘']; u.words ||= []; u.lines ||= []; }));
