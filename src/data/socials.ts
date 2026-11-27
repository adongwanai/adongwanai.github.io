export interface SocialItem {
    name: string;
    icon: string;
    stats: string;
    link: string;
    copyValue?: string;
}

export const socials: SocialItem[] = [
    { name: "GitHub", icon: "📦", stats: "13.5k+ Stars", link: "https://github.com/adongwanai" },
    { name: "小红书", icon: "📕", stats: "阿东玩AI", link: "https://www.xiaohongshu.com/user/profile/5f310fd50000000001009df5" },
    { name: "微信公众号", icon: "💬", stats: "阿东玩AI", link: "https://mp.weixin.qq.com/s/x_aVihPiiNGRezICZ7k7eA" },
    { name: "抖音", icon: "🎵", stats: "阿东玩AI", link: "https://www.douyin.com/user/MS4wLjABAAAAFqjHp1IIOVdpXdbIzlROaoS1wLpWCfz442x6s2MLaJU" },
    { name: "Twitter / X", icon: "𝕏", stats: "@tracker_ti87700", link: "https://x.com/tracker_ti87700" },
    { name: "大模型实验室", icon: "🧪", stats: "飞书知识库", link: "https://ccn7vpu5l5y8.feishu.cn/wiki/Uu5Pwkcjwio10ZkC82tct3MSn8i" },
    { name: "QQ 邮箱", icon: "📧", stats: "1806874707@qq.com", link: "mailto:1806874707@qq.com" },
    { name: "微信联络", icon: "💚", stats: "abc061200x (点击复制)", link: "#copy-wechat", copyValue: "abc061200x" },
];
