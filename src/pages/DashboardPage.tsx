import { useMemo, useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import data from '../data/shandong';
import { BarChart3, TrendingUp, Award, MapPin } from 'lucide-react';

export default function DashboardPage() {
  const barChartRef = useRef<HTMLDivElement>(null);
  const pieChartRef = useRef<HTMLDivElement>(null);

  // 按城市排序的产业集群数量
  const cityRanking = useMemo(() => {
    return [...data.cities].sort((a, b) => b.clusterCount - a.clusterCount);
  }, []);

  // 按总产值排序
  const valueRanking = useMemo(() => {
    return [...data.cities].sort((a, b) => b.totalOutputValue - a.totalOutputValue);
  }, []);

  // 汇总统计
  const stats = useMemo(() => {
    const totalValue = data.cities.reduce((s, c) => s + c.totalOutputValue, 0);
    const totalEmp = data.clusters.reduce((s, c) => s + c.employmentScale, 0);
    const highConfidence = data.clusters.filter((c) => c.meta.confidence === 'high').length;
    const exportClusters = data.clusters.filter((c) => c.export.hasExport).length;
    return { totalValue, totalEmp, highConfidence, exportClusters };
  }, []);

  // 柱状图 - 各市产业集群数量
  useEffect(() => {
    if (!barChartRef.current || data.cities.length === 0) return;
    const chart = echarts.init(barChartRef.current);

    chart.setOption({
      tooltip: { trigger: 'axis' },
      grid: { left: 40, right: 20, top: 20, bottom: 60 },
      xAxis: {
        type: 'category',
        data: cityRanking.map((c) => c.name),
        axisLabel: { fontSize: 10, rotate: 30 },
      },
      yAxis: { type: 'value', name: '产业集群数' },
      series: [{
        type: 'bar',
        data: cityRanking.map((c) => c.clusterCount),
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#3b82f6' },
            { offset: 1, color: '#1d4ed8' },
          ]),
          borderRadius: [4, 4, 0, 0],
        },
        barWidth: '60%',
      }],
    });

    return () => chart.dispose();
  }, [cityRanking]);

  // 饼图 - 置信度分布
  useEffect(() => {
    if (!pieChartRef.current || data.clusters.length === 0) return;
    const chart = echarts.init(pieChartRef.current);

    const high = data.clusters.filter((c) => c.meta.confidence === 'high').length;
    const mid = data.clusters.filter((c) => c.meta.confidence === 'medium').length;
    const low = data.clusters.filter((c) => c.meta.confidence === 'low').length;

    chart.setOption({
      tooltip: { trigger: 'item' },
      series: [{
        type: 'pie',
        radius: ['50%', '75%'],
        center: ['50%', '50%'],
        label: { show: false },
        emphasis: { label: { show: true, fontSize: 14, fontWeight: 'bold' } },
        data: [
          { value: high, name: '高置信度', itemStyle: { color: '#10b981' } },
          { value: mid, name: '中置信度', itemStyle: { color: '#f59e0b' } },
          { value: low, name: '低置信度', itemStyle: { color: '#ef4444' } },
        ],
      }],
    });

    return () => chart.dispose();
  }, []);

  if (data.clusters.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="text-5xl mb-4">📊</div>
        <h2 className="text-xl font-bold text-slate-600 mb-2">数据加载中</h2>
        <p className="text-sm text-slate-400">深度产业调研正在进行中，数据看板将在数据完备后展示</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-4 py-4 sm:py-6">
      <h1 className="text-lg sm:text-xl font-bold text-slate-800 mb-4 sm:mb-6 flex items-center gap-2">
        <BarChart3 size={20} className="text-blue-600 sm:size-[22px]" /> 山东省产业集群数据总览
      </h1>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4 mb-4 sm:mb-6">
        <div className="bg-white rounded-xl border border-slate-200 p-3 sm:p-4">
          <div className="text-[10px] sm:text-xs text-slate-400 mb-0.5 sm:mb-1">产业集群总数</div>
          <div className="text-lg sm:text-2xl font-bold text-slate-800">{data.totalClusters}</div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-3 sm:p-4">
          <div className="text-[10px] sm:text-xs text-slate-400 mb-0.5 sm:mb-1">总产值</div>
          <div className="text-lg sm:text-2xl font-bold text-blue-600">{stats.totalValue.toFixed(0)}<span className="text-xs sm:text-sm font-normal text-slate-400"> 亿元</span></div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-3 sm:p-4">
          <div className="text-[10px] sm:text-xs text-slate-400 mb-0.5 sm:mb-1">从业人员</div>
          <div className="text-lg sm:text-2xl font-bold text-green-600">{stats.totalEmp.toFixed(1)}<span className="text-xs sm:text-sm font-normal text-slate-400"> 万人</span></div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-3 sm:p-4">
          <div className="text-[10px] sm:text-xs text-slate-400 mb-0.5 sm:mb-1">高置信度/出口型</div>
          <div className="text-lg sm:text-2xl font-bold text-slate-800">{stats.highConfidence}<span className="text-xs sm:text-sm font-normal text-slate-400">/{stats.exportClusters}</span></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
        <div className="bg-white rounded-xl border border-slate-200 p-3 sm:p-5">
          <h3 className="font-bold text-slate-700 text-xs sm:text-sm mb-3 sm:mb-4">各市产业集群数量排名</h3>
          <div ref={barChartRef} className="w-full h-[250px] sm:h-[300px] md:h-[350px]" />
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-3 sm:p-5">
          <h3 className="font-bold text-slate-700 text-xs sm:text-sm mb-3 sm:mb-4">数据置信度分布</h3>
          <div ref={pieChartRef} className="w-full h-[250px] sm:h-[300px] md:h-[350px]" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* 产业集群数量排名 */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h3 className="font-bold text-slate-700 text-sm mb-4 flex items-center gap-2">
            <Award size={16} className="text-amber-500" /> 产业集群数量 Top 8
          </h3>
          <div className="space-y-2">
            {cityRanking.slice(0, 8).map((city, i) => (
              <div key={city.pinyin} className="flex items-center gap-3 p-2.5 bg-slate-50 rounded-lg">
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white ${
                  i < 3 ? 'bg-amber-500' : 'bg-slate-400'
                }`}>{i + 1}</span>
                <span className="flex-1 font-medium text-sm text-slate-700">{city.name}</span>
                <span className="text-sm font-bold text-slate-800">{city.clusterCount}</span>
                <span className="text-xs text-slate-400">个集群</span>
              </div>
            ))}
          </div>
        </div>

        {/* 总产值排名 */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h3 className="font-bold text-slate-700 text-sm mb-4 flex items-center gap-2">
            <TrendingUp size={16} className="text-blue-500" /> 集群总产值 Top 8
          </h3>
          <div className="space-y-2">
            {valueRanking.slice(0, 8).map((city, i) => (
              <div key={city.pinyin} className="flex items-center gap-3 p-2.5 bg-slate-50 rounded-lg">
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white ${
                  i < 3 ? 'bg-blue-500' : 'bg-slate-400'
                }`}>{i + 1}</span>
                <span className="flex-1 font-medium text-sm text-slate-700">{city.name}</span>
                <span className="text-sm font-bold text-slate-800">{city.totalOutputValue.toFixed(0)}</span>
                <span className="text-xs text-slate-400">亿元</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
