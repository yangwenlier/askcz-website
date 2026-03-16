"use client";

import { TrendingUp, DollarSign, Clock, Shield, Zap, Users } from "lucide-react";

const valuePropositions = [
  {
    icon: DollarSign,
    title: "成本节约70%以上",
    description: "相比传统人力成本，数字员工可大幅降低运营支出，实现真正的成本优化",
    stats: "平均节省$50,000/年",
    color: "from-green-500 to-emerald-600",
    bgColor: "bg-green-50",
    borderColor: "border-green-200"
  },
  {
    icon: TrendingUp,
    title: "效率提升300%",
    description: "自动化流程和智能决策，让业务处理速度提升3倍以上",
    stats: "处理时间减少80%",
    color: "from-blue-500 to-cyan-600",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200"
  },
  {
    icon: Clock,
    title: "7x24小时不间断服务",
    description: "数字员工永不休息，确保业务全天候运行，抓住每一个商机",
    stats: "99.9%服务可用性",
    color: "from-purple-500 to-violet-600",
    bgColor: "bg-purple-50",
    borderColor: "border-purple-200"
  },
  {
    icon: Shield,
    title: "企业级安全保障",
    description: "ISO 27001认证，GDPR合规，数据加密存储，确保企业信息安全",
    stats: "零数据泄露记录",
    color: "from-indigo-500 to-blue-600",
    bgColor: "bg-indigo-50",
    borderColor: "border-indigo-200"
  },
  {
    icon: Zap,
    title: "快速部署，立即见效",
    description: "无需复杂配置，最快1小时完成部署，立即开始自动化工作",
    stats: "部署时间<1小时",
    color: "from-orange-500 to-amber-600",
    bgColor: "bg-orange-50",
    borderColor: "border-orange-200"
  },
  {
    icon: Users,
    title: "专为中小企业设计",
    description: "针对10-100人团队优化，灵活套餐，按需付费，无隐藏费用",
    stats: "适合10-100人团队",
    color: "from-pink-500 to-rose-600",
    bgColor: "bg-pink-50",
    borderColor: "border-pink-200"
  }
];

const comparisonData = [
  { metric: "人力成本", traditional: "$100,000", digital: "$30,000", saving: "70%" },
  { metric: "处理效率", traditional: "100件/天", digital: "400件/天", improvement: "300%" },
  { metric: "工作时间", traditional: "8小时/天", digital: "24小时/天", improvement: "200%" },
  { metric: "错误率", traditional: "5%", digital: "0.1%", improvement: "98%" },
  { metric: "培训时间", traditional: "3个月", digital: "1小时", improvement: "99%" },
  { metric: "扩展成本", traditional: "高", digital: "低", improvement: "灵活" }
];

