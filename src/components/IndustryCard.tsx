import { useNavigate } from 'react-router-dom';
import type { IndustryCluster } from '../types/industry';
import { MapPin, Users, TrendingUp, Globe, ShoppingCart, Award } from 'lucide-react';

interface Props {
  cluster: IndustryCluster;
  compact?: boolean;
}

export default function IndustryCard({ cluster, compact = false }: Props) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/industry/${cluster.id}`)}
      className="bg-white rounded-xl border border-slate-200 p-5 cursor-pointer transition-all hover:shadow-lg hover:border-blue-300 hover:-translate-y-0.5"
    >
      {/* 标题行 */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-bold text-slate-800 text-base">{cluster.name}</h3>
          <div className="flex items-center gap-1 mt-1 text-xs text-slate-400">
            <MapPin size={12} />
            {cluster.city} · {cluster.district}
          </div>
        </div>
        {cluster.meta.confidence === 'high' && (
          <span className="px-2 py-0.5 bg-green-50 text-green-700 text-xs rounded-full font-medium">高置信度</span>
        )}
      </div>

      {/* 规模数据 */}
      <div className="grid grid-cols-2 gap-2 mb-3">
        {cluster.scale.annualOutputValue && (
          <div className="bg-slate-50 rounded-lg p-2.5">
            <div className="text-xs text-slate-400 mb-0.5">年产值</div>
            <div className="font-semibold text-slate-800">{cluster.scale.annualOutputValue} 亿元</div>
          </div>
        )}
        {cluster.scale.nationalMarketShare && (
          <div className="bg-amber-50 rounded-lg p-2.5">
            <div className="text-xs text-slate-400 mb-0.5">全国份额</div>
            <div className="font-semibold text-amber-700">{cluster.scale.nationalMarketShare}%</div>
          </div>
        )}
      </div>

      {!compact && (
        <>
          {/* 企业 */}
          {cluster.enterprises.length > 0 && (
            <div className="mb-3">
              <div className="text-xs text-slate-400 mb-1.5">头部企业</div>
              <div className="flex flex-wrap gap-1.5">
                {cluster.enterprises.slice(0, 4).map((e) => (
                  <span key={e.name} className="px-2 py-0.5 bg-blue-50 text-blue-700 text-xs rounded-md">
                    {e.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* 快速指标 */}
          <div className="flex items-center gap-3 text-xs text-slate-500">
            {cluster.employmentScale > 0 && (
              <span className="flex items-center gap-1">
                <Users size={12} /> {cluster.employmentScale}万人从业
              </span>
            )}
            {cluster.ecommerce.onlineRatio && (
              <span className="flex items-center gap-1">
                <ShoppingCart size={12} /> 线上{cluster.ecommerce.onlineRatio}%
              </span>
            )}
            {cluster.export.hasExport && (
              <span className="flex items-center gap-1 text-green-600">
                <Globe size={12} /> 出口
              </span>
            )}
            {cluster.status.officialTitles && cluster.status.officialTitles.length > 0 && (
              <span className="flex items-center gap-1 text-amber-600">
                <Award size={12} /> {cluster.status.officialTitles[0]}
              </span>
            )}
          </div>
        </>
      )}
    </div>
  );
}
