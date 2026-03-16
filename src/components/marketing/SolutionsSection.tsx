"use client";

import { Briefcase, Rocket, Building2, Store, GraduationCap, Factory } from "lucide-react";

const solutions = [
  {
    icon: Building2,
    title: "科技公司",
    description: "为SaaS、软件开发和互联网公司提供技术支持和自动化开发流程",
    features: [
      "代码审查和测试自动化",
      "技术文档自动生成",
      "DevOps流程优化",
      "API监控和管理"
    ],
    stats: "平均提升开发效率40%",
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200"
  },
  {
    icon: Store,
    title: "电商零售",
    description: "自动化客服、订单处理和库存管理，提升购物体验和运营效率",
    features: [
      "7x24小时智能客服",
      "订单自动处理和跟踪",
      "库存智能预测",
      "个性化营销推荐"
    ],
    stats: "客服成本降低65%",
    color: "from-purple-500 to-pink-500",
    bgColor: "bg-purple-50",
    borderColor: "border-purple-200"
  },
  {
    icon: Briefcase,
    title: "专业服务",
    description: "为法律、会计、咨询等专业服务机构提供文档处理和客户管理",
    features: [
      "合同文档自动分析",
      "财务报告生成",
      "客户关系管理",
      "预约和日程安排"
    ],
    stats: "文档处理时间减少70%",
    color: "from-green-500 to-emerald-500",
    bgColor: "bg-green-50",
    borderColor: "border-green-200"
  },
  {
    icon: GraduationCap,
    title: "教育培训",
    description: "智能教学助手、学员管理和课程内容自动化生成",
    features: [
      "个性化学习路径",
      "作业自动批改",
      "学员进度跟踪",
      "课程内容优化"
    ],
    stats: "教师行政工作减少80%",
    color: "from-orange-500 to-amber-500",
    bgColor: "bg-orange-50",
    borderColor: "border-orange-200"
  },
  {
    icon: Factory,
    title: "制造业",
    description: "生产流程监控、质量检测和供应链管理自动化",
    features: [
      "生产数据实时分析",
      "质量自动检测",
      "供应链优化",
      "设备预测性维护"
    ],
    stats: "生产效率提升35%",
    color: "from-red-500 to-rose-500",
    bgColor: "bg-red-50",
    borderColor: "border-red-200"
  },
  {
    icon: Rocket,
    title: "创业公司",
    description: "为快速成长的创业公司提供灵活可扩展的自动化解决方案",
    features: [
      "快速部署和迭代",
      "按需扩展资源",
      "多平台集成",
      "数据驱动决策"
    ],
    stats: "运营成本降低60%",
    color: "from-indigo-500 to-violet-500",
    bgColor: "bg-indigo-50",
    borderColor: "border-indigo-200"
  }
];

const targetAudience = {
  title: "🎯 专为中小企业优化",
  description: "我们特别关注10-100人规模的企业需求，提供最适合的解决方案",
  features: [
    { label: "团队规模", value: "10-100人", color: "text-primary" },
    { label: "部署时间", value: "<24小时", color: "text-secondary" },
    { label: "起订价格", value: "¥2999/月", color: "text-success" },
    { label: "ROI周期", value: "3-6个月", color: "text-purple-600" }
  ]
};

