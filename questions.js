// QUESTIONS DATABASE — Year 6 SATs
const PASSAGES = {
grime: "The Rise of Grime\n\nGrime music burst onto the UK scene in the early 2000s, born in the tower blocks and pirate radio stations of East London. Artists like Dizzee Rascal and Wiley took the raw energy of garage music and mixed it with rapid-fire lyrics and heavy electronic beats. The tempo was faster, the bass was deeper, and the attitude was unapologetically street.\n\nFor years, grime remained underground \u2014 ignored by mainstream radio and dismissed by the music industry. But the artists didn\u2019t give up. They built their own platforms, released music independently, and connected directly with fans through social media.\n\nBy 2015, grime had exploded. Stormzy\u2019s rise proved that an artist could top the charts without a major label behind them. His debut album, \u2018Gang Signs & Prayer\u2019, became the first grime album to reach number one in the UK. It was a watershed moment \u2014 proof that authenticity and talent could triumph over industry gatekeeping.\n\nToday, grime\u2019s influence can be heard across UK music, from drill to Afroswing. Its legacy isn\u2019t just musical \u2014 it showed a generation that you don\u2019t need permission to create something extraordinary.",
trainers: "The Trainer Game\n\nFor decades, trainers were just shoes \u2014 something you wore to the gym or to play football. But somewhere around the 1980s, that changed. Hip-hop artists like Run-DMC wore Adidas Superstars on stage and in music videos, turning athletic footwear into a fashion statement.\n\nToday, the trainer industry is worth billions. Limited edition releases \u2014 known as \u2018drops\u2019 \u2014 can sell out in seconds. People queue for hours, sometimes camping overnight, for the chance to own a rare pair. Some trainers that retail for \u00a3150 can resell for over \u00a31,000 on platforms like StockX and eBay.\n\nBut it\u2019s not just about money. For many young people, trainers are a form of self-expression. The shoes you wear say something about who you are \u2014 your taste, your knowledge of culture, your attention to detail. A clean pair of fresh kicks can boost your confidence in a way that\u2019s hard to explain.\n\nCritics argue that trainer culture encourages materialism and puts pressure on young people to spend money they don\u2019t have. There\u2019s truth in that. But at its best, sneaker culture is creative, communal, and deeply connected to music and street culture. It\u2019s fashion from the ground up \u2014 literally.",
gym: "The Science of Getting Stronger\n\nWhen you lift weights, you\u2019re not just building muscle \u2014 you\u2019re triggering a complex chain of biological events. During exercise, tiny tears form in your muscle fibres. This sounds harmful, but it\u2019s actually the key to getting stronger. Your body repairs these tears during rest, building the fibres back thicker and more resilient than before.\n\nThis process \u2014 called muscle hypertrophy \u2014 is why rest days are just as important as training days. Without adequate recovery, your muscles can\u2019t rebuild properly, leading to fatigue, injury, and diminishing returns. Most experts recommend at least 48 hours of rest before training the same muscle group again.\n\nNutrition plays an equally crucial role. Protein provides the building blocks your body needs for repair. Carbohydrates fuel your workouts, while healthy fats support hormone production. Many young athletes underestimate the importance of eating enough \u2014 you can\u2019t build a house without bricks.\n\nProgressive overload is the principle that drives improvement. By gradually increasing the weight, reps, or intensity of your training, you force your body to continually adapt. This is why keeping a training log is so valuable \u2014 it lets you track your progress and ensure you\u2019re always moving forward, even if the gains feel slow.",
foxes: "The Hidden Life of Urban Foxes\n\nAt dusk in cities across Britain, a different world comes alive. Urban foxes emerge from their dens beneath garden sheds, abandoned buildings, and railway embankments to begin their nightly patrols. These adaptable creatures have become as much a part of city life as pigeons and squirrels, yet most people know surprisingly little about them.\n\nRed foxes first began colonising British cities in the 1930s, when suburban expansion created the perfect habitat: a patchwork of gardens, parks, and alleyways offering abundant food and shelter. Today, it\u2019s estimated that around 150,000 foxes live in urban areas across the UK \u2014 roughly one-third of the total population.\n\nTheir diet is remarkably varied. Urban foxes eat everything from earthworms and berries to takeaway leftovers and pet food left outdoors. They\u2019re opportunistic omnivores, meaning they\u2019ll eat almost anything available. Studies have shown that urban foxes actually have a more diverse diet than their rural cousins, who rely more heavily on rabbits and voles.\n\nDespite their proximity to humans, urban foxes remain essentially wild animals. They\u2019re territorial, marking their boundaries with scent, and they communicate through a range of vocalisations \u2014 including the eerie screaming sound that keeps many city-dwellers awake at night. Far from being pests, foxes play an important role in urban ecosystems, controlling rat and mouse populations and scavenging waste that might otherwise attract less welcome visitors."
};

