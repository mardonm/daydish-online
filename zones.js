// Corrections to the city by zone, applied right after map.js. Zones are listed in KETTU_PROGRESS.md.
// signs: building, name, kind (4 shop, 8 cafe, 15 bank...), x, y, angle, width, entrance style. Same fields as TASH.stores[2].
// The sign sheet in index.html holds 3200 names; anything beyond that would not be painted.
// Names and positions: © OpenStreetMap contributors, ODbL 1.0
(()=>{
 const [,homes]=TASH.world,signs=TASH.stores[2];
 const zone=(name,{sign=[],height=[]})=>{
  for(const [lot,h] of height)homes[lot][0]=h;
  for(const s of sign)if(signs.length<3200)signs.push(s);else console.warn('sign sheet is full:',name,s[1])};

 zone('p0-p0',{
  height:[[3029,9.6],[18115,12.9]],
  sign:[
   [83,"7 комнат",8,609.38,-952.01,5.4599,6,0],
   [506,"O‘zbekiston teleradiokompaniyasi",6,907.56,-579.39,5.3461,8,0]]});

 zone('p0-m1',{
  sign:[
   [31,"Уз-дон махсулотлари",6,621.42,-1092.6,2.2823,7,0]]});

 zone('m1-p0',{
  sign:[
   [76,"InfinBANK",15,146.23,-618.08,5.0485,7,0],
   [18073,"Почтовое отделение № 1",6,12.59,-577.62,1.8976,6,2]]});

 zone('p0-p1',{
  sign:[
   [1497,"Osteria Mario",9,556.03,-434.53,2.8991,8,0],
   [1497,"Shvili",9,583.67,-448.65,4.0525,7,0],
   [1355,"Узбечка",18,713.42,-216.45,1.1474,6,0],
   [501,"Bucheon University in Tashkent",3,760.43,-30.6,2.4109,8,0]]});

 zone('p1-p0',{
  sign:[
   [1956,"VM bar",8,1419.47,-761.93,0.6614,6,0]]});

 zone('p1-p1',{
  sign:[
   [18154,"Раж Капур",9,975.65,-265.57,3.221,7,0],
   [18154,"Assorti",9,997.71,-248.42,1.6473,7,0],
   [217,"Бургер Сити",18,1379.98,-219.21,3.0617,6,0],
   [2011,"Мирза савдо",4,1090.53,-27.27,1.2446,6,0]]});

 zone('m1-p1',{
  height:[[1496,10],[1499,10]],
  sign:[
   [275,"Навват",9,99.87,-209.59,5.0588,7,0],
   [275,"Octagon Sportswear",4,182.7,-265.64,3.4845,6,0]]});

 zone('m1-m1',{
  height:[[2914,16.5],[18096,14]]});
 zone('landmarks',{
  height:[[132,15],[3543,8.4],[2093,20],[845,15.5],[898,23]]});
})();