export default function FeaturesSection() {
  return (
    <section className="relative py-20 bg-gradient-to-b from-white to-surface overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-primary" />
      <div className="absolute top-20 left-10 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-20 right-10 h-64 w-64 rounded-full bg-secondary/5 blur-3xl" />

      <div className="container-custom relative">
        {/* 标题区域 */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center rounded-full bg-primary/10 px-4 py-2 mb-4">
            <span className="text-sm font-semibold text-primary">价值主张</span>
          </div>
          <h2 className="text-4xl font-bold mb-6 text-text">
            为什么选择<span className="text-primary"> AskCZ 数字员工</span>？
          </h2>
          <p className="text-xl text-text-light max-w-3xl mx-auto leading-relaxed">
            我们不仅提供技术，更提供<span className="font-semibold text-primary">可量化的商业价值</span>。
            通过数据驱动的解决方案，帮助企业实现真正的数字化转型。
          </p>
        </div>

        {/* 核心价值主张网格 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {valuePropositions.map((prop, index) => {
            const Icon = prop.icon;
            return (
              <div
                key={index}
                className={`group relative rounded-2xl ${prop.bgColor} border ${prop.borderColor} p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2`}
              >
                {/* 装饰角标 */}
                <div className="absolute top-4 right-4">
                  <div className={`h-10 w-10 rounded-full bg-gradient-to-br ${prop.color} flex items-center justify-center`}>
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                </div>

                <h3 className="text-2xl font-bold mb-4 text-text pr-12">{prop.title}</h3>
                <p className="text-text-light mb-6 leading-relaxed">{prop.description}</p>
                
                <div className="flex items-center justify-between">
                  <div className={`px-4 py-2 rounded-full bg-white border ${prop.borderColor}`}>
                    <span className={`text-sm font-bold bg-gradient-to-r ${prop.color} bg-clip-text text-transparent`}>
                      {prop.stats}
                    </span>
                  </div>
                  <div className="h-10 w-10 rounded-full bg-white border border-border flex items-center justify-center group-hover:scale-110 transition-transform">
                    <div className={`h-6 w-6 rounded-full bg-gradient-to-r ${prop.color}`} />
                  </div>
                </div>

                {/* 悬停效果 */}
                <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-white/30 transition-colors" />
              </div>
            );
          })}
        </div>

        {/* 数据对比展示 */}
        <div className="bg-gradient-to-br from-white to-primary-50 rounded-3xl border-2 border-primary/20 p-8 md:p-12 shadow-xl">
          <div className="text-center mb-10">
            <h3 className="text-3xl font-bold mb-4 text-text">
              📊 传统人力 vs 数字员工
              <span className="block text-lg font-normal text-text-light mt-2">基于500+企业客户的实际数据</span>
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-border">
                  <th className="text-left py-4 px-6 text-lg font-semibold text-text">对比指标</th>
                  <th className="text-left py-4 px-6 text-lg font-semibold text-text">传统人力</th>
                  <th className="text-left py-4 px-6 text-lg font-semibold text-primary">数字员工</th>
                  <th className="text-left py-4 px-6 text-lg font-semibold text-secondary">改善效果</th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((row, index) => (
                  <tr 
                    key={index} 
                    className={`border-b border-border/50 hover:bg-white/50 transition-colors ${
                      index % 2 === 0 ? 'bg-surface/30' : ''
                    }`}
                  >
                    <td className="py-4 px-6 font-medium text-text">{row.metric}</td>
                    <td className="py-4 px-6">
                      <div className="flex items-center">
                        <div className="h-2 w-24 rounded-full bg-border">
                          <div 
                            className="h-full rounded-full bg-text-lighter" 
                            style={{ width: '100%' }}
                          />
                        </div>
                        <span className="ml-3 font-medium">{row.traditional}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center">
                        <div className="h-2 w-24 rounded-full bg-border">
                          <div 
                            className="h-full rounded-full bg-primary" 
                            style={{ 
                              width: row.metric === '人力成本' ? '30%' : 
                                     row.metric === '处理效率' ? '400%' : '100%' 
                            }}
                          />
                        </div>
                        <span className="ml-3 font-medium text-primary">{row.digital}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="inline-flex items-center rounded-full bg-secondary/10 px-4 py-2">
                        <span className="font-bold text-secondary">{row.improvement}</span>
                        {row.improvement !== '灵活' && (
                          <span className="ml-1 text-sm">提升</span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-10 pt-8 border-t border-border/50">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-6 rounded-xl bg-white border border-success/20">
                <div className="text-3xl font-bold text-success mb-2">$2.5M+</div>
                <div className="text-text-light">为客户节省的总成本</div>
              </div>
              <div className="text-center p-6 rounded-xl bg-white border border-primary/20">
                <div className="text-3xl font-bold text-primary mb-2">500+</div>
                <div className="text-text-light">成功服务的企业客户</div>
              </div>
              <div className="text-center p-6 rounded-xl bg-white border border-secondary/20">
                <div className="text-3xl font-bold text-secondary mb-2">10,000+</div>
                <div className="text-text-light">部署的数字员工数量</div>
              </div>
            </div>
          </div>
        </div>

        {/* 行动号召 */}
        <div className="mt-16 text-center">
          <p className="text-xl text-text-light mb-8 max-w-2xl mx-auto">
            准备好体验数字员工带来的变革了吗？立即开始免费试用，亲眼见证效率提升和成本节约。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-primary to-primary-dark px-10 py-4 text-lg font-semibold text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all">
              立即计算您的节省金额
            </button>
            <button className="inline-flex items-center justify-center rounded-xl border-2 border-primary bg-white px-10 py-4 text-lg font-semibold text-primary shadow-md hover:bg-primary-50 transition-all">
              预约专家咨询
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}