const QUESTIONS = {
maths: {
"Place Value": [
{q:"What is the value of the digit 7 in 3,745,210?",type:"mc",options:["7,000","70,000","700,000","7,000,000"],answer:2,explanation:"The 7 is in the hundred thousands column = 700,000."},
{q:"A music festival sold 2,456,789 tickets. Round to the nearest hundred thousand.",type:"mc",options:["2,400,000","2,500,000","2,460,000","2,450,000"],answer:1,explanation:"The ten-thousands digit is 5, so round up to 2,500,000."},
{q:"Write 'three million, forty-five thousand and six' in digits.",type:"short",answer:"3045006",accept:["3,045,006","3045006"],explanation:"3,000,000 + 45,000 + 6 = 3,045,006."},
{q:"Order smallest to largest: 3.45, 3.405, 3.5, 3.05",type:"mc",options:["3.05, 3.405, 3.45, 3.5","3.05, 3.45, 3.405, 3.5","3.405, 3.05, 3.45, 3.5","3.5, 3.45, 3.405, 3.05"],answer:0,explanation:"3.050 < 3.405 < 3.450 < 3.500."},
{q:"A DJ's speaker costs £1,234,567. What is the value of the digit 2?",type:"mc",options:["2,000","20,000","200,000","2,000,000"],answer:2,explanation:"2 is in the hundred thousands place = 200,000."},
{q:"What is 10,000 more than 895,230?",type:"short",answer:"905230",accept:["905,230","905230"],explanation:"895,230 + 10,000 = 905,230."},
{q:"Which is larger: 14,509 or 14,590?",type:"mc",options:["14,509","14,590","They are equal","Cannot tell"],answer:1,explanation:"14,590 > 14,509."},
{q:"Largest to smallest: -3, 5, -7, 0, 2",type:"mc",options:["5, 2, 0, -3, -7","-7, -3, 0, 2, 5","5, 2, 0, -7, -3","0, 2, 5, -3, -7"],answer:0,explanation:"5 > 2 > 0 > -3 > -7."},
{q:"A rapper's song got 4,567,000 streams. Write in words.",type:"mc",options:["Four million, fifty-six thousand, seven hundred","Four million, five hundred and sixty-seven thousand","Forty-five million, sixty-seven thousand","Four thousand, five hundred and sixty-seven"],answer:1,explanation:"4,567,000 = four million, five hundred and sixty-seven thousand."},
{q:"What is 1,000,000 - 1?",type:"short",answer:"999999",accept:["999,999","999999"],explanation:"1,000,000 - 1 = 999,999."},
{q:"A fashion brand sold 3.45 million items. Write as a number.",type:"short",answer:"3450000",accept:["3,450,000","3450000"],explanation:"3.45 million = 3,450,000."},
{q:"Which number is closest to 50,000?",type:"mc",options:["49,099","50,890","49,512","50,499"],answer:2,explanation:"49,512 is 488 away — the closest."}
],
"Four Operations": [
{q:"Ethan buys 3 pairs of trainers at £47 each. Total?",type:"short",answer:"141",accept:["141","£141"],explanation:"3 × 47 = £141."},
{q:"A gym has 2,456 members. 789 leave, 1,205 join. Total now?",type:"short",answer:"2872",accept:["2872","2,872"],explanation:"2,456 - 789 + 1,205 = 2,872."},
{q:"4,568 × 7 = ?",type:"mc",options:["31,476","31,976","31,756","32,976"],answer:1,explanation:"4,568 × 7 = 31,976."},
{q:"1,248 songs split into 8 playlists. Songs per playlist?",type:"short",answer:"156",accept:["156"],explanation:"1,248 ÷ 8 = 156."},
{q:"23,456 + 8,789 = ?",type:"short",answer:"32245",accept:["32245","32,245"],explanation:"23,456 + 8,789 = 32,245."},
{q:"A fashion brand makes 356 t-shirts per day. How many in 23 days?",type:"mc",options:["7,188","8,188","8,088","8,148"],answer:1,explanation:"356 × 23 = 8,188."},
{q:"9,003 - 4,567 = ?",type:"short",answer:"4436",accept:["4436","4,436"],explanation:"9,003 - 4,567 = 4,436."},
{q:"24 reps × 3 times/day × 15 days = total reps?",type:"mc",options:["1,080","1,180","1,200","960"],answer:0,explanation:"24 × 3 × 15 = 1,080."},
{q:"13,542 ÷ 6 = ?",type:"mc",options:["2,257","2,250","2,267","2,357"],answer:0,explanation:"13,542 ÷ 6 = 2,257."},
{q:"Concert venue: 12 sections × 345 seats. Total seats?",type:"short",answer:"4140",accept:["4140","4,140"],explanation:"12 × 345 = 4,140."},
{q:"Remainder when 2,573 ÷ 9?",type:"mc",options:["5","7","8","4"],answer:2,explanation:"285 × 9 = 2,565. Remainder = 8."},
{q:"5,000 - 1,237 - 896 = ?",type:"short",answer:"2867",accept:["2867","2,867"],explanation:"5,000 - 1,237 = 3,763 - 896 = 2,867."}
],
"Fractions & Percentages": [
{q:"What is ¾ of 240?",type:"short",answer:"180",accept:["180"],explanation:"240 ÷ 4 × 3 = 180."},
{q:"Write 0.35 as a fraction in simplest form.",type:"mc",options:["35/100","7/20","7/10","35/10"],answer:1,explanation:"35/100 = 7/20."},
{q:"Trainers cost £80, 25% off. Sale price?",type:"short",answer:"60",accept:["60","£60"],explanation:"25% of 80 = 20. 80 - 20 = £60."},
{q:"⅔ + ¼ = ?",type:"mc",options:["11/12","3/7","5/6","7/12"],answer:0,explanation:"8/12 + 3/12 = 11/12."},
{q:"Write ⅗ as a percentage.",type:"short",answer:"60",accept:["60","60%"],explanation:"3 ÷ 5 = 0.6 = 60%."},
{q:"What is 5/8 of 120?",type:"short",answer:"75",accept:["75"],explanation:"120 ÷ 8 × 5 = 75."},
{q:"Smallest to largest: 0.75, ⅔, 70%, ⅘",type:"mc",options:["⅔, 70%, 0.75, ⅘","70%, ⅔, 0.75, ⅘","⅔, 0.75, 70%, ⅘","70%, 0.75, ⅔, ⅘"],answer:0,explanation:"⅔=0.667, 70%=0.7, 0.75, ⅘=0.8."},
{q:"3/7 × 14 = ?",type:"short",answer:"6",accept:["6"],explanation:"14 ÷ 7 × 3 = 6."},
{q:"Hoodie £60, reduced by ⅓. Sale price?",type:"short",answer:"40",accept:["40","£40"],explanation:"⅓ of 60 = 20. 60 - 20 = £40."},
{q:"Write 0.125 as a fraction in simplest form.",type:"mc",options:["1/8","1/4","125/100","1/5"],answer:0,explanation:"0.125 = 125/1000 = 1/8."},
{q:"45kg + 20% increase = ?",type:"short",answer:"54",accept:["54","54kg"],explanation:"20% of 45 = 9. 45 + 9 = 54kg."},
{q:"2⅓ - 1¾ = ?",type:"mc",options:["7/12","1/12","½","5/12"],answer:0,explanation:"28/12 - 21/12 = 7/12."}
],
"Ratio & Proportion": [
{q:"Smoothie ratio fruit:yoghurt = 3:2. 600ml fruit → yoghurt?",type:"short",answer:"400",accept:["400","400ml"],explanation:"600 ÷ 3 × 2 = 400ml."},
{q:"Gym class of 30, boys:girls = 2:3. How many boys?",type:"short",answer:"12",accept:["12"],explanation:"30 ÷ 5 × 2 = 12."},
{q:"Playlist hip-hop:grime = 5:3. 40 hip-hop → grime?",type:"short",answer:"24",accept:["24"],explanation:"40 ÷ 5 × 3 = 24."},
{q:"5 protein bars = £4.50. Price of 8?",type:"mc",options:["£7.20","£6.80","£7.50","£8.00"],answer:0,explanation:"£0.90 each × 8 = £7.20."},
{q:"Recipe for 4 uses 300g pasta. How much for 10?",type:"short",answer:"750",accept:["750","750g"],explanation:"75g each × 10 = 750g."},
{q:"Trainers:boots = 5:2. 35 trainers → boots?",type:"short",answer:"14",accept:["14"],explanation:"35 ÷ 5 × 2 = 14."},
{q:"3 gym sessions burn 1,200 cal. How many in 7?",type:"short",answer:"2800",accept:["2800","2,800"],explanation:"400 per session × 7 = 2,800."},
{q:"Black:white fabric = 4:1. 2.4m black → white?",type:"mc",options:["0.6m","0.8m","1.2m","0.4m"],answer:0,explanation:"2.4 ÷ 4 = 0.6m."},
{q:"Protein:milk = 1:4. 50g powder → milk?",type:"short",answer:"200",accept:["200","200ml"],explanation:"50 × 4 = 200."},
{q:"Class of 28, grime:drill = 3:4. Drill fans?",type:"short",answer:"16",accept:["16"],explanation:"28 ÷ 7 × 4 = 16."}
],
"Algebra": [
{q:"If n = 5, what is 3n + 7?",type:"short",answer:"22",accept:["22"],explanation:"3×5 + 7 = 22."},
{q:"Solve: 4x = 28",type:"short",answer:"7",accept:["7","x=7","x = 7"],explanation:"x = 28 ÷ 4 = 7."},
{q:"Sequence: 3, 8, 13, 18, ___?",type:"short",answer:"23",accept:["23"],explanation:"+5 each time. 18 + 5 = 23."},
{q:"Saves £n/week. 12 weeks = £84. n = ?",type:"short",answer:"7",accept:["7","£7"],explanation:"84 ÷ 12 = 7."},
{q:"y = 2x + 3, when x = 6. y = ?",type:"short",answer:"15",accept:["15"],explanation:"12 + 3 = 15."},
{q:"Solve: 3x + 5 = 20",type:"short",answer:"5",accept:["5","x=5","x = 5"],explanation:"3x = 15, x = 5."},
{q:"'Multiply by 4, subtract 3' as expression?",type:"mc",options:["4n - 3","3n - 4","4(n - 3)","3(n - 4)"],answer:0,explanation:"4n - 3."},
{q:"Gym class costs £p. 4 classes = £36. p = ?",type:"short",answer:"9",accept:["9","£9"],explanation:"36 ÷ 4 = 9."},
{q:"☐ × 6 - 4 = 32. ☐ = ?",type:"short",answer:"6",accept:["6"],explanation:"☐ × 6 = 36. ☐ = 6."},
{q:"Sequence starts at 2, +6 each time. 10th term?",type:"short",answer:"56",accept:["56"],explanation:"2 + (9×6) = 56."},
{q:"2 protein bags + £3 shaker = £21. One bag?",type:"short",answer:"9",accept:["9","£9"],explanation:"2b = 18, b = 9."}
],
"Measurement": [
{q:"How many ml in 3.5 litres?",type:"short",answer:"3500",accept:["3500","3,500"],explanation:"3.5 × 1000 = 3,500ml."},
{q:"2.5km in metres?",type:"short",answer:"2500",accept:["2500","2,500"],explanation:"2.5 × 1000 = 2,500m."},
{q:"4,200g in kg?",type:"mc",options:["42kg","4.2kg","0.42kg","420kg"],answer:1,explanation:"4,200 ÷ 1000 = 4.2kg."},
{q:"Gym mat 2m × 1.5m. Area?",type:"mc",options:["3m²","3.5m²","7m²","2.5m²"],answer:0,explanation:"2 × 1.5 = 3m²."},
{q:"3 hours 25 minutes = how many minutes?",type:"short",answer:"205",accept:["205"],explanation:"180 + 25 = 205."},
{q:"750ml bottles to fill 6L?",type:"short",answer:"8",accept:["8"],explanation:"6000 ÷ 750 = 8."},
{q:"400m track. Laps for 5km?",type:"mc",options:["10","12","12.5","15"],answer:2,explanation:"5000 ÷ 400 = 12.5."},
{q:"30g/shake, 900g tub. How many shakes?",type:"short",answer:"30",accept:["30"],explanation:"900 ÷ 30 = 30."},
{q:"Square, sides 15cm. Perimeter?",type:"short",answer:"60",accept:["60","60cm"],explanation:"15 × 4 = 60cm."},
{q:"14:45 + 2h 35min = ?",type:"mc",options:["17:20","16:20","17:10","16:80"],answer:0,explanation:"14:45 + 2h = 16:45 + 35min = 17:20."}
],
"Geometry": [
{q:"Triangle: base 12cm, height 8cm. Area?",type:"short",answer:"48",accept:["48","48cm²"],explanation:"½ × 12 × 8 = 48cm²."},
{q:"Degrees in a right angle?",type:"short",answer:"90",accept:["90","90°"],explanation:"90°."},
{q:"Triangle angles: 65° + 45° + ? = 180°",type:"short",answer:"70",accept:["70","70°"],explanation:"180 - 65 - 45 = 70°."},
{q:"One pair of parallel sides = which shape?",type:"mc",options:["Rectangle","Trapezium","Rhombus","Kite"],answer:1,explanation:"Trapezium."},
{q:"Cube edge 5cm. Volume?",type:"short",answer:"125",accept:["125","125cm³"],explanation:"5 × 5 × 5 = 125cm³."},
{q:"Radius 7cm. Diameter?",type:"short",answer:"14",accept:["14","14cm"],explanation:"2 × 7 = 14cm."},
{q:"Triangular prism — how many faces?",type:"mc",options:["4","5","6","3"],answer:1,explanation:"5 faces."},
{q:"6 faces, 12 edges, 8 vertices = ?",type:"mc",options:["Sphere","Cylinder","Cuboid","Pyramid"],answer:2,explanation:"Cuboid."},
{q:"Origin → 3 right, 5 up. Coordinates?",type:"mc",options:["(5, 3)","(3, 5)","(3, -5)","(-3, 5)"],answer:1,explanation:"(3, 5)."},
{q:"Angles around a point = ?",type:"short",answer:"360",accept:["360","360°"],explanation:"360°."},
{q:"Rectangle 8cm × 3cm. Area?",type:"short",answer:"24",accept:["24","24cm²"],explanation:"8 × 3 = 24cm²."}
],
"Statistics": [
{q:"Mean of 4, 7, 9, 12, 8?",type:"short",answer:"8",accept:["8"],explanation:"40 ÷ 5 = 8."},
{q:"Range of 3, 15, 7, 22, 10?",type:"short",answer:"19",accept:["19"],explanation:"22 - 3 = 19."},
{q:"45, 52, 38, 52, 48. Mode?",type:"short",answer:"52",accept:["52"],explanation:"52 appears most."},
{q:"Median of 3, 7, 1, 9, 5?",type:"short",answer:"5",accept:["5"],explanation:"Ordered: 1,3,5,7,9. Middle = 5."},
{q:"90° of pie chart = what fraction?",type:"mc",options:["½","¼","⅓","⅕"],answer:1,explanation:"90/360 = ¼."},
{q:"Bench press: 40,55,35,60,45 kg. Mean?",type:"short",answer:"47",accept:["47","47kg"],explanation:"235 ÷ 5 = 47."},
{q:"Downloads Mon-Fri: 5,8,3,7,12. Total?",type:"short",answer:"35",accept:["35"],explanation:"35."},
{q:"Most affected by outliers?",type:"mc",options:["Mode","Median","Mean","Range"],answer:2,explanation:"Mean."},
{q:"12, 15, 12, 18, 12, 20. Mode?",type:"short",answer:"12",accept:["12"],explanation:"12 appears 3 times."},
{q:"Press-ups: 20,25,30,35,40,45,50. Median?",type:"short",answer:"35",accept:["35"],explanation:"4th value = 35."}
]
},
reading: {
"Music Passage": [
{passage:"grime",q:"Where did grime music originate?",type:"mc",options:["South London studios","East London tower blocks and pirate radio","Manchester nightclubs","Birmingham studios"],answer:1,explanation:"'Born in the tower blocks and pirate radio stations of East London'."},
{passage:"grime",q:"What does 'watershed moment' mean here?",type:"mc",options:["Something about water","A turning point","A disappointment","Confusion"],answer:1,explanation:"A watershed moment = a crucial turning point."},
{passage:"grime",q:"How did grime artists succeed without mainstream support?",type:"mc",options:["Waited to be noticed","Built own platforms and used social media","Moved abroad","Switched to pop"],answer:1,explanation:"They 'built their own platforms, released independently, connected via social media'."},
{passage:"grime",q:"What is the main message of the last paragraph?",type:"mc",options:["Grime is dead","Only influenced one genre","Legacy goes beyond music — inspired self-belief","Replaced by drill"],answer:2,explanation:"Showed 'you don't need permission to create something extraordinary'."},
{passage:"grime",q:"Which phrase shows the industry didn't take grime seriously?",type:"mc",options:["'burst onto the UK scene'","'ignored by mainstream radio and dismissed'","'the bass was deeper'","'a watershed moment'"],answer:1,explanation:"'Ignored by mainstream radio and dismissed by the music industry'."}
],
"Fashion Passage": [
{passage:"trainers",q:"Who helped turn trainers into a fashion statement?",type:"mc",options:["Basketball players","Run-DMC and hip-hop artists","Fashion designers","TV presenters"],answer:1,explanation:"'Hip-hop artists like Run-DMC wore Adidas Superstars on stage'."},
{passage:"trainers",q:"What is a 'drop' in trainer culture?",type:"mc",options:["A price reduction","A limited edition release","A type of shoe","A dance move"],answer:1,explanation:"'Limited edition releases — known as drops'."},
{passage:"trainers",q:"What argument do critics make about trainer culture?",type:"mc",options:["Trainers are too comfortable","It encourages materialism","Shoes are badly made","Too many brands exist"],answer:1,explanation:"'Encourages materialism and puts pressure on young people to spend money'."},
{passage:"trainers",q:"What does 'fashion from the ground up — literally' mean?",type:"mc",options:["Fashion starts with shoes (on the ground)","Fashion is basic","Fashion is cheap","Fashion goes underground"],answer:0,explanation:"A pun — trainers are on your feet (the ground) and the culture grew from street level."},
{passage:"trainers",q:"Why are trainers a form of 'self-expression'?",type:"mc",options:["They're comfortable","They show your taste, culture knowledge, and attention to detail","They're expensive","Everyone wears them"],answer:1,explanation:"'Your taste, your knowledge of culture, your attention to detail'."}
],
"Gym Passage": [
{passage:"gym",q:"What happens to muscle fibres during exercise?",type:"mc",options:["They get longer","Tiny tears form","They disappear","Nothing changes"],answer:1,explanation:"'Tiny tears form in your muscle fibres'."},
{passage:"gym",q:"What is muscle hypertrophy?",type:"mc",options:["Muscle shrinking","The process of muscles rebuilding thicker after repair","A type of exercise","A muscle injury"],answer:1,explanation:"'Your body repairs these tears during rest, building fibres back thicker'."},
{passage:"gym",q:"Why are rest days important?",type:"mc",options:["So you don't get bored","Muscles rebuild during rest","The gym is closed","You need to eat"],answer:1,explanation:"'Without adequate recovery, muscles can't rebuild properly'."},
{passage:"gym",q:"What does 'you can't build a house without bricks' mean here?",type:"mc",options:["You need to do construction work","You need enough food/nutrition to build muscle","Houses are important","Bricks are heavy"],answer:1,explanation:"A metaphor — protein and food are the 'bricks' your body needs to build muscle."},
{passage:"gym",q:"What is progressive overload?",type:"mc",options:["Lifting the same weight forever","Gradually increasing weight, reps, or intensity","Taking more rest days","Eating more protein"],answer:1,explanation:"'Gradually increasing the weight, reps, or intensity of your training'."}
],
"Nature Passage": [
{passage:"foxes",q:"When did foxes first start living in British cities?",type:"mc",options:["1890s","1930s","1960s","2000s"],answer:1,explanation:"'Red foxes first began colonising British cities in the 1930s'."},
{passage:"foxes",q:"How many urban foxes are estimated in the UK?",type:"mc",options:["50,000","100,000","150,000","500,000"],answer:2,explanation:"'Around 150,000 foxes live in urban areas'."},
{passage:"foxes",q:"What does 'opportunistic omnivores' mean?",type:"mc",options:["They only eat meat","They eat almost anything available","They're very picky eaters","They hunt in packs"],answer:1,explanation:"'They'll eat almost anything available'."},
{passage:"foxes",q:"What positive role do urban foxes play?",type:"mc",options:["They're good pets","They control rats/mice and scavenge waste","They look beautiful","They make nice sounds"],answer:1,explanation:"'Controlling rat and mouse populations and scavenging waste'."},
{passage:"foxes",q:"Why do urban foxes have a more diverse diet than rural foxes?",type:"mc",options:["They're smarter","More food types are available in cities","They're bigger","They hunt in groups"],answer:1,explanation:"Cities offer more variety — 'earthworms and berries to takeaway leftovers'."}
]
},
gps: {
"Word Classes": [
{q:"What type of word is 'quickly'?",type:"mc",options:["Noun","Verb","Adjective","Adverb"],answer:3,explanation:"Quickly describes how something is done = adverb."},
{q:"Which word is a noun? 'The talented musician performed brilliantly.'",type:"mc",options:["talented","musician","performed","brilliantly"],answer:1,explanation:"Musician is a person = noun."},
{q:"What type of word is 'beautiful'?",type:"mc",options:["Noun","Verb","Adjective","Adverb"],answer:2,explanation:"Beautiful describes a noun = adjective."},
{q:"Which is a verb? 'She designed an incredible outfit.'",type:"mc",options:["She","designed","incredible","outfit"],answer:1,explanation:"Designed is an action = verb."},
{q:"What is a preposition?",type:"mc",options:["An action word","A describing word","A word showing position/relationship","A naming word"],answer:2,explanation:"Prepositions show position or relationship (in, on, under, between)."},
{q:"Which word is a conjunction? 'He trained hard but felt tired.'",type:"mc",options:["trained","hard","but","tired"],answer:2,explanation:"But joins two clauses = conjunction."},
{q:"Identify the determiner: 'The gym was packed.'",type:"mc",options:["gym","was","packed","The"],answer:3,explanation:"The is a determiner — it comes before a noun."},
{q:"What word class is 'fiercely'?",type:"mc",options:["Adjective","Adverb","Noun","Verb"],answer:1,explanation:"Fiercely describes how = adverb."},
{q:"Which is a pronoun? 'They went to the concert.'",type:"mc",options:["went","to","the","They"],answer:3,explanation:"They replaces a noun = pronoun."},
{q:"What type of word is 'strength'?",type:"mc",options:["Noun","Verb","Adjective","Adverb"],answer:0,explanation:"Strength is a thing/concept = noun."}
],
"Punctuation": [
{q:"Where should the apostrophe go? 'The boys trainers were fresh.'",type:"mc",options:["boy's (one boy)","boys' (multiple boys)","boys's","No apostrophe needed"],answer:0,explanation:"If one boy owns the trainers: boy's trainers."},
{q:"Which sentence uses a colon correctly?",type:"mc",options:["He packed: his bag quickly.","He packed three things: gloves, wraps and a towel.","He packed three: things.","He: packed three things."],answer:1,explanation:"Colon introduces a list after a complete clause."},
{q:"Add the correct punctuation: 'Ethans playlist was fire'",type:"mc",options:["Ethans' playlist was fire.","Ethan's playlist was fire.","Ethans playlist was fire!","Ethans's playlist was fire."],answer:1,explanation:"Ethan's = apostrophe for possession (Ethan owns the playlist)."},
{q:"Which sentence uses commas correctly for a list?",type:"mc",options:["He bought, trainers hoodies, and caps.","He bought trainers, hoodies, and caps.","He bought trainers hoodies and, caps.","He, bought trainers hoodies and caps."],answer:1,explanation:"Commas separate items in a list."},
{q:"When do you use a semi-colon?",type:"mc",options:["Before a list","To join two related sentences","After a question","Before a name"],answer:1,explanation:"Semi-colons join two closely related independent clauses."},
{q:"Which uses dashes correctly?",type:"mc",options:["The gym — which was brand new — had everything.","The gym which — was brand new had — everything.","— The gym which was brand new had everything.","The gym which was brand — new had everything —."],answer:0,explanation:"Dashes set off extra information (like brackets)."},
{q:"Where does the apostrophe go? 'The teams coach was strict.'",type:"mc",options:["team's (one team)","teams' (many teams)","teams's","No apostrophe"],answer:0,explanation:"One team's coach = team's."},
{q:"Which uses brackets correctly?",type:"mc",options:["The rapper (who was only 19) sold out Wembley.","The rapper who (was only 19 sold) out Wembley.","(The rapper) who was only 19 sold out Wembley.","The rapper who was only (19) sold out Wembley."],answer:0,explanation:"Brackets add extra information that could be removed."},
{q:"'Its' vs 'it's' — which is correct? '___ a great song.'",type:"mc",options:["Its","It's","Its'","Its's"],answer:1,explanation:"It's = it is. Its = belonging to it."},
{q:"Which needs a question mark?",type:"mc",options:["What a great track.","I wonder if he'll come.","Do you even lift.","Have you heard the new drop."],answer:3,explanation:"'Have you heard the new drop' is a direct question = needs ?."}
],
"Sentence Types & Tenses": [
{q:"What tense: 'Ethan is lifting weights.'",type:"mc",options:["Simple past","Present progressive","Simple present","Future"],answer:1,explanation:"Is lifting = present progressive (happening right now)."},
{q:"Change to passive: 'The DJ played the track.'",type:"mc",options:["The track was played by the DJ.","The DJ was played by the track.","The track played the DJ.","Playing the track was the DJ."],answer:0,explanation:"Object becomes subject: The track was played by the DJ."},
{q:"Which is the subjunctive mood?",type:"mc",options:["If I was stronger, I'd compete.","If I were stronger, I'd compete.","If I am stronger, I'd compete.","If I be stronger, I'd compete."],answer:1,explanation:"Subjunctive uses 'were' instead of 'was': If I were..."},
{q:"What tense: 'She had already finished training.'",type:"mc",options:["Simple past","Past progressive","Past perfect","Present perfect"],answer:2,explanation:"Had finished = past perfect (completed before another past action)."},
{q:"Which is a command (imperative)?",type:"mc",options:["He runs every day.","Running is fun.","Run faster!","He will run tomorrow."],answer:2,explanation:"Run faster! = imperative (a command/instruction)."},
{q:"Identify the relative clause: 'The trainer, who was brand new, looked fresh.'",type:"mc",options:["The trainer","who was brand new","looked fresh","brand new"],answer:1,explanation:"'who was brand new' is a relative clause — adds extra info."},
{q:"What type of sentence: 'Wow, that was incredible!'",type:"mc",options:["Question","Statement","Command","Exclamation"],answer:3,explanation:"Expresses strong emotion with ! = exclamation."},
{q:"Which uses the present perfect tense?",type:"mc",options:["I trained yesterday.","I have trained every day this week.","I am training now.","I will train tomorrow."],answer:1,explanation:"Have trained = present perfect (past action connected to now)."},
{q:"Change to active voice: 'The record was broken by Ethan.'",type:"mc",options:["Ethan broke the record.","The record broke Ethan.","Ethan was broken by the record.","Breaking the record was Ethan."],answer:0,explanation:"Active: subject does the action. Ethan broke the record."},
{q:"Which sentence has a subordinate clause?",type:"mc",options:["He trained and he rested.","He trained. He rested.","Although he was tired, he trained.","He trained hard."],answer:2,explanation:"'Although he was tired' = subordinate clause (can't stand alone)."}
],
"Spelling & Vocabulary": [
{q:"Which spelling is correct?",type:"mc",options:["definately","definatley","definitely","definitley"],answer:2,explanation:"Definitely — remember: de-FINITE-ly."},
{q:"What does the prefix 'un-' mean in 'unbeatable'?",type:"mc",options:["Again","Not","Before","After"],answer:1,explanation:"Un- means not. Unbeatable = not beatable."},
{q:"Which is the correct spelling?",type:"mc",options:["seperate","separete","separate","separite"],answer:2,explanation:"Separate — remember: there's A RAT in separate."},
{q:"What does the suffix '-tion' do? (e.g. 'competition')",type:"mc",options:["Makes it past tense","Turns a verb into a noun","Makes it negative","Makes it an adverb"],answer:1,explanation:"-tion turns compete (verb) into competition (noun)."},
{q:"Which is a synonym for 'enormous'?",type:"mc",options:["Tiny","Massive","Quick","Quiet"],answer:1,explanation:"Enormous and massive both mean very large."},
{q:"Which is an antonym for 'victory'?",type:"mc",options:["Win","Triumph","Defeat","Success"],answer:2,explanation:"Defeat is the opposite of victory."},
{q:"What does the root word 'bene' mean? (e.g. benefit)",type:"mc",options:["Bad","Good","New","Old"],answer:1,explanation:"Bene = good (benefit = something good)."},
{q:"Which spelling is correct?",type:"mc",options:["recieve","receive","receve","receeve"],answer:1,explanation:"Receive — remember: i before e except after c."},
{q:"What does 'resilient' mean?",type:"mc",options:["Weak","Able to recover from difficulties","Lazy","Angry"],answer:1,explanation:"Resilient = able to bounce back from tough situations."},
{q:"Which is correct: 'affect' or 'effect'? 'The music had a big ___ on him.'",type:"mc",options:["affect","effect","afect","efect"],answer:1,explanation:"Effect is the noun (a big effect). Affect is the verb."}
]
}
};

