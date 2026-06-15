/** 产业链环节 */
export interface SupplyChain {
  upstream: string;    // 上游原材料/供应链
  midstream: string;   // 中游制造加工
  downstream: string;  // 下游销售渠道
}

/** 单个产业集群的完整画像 */
export interface IndustryCluster {
  id: string;                    // 唯一标识，如 "qingdao-pingdu-false-eyelashes"
  name: string;                  // 产业名称，如 "假睫毛产业"
  city: string;                  // 所属地级市
  cityPinyin: string;            // 城市拼音，如 "qingdao"
  district: string;              // 区县/镇/村，如 "平度市大泽山镇"
  coordinates: [number, number]; // 经纬度 [lng, lat]

  // 产业规模
  scale: {
    annualOutputValue?: number;  // 年产值（亿元）
    annualSales?: number;        // 年销售额（亿元）
    annualOutput?: string;       // 年产量描述，如 "年产量1.2亿对"
    nationalMarketShare?: number;// 全国市场份额百分比，如 70 表示 70%
    globalMarketShare?: number;  // 全球市场份额百分比
    year: number;                // 数据年份
  };

  // 企业
  enterprises: {
    name: string;
    type: 'leading' | 'key' | 'emerging';
    description?: string;
  }[];

  // 产业链
  supplyChain: SupplyChain;

  // 从业人员（万人）
  employmentScale: number;

  // 电商
  ecommerce: {
    onlineRatio?: number;        // 线上销售占比
    taobaoVillages?: string[];   // 淘宝村名单
    liveBase?: boolean;          // 是否有直播基地
    platforms?: string[];        // 主要电商平台
  };

  // 出口
  export: {
    hasExport: boolean;
    exportRatio?: number;        // 出口占比
    mainMarkets?: string[];      // 主要出口市场
  };

  // 政策
  policies: {
    title: string;
    level: 'provincial' | 'municipal' | 'county';
    docNumber?: string;          // 文件编号
    summary: string;             // 政策要点
  }[];

  // 行业地位
  status: {
    officialTitles?: string[];   // 官方授牌，如 "中国假睫毛之都"
    industryAssociations?: string[];
    ranking?: string;            // 全国/全球排名描述
  };

  // 产业带介绍（FABE结构，用于抖音文案参考）
  introduction: string;

  // 元数据
  meta: {
    confidence: 'high' | 'medium' | 'low';
    dataYear: number;
    sources: string[];           // 数据来源URL/名称
  };
}

/** 城市聚合信息 */
export interface CitySummary {
  name: string;
  pinyin: string;
  coordinates: [number, number];  // 市政府经纬度
  clusterCount: number;
  totalOutputValue: number;       // 产业集群总产值（亿元）
  topIndustries: string[];
}

/** 全局数据 */
export interface ShandongData {
  lastUpdated: string;
  totalClusters: number;
  totalOutputValue: number;
  totalEmployment: number;
  cities: CitySummary[];
  clusters: IndustryCluster[];
}
