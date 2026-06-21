const questions = [
  {
    id: 1,
    name: "1",
    mascot: "/assets/mascots/water-1.png",
    image: "/assets/questions/q1-1.jpg",
    explainImage: "/assets/questions/q1-2.jpg",
    question: "太阳、天气会影响花草树木的生长，下列哪句古诗写出了太阳照耀下荷花的美景？",
    answer: "A",
    options: [
      { key: "A", text: "接天莲叶无穷碧，映日荷花别样红。" },
      { key: "B", text: "碧玉妆成一树高，万条垂下绿丝绦。" },
      { key: "C", text: "莫愁前路无知己，天下谁人不识君。" },
      { key: "D", text: "春种一粒粟，秋收万颗子。" }
    ]
  },
  {
    id: 2,
    name: "2",
    mascot: "/assets/mascots/water-2.png",
    image: "/assets/questions/q2-1.jpg",
    explainImage: "/assets/questions/q2-2.jpg",
    question: "春天，万物复苏杨柳依依，莺雀四处飞舞，符合该景象的诗句是？",
    answer: "C",
    options: [
      { key: "A", text: "碧玉妆成一树高，万条垂下绿丝绦。" },
      { key: "B", text: "接天莲叶无穷碧，映日荷花别样红。" },
      { key: "C", text: "草长莺飞二月天，拂堤杨柳醉春烟。" },
      { key: "D", text: "野火烧不尽，春风吹又生。" }
    ]
  },
  {
    id: 3,
    name: "3",
    mascot: "/assets/mascots/water-3.png",
    image: "/assets/questions/q3-1.jpg",
    explainImage: "/assets/questions/q3-2.jpg",
    question: "背诵《咏柳》，选择春风的形成原因。",
    answer: "B",
    options: [
      { key: "A", text: "水汽凝结" },
      { key: "B", text: "空气流动" },
      { key: "C", text: "树叶摆动" }
    ]
  },
  {
    id: 4,
    name: "4",
    mascot: "/assets/mascots/water-4.png",
    image: "/assets/questions/q4-1.jpg",
    explainImage: "/assets/questions/q4-2.jpg",
    question: "“忙趁东风放纸鸢”，春风既能吹起风筝，也能帮助蝴蝶做什么？",
    answer: "A",
    options: [
      { key: "A", text: "借力飞行" },
      { key: "B", text: "快速产卵" },
      { key: "C", text: "变成幼虫" }
    ]
  }
];

Page({
  data: {
    questions,
    screen: "home",
    current: null,
    answered: false,
    selectedOption: "",
    isCorrect: false
  },

  selectQuestion(event) {
    const id = Number(event.currentTarget.dataset.id);
    const current = questions.find((item) => item.id === id);
    this.setData({
      screen: "quiz",
      current,
      answered: false,
      selectedOption: "",
      isCorrect: false
    });
  },

  chooseOption(event) {
    if (this.data.answered) return;

    const selectedOption = event.currentTarget.dataset.key;
    const isCorrect = selectedOption === this.data.current.answer;

    this.setData({
      answered: true,
      selectedOption,
      isCorrect
    });

    this.playSound(isCorrect ? "/assets/audio/correct.wav" : "/assets/audio/wrong.wav");

    wx.showToast({
      title: isCorrect ? "答对啦" : "继续加油",
      icon: isCorrect ? "success" : "none",
      duration: 1200
    });
  },

  playSound(src) {
    const audio = wx.createInnerAudioContext();
    audio.src = src;
    audio.obeyMuteSwitch = false;
    audio.play();
    audio.onEnded(() => audio.destroy());
    audio.onError(() => audio.destroy());
  },

  retry() {
    this.setData({
      answered: false,
      selectedOption: "",
      isCorrect: false
    });
  },

  goHome() {
    this.setData({
      screen: "home",
      current: null,
      answered: false,
      selectedOption: "",
      isCorrect: false
    });
  }
});
