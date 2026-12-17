export interface PartnerLogo {
  name: string;
  logo: string;
  width: number;
  height: number;
}

const logo = (name: string, file: string, width: number, height: number): PartnerLogo => ({
  name,
  logo: `images/partners/${file}.png`,
  width,
  height,
});

export const organizers: PartnerLogo[] = [logo('EntangleTech 前瞻量子教育平台', 'entangletech', 570, 186)];

export const coOrganizers: PartnerLogo[] = [
  logo('中央研究院 關鍵議題研究中心', 'critical-issues', 570, 186),
  logo('國家量子資訊科學與工程頂尖研究中心', 'nceqis', 570, 186),
  logo('中央研究院 南部院區', 'sinica-south', 570, 186),
];

export const partners: PartnerLogo[] = [
  logo('中央研究院', 'sinica', 460, 200),
  logo('BTQ', 'btq', 460, 200),
  logo('量子產業技術推動辦公室', 'qitpo', 460, 200),
  logo('亞洲大學 AI & Quantum Research Center', 'ai-quantum', 460, 200),
  logo('臺灣大學 IBM 量子電腦中心', 'ntu-ibm', 914, 306),
];
