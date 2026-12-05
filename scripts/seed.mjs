import { MongoClient } from "mongodb";
import "dotenv/config";
const uri=process.env.MONGODB_URI;
if(!uri){console.error("Set MONGODB_URI first");process.exit(1)}
const client=new MongoClient(uri);
await client.connect();
const db=client.db(process.env.MONGODB_DB||"nexora");
const articles=[
{slug:"ai-tools-for-everyday-life",title:"كيف تساعدك أدوات الذكاء الاصطناعي في حياتك اليومية؟",category:"Technology",excerpt:"دليل عملي للتعرف على استخدامات الذكاء الاصطناعي في التعلم والعمل وتنظيم الوقت.",body:"أصبحت أدوات الذكاء الاصطناعي جزءًا مهمًا من طريقة تعلمنا وعملنا. يمكن استخدامها لتلخيص النصوص، وتنظيم الأفكار، وشرح المفاهيم، وتحسين الكتابة.\\n\\nابدأ بمهمة صغيرة وواضحة، وراجع النتائج دائمًا قبل الاعتماد عليها، ولا تشارك معلوماتك الشخصية أو السرية.",language:"ar",published:true,createdAt:new Date()},
{slug:"build-better-learning-habits",title:"5 خطوات لبناء عادات تعلم أفضل",category:"Education",excerpt:"خطوات بسيطة تساعدك على التعلم باستمرار دون ضغط.",body:"قسّم الهدف الكبير إلى مهام صغيرة. خصص وقتًا ثابتًا للتعلم، وابتعد عن المشتتات، واختبر فهمك بالتطبيق، ثم راجع تقدمك أسبوعيًا.",language:"ar",published:true,createdAt:new Date()},
{slug:"healthy-digital-balance",title:"كيف تحقق توازنًا صحيًا مع العالم الرقمي؟",category:"Lifestyle",excerpt:"أفكار عملية لإدارة وقت الشاشة وتحسين التركيز.",body:"ابدأ بملاحظة الوقت الذي تقضيه أمام الشاشات. حدد أوقاتًا خالية من الهاتف، وأوقف التنبيهات غير الضرورية، وخذ فواصل منتظمة.",language:"ar",published:true,createdAt:new Date()}
];
for(const a of articles) await db.collection("articles").updateOne({slug:a.slug},{$setOnInsert:a},{upsert:true});
await db.collection("users").createIndex({email:1},{unique:true});
await db.collection("articles").createIndex({slug:1},{unique:true});
console.log("NEXORA seed completed");await client.close();