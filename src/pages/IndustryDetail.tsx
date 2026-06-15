import { useParams, useNavigate } from 'react-router-dom';
import data from '../data/shandong';
import {
  ArrowLeft, MapPin, TrendingUp, Users, Globe, ShoppingCart,
  Award, FileText, ChevronRight, ExternalLink, Factory,
} from 'lucide-react';

export default function IndustryDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const cluster = data.clusters.find((c) => c.id === id);

  if (!cluster) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <div className="text-5xl mb-4">🔍</div>
        <h2 className="text-xl font-bold text-slate-600 mb-2">未找到该产业数据</h2>
        <p className="text-slate-400 text-sm mb-6">该产业集群数据可能尚未收录或ID有误</p>
        <button onClick={() => navigate('/')} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">
          返回产业地图
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-3 sm:px-4 h-12 sm:h-14 flex items-center gap-2 sm:gap-3">
          <button
            onClick={() => navigate(-1)}
            className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <ArrowLeft size={18} className="text-slate-500" />
          </button>
          <div className="flex-1">
            <span className="font-bold text-slate-800">{cluster.name}</span>
            <span className="text-xs text-slate-400 ml-2">{cluster.city} · {cluster.district}</span>
          </div>
          {cluster.meta.confidence === 'high' && (
            <span className="px-2 py-0.5 bg-green-50 text-green-700 text-xs rounded-full font-medium">高置信度</span>
          )}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-3 sm:px-4 py-4 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* 主内容 */}
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            {/* 产业带介绍 — FABE 结构 */}
            {cluster.introduction && (
              <section className="bg-gradient-to-br from-blue-50 to-white rounded-xl border border-blue-100 p-4 sm:p-6">
                <h2 className="font-bold text-slate-800 mb-3 flex items-center gap-2 text-sm sm:text-base">
                  📖 产业带深度介绍
                  <span className="text-[10px] text-slate-400 font-normal ml-1">抖音文案参考</span>
                </h2>
                <div className="text-sm leading-relaxed text-slate-700 whitespace-pre-line">
                  {cluster.introduction}
                </div>
              </section>
            )}

            {/* 产业规模 */}
            <section className="bg-white rounded-xl border border-slate-200 p-4 sm:p-6">
              <h2 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                <TrendingUp size={18} className="text-blue-600" /> 产业规模
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4">
                {cluster.scale.annualOutputValue && (
                  <div className="bg-slate-50 rounded-lg p-4">
                    <div className="text-xs text-slate-400 mb-1">年产值</div>
                    <div className="text-xl font-bold text-slate-800">{cluster.scale.annualOutputValue}<span className="text-sm font-normal text-slate-400"> 亿元</span></div>
                  </div>
                )}
                {cluster.scale.annualSales && (
                  <div className="bg-slate-50 rounded-lg p-4">
                    <div className="text-xs text-slate-400 mb-1">年销售额</div>
                    <div className="text-xl font-bold text-slate-800">{cluster.scale.annualSales}<span className="text-sm font-normal text-slate-400"> 亿元</span></div>
                  </div>
                )}
                {cluster.scale.annualOutput && (
                  <div className="bg-slate-50 rounded-lg p-4">
                    <div className="text-xs text-slate-400 mb-1">年产量</div>
                    <div className="text-lg font-bold text-slate-800">{cluster.scale.annualOutput}</div>
                  </div>
                )}
                {cluster.scale.nationalMarketShare && (
                  <div className="bg-amber-50 rounded-lg p-4">
                    <div className="text-xs text-slate-400 mb-1">全国市场份额</div>
                    <div className="text-xl font-bold text-amber-700">{cluster.scale.nationalMarketShare}<span className="text-sm font-normal text-amber-500">%</span></div>
                  </div>
                )}
                {cluster.scale.globalMarketShare && (
                  <div className="bg-amber-50 rounded-lg p-4">
                    <div className="text-xs text-slate-400 mb-1">全球市场份额</div>
                    <div className="text-xl font-bold text-amber-700">{cluster.scale.globalMarketShare}<span className="text-sm font-normal text-amber-500">%</span></div>
                  </div>
                )}
              </div>
              <div className="text-xs text-slate-400 mt-4">数据年份：{cluster.scale.year}</div>
            </section>

            {/* 头部企业 */}
            <section className="bg-white rounded-xl border border-slate-200 p-4 sm:p-6">
              <h2 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                <Factory size={18} className="text-blue-600" /> 头部企业
              </h2>
              <div className="space-y-3">
                {cluster.enterprises.map((e) => (
                  <div key={e.name} className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
                    <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
                      e.type === 'leading' ? 'bg-amber-400' : e.type === 'key' ? 'bg-blue-400' : 'bg-green-400'
                    }`} />
                    <div className="flex-1">
                      <div className="font-medium text-slate-800 text-sm">{e.name}</div>
                      {e.description && <div className="text-xs text-slate-500 mt-0.5">{e.description}</div>}
                    </div>
                    <span className={`text-xs px-1.5 py-0.5 rounded ${
                      e.type === 'leading' ? 'bg-amber-50 text-amber-700' :
                      e.type === 'key' ? 'bg-blue-50 text-blue-700' :
                      'bg-green-50 text-green-700'
                    }`}>
                      {e.type === 'leading' ? '龙头企业' : e.type === 'key' ? '重点企业' : '新兴企业'}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* 产业链 */}
            <section className="bg-white rounded-xl border border-slate-200 p-4 sm:p-6">
              <h2 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                <ChevronRight size={18} className="text-blue-600" /> 产业链结构
              </h2>
              <div className="space-y-4">
                <div>
                  <div className="text-xs font-medium text-slate-400 uppercase mb-1">上游 · 原材料</div>
                  <div className="text-sm text-slate-700 bg-blue-50 rounded-lg p-3">{cluster.supplyChain.upstream}</div>
                </div>
                <div className="flex justify-center">
                  <div className="w-0.5 h-6 bg-slate-200" />
                </div>
                <div>
                  <div className="text-xs font-medium text-slate-400 uppercase mb-1">中游 · 制造加工</div>
                  <div className="text-sm text-slate-700 bg-green-50 rounded-lg p-3">{cluster.supplyChain.midstream}</div>
                </div>
                <div className="flex justify-center">
                  <div className="w-0.5 h-6 bg-slate-200" />
                </div>
                <div>
                  <div className="text-xs font-medium text-slate-400 uppercase mb-1">下游 · 销售渠道</div>
                  <div className="text-sm text-slate-700 bg-amber-50 rounded-lg p-3">{cluster.supplyChain.downstream}</div>
                </div>
              </div>
            </section>

            {/* 政策支持 */}
            {cluster.policies.length > 0 && (
              <section className="bg-white rounded-xl border border-slate-200 p-4 sm:p-6">
                <h2 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <FileText size={18} className="text-blue-600" /> 政策支持
                </h2>
                <div className="space-y-3">
                  {cluster.policies.map((p, i) => (
                    <div key={i} className="p-3 bg-slate-50 rounded-lg">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-xs px-1.5 py-0.5 rounded ${
                          p.level === 'provincial' ? 'bg-purple-50 text-purple-700' :
                          p.level === 'municipal' ? 'bg-blue-50 text-blue-700' :
                          'bg-green-50 text-green-700'
                        }`}>
                          {p.level === 'provincial' ? '省级' : p.level === 'municipal' ? '市级' : '区县级'}
                        </span>
                        <span className="font-medium text-sm text-slate-800">{p.title}</span>
                      </div>
                      {p.docNumber && <div className="text-xs text-slate-400 mb-1">{p.docNumber}</div>}
                      <div className="text-xs text-slate-600">{p.summary}</div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* 侧边栏 — 移动端2列网格，桌面端单列 */}
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-3 sm:gap-4 content-start">
            {/* 行业地位 */}
            <div className="bg-white rounded-xl border border-slate-200 p-3.5 sm:p-5">
              <h3 className="font-bold text-slate-800 mb-2 sm:mb-3 flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
                <Award size={16} className="text-amber-500" /> 行业地位
              </h3>
              {cluster.status.officialTitles && cluster.status.officialTitles.length > 0 && (
                <div className="mb-3">
                  <div className="text-xs text-slate-400 mb-1.5">官方授牌</div>
                  {cluster.status.officialTitles.map((t, i) => (
                    <div key={i} className="text-sm text-amber-700 bg-amber-50 rounded-lg px-3 py-1.5 mb-1">{t}</div>
                  ))}
                </div>
              )}
              {cluster.status.ranking && (
                <div className="mb-3">
                  <div className="text-xs text-slate-400 mb-1">行业排名</div>
                  <div className="text-sm text-slate-700">{cluster.status.ranking}</div>
                </div>
              )}
              {cluster.status.industryAssociations && cluster.status.industryAssociations.length > 0 && (
                <div>
                  <div className="text-xs text-slate-400 mb-1">行业协会</div>
                  {cluster.status.industryAssociations.map((a, i) => (
                    <div key={i} className="text-xs text-slate-600">{a}</div>
                  ))}
                </div>
              )}
            </div>

            {/* 从业人员 */}
            <div className="bg-white rounded-xl border border-slate-200 p-3.5 sm:p-5">
              <h3 className="font-bold text-slate-800 mb-2 sm:mb-3 flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
                <Users size={16} className="text-green-500" /> 从业人员
              </h3>
              <div className="text-xl sm:text-2xl font-bold text-slate-800">{cluster.employmentScale}<span className="text-xs sm:text-sm font-normal text-slate-400"> 万人</span></div>
            </div>

            {/* 电商 */}
            <div className="bg-white rounded-xl border border-slate-200 p-3.5 sm:p-5">
              <h3 className="font-bold text-slate-800 mb-2 sm:mb-3 flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
                <ShoppingCart size={16} className="text-orange-500" /> 电商数据
              </h3>
              {cluster.ecommerce.onlineRatio !== undefined && (
                <div className="mb-3">
                  <div className="text-xs text-slate-400 mb-1">线上销售占比</div>
                  <div className="text-xl font-bold text-orange-600">{cluster.ecommerce.onlineRatio}%</div>
                </div>
              )}
              {cluster.ecommerce.taobaoVillages && cluster.ecommerce.taobaoVillages.length > 0 && (
                <div className="mb-3">
                  <div className="text-xs text-slate-400 mb-1">淘宝村</div>
                  <div className="flex flex-wrap gap-1">
                    {cluster.ecommerce.taobaoVillages.map((v) => (
                      <span key={v} className="text-xs px-1.5 py-0.5 bg-orange-50 text-orange-700 rounded">{v}</span>
                    ))}
                  </div>
                </div>
              )}
              {cluster.ecommerce.liveBase && (
                <div className="text-xs text-green-600 bg-green-50 rounded-lg px-2 py-1 inline-block">📱 设有直播基地</div>
              )}
              {cluster.ecommerce.platforms && cluster.ecommerce.platforms.length > 0 && (
                <div className="mt-2">
                  <div className="text-xs text-slate-400 mb-1">主要平台</div>
                  <div className="flex flex-wrap gap-1">
                    {cluster.ecommerce.platforms.map((p) => (
                      <span key={p} className="text-xs px-1.5 py-0.5 bg-slate-100 text-slate-600 rounded">{p}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* 出口 */}
            <div className="bg-white rounded-xl border border-slate-200 p-3.5 sm:p-5">
              <h3 className="font-bold text-slate-800 mb-2 sm:mb-3 flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
                <Globe size={16} className="text-blue-500" /> 出口情况
              </h3>
              {cluster.export.hasExport ? (
                <>
                  {cluster.export.exportRatio !== undefined && (
                    <div className="mb-3">
                      <div className="text-xs text-slate-400 mb-1">出口占比</div>
                      <div className="text-xl font-bold text-blue-600">{cluster.export.exportRatio}%</div>
                    </div>
                  )}
                  {cluster.export.mainMarkets && cluster.export.mainMarkets.length > 0 && (
                    <div>
                      <div className="text-xs text-slate-400 mb-1">主要市场</div>
                      <div className="flex flex-wrap gap-1">
                        {cluster.export.mainMarkets.map((m) => (
                          <span key={m} className="text-xs px-1.5 py-0.5 bg-blue-50 text-blue-700 rounded">{m}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-sm text-slate-400">以内销为主</div>
              )}
            </div>

            {/* 数据来源 */}
            <div className="bg-white rounded-xl border border-slate-200 p-3.5 sm:p-5">
              <h3 className="font-bold text-slate-800 mb-2 sm:mb-3 flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
                <ExternalLink size={16} className="text-slate-400" /> 数据来源
              </h3>
              <div className="space-y-1.5">
                {cluster.meta.sources.map((s, i) => (
                  <div key={i} className="text-xs text-slate-500 truncate">{s}</div>
                ))}
              </div>
              <div className="text-xs text-slate-400 mt-3 pt-3 border-t border-slate-100">
                数据年份：{cluster.meta.dataYear} · 置信度：
                <span className={
                  cluster.meta.confidence === 'high' ? 'text-green-600' :
                  cluster.meta.confidence === 'medium' ? 'text-amber-600' : 'text-red-500'
                }>
                  {cluster.meta.confidence === 'high' ? '高' : cluster.meta.confidence === 'medium' ? '中' : '低'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
