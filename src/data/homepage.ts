interface HomepageLatestVideoData {
  title: string;
  description: string;
  slug: string;
  cover: string;
}

export const latestVideo: HomepageLatestVideoData = {
  title: "我竟然长出了狐狸耳朵和尾巴？！——《我变成狐狸了》上篇",
  description: "和朋友去山上闲逛，遇到了一只狐狸。然后因为惹怒了狐狸被咬了一口……于是第二天长出了狐狸耳朵和尾巴w(ﾟДﾟ)w",
  slug: "202612-fox-ep01",
  cover: "https://i2.hdslb.com/bfs/archive/2a69d3ab5fb69eb9df80efa79a1a100275f4307e.jpg"
}


export const recentProjects: { title: string; description: string, link: string }[] = [
  {
    title: "recoui",
    description: "正在开发的一款基于css可拓展组件库",
    link: "https://github.com/minteea/recoui"
  },
  {
    title: "Floating Live GUI",
    description: "弹幕记录工具（开发中）",
    link: "https://github.com/minteea/floating-live-gui"
  }
];

interface HomepageLinkData {
  platform: string;
  username: string;
  link: string;
  icon: string;
}

export const myLinks: HomepageLinkData[] = [
  {
    platform: "Bilibili",
    username: "薄茶君",
    link: "https://space.bilibili.com/308906789",
    icon: "ti-brand-bilibili",
  },
  {
    platform: "GitHub",
    username: "Minteea",
    link: "https://github.com/minteea",
    icon: "ti-brand-github",
  },
  {
    platform: "AcFun",
    username: "Minteea",
    link: "https://www.acfun.cn/u/33734912",
    icon: "ti-brand-acfun",
  },
];
