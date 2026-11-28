// 新照片上传至 assets 后，复制对应组的一行，填写文件名、标题和画面描述。
const albums = {
  portrait: [
    ["leaf.webp", "西十二，拾一片叶", "逆光中举起一片梧桐叶"],
    ["night.webp", "灯亮以后", "咖啡馆暖灯旁的贝雷帽人像"],
    ["reach.webp", "树下伸手", "银杏树旁伸手接住光"],
    ["gold.webp", "金色午后", "银杏林中仰望树梢"],
    ["tv.webp", "换个频道", "转动老电视的旋钮"],
    ["tree.webp", "倚着树", "倚树站立的人像"],
    ["cat.webp", "隔窗的朋友", "与窗后的黑猫相望"]
  ],
  still: [
    ["IMG_6057.jpg", "夏日琥珀的回甘", "窗台上的两杯柠檬茶"],
    ["ginkgo.webp", "银杏的晴天", "金色银杏枝叶伸入蓝天"],
    ["coffee.webp", "两杯咖啡", "窗台上的书和两杯咖啡"],
    ["IMG_2491.webp", "初夏植物园", "浓郁的绿意"],
    ["IMG_6774.jpg", "书店一隅", "视觉书屋"],
    ["IMG_9221-1.jpg", "树林里的猫猫", "猫猫"],
    ["moon.webp", "白昼的月亮", "云和树梢之间的半轮月亮"],
    ["IMG_1492.webp", "玉兰花", "玉兰花"]
  ]
};const sessions = [
  {name:"文华学院红枫林", date:"2026.11.27", files:["DSC_0086-1.jpg","DSC_0088-1.jpg","IMG_1108-1.jpg","DSC_0061-1.jpg"]},
  {name:"西十二银杏", date:"2026.11.21", files:["gold.webp","reach.webp","tree.webp","leaf.webp"]},
  {name:"YIJIA CAFE", date:"2026.10.28", files:["cat.webp","night.webp","tv.webp"]},
  {name:"雨天植物园", date:"2026.10.03", files:["IMG_9041-1.jpg","IMG_8921-1.jpg","IMG_9041-1.jpg"]},
  {name:"龙潭公园", date:"2026.08.18", files:["IMG_7167-1.jpg","IMG_7169-1.jpg","IMG_7255-1.jpg","IMG_7262-1.jpg"]},
  {name:"SENCAKE", date:"2026.07.12", files:["IMG_6125.jpg","IMG_6167.jpg","IMG_6110.jpg","IMG_6170.jpg"]},
  {name:"毕业季花海", date:"2026.06.14", files:["IMG_4808.jpg","IMG_4564.jpg","IMG_4567.jpg","_MG_9532-已增强-降噪.jpg","IMG_4951.jpg"]},
  {name:"初夏植物园", date:"2026.05.05", files:["IMG_2538.jpg","IMG_2418-编辑.jpg","IMG_2468.jpg","IMG_2594.jpg","IMG_2428.jpg"]},
  {name:"解放公园", date:"2026.04.04", files:["IMG_1594.jpg","IMG_1673-2.jpg","IMG_1601.jpg","IMG_1599.jpg"]},
  {name:"东湖樱园", date:"2026.03.07", files:["IMG_1449.jpg","IMG_1441.jpg","IMG_1443.jpg"]},
  {name:"曲靖一中", date:"2026.02.13", files:["IMG_1045.jpg","IMG_1004.jpg"]}

];
