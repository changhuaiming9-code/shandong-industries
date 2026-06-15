import { useEffect, useRef, useState, useCallback } from 'react';
import * as echarts from 'echarts';
import type { CitySummary } from '../types/industry';

interface Props {
  cities: CitySummary[];
  onCityClick: (cityPinyin: string) => void;
  selectedCity?: string;
}

const NAME_TO_PINYIN: Record<string, string> = {
  '济南市': 'jinan', '青岛市': 'qingdao', '烟台市': 'yantai', '威海市': 'weihai',
  '潍坊市': 'weifang', '淄博市': 'zibo', '东营市': 'dongying', '滨州市': 'binzhou',
  '德州市': 'dezhou', '聊城市': 'liaocheng', '菏泽市': 'heze', '济宁市': 'jining',
  '临沂市': 'linyi', '日照市': 'rizhao', '泰安市': 'taian', '枣庄市': 'zaozhuang',
};

const GEO_URL = '/shandong_geo.json';

export default function ShandongMap({ cities, onCityClick, selectedCity }: Props) {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const initChart = useCallback(async () => {
    if (!chartRef.current) return;

    try {
      const resp = await fetch(GEO_URL);
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const geoJson = await resp.json();

      const chart = echarts.init(chartRef.current);
      chartInstance.current = chart;

      echarts.registerMap('shandong', geoJson);

      const cityDataMap: Record<string, { pinyin: string; clusterCount: number; top: string[]; value: number }> = {};
      cities.forEach((c) => {
        cityDataMap[c.name] = {
          pinyin: c.pinyin,
          value: c.totalOutputValue,
          clusterCount: c.clusterCount,
          top: c.topIndustries.slice(0, 3),
        };
      });

      const maxVal = Math.max(...cities.map((c) => c.totalOutputValue), 100);

      chart.setOption({
        tooltip: {
          trigger: 'item',
          backgroundColor: 'rgba(255,255,255,0.96)',
          borderColor: '#e2e8f0',
          borderWidth: 1,
          padding: [14, 18],
          textStyle: { color: '#1e293b', fontSize: 13 },
          formatter: (params: any) => {
            const d = cityDataMap[params.name];
            if (!d) return params.name;
            return `
              <div style="font-size:16px;font-weight:700;margin-bottom:8px">${params.name}</div>
              <div style="color:#64748b;margin-bottom:4px">产业集群：<b>${d.clusterCount}</b> 个</div>
              <div style="color:#64748b;margin-bottom:4px">总产值：<b>${d.value ? d.value.toFixed(1) : '—'}</b> 亿元</div>
              ${d.top.length ? `<div style="color:#64748b;margin-top:6px;font-size:12px">代表产业：${d.top.join('、')}</div>` : ''}
              <div style="color:#3b82f6;margin-top:4px;font-size:12px">点击查看详情 →</div>
            `;
          },
        },
        visualMap: {
          min: 0,
          max: maxVal,
          left: -9999,
          top: -9999,
          inRange: { color: ['#e0f2fe', '#7dd3fc', '#38bdf8', '#0ea5e9', '#0284c7'] },
          calculable: false,
        },
        series: [{
          type: 'map',
          map: 'shandong',
          roam: false,
          zoom: 1.2,
          center: [118.05, 36.3],
          aspectScale: 0.85,
          label: {
            show: true,
            color: '#475569',
            fontSize: 11,
            fontFamily: 'PingFang SC, Microsoft YaHei, sans-serif',
          },
          emphasis: {
            label: { show: true, fontSize: 14, fontWeight: 'bold', color: '#1e293b' },
            itemStyle: { areaColor: '#fbbf24', shadowBlur: 12, shadowColor: 'rgba(0,0,0,0.15)' },
          },
          itemStyle: {
            borderColor: '#ffffff',
            borderWidth: 1.5,
            areaColor: '#e2e8f0',
          },
          selectedMode: false,
          data: cities.map((c) => ({
            name: c.name,
            value: c.totalOutputValue,
          })),
        }],
      });

      chart.on('click', (params: any) => {
        const pinyin = NAME_TO_PINYIN[params.name];
        if (pinyin) onCityClick(pinyin);
      });

      setLoading(false);
    } catch {
      setError(true);
      setLoading(false);
    }
  }, [cities, onCityClick]);

  useEffect(() => {
    initChart();
    const handleResize = () => chartInstance.current?.resize();
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      chartInstance.current?.dispose();
    };
  }, [initChart]);

  useEffect(() => {
    if (!chartInstance.current || !selectedCity) return;
    const city = cities.find((c) => c.pinyin === selectedCity);
    if (!city) return;
    chartInstance.current.dispatchAction({ type: 'highlight', name: city.name });
    return () => {
      chartInstance.current?.dispatchAction({ type: 'downplay', name: city.name });
    };
  }, [selectedCity, cities]);

  return (
    <div className="relative w-full bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-white/80 z-10">
          <div className="flex items-center gap-2 text-slate-400">
            <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
            加载地图数据...
          </div>
        </div>
      )}
      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-white/80 z-10">
          <div className="text-center">
            <div className="text-3xl mb-2">⚠️</div>
            <p className="text-sm text-slate-500">地图数据加载失败</p>
            <button
              onClick={() => { setError(false); setLoading(true); initChart(); }}
              className="mt-2 text-sm text-blue-600 hover:underline"
            >
              重试
            </button>
          </div>
        </div>
      )}
      <div ref={chartRef} className="w-full h-[320px] sm:h-[450px] md:h-[600px]" />
    </div>
  );
}
