// 新照片上传至 assets 后，复制对应组的一行，填写文件名、标题和画面描述。
const albums = {
  portrait: [
    ["leaf.webp", "西十二，拾一片叶", "逆光中举起一片梧桐叶"],
    ["night.webp", "灯亮以后", "咖啡馆暖灯旁的贝雷帽人像"],
    ["reach.webp", "树下伸手", "银杏树旁伸手接住光"],
    ["gold.webp", "金色午后", "银杏林中仰望树梢"],
    ["tv.webp", "换个频道", "转动老电视的旋钮"],
    ["tree.webp", "倚着树", "倚树站立的人像"],
    ["cap.webp", "整理领带", "贝雷帽与领带"],
    ["cat.webp", "隔窗的朋友", "与窗后的黑猫相望"]
  ],
  still: [
    ["coffee.webp", "两杯咖啡", "窗台上的书和两杯咖啡"],
    ["ginkgo.webp", "银杏的晴天", "金色银杏枝叶伸入蓝天"],
    ["moon.webp", "白昼的月亮", "云和树梢之间的半轮月亮"]
  ]
};const sessions = [
  {name:"文华学院红枫林", date:"2026.11.27", files:["DSC_0086-1.jpg","DSC_0088-1.jpg","IMG_1108-1.jpg","DSC_0061-1.jpg"]},
  {name:"西十二银杏", date:"2026.11.21", files:["leaf.webp","reach.webp","gold.webp","tree.webp"]},
  {name:"YIJIA CAFE", date:"2026.10.28", files:["night.webp","tv.webp","cap.webp","cat.webp"]}
];
