const planets = [
 {id:"sun",vi:"Mặt Trời",en:"The Sun",tagVi:"Ngôi sao ở trung tâm Hệ Mặt Trời",tagEn:"The star at the heart of our Solar System",color:"radial-gradient(circle,#fff8cf,#ffbf4d 55%,#d94b18)",glow:"#ffb642",
  whatVi:"Mặt Trời là ngôi sao nằm ở trung tâm Hệ Mặt Trời. Mặt Trời phát ra ánh sáng và nhiệt, cung cấp năng lượng giúp duy trì sự sống trên Trái Đất. Lực hấp dẫn của Mặt Trời giữ các hành tinh chuyển động trên quỹ đạo quanh nó.",whatEn:"The Sun is the star at the center of our Solar System. It gives off light and heat, providing the energy that makes life on Earth possible. Its gravity keeps the planets moving in orbit around it.",
  structureVi:"Mặt Trời chủ yếu gồm khí hydro và heli. Cấu tạo bên trong gồm lõi, vùng bức xạ và vùng đối lưu; bên ngoài là quang quyển, sắc quyển và vành nhật hoa.",structureEn:"The Sun is made mostly of hydrogen and helium. Its interior consists of the core, radiative zone, and convection zone; its outer layers are the photosphere, chromosphere, and corona.",
  factsVi:"Ánh sáng từ Mặt Trời mất khoảng 8 phút 20 giây để đến Trái Đất. Nhiệt độ ở lõi Mặt Trời vào khoảng 15 triệu độ C, nơi diễn ra phản ứng nhiệt hạch tạo ra năng lượng.",factsEn:"Sunlight takes about 8 minutes and 20 seconds to reach Earth. The Sun's core is about 15 million degrees Celsius, where nuclear fusion releases energy.",
  chips:[["Vị trí","Trung tâm Hệ Mặt Trời"],["Phân loại","Ngôi sao"],["Thành phần","Hydro và heli"]]},
 {id:"mercury",vi:"Sao Thủy",en:"Mercury",tagVi:"Thế giới nhỏ bé gần Mặt Trời nhất",tagEn:"The smallest planet, closest to the Sun",color:"linear-gradient(135deg,#d8d1c5,#8b8278 55%,#514d4b)",glow:"#aaa49a",
  whatVi:"Sao Thủy là hành tinh gần Mặt Trời nhất và cũng là hành tinh nhỏ nhất trong Hệ Mặt Trời. Bề mặt của nó có rất nhiều miệng hố va chạm, gợi nhớ đến Mặt Trăng.",whatEn:"Mercury is the closest planet to the Sun and the smallest planet in our Solar System. Its surface is covered with impact craters, giving it an appearance similar to the Moon.",
  structureVi:"Sao Thủy có lõi sắt kim loại rất lớn, bên ngoài là lớp phủ đá và lớp vỏ mỏng. Phần lõi chiếm tỉ lệ đáng kể trong kích thước toàn hành tinh.",structureEn:"Mercury has an unusually large metallic iron core, surrounded by a rocky mantle and a thin crust. The core makes up a substantial portion of the planet's interior.",
  factsVi:"Một ngày Mặt Trời trên Sao Thủy kéo dài khoảng 176 ngày Trái Đất. Hành tinh này gần như không có khí quyển thực sự, chỉ có lớp ngoại quyển cực kỳ mỏng.",factsEn:"A solar day on Mercury lasts about 176 Earth days. The planet has almost no true atmosphere, only an extremely thin exosphere.",
  chips:[["Vị trí","Hành tinh thứ 1"],["Đặc trưng","Nhiều miệng hố"],["Kích thước","Nhỏ nhất"]]},
 {id:"venus",vi:"Sao Kim",en:"Venus",tagVi:"Thế giới nóng nhất Hệ Mặt Trời",tagEn:"The hottest planet in the Solar System",color:"linear-gradient(135deg,#f7d99c,#c18b4e 55%,#704222)",glow:"#e8b66e",
  whatVi:"Sao Kim là hành tinh thứ hai tính từ Mặt Trời. Nó có kích thước gần giống Trái Đất nhưng sở hữu bầu khí quyển cực kỳ dày, khiến nhiệt độ bề mặt trở nên nóng khắc nghiệt.",whatEn:"Venus is the second planet from the Sun. It is similar in size to Earth, but its extremely thick atmosphere traps heat and creates a scorching surface.",
  structureVi:"Sao Kim có lõi kim loại, lớp phủ đá silicat và lớp vỏ đá. Bề mặt bị che phủ bởi những đám mây dày chứa axit sulfuric.",structureEn:"Venus has a metallic core, a silicate rocky mantle, and a crust. Its surface is hidden beneath thick clouds containing sulfuric acid.",
  factsVi:"Sao Kim quay rất chậm và theo chiều ngược với phần lớn các hành tinh. Áp suất khí quyển trên bề mặt lớn gấp khoảng 92 lần áp suất khí quyển Trái Đất ở mực nước biển.",factsEn:"Venus rotates very slowly and in the opposite direction to most planets. Its surface atmospheric pressure is about 92 times Earth's sea-level pressure.",
  chips:[["Vị trí","Hành tinh thứ 2"],["Nhiệt độ","Nóng nhất"],["Khí quyển","CO₂ dày đặc"]]},
 {id:"earth",vi:"Trái Đất",en:"Earth",tagVi:"Ngôi nhà xanh của chúng ta",tagEn:"Our home planet",color:"radial-gradient(circle at 32% 28%,#9be8ff,#2689d6 48%,#073b54 80%)",glow:"#4db8ff",
  whatVi:"Trái Đất là hành tinh thứ ba tính từ Mặt Trời và là nơi duy nhất chúng ta biết có sự sống. Nước lỏng tồn tại phong phú trên bề mặt, cùng bầu khí quyển giúp bảo vệ và duy trì sự sống.",whatEn:"Earth is the third planet from the Sun and the only place known to us that supports life. Liquid water is abundant on its surface, while its atmosphere helps protect and sustain living things.",
  structureVi:"Trái Đất gồm lớp vỏ rắn bên ngoài, lớp phủ nóng chảy chậm, lõi ngoài ở trạng thái lỏng và lõi trong rắn. Các lớp này cùng tạo nên từ trường bảo vệ hành tinh.",structureEn:"Earth consists of a solid outer crust, a slowly flowing mantle, a liquid outer core, and a solid inner core. Together, these layers help generate the magnetic field that protects our planet.",
  factsVi:"Khoảng 71% bề mặt Trái Đất được bao phủ bởi nước. Trái Đất có một vệ tinh tự nhiên là Mặt Trăng và mất khoảng 365,25 ngày để hoàn thành một vòng quanh Mặt Trời.",factsEn:"About 71% of Earth's surface is covered by water. Earth has one natural satellite, the Moon, and takes about 365.25 days to orbit the Sun.",
  chips:[["Vị trí","Hành tinh thứ 3"],["Bề mặt","71% là nước"],["Vệ tinh","Mặt Trăng"]]},
 {id:"mars",vi:"Sao Hỏa",en:"Mars",tagVi:"Hành tinh đỏ bí ẩn",tagEn:"The mysterious Red Planet",color:"linear-gradient(135deg,#ffb080,#d85e3d 55%,#702c2a)",glow:"#ee7658",
  whatVi:"Sao Hỏa là hành tinh thứ tư tính từ Mặt Trời. Bề mặt giàu oxit sắt tạo nên màu đỏ đặc trưng, khiến nó thường được gọi là Hành tinh Đỏ.",whatEn:"Mars is the fourth planet from the Sun. Iron oxide across its surface gives it a distinctive reddish color, earning it the nickname the Red Planet.",
  structureVi:"Sao Hỏa có lõi kim loại, lớp phủ đá và lớp vỏ giàu khoáng chất. Trên bề mặt có núi lửa, hẻm núi, lòng sông cổ và các chỏm băng ở hai cực.",structureEn:"Mars has a metallic core, a rocky mantle, and a mineral-rich crust. Its surface features volcanoes, canyons, ancient river channels, and polar ice caps.",
  factsVi:"Sao Hỏa có núi lửa Olympus Mons, một trong những ngọn núi lửa lớn nhất được biết đến trong Hệ Mặt Trời. Một ngày trên Sao Hỏa dài hơn một ngày Trái Đất một chút.",factsEn:"Mars is home to Olympus Mons, one of the largest known volcanoes in the Solar System. A day on Mars is slightly longer than an Earth day.",
  chips:[["Vị trí","Hành tinh thứ 4"],["Màu sắc","Đỏ cam"],["Đặc trưng","Olympus Mons"]]},
 {id:"jupiter",vi:"Sao Mộc",en:"Jupiter",tagVi:"Người khổng lồ khí",tagEn:"The gas giant",color:"linear-gradient(135deg,#e8c18f,#b9784e 48%,#694a3e)",glow:"#dca77b",
  whatVi:"Sao Mộc là hành tinh thứ năm tính từ Mặt Trời và là hành tinh lớn nhất Hệ Mặt Trời. Đây là một hành tinh khí khổng lồ với những dải mây nhiều màu sắc.",whatEn:"Jupiter is the fifth planet from the Sun and the largest planet in our Solar System. It is a gas giant with colorful bands of clouds swirling around it.",
  structureVi:"Sao Mộc chủ yếu gồm hydro và heli. Càng đi sâu vào bên trong, áp suất càng lớn khiến hydro chuyển sang trạng thái kim loại lỏng; trung tâm có thể chứa lõi nặng.",structureEn:"Jupiter is made mostly of hydrogen and helium. Deep inside, immense pressure turns hydrogen into liquid metallic hydrogen, surrounding a possible heavy-element core.",
  factsVi:"Vết Đỏ Lớn là một cơn bão khổng lồ đã tồn tại từ rất lâu. Sao Mộc có hệ thống vệ tinh phong phú, trong đó bốn vệ tinh lớn nhất được Galileo quan sát từ năm 1610.",factsEn:"The Great Red Spot is a gigantic storm that has persisted for centuries. Jupiter has a rich family of moons, including four large ones first observed by Galileo in 1610.",
  chips:[["Vị trí","Hành tinh thứ 5"],["Kích thước","Lớn nhất"],["Đặc trưng","Vết Đỏ Lớn"]]},
 {id:"saturn",vi:"Sao Thổ",en:"Saturn",tagVi:"Vẻ đẹp của những vành đai",tagEn:"The beauty of planetary rings",color:"linear-gradient(135deg,#f3dda0,#c6a46b 55%,#79603d)",glow:"#e6c98a",
  whatVi:"Sao Thổ là hành tinh thứ sáu tính từ Mặt Trời, nổi bật với hệ thống vành đai rộng lớn gồm vô số hạt băng, đá và bụi. Nó cũng là một hành tinh khí khổng lồ.",whatEn:"Saturn is the sixth planet from the Sun, famous for its magnificent rings made of countless pieces of ice, rock, and dust. It is also a gas giant.",
  structureVi:"Sao Thổ chủ yếu gồm hydro và heli, có lõi đặc ở trung tâm bao quanh bởi các lớp khí và hydro ở trạng thái đặc biệt dưới áp suất cao.",structureEn:"Saturn is composed mostly of hydrogen and helium, with a dense central core surrounded by layers of gas and hydrogen under extreme pressure.",
  factsVi:"Mật độ trung bình của Sao Thổ thấp hơn mật độ của nước. Các vành đai chính rất rộng nhưng tương đối mỏng so với đường kính của hành tinh.",factsEn:"Saturn's average density is lower than that of water. Its main rings span a vast distance but are relatively thin compared with the planet's diameter.",
  chips:[["Vị trí","Hành tinh thứ 6"],["Đặc trưng","Hệ vành đai"],["Thành phần","Khí khổng lồ"]]},
 {id:"uranus",vi:"Sao Thiên Vương",en:"Uranus",tagVi:"Thế giới băng giá nghiêng kỳ lạ",tagEn:"The strangely tilted ice giant",color:"linear-gradient(135deg,#b9f5ee,#64c7ca 55%,#286b83)",glow:"#80e2e2",
  whatVi:"Sao Thiên Vương là hành tinh thứ bảy tính từ Mặt Trời. Đây là một hành tinh băng khổng lồ có màu xanh lục lam do khí methane trong khí quyển hấp thụ ánh sáng đỏ.",whatEn:"Uranus is the seventh planet from the Sun. It is an ice giant with a blue-green color because methane in its atmosphere absorbs red light.",
  structureVi:"Bên trong Sao Thiên Vương có lõi đá nhỏ, lớp vật chất nóng đặc gồm nước, amoniac và methane, cùng lớp khí hydro và heli bên ngoài.",structureEn:"Uranus has a small rocky core, a hot dense fluid mantle containing water, ammonia, and methane, and an outer atmosphere of hydrogen and helium.",
  factsVi:"Trục quay của Sao Thiên Vương nghiêng gần 98 độ, khiến hành tinh gần như lăn quanh Mặt Trời. Đây cũng là một trong những hành tinh lạnh nhất.",factsEn:"Uranus has an axial tilt of nearly 98 degrees, making it appear to roll around the Sun. It is also one of the coldest planets.",
  chips:[["Vị trí","Hành tinh thứ 7"],["Màu sắc","Xanh lục lam"],["Đặc trưng","Trục nghiêng lớn"]]},
 {id:"neptune",vi:"Sao Hải Vương",en:"Neptune",tagVi:"Vương quốc xanh thẳm xa xôi",tagEn:"The distant deep-blue world",color:"linear-gradient(135deg,#8bbcff,#2869d8 55%,#142b78)",glow:"#4b8eff",
  whatVi:"Sao Hải Vương là hành tinh thứ tám và xa Mặt Trời nhất trong tám hành tinh. Đây là một hành tinh băng khổng lồ có màu xanh đậm và môi trường rất lạnh.",whatEn:"Neptune is the eighth and most distant planet from the Sun among the eight planets. It is a deep-blue ice giant with an extremely cold environment.",
  structureVi:"Sao Hải Vương có lõi đá, lớp vật chất nóng đặc giàu nước, amoniac và methane, cùng khí quyển bên ngoài chủ yếu gồm hydro, heli và methane.",structureEn:"Neptune has a rocky core, a hot dense mantle rich in water, ammonia, and methane, and an outer atmosphere mainly composed of hydrogen, helium, and methane.",
  factsVi:"Sao Hải Vương có những luồng gió cực mạnh trong Hệ Mặt Trời. Một năm trên hành tinh này kéo dài khoảng 165 năm Trái Đất.",factsEn:"Neptune has some of the fastest winds in the Solar System. One year on this distant planet lasts about 165 Earth years.",
  chips:[["Vị trí","Hành tinh thứ 8"],["Màu sắc","Xanh thẳm"],["Quỹ đạo","165 năm Trái Đất"]]}
];

