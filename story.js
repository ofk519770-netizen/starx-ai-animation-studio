// Format episode (pakai ulang untuk episode berikutnya: cukup buat objek EPISODE baru).
// cam: wide|kitchen|living|mid:ID|close:ID (cut:1 = pindah langsung)
// say:[id,teks,emosi] move:[id,x,z] (nowait:1) act:[id,jump|shock|shake|laugh|point]
// emo:[id,emosi] prop:[chicken|bones,true/false] show:[id,bool] sfx title+t wait
const EPISODE={title:'Eps.1: Ayam Misterius',steps:[
 {cam:'wide',cut:1},{title:'KACAURUS\nEps.1: Ayam Misterius',t:2.2},
 {cam:'mid:raka'},{sfx:'sneak'},{move:['raka',3.6,1.7]},
 {say:['raka','Sssst... ayam goreng sisa semalam. Abah pasti nggak bakal tahu.','smirk']},
 {prop:['chicken',false]},{prop:['bones',true]},{sfx:'crunch'},{act:['raka','laugh']},{wait:.8},
 {cam:'kitchen'},{move:['sari',1.6,1.9],nowait:1},
 {say:['sari','Aku lihat lho, Raka! Aku aduin Abah ya!','smirk']},
 {cam:'close:raka'},{say:['raka','Jangan, Kak! Nanti aku traktir cilok deh.','sad']},
 {cam:'close:sari'},{say:['sari','Dua porsi. Plus kamu cuci piring seminggu.','happy']},
 {cam:'mid:abah'},{sfx:'door'},{move:['abah',5,2]},
 {sfx:'sting'},{cam:'close:abah'},{act:['abah','point']},{say:['abah','RAKAAA! Siapa yang makan ayam goreng Abah?!','angry']},
 {cam:'close:raka'},{act:['raka','shock']},{say:['raka','Bukan aku, Bah! Mungkin tikus yang pakai sendok?','shock']},
 {cam:'close:abah'},{say:['abah','Tikus mana yang buang tulang serapi itu?!','angry']},
 {cam:'kitchen'},{show:['mamah',true]},{sfx:'door'},{move:['mamah',2.5,2.7]},
 {say:['mamah','Lho, ribut apa ini? Bah, itu kan jatah Raka. Ayam Abah sudah Abah habiskan jam dua pagi.','neutral']},
 {sfx:'sting'},{cam:'close:abah'},{act:['abah','shock']},{say:['abah','Eh... itu... Abah cuma mengecek rasanya.','shock']},
 {cam:'kitchen'},{act:['raka','jump']},{sfx:'ding'},{say:['raka','Jadi Abah juga maling ayam!','happy']},
 {say:['sari','Wah, ternyata di rumah ini semua doyan ayam!','happy']},
 {say:['mamah','Makanya yang cuci piring: Abah, Raka, dan Kak Sari.','happy']},
 {cam:'close:raka'},{say:['raka','Kok ujung-ujungnya aku lagi...','sad']},{sfx:'boing'},
 {cam:'wide'},{title:'TAMAT\nTunggu Eps.2!',t:2.2}
]};