export default function SolutionsSection() {
  return (
    <section className="relative py-20 bg-gradient-to-b from-white to-surface overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-primary" />
      <div className="absolute top-40 right-10 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-40 left-10 h-64 w-64 rounded-full bg-secondary/5 blur-3xl" />

      <div className="container-custom relative">
        {/* 标题区域 */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center rounded-full bg-primary/10 px-4 py-2 mb-4">
            <span className="text-sm font-semibold text-primary">行业解决方案</span>
          </div>
          <h2 className="text-4xl font-bold mb-6 text-text">
            为<span className="text-primary"> 6大行业</span>量身定制的数字员工方案
          </h2>
          <p className="text-xl text-text-light max-w-3xl mx-auto leading-relaxed">
            无论您从事哪个行业，我们都有成熟的解决方案帮助您实现<span className="font-semibold text-primary">自动化、智能化和效率提升</span>。
          </p>
        </div>

        {/* 解决方案网格 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {solutions.map((solution, index) => {
            const Icon = solution.icon;
            return (
              <div
                key={index}
                className={`group relative rounded-2xl ${solution.bgColor} border ${solution.borderColor} p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden`}
              >
                {/* 装饰背景 */}
                <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-gradient-to-br from-white/50 to-transparent" />

                {/* 图标 */}
                <div className="mb-6">
                  <div className={`inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${solution.color}`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                </div>

                {/* 标题和描述 */}
                <h3 className="text-2xl font-bold mb-4 text-text">{solution.title}</h3>
                <p className="text-text-light mb-6 leading-relaxed">{solution.description}</p>

                {/* 特性列表 */}
                <ul className="space-y-3 mb-8">
                  {solution.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-text">
                      <div className={`mr-3 h-2 w-2 rounded-full bg-gradient-to-r ${solution.color}`} />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* 统计数据 */}
                <div className="pt-6 border-t border-border/50">
                  <div className={`inline-flex items-center rounded-full bg-white px-4 py-2 border ${solution.borderColor}`}>
                    <span className={`text-sm font-bold bg-gradient-to-r ${solution.color} bg-clip-text text-transparent`}>
                      {solution.stats}
                    </span>
                  </div>
                </div>

                {/* 悬停效果 */}
                <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-white/30 transition-colors" />
              </div>
            );
          })}
        </div>

        {/* 目标客户展示 */}
        <div className="rounded-3xl bg-gradient-to-r from-primary-50 to-secondary-50 border-2 border-primary/20 p-8 md:p-12 mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-6 text-text">{targetAudience.title}</h3>
              <p className="text-lg text-text-light mb-8 leading-relaxed">
                {targetAudience.description}
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                {targetAudience.features.map((feature, index) => (
                  <div key={index} className="bg-white rounded-xl p-4 shadow-sm">
                    <div className="text-sm text-text-light mb-1">{feature.label}</div>
                    <div className={`text-2xl font-bold ${feature.color}`}>{feature.value}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              {/* 数据可视化图表 */}
              <div className="rounded-2xl bg-white p-8 shadow-lg">
                <h4 className="text-xl font-bold mb-6 text-center text-text">中小企业采用趋势</h4>
                <div className="space-y-6">
                  {[
                    { label: "科技公司", value: 85, color: "bg-blue-500" },
                    { label: "电商零售", value: 72, color: "bg-purple-500" },
                    { label: "专业服务", value: 68, color: "bg-green-500" },
                    { label: "教育培训", value: 55, color: "bg-orange-500" },
                    { label: "制造业", value: 48, color: "bg-red-500" },
                    { label: "其他行业", value: 65, color: "bg-indigo-500" }
                  ].map((item, index) => (
                    <div key={index} className="flex items-center">
                      <div className="w-32 text-sm text-text-light">{item.label}</div>
                      <div className="flex-1 h-6 rounded-full bg-border overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${item.color} transition-all duration-1000`}
                          style={{ width: `${item.value}%` }}
                        />
                      </div>
                      <div className="w-12 text-right font-bold text-text">{item.value}%</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 装饰元素 */}
              <div className="absolute -top-4 -right-4 h-8 w-8 rounded-full bg-primary/20" />
              <div className="absolute -bottom-4 -left-4 h-8 w-8 rounded-full bg-secondary/20" />
            </div>
          </div>
        </div>

        {/* 行动号召 */}
        <div className="text-center">
          <div className="inline-flex flex-col sm:flex-row items-center justify-center gap-6 mb-8">
            <div className="text-center p-6 rounded-2xl bg-white border border-primary/20 shadow-sm">
              <div className="text-3xl font-bold text-primary mb-2">95%</div>
              <div className="text-text-light">客户续约率</div>
            </div>
            <div className="text-center p-6 rounded-2xl bg-white border border-secondary/20 shadow-sm">
              <div className="text-3xl font-bold text-secondary mb-2">24小时</div>
              <div className="text-text-light">快速部署支持</div>
            </div>
            <div className="text-center p-6 rounded-2xl bg-white border border-success/20 shadow-sm">
              <div className="text-3xl font-bold text-success mb-2">免费</div>
              <div className="text-text-light">行业方案咨询</div>
            </div>
          </div>

          <p className="text-xl text-text-light mb-8 max-w-2xl mx-auto">
            不确定哪个方案最适合您？我们的专家将为您提供免费的行业分析和定制建议。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-primary to-primary-dark px-12 py-4 text-lg font-semibold text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all">
              获取免费行业分析
            </button>
            <button className="inline-flex items-center justify-center rounded-xl border-2 border-primary bg-white px-12 py-4 text-lg font-semibold text-primary shadow-md hover:bg-primary-50 transition-all">
              预约专家咨询
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}