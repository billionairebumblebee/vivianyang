export const creatorEmail = "vivibearofficial@gmail.com";
export const creatorInstagram = "https://www.instagram.com/vivian.yain6/";

type CreatorLink = {
  name: string;
  label: string;
  href: string;
  action: string;
  code?: string;
};

export const linkGroups: { title: string; links: CreatorLink[] }[] = [
  { title: "Beauty & skincare", links: [
    { name: "Olive Young Global", label: "Affiliate", code: "VIVIAN23", action: "Shop", href: "https://global.oliveyoung.com/if/rd?su=MESIVL2B" },
    { name: "YesStyle", label: "YesStyle Influencer", code: "VIVIBEAR23", action: "Shop", href: "https://www.yesstyle.com/en/home.html?rco=VIVIBEAR23" },
    { name: "Stylevana", label: "Affiliate", code: "SV15VIVIBEAR", action: "Shop", href: "https://vana.ly/jdpSp9" },
  ] },
  { title: "Clothing", links: [
    { name: "Proclamation Coalition", label: "Ambassador", code: "VIVIAN23", action: "Shop", href: "https://proclamationcoalition.com/discount/VIVIAN23" },
    { name: "Elevated Faith", label: "Affiliate", code: "vivian", action: "Shop", href: "https://bit.ly/46iDdqL" },
  ] },
  { title: "Fragrances", links: [
    { name: "Snif", label: "Friend referral", action: "Shop", href: "https://app.bubblehouse.com/refer/pB2YwSH4DeVaP/" },
  ] },
  { title: "Miscellaneous", links: [
    { name: "BeFrugal", label: "Cashback referral", action: "Join", href: "https://www.befrugal.com/rs/WZTYBRI/" },
  ] },
  { title: "Creator Program Referrals", links: [
    { name: "YesStyle Influencer Program", label: "Creator referral", action: "Apply", href: "https://www.yesstyle.com/en/influencers.html?irirco=VIVIBEAR23&mcg=influencer" },
    { name: "Snif Ambassador Program", label: "Creator referral", action: "Apply", href: "https://snif.life/yt4sbhp6" },
  ] },
];
