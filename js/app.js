function fitArtboard() {
  const boardWidth = 402;
  const boardHeight = 874;
  const viewport = window.visualViewport;
  const viewportWidth = viewport ? viewport.width : document.documentElement.clientWidth;
  const viewportHeight = viewport ? viewport.height : document.documentElement.clientHeight;
  const scale = Math.min(viewportWidth / boardWidth, viewportHeight / boardHeight);
  document.documentElement.style.setProperty("--page-scale", String(scale));
}

fitArtboard();
window.addEventListener("resize", fitArtboard, { passive: true });
window.addEventListener("orientationchange", fitArtboard, { passive: true });
if (window.visualViewport) {
  window.visualViewport.addEventListener("resize", fitArtboard, { passive: true });
}

const routeData = {
  1: {
    title: "一号线",
    endpoints: "丁字镇 — 尚双塘",
    background: "assets/maps/line-1.png",
    description: "长沙地铁1号线是长沙第二条地铁，标志色红色。线路呈南北走向，沿芙蓉路串联城区核心地段。一期2010年开工，2016年6月28日开通；北延段2024年通车，北起金盆丘站，南至尚双塘站，在五一广场站与2号线换乘，构成长沙地铁十字骨架。",
    scenic: ["丁字镇（金盆丘）", "开福寺", "文昌阁（转六号线）", "培元桥", "五一广场（转二号线）", "尚双塘"]
  },
  2: {
    title: "二号线",
    endpoints: "长沙火车西 — 光达（会展中心）",
    background: "assets/maps/line-2.png",
    description: "长沙地铁2号线是长沙首条地铁，标志色为冰蓝色，东西走向。一期2009年开工，2014年4月29日通车，串联梅溪湖、橘子洲、五一广场、长沙南站，在五一广场与1号线换乘，构成长沙地铁十字骨架。",
    scenic: ["梅溪湖西—艺术宝地", "橘子洲—伟人合影", "五一广场—商圈中心", "芙蓉广场—娱乐中心", "长沙火车西", "光达（会展中心）"]
  },
  3: {
    title: "三号线",
    endpoints: "广生 — 湘潭北站",
    background: "assets/maps/line-3.png",
    description: "长沙地铁3号线标志色酒绿色，呈西南—东北走向。一期2014年开工，2020年6月28日开通，西起山塘，东至广生，串联洋湖、大学城、长沙火车站，可与1、2、4号线换乘，是长沙地铁米字型骨干。",
    scenic: ["阜埠河—后湖风光", "中南大学—中南校区", "侯家塘—白沙古井", "火车站—城市枢纽", "洋湖湿地—生态景观", "广生"]
  },
  4: {
    title: "四号线",
    endpoints: "白马巷 — 杜家坪",
    background: "assets/maps/line-4.png",
    description: "长沙地铁4号线标志色紫色，呈西北—东南走向。一期2014年底开工，2019年5月26日开通，北起罐子岭，南至杜家坪，串联岳麓山大学城、长沙南站，可与1、2号线换乘，是长沙地铁骨干线路。",
    scenic: ["福元大桥—潇湘风光", "荣湾镇—岳麓山下", "湖南大学—岳麓山下", "中南大学", "阜埠河", "杜家坪"]
  },
  5: {
    title: "五号线",
    endpoints: "水渡河 — 毛竹塘",
    background: "assets/maps/line-5.png",
    description: "长沙地铁5号线标志色黄色，呈南北走向。一期2015年开工，2020年6月28日开通，北起水渡河，南至毛竹塘，串联城北片区、雨花核心区，可与2、4号线换乘，分担南北客流压力，完善长沙地铁网络。",
    scenic: ["马栏山—湖南广播", "火炬村—汉墓遗址", "万家丽—国际广场", "侯家塘—白沙古井", "桐溪—桐溪古镇", "毛竹塘"]
  },
  6: {
    title: "六号线",
    endpoints: "谢家桥 — 黄花机场T2",
    background: "assets/maps/line-6.png",
    description: "长沙地铁6号线标志色深蓝色，东西走向，是长沙首条直达黄花机场的地铁。2016年开工，2022年6月28日开通，西起谢家桥，东至黄花机场T1T2，串联多所高校与湘雅系列医院，可换乘1至5号线，为长沙跨度最长的地铁骨干线。",
    scenic: ["麓谷公园—公园美景", "文昌阁—民国公馆", "迎宾路口—米粉圣地", "黄花机场T2", "光达（会展中心）", "谢家桥"]
  }
};

function renderRoutePage() {
  const page = document.getElementById("routePage");
  if (!page) return;

  const requestedLine = Number(new URLSearchParams(window.location.search).get("line"));
  const line = routeData[requestedLine] ? requestedLine : 1;
  const data = routeData[line];

  document.title = `长沙地铁${data.title}`;
  page.style.backgroundImage = `url("${data.background}")`;
  document.getElementById("routeKicker").textContent = `CHANGSHA METRO · LINE ${line}`;
  document.getElementById("routeTitle").textContent = data.title;
  document.getElementById("routeEndpoints").textContent = data.endpoints;
  document.getElementById("routeDescription").textContent = data.description;

  const scenicItems = document.getElementById("scenicItems");
  scenicItems.replaceChildren();
  data.scenic.forEach((place) => {
    const item = document.createElement("li");
    item.textContent = place;
    scenicItems.appendChild(item);
  });
}

renderRoutePage();