const translations = {
 vi:{explore:"KHÁM PHÁ VŨ TRỤ",eyebrow:"MỘT HÀNH TRÌNH VƯỢT NGOÀI TRÍ TƯỞNG TƯỢNG",heroTitle:'Khám phá <em>Hệ Mặt Trời</em>',heroSub:"Mặt Trời và tám hành tinh kỳ diệu đang chờ bạn. Hãy chọn một thiên thể để bắt đầu chuyến du hành.",chooseKicker:"ĐIỂM ĐẾN CỦA BẠN",chooseTitle:"Chọn một thiên thể",count:"08 HÀNH TINH · 01 NGÔI SAO",scrollHint:"CHỌN HÀNH TINH ĐỂ KHÁM PHÁ",back:"Trở về Hệ Mặt Trời",destination:"ĐIỂM ĐẾN ĐÃ CHỌN",tabWhat:"Là gì?",tabStructure:"Cấu tạo",tabFacts:"Đặc điểm",audioKicker:"THUYẾT MINH KHÔNG GIAN",audioTitle:"Lắng nghe câu chuyện",listen:"Nghe tiếng Việt",stop:"Dừng",audioReady:"Sẵn sàng khám phá",transcript:"BẢN CHÉP LỜI THUYẾT MINH",audioNote:"Nếu ElevenLabs chưa được cấu hình hoặc gói dịch vụ không hỗ trợ giọng đã chọn, bạn vẫn có thể nghe bằng giọng đọc có sẵn trên thiết bị.",footer:"Một vũ trụ tri thức nằm trong tầm tay bạn",section:["Là gì?","Cấu tạo","Đặc điểm"],statusLoading:"Đang chuẩn bị giọng đọc...",statusFallback:"Đang dùng giọng đọc trên thiết bị",statusError:"Không thể tạo âm thanh: ",next:"Hành tinh tiếp theo"},
 en:{explore:"EXPLORE THE UNIVERSE",eyebrow:"A JOURNEY BEYOND IMAGINATION",heroTitle:'Explore the <em>Solar System</em>',heroSub:"The Sun and eight extraordinary planets are waiting. Choose a world to begin your journey.",chooseKicker:"YOUR DESTINATION",chooseTitle:"Choose a world",count:"08 PLANETS · 01 STAR",scrollHint:"CHOOSE A PLANET TO EXPLORE",back:"Back to the Solar System",destination:"SELECTED DESTINATION",tabWhat:"What is it?",tabStructure:"Composition",tabFacts:"Characteristics",audioKicker:"SPACE NARRATION",audioTitle:"Listen to its story",listen:"Listen in English",stop:"Stop",audioReady:"Ready to explore",transcript:"NARRATION TRANSCRIPT",audioNote:"If ElevenLabs is not configured or your plan does not support the selected voice, you can still listen using a voice available on your device.",footer:"A universe of knowledge at your fingertips",section:["What is it?","Composition","Characteristics"],statusLoading:"Preparing narration...",statusFallback:"Using your device's voice",statusError:"Unable to create audio: ",next:"Next planet"}
};
let lang="vi",current=null,currentTab="what",audio=null,wordTimers=[],utterance=null;
const $=id=>document.getElementById(id);
function t(key){return translations[lang][key]}
function textOf(p,key){return p[key+(lang==="vi"?"Vi":"En")]}
function renderGrid(){
 $("planetGrid").innerHTML=planets.map((p,i)=>`<button class="planet-card ${p.id==="sun"?"sun-card":""}" data-id="${p.id}" style="animation-delay:${i*70}ms"><span class="card-number">${p.id==="sun"?"★":"0"+i}</span><div class="planet-orb world-${p.id}" data-world="${p.id}" style="--glow:${p.glow}"></div><h3>${lang==="vi"?p.vi:p.en}</h3><p>${lang==="vi"?p.en:p.vi}</p></button>`).join("");
 document.querySelectorAll(".planet-card").forEach(b=>b.addEventListener("click",()=>openPlanet(b.dataset.id)));
}
function renderWords(text){
 $("transcript").innerHTML=text.split(/\s+/).map((w,i)=>`<span class="word" data-word="${i}">${escapeHtml(w)}</span>`).join(" ");
}
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function openPlanet(id){
 stopAudio();current=planets.find(p=>p.id===id);currentTab="what";
 $("homeView").classList.add("hidden");$("detailView").classList.remove("hidden");
 $("detailName").textContent=lang==="vi"?current.vi:current.en;
 $("detailTagline").textContent=lang==="vi"?current.tagVi:current.tagEn;
 $("detailPlanet").className=`detail-planet world-${current.id}`;$("detailPlanet").style.setProperty("--glow",current.glow);
 document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.tab==="what"));
 renderDetail();window.scrollTo({top:0,behavior:"smooth"});
}
function renderDetail(){
 const keys={what:"what",structure:"structure",facts:"facts"};const idx={what:0,structure:1,facts:2}[currentTab];
 $("sectionTitle").textContent=t("section")[idx];
 const desc=textOf(current,keys[currentTab]);$("description").textContent=desc;renderWords(desc);
 const chipLabelsEn={"Vị trí":"Position","Phân loại":"Type","Đặc trưng":"Feature","Kích thước":"Size","Nhiệt độ":"Temperature","Khí quyển":"Atmosphere","Màu sắc":"Color","Bề mặt":"Surface","Vệ tinh":"Moon","Thành phần":"Composition","Quỹ đạo":"Orbit"};
  const chipValuesEn={"Hành tinh thứ 1":"1st planet","Hành tinh thứ 2":"2nd planet","Hành tinh thứ 3":"3rd planet","Hành tinh thứ 4":"4th planet","Hành tinh thứ 5":"5th planet","Hành tinh thứ 6":"6th planet","Hành tinh thứ 7":"7th planet","Hành tinh thứ 8":"8th planet","Nhiều miệng hố":"Many craters","Nhỏ nhất":"Smallest","Nóng nhất":"Hottest","CO₂ dày đặc":"Dense CO₂","71% là nước":"71% water","Mặt Trăng":"The Moon","Đỏ cam":"Reddish-orange","Olympus Mons":"Olympus Mons","Lớn nhất":"Largest","Vết Đỏ Lớn":"Great Red Spot","Hệ vành đai":"Ring system","Khí khổng lồ":"Gas giant","Xanh lục lam":"Blue-green","Trục nghiêng lớn":"Extreme axial tilt","Xanh thẳm":"Deep blue","165 năm Trái Đất":"165 Earth years","Trung tâm Hệ Mặt Trời":"Center of the Solar System","Ngôi sao":"Star","Hydro và heli":"Hydrogen and helium"};
  $("factStrip").innerHTML=current.chips.map(c=>`<div class="fact-chip"><strong>${lang==="vi"?c[0]:(chipLabelsEn[c[0]]||c[0])}</strong>${lang==="vi"?c[1]:(chipValuesEn[c[1]]||c[1])}</div>`).join("");
 $("playButton").querySelector("[data-i18n]")?.remove();
 $("playButton").lastElementChild.textContent=t("listen");
 $("audioStatus").textContent=t("audioReady");
 const next=planets[(planets.indexOf(current)+1)%planets.length];
 $("nextPlanet").textContent=`${t("next")}: ${lang==="vi"?next.vi:next.en} →`;
}
function stopAudio(){
 if(audio){audio.pause();audio=null}if(window.speechSynthesis)window.speechSynthesis.cancel();
 wordTimers.forEach(clearTimeout);wordTimers=[];utterance=null;$("audioWave").classList.remove("playing");
 document.querySelectorAll(".word.active").forEach(w=>w.classList.remove("active"));
}
function highlightByApproximation(text,duration){
 const words=[...document.querySelectorAll(".transcript .word")];if(!words.length)return;
 const start=Date.now();const tick=()=>{if(!utterance)return;const progress=Math.min(1,(Date.now()-start)/duration);const idx=Math.min(words.length-1,Math.floor(progress*words.length));words.forEach((w,i)=>w.classList.toggle("active",i===idx));if(progress<1)requestAnimationFrame(tick);};utterance=true;requestAnimationFrame(tick);
}
function sunAudioSegment(){
 const ranges=lang==="vi"
  ? {what:[0,12.035],structure:[12.695,23.076],facts:[23.694,33.044]}
  : {what:[0,12.467],structure:[13.177,25.526],facts:[26.206,36.256]};
 return ranges[currentTab];
}
function estimateWordWeights(words,language){
 return words.map(word=>{
  if(language==="vi") return 1;
  const clean=word.toLowerCase().replace(/[^a-z]/g,"");
  const groups=clean.match(/[aeiouy]+/g);
  return Math.max(1,groups?groups.length:1);
 });
}
async function playAudio(){
 if(!current)return;stopAudio();$("audioStatus").textContent=t("statusLoading");$("audioWave").classList.add("playing");
 const text=textOf(current,{what:"what",structure:"structure",facts:"facts"}[currentTab]);
 try{
   if(current.id==="sun"){
     const audioFile=lang==="en"?"sun-en.mp3.mp3":"sun-vi.mp3.mp3";
     const [segmentStart,segmentEnd]=sunAudioSegment();
     const probe=await fetch(`/${audioFile}`,{method:"HEAD"});
     if(!probe.ok)throw new Error("Không tìm thấy file thuyết minh Mặt Trời.");
     const activeAudio=new Audio(`/${audioFile}`);
     audio=activeAudio;
     const words=[...document.querySelectorAll(".transcript .word")];
     const weights=estimateWordWeights(words.map(w=>w.textContent),lang);
     const total=weights.reduce((a,b)=>a+b,0)||1;
     const speechStart=segmentStart+0.08;
     const speechEnd=segmentEnd-0.08;
     const usable=Math.max(0.1,speechEnd-speechStart);
     const timings=[];let cursor=speechStart;
     weights.forEach((weight,i)=>{
       const next=i===weights.length-1?speechEnd:cursor+usable*weight/total;
       timings.push([cursor,next]);cursor=next;
     });
     activeAudio.ontimeupdate=()=>{
       if(audio!==activeAudio)return;
       if(activeAudio.currentTime>=segmentEnd){
         activeAudio.pause();activeAudio.currentTime=segmentEnd;
         $("audioWave").classList.remove("playing");$("audioStatus").textContent=t("audioReady");
         words.forEach(w=>w.classList.remove("active"));return;
       }
       const time=activeAudio.currentTime;
       let activeIndex=timings.findIndex(([a,b])=>time>=a&&time<b);
       if(activeIndex<0&&time<speechStart)activeIndex=0;
       words.forEach((w,i)=>w.classList.toggle("active",i===activeIndex));
     };
     activeAudio.onended=()=>{
       if(audio!==activeAudio)return;
       $("audioWave").classList.remove("playing");$("audioStatus").textContent=t("audioReady");
       words.forEach(w=>w.classList.remove("active"));
     };
     activeAudio.currentTime=segmentStart;
     await activeAudio.play();$("audioStatus").textContent="";return;
   }
   const audioFile=currentTab==="what"?`${current.id}-${lang}.mp3`:`${current.id}-${currentTab}-${lang}.mp3`;
   const probe=await fetch(`/${audioFile}`,{method:"HEAD"});
   if(probe.ok){
     const activeAudio=new Audio(`/${audioFile}`);audio=activeAudio;
     activeAudio.ontimeupdate=()=>{const words=[...document.querySelectorAll(".transcript .word")];if(!words.length)return;const idx=Math.min(words.length-1,Math.floor((activeAudio.currentTime/Math.max(activeAudio.duration,.1))*words.length));words.forEach((w,i)=>w.classList.toggle("active",i===idx));};
     activeAudio.onended=()=>{$("audioWave").classList.remove("playing");$("audioStatus").textContent=t("audioReady");};
     await activeAudio.play();$("audioStatus").textContent="";return;
   }
   const r=await fetch("/api/tts",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text,language:lang})});
   const data=await r.json();
   if(!r.ok)throw new Error(data.error||"ElevenLabs unavailable");
   const raw=atob(data.audio_base64);const bytes=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
   const blob=new Blob([bytes],{type:"audio/mpeg"});audio=new Audio(URL.createObjectURL(blob));
   audio.ontimeupdate=()=>{const words=[...document.querySelectorAll(".transcript .word")];if(!words.length)return;const idx=Math.min(words.length-1,Math.floor((audio.currentTime/Math.max(audio.duration,.1))*words.length));words.forEach((w,i)=>w.classList.toggle("active",i===idx));};
   audio.onended=()=>{$("audioWave").classList.remove("playing");$("audioStatus").textContent=t("audioReady");};
   await audio.play();$("audioStatus").textContent="";
 }catch(err){
   $("audioStatus").textContent=t("statusFallback");
   if(!("speechSynthesis" in window)){$("audioStatus").textContent=t("statusError")+err.message;$("audioWave").classList.remove("playing");return;}
   utterance=new SpeechSynthesisUtterance(text);utterance.lang=lang==="vi"?"vi-VN":"en-US";utterance.rate=.92;utterance.pitch=1;
   utterance.onboundary=e=>{
     if(e.name!=="word")return;
     const words=[...document.querySelectorAll(".transcript .word")];
     const before=text.slice(0,e.charIndex).trim().split(/\\s+/).filter(Boolean).length;
     words.forEach((w,i)=>w.classList.toggle("active",i===Math.min(before,words.length-1)));
   };
   utterance.onend=()=>{$("audioWave").classList.remove("playing");$("audioStatus").textContent=t("audioReady");utterance=null;};
   utterance.onerror=()=>{$("audioWave").classList.remove("playing");$("audioStatus").textContent=t("statusError")+err.message;utterance=null;};
   window.speechSynthesis.speak(utterance);
 }
}
function setLanguage(){
 lang=lang==="vi"?"en":"vi";$("languageToggle").innerHTML=lang==="vi"?"VI <span>／</span> EN":"VI <span>／</span> EN";
 document.documentElement.lang=lang;
 document.querySelectorAll("[data-i18n]").forEach(el=>{const k=el.dataset.i18n;if(translations[lang][k])el.innerHTML=translations[lang][k]});
 renderGrid();if(current){$("detailName").textContent=lang==="vi"?current.vi:current.en;$("detailTagline").textContent=lang==="vi"?current.tagVi:current.tagEn;renderDetail();}
 stopAudio();
}
function createStars(){const el=$("starfield");let html="";for(let i=0;i<95;i++){const x=Math.random()*100,y=Math.random()*100,d=Math.random()*2+.5,delay=Math.random()*8;html+=`<span style="position:absolute;left:${x}%;top:${y}%;width:${d}px;height:${d}px;border-radius:50%;background:#dceaff;opacity:${Math.random()*.65+.15};box-shadow:0 0 ${d*3}px #a8c9ff;animation:twinkle ${2+Math.random()*5}s ${delay}s ease-in-out infinite alternate"></span>`;}el.innerHTML=html;const style=document.createElement("style");style.textContent="@keyframes twinkle{to{opacity:.18;transform:scale(.55)}}";document.head.appendChild(style);}
$("languageToggle").addEventListener("click",setLanguage);
$("homeButton").addEventListener("click",e=>{e.preventDefault();stopAudio();$("detailView").classList.add("hidden");$("homeView").classList.remove("hidden");window.scrollTo({top:0,behavior:"smooth"});});
$("backButton").addEventListener("click",()=>{$("detailView").classList.add("hidden");$("homeView").classList.remove("hidden");stopAudio();window.scrollTo({top:0,behavior:"smooth"});});
$("tabs").addEventListener("click",e=>{const b=e.target.closest(".tab");if(!b)return;stopAudio();currentTab=b.dataset.tab;document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x===b));renderDetail();});
$("playButton").addEventListener("click",playAudio);$("stopButton").addEventListener("click",()=>{stopAudio();$("audioStatus").textContent=t("audioReady");});
createStars();renderGrid();