const ACHIEVEMENTS = [
{id:"first_q",name:"First Rep 💪",desc:"Answer your first question",icon:"💪",check:s=>s.totalAnswered>=1},
{id:"ten_correct",name:"Beat Drop 🎵",desc:"Get 10 questions correct",icon:"🎵",check:s=>s.totalCorrect>=10},
{id:"twenty_five",name:"Fresh Fit 👟",desc:"Answer 25 questions",icon:"👟",check:s=>s.totalAnswered>=25},
{id:"fifty",name:"Half Century 🔥",desc:"Answer 50 questions",icon:"🔥",check:s=>s.totalAnswered>=50},
{id:"hundred",name:"Century Club 💯",desc:"Answer 100 questions",icon:"💯",check:s=>s.totalAnswered>=100},
{id:"streak_3",name:"Warm Up 🏃",desc:"3-day streak",icon:"🏃",check:s=>s.bestStreak>=3},
{id:"streak_7",name:"On Fire 🔥",desc:"7-day streak",icon:"🔥",check:s=>s.bestStreak>=7},
{id:"streak_14",name:"Beast Mode 💪",desc:"14-day streak",icon:"💪",check:s=>s.bestStreak>=14},
{id:"perfect_quiz",name:"Flawless 💎",desc:"Get 100% in a quiz session",icon:"💎",check:s=>s.perfectQuizzes>=1},
{id:"all_maths",name:"Maths Machine 🔢",desc:"Try every maths topic",icon:"🔢",check:s=>{const t=Object.keys(QUESTIONS.maths);return t.every(k=>s.topicsTried&&s.topicsTried.includes('maths:'+k));}},
{id:"all_reading",name:"Bookworm 📖",desc:"Try every reading topic",icon:"📖",check:s=>{const t=Object.keys(QUESTIONS.reading);return t.every(k=>s.topicsTried&&s.topicsTried.includes('reading:'+k));}},
{id:"all_gps",name:"Grammar King ✏️",desc:"Try every GPS topic",icon:"✏️",check:s=>{const t=Object.keys(QUESTIONS.gps);return t.every(k=>s.topicsTried&&s.topicsTried.includes('gps:'+k));}},
{id:"level_5",name:"Level 5 🌟",desc:"Reach Level 5",icon:"🌟",check:s=>s.level>=5},
{id:"level_10",name:"Double Digits 🏆",desc:"Reach Level 10",icon:"🏆",check:s=>s.level>=10},
{id:"ten_row",name:"Combo King 👑",desc:"10 correct in a row (any session)",icon:"👑",check:s=>s.bestRunInSession>=10}
];
