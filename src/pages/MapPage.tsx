import { useState, useMemo, useCallback } from 'react';
import ShandongMap from '../components/ShandongMap';
import IndustryCard from '../components/IndustryCard';
import data from '../data/shandong';
import { MapPin, Building2, TrendingUp, Users, Search } from 'lucide-react';

export default function MapPage() {
  const [selectedCityPinyin, setSelectedCityPinyin] = useState<string | undefined>();
  const [searchTerm, setSearchTerm] = useState('');

  const handleCityClick = useCallback((pinyin: string) => {
    setSelectedCityPinyin((prev) => (prev === pinyin ? undefined : pinyin));
  }, []);

  const selectedCity = useMemo(
    () => data.cities.find((c) => c.pinyin === selectedCityPinyin),
    [selectedCityPinyin]
  );

  const cityClusters = useMemo(
    () => data.clusters.filter((c) => c.cityPinyin === selectedCityPinyin),
    [selectedCityPinyin]
  );

  const filteredClusters = useMemo(() => {
    if (!searchTerm.trim()) return [];
    const term = searchTerm.toLowerCase();
    return data.clusters.filter(
      (c) =>
        c.name.includes(term) ||
        c.city.includes(term) ||
        c.district.includes(term) ||
        c.enterprises.some((e) => e.name.toLowerCase().includes(term))
    );
  }, [searchTerm]);

  const totalStats = useMemo(() => {
    const totalValue = data.cities.reduce((sum, c) => sum + c.totalOutputValue, 0);
    const totalEmp = data.clusters.reduce((sum, c) => sum + c.employmentScale, 0);
    return { totalValue: totalValue.toFixed(0), totalEmp: totalEmp.toFixed(1), clusterCount: data.totalClusters };
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-4 py-4 sm:py-6">
      {/* Hero 统计 — 移动端3列紧凑 */}
      <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-4 sm:mb-6">
        <div className="bg-white rounded-xl border border-slate-200 p-3 sm:p-5 flex items-center gap-2 sm:gap-4">
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <Building2 size={16} className="text-blue-600 sm:size-[20px]" />
          </div>
          <div>
            <div className="text-lg sm:text-2xl font-bold text-slate-800">{totalStats.clusterCount}</div>
            <div className="text-[10px] sm:text-xs text-slate-400">特色产业集群</div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-3 sm:p-5 flex items-center gap-2 sm:gap-4">
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <TrendingUp size={16} className="text-amber-600 sm:size-[20px]" />
          </div>
          <div>
            <div className="text-lg sm:text-2xl font-bold text-slate-800">{totalStats.totalValue}</div>
            <div className="text-[10px] sm:text-xs text-slate-400">总产值（亿元）</div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-3 sm:p-5 flex items-center gap-2 sm:gap-4">
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <Users size={16} className="text-green-600 sm:size-[20px]" />
          </div>
          <div>
            <div className="text-lg sm:text-2xl font-bold text-slate-800">{totalStats.totalEmp}</div>
            <div className="text-[10px] sm:text-xs text-slate-400">从业人员（万人）</div>
          </div>
        </div>
      </div>

      {/* 搜索栏 */}
      <div className="relative mb-4 sm:mb-6">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300 sm:size-[18px] sm:left-3.5" />
        <input
          type="text"
          placeholder="搜索产业、城市、区县或企业..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-9 sm:pl-10 pr-3 sm:pr-4 py-2.5 sm:py-3 bg-white rounded-xl border border-slate-200 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
        />
      </div>

      {/* 地图 */}
      <div className="mb-4 sm:mb-6">
        <ShandongMap cities={data.cities} onCityClick={handleCityClick} selectedCity={selectedCityPinyin} />
      </div>

      {/* 搜索结果 */}
      {searchTerm && filteredClusters.length > 0 && (
        <div className="mb-6 sm:mb-8">
          <h2 className="font-bold text-slate-700 mb-3 text-sm sm:text-base">
            搜索结果（{filteredClusters.length}）
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {filteredClusters.map((c) => (
              <IndustryCard key={c.id} cluster={c} compact />
            ))}
          </div>
        </div>
      )}

      {/* 选中城市产业 */}
      {selectedCity && cityClusters.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3 sm:mb-4 flex-wrap">
            <MapPin size={16} className="text-blue-600 sm:size-[18px]" />
            <h2 className="font-bold text-base sm:text-lg text-slate-800">{selectedCity.name}</h2>
            <span className="text-xs sm:text-sm text-slate-400">
              {cityClusters.length} 个集群 · {selectedCity.totalOutputValue.toFixed(0)} 亿元
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {cityClusters.map((c) => (
              <IndustryCard key={c.id} cluster={c} />
            ))}
          </div>
        </div>
      )}

      {!selectedCity && !searchTerm && data.clusters.length === 0 && (
        <div className="text-center py-16 sm:py-20">
          <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">🗺️</div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-600 mb-2">数据加载中</h2>
          <p className="text-xs sm:text-sm text-slate-400 px-4">
            深度产业调研正在进行中，完整数据即将上线。<br />
            届时点击地图上任意城市即可查看该市全部产业集群。
          </p>
        </div>
      )}
    </div>
  );
}
