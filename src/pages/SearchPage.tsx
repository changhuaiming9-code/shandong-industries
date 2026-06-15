import { useState, useMemo } from 'react';
import data from '../data/shandong';
import IndustryCard from '../components/IndustryCard';
import { Search, Filter, X } from 'lucide-react';

const ALL_CITIES = data.cities.map((c) => c.name).sort();

export default function SearchPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCities, setSelectedCities] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  const toggleCity = (city: string) => {
    setSelectedCities((prev) =>
      prev.includes(city) ? prev.filter((c) => c !== city) : [...prev, city]
    );
  };

  const results = useMemo(() => {
    let clusters = data.clusters;

    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      clusters = clusters.filter(
        (c) =>
          c.name.includes(term) ||
          c.city.includes(term) ||
          c.district.includes(term) ||
          c.enterprises.some((e) => e.name.toLowerCase().includes(term)) ||
          c.status.officialTitles?.some((t) => t.includes(term))
      );
    }

    if (selectedCities.length > 0) {
      clusters = clusters.filter((c) => selectedCities.includes(c.city));
    }

    return clusters;
  }, [searchTerm, selectedCities]);

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-4 py-4 sm:py-6">
      <div className="relative mb-3 sm:mb-4">
        <Search size={16} className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-slate-300 sm:size-[20px]" />
        <input
          type="text"
          placeholder="搜索产业名称、城市、区县、企业..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-9 sm:pl-12 pr-8 sm:pr-10 py-2.5 sm:py-3.5 bg-white rounded-xl border border-slate-200 text-sm sm:text-base outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
        />
        {searchTerm && (
          <button onClick={() => setSearchTerm('')} className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-slate-100 rounded">
            <X size={16} className="text-slate-400" />
          </button>
        )}
      </div>

      {/* 城市筛选 */}
      <div className="mb-6">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 transition-colors mb-3"
        >
          <Filter size={14} />
          按城市筛选
          {selectedCities.length > 0 && (
            <span className="bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded-full text-xs">{selectedCities.length}</span>
          )}
        </button>

        {showFilters && (
          <div className="flex flex-wrap gap-2">
            {ALL_CITIES.map((city) => (
              <button
                key={city}
                onClick={() => toggleCity(city)}
                className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                  selectedCities.includes(city)
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-300 hover:text-blue-600'
                }`}
              >
                {city}
              </button>
            ))}
            {selectedCities.length > 0 && (
              <button
                onClick={() => setSelectedCities([])}
                className="px-3 py-1.5 rounded-lg text-sm text-red-500 hover:bg-red-50 transition-all"
              >
                清除筛选
              </button>
            )}
          </div>
        )}
      </div>

      {/* 结果 */}
      <div className="mb-4 text-sm text-slate-400">
        共找到 <span className="font-bold text-slate-700">{results.length}</span> 个产业集群
      </div>

      {results.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {results.map((c) => (
            <IndustryCard key={c.id} cluster={c} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <div className="text-5xl mb-4">🔎</div>
          <h2 className="text-lg font-bold text-slate-500 mb-1">未找到匹配的产业带</h2>
          <p className="text-sm text-slate-400">试试其他关键词或调整筛选条件</p>
        </div>
      )}
    </div>
  );
}
