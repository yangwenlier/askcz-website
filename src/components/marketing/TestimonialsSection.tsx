"use client";

import { useState } from "react";
import { Star, Quote, Building, TrendingUp, Users, Target } from "lucide-react";

const caseStudies = [
  {
    id: 1,
    company: "智云科技",
    industry: "SaaS软件",
    size: "50人团队",
    logoColor: "from-blue-500 to-cyan-500",
    challenge: "客服团队人力成本高，响应速度慢，客户满意度仅75%",
    solution: "部署3个客服数字员工，实现7x24小时自动回复和智能转接",
    results: [
      { metric: "客服成本", value: "降低68%", icon: TrendingUp },
      { metric: "响应时间", value: "从5分钟到30秒", icon: Target },
      { metric: "满意度", value: "提升至95%", icon: Star }
    ],
    testimonial: "AskCZ的数字员工彻底改变了我们的客服体系。不仅成本大幅降低，客户满意度还显著提升。这绝对是中小企业数字化转型的最佳选择。",
    author: "张明",
    position: "CEO",
    rating: 5
  },
  {
    id: 2,
    company: "创想营销",
    industry: "数字营销",
    size: "30人团队",
    logoColor: "from-purple-500 to-pink-500",
    challenge: "内容创作效率低，社交媒体管理耗时，团队加班严重",
    solution: "部署内容创作和社交媒体管理数字员工，自动化内容生产和发布",
    results: [
      { metric: "内容产量", value: "增加400%", icon: TrendingUp },
      { metric: "管理时间", value: "减少80%", icon: Target },
      { metric: "团队规模", value: "无需扩招", icon: Users }
    ],
    testimonial: "我们原本需要扩招5人才能完成的工作，现在2个数字员工就搞定了。团队终于可以从重复劳动中解放出来，专注于创意和策略。",
    author: "李娜",
    position: "营销总监",
    rating: 5
  },
  {
    id: 3,
    company: "快运物流",
    industry: "物流运输",
    size: "80人团队",
    logoColor: "from-orange-500 to-red-500",
    challenge: "订单处理错误率高，人工核对耗时，客户投诉频繁",
    solution: "部署订单处理和客户服务数字员工，实现自动化核对和异常处理",
    results: [
      { metric: "错误率", value: "从8%降到0.5%", icon: Target },
      { metric: "处理效率", value: "提升350%", icon: TrendingUp },
      { metric: "投诉率", value: "减少90%", icon: Star }
    ],
    testimonial: "数字员工让我们的运营变得前所未有的顺畅。订单处理又快又准，客户投诉大幅减少。这是我们今年最成功的投资。",
    author: "王强",
    position: "运营总监",
    rating: 5
  },
  {
    id: 4,
    company: "教育科技",
    industry: "在线教育",
    size: "40人团队",
    logoColor: "from-green-500 to-emerald-500",
    challenge: "学员咨询量大，课程管理复杂，教师行政工作繁重",
    solution: "部署学员服务和课程管理数字员工，自动化咨询和排课",
    results: [
      { metric: "咨询响应", value: "24小时即时回复", icon: Target },
      { metric: "行政时间", value: "减少70%", icon: TrendingUp },
      { metric: "学员满意度", value: "98%", icon: Star }
    ],
    testimonial: "数字员工让我们的教师可以专注于教学，而不是行政工作。学员获得更好的服务体验，续费率显著提升。",
    author: "陈静",
    position: "教学总监",
    rating: 5
  }
];

const industries = [
  { name: "科技公司", count: 120, color: "bg-blue-100 text-blue-800" },
  { name: "电商零售", count: 85, color: "bg-purple-100 text-purple-800" },
  { name: "金融服务", count: 65, color: "bg-green-100 text-green-800" },
  { name: "教育培训", count: 45, color: "bg-orange-100 text-orange-800" },
  { name: "医疗健康", count: 38, color: "bg-red-100 text-red-800" },
  { name: "制造业", count: 52, color: "bg-indigo-100 text-indigo-800" }
];

export default function TestimonialsSection() {
  const [activeCase, setActiveCase] = useState(0);

  return (
    <section className="relative py-20 bg-gradient-to-b from-surface to-white overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-secondary via-primary to-secondary" />
      <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-secondary/5 blur-3xl" />

      <div className="container-custom relative">
        {/* 标题区域 */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center rounded-full bg-secondary/10 px-4 py-2 mb-4">
            <Building className="h-4 w-4 mr-2 text-secondary" />
            <span className="text-sm font-semibold text-secondary">客户案例</span>
          </div>
          <h2 className="text-4xl font-bold mb-6 text-text">
            看看<span className="text-primary"> 500+ 企业</span>如何通过数字员工取得成功
          </h2>
          <p className="text-xl text-text-light max-w-3xl mx-auto leading-relaxed">
            从科技公司到传统行业，我们的数字员工正在帮助各种规模的企业实现数字化转型，
            创造<span className="font-semibold text-primary">可量化的商业价值</span>。
          </p>
        </div>

        {/* 行业分布 */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold mb-8 text-center text-text">
            服务行业分布
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {industries.map((industry, index) => (
              <div
                key={index}
                className={`rounded-xl p-4 text-center ${industry.color} border border-transparent hover:border-white/50 transition-colors`}
              >
                <div className="text-2xl font-bold mb-1">{industry.count}</div>
                <div className="text-sm font-medium">{industry.name}</div>
              </div>
            ))}
          </div>
        </div>

        {/* 案例研究导航 */}
        <div className="mb-10">
          <div className="flex flex-wrap gap-3 justify-center">
            {caseStudies.map((caseStudy, index) => (
              <button
                key={caseStudy.id}
                onClick={() => setActiveCase(index)}
                className={`px-6 py-3 rounded-full font-medium transition-all ${
                  activeCase === index
                    ? "bg-gradient-to-r from-primary to-primary-dark text-white shadow-lg"
                    : "bg-white text-text border border-border hover:border-primary hover:text-primary"
                }`}
              >
                {caseStudy.company}
              </button>
            ))}
          </div>
        </div>

        {/* 案例研究详情 */}
        <div className="mb-20">
          {caseStudies.map((caseStudy, index) => (
            <div
              key={caseStudy.id}
              className={`rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 ${
                activeCase === index
                  ? "opacity-100 translate-y-0"
                  : "hidden"
              }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-3">
                {/* 左侧：公司信息和挑战 */}
                <div className="bg-gradient-to-br from-white to-primary-50 p-8 lg:p-12">
                  <div className="flex items-center mb-8">
                    <div className={`h-16 w-16 rounded-2xl bg-gradient-to-br ${caseStudy.logoColor} flex items-center justify-center mr-4`}>
                      <Building className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-text">{caseStudy.company}</h3>
                      <div className="flex items-center mt-2">
                        <span className="text-sm text-text-light mr-4">{caseStudy.industry}</span>
                        <span className="text-sm font-medium text-primary">{caseStudy.size}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h4 className="text-lg font-semibold mb-3 text-text flex items-center">
                        <span className="h-2 w-2 rounded-full bg-red-500 mr-2" />
                        面临的挑战
                      </h4>
                      <p className="text-text-light leading-relaxed">{caseStudy.challenge}</p>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold mb-3 text-text flex items-center">
                        <span className="h-2 w-2 rounded-full bg-green-500 mr-2" />
                        解决方案
                      </h4>
                      <p className="text-text-light leading-relaxed">{caseStudy.solution}</p>
                    </div>
                  </div>
                </div>

                {/* 中间：成果展示 */}
                <div className="bg-white p-8 lg:p-12 border-x border-border">
                  <h4 className="text-2xl font-bold mb-8 text-text text-center">
                    🎯 取得的成果
                  </h4>
                  <div className="space-y-6">
                    {caseStudy.results.map((result, idx) => {
                      const Icon = result.icon;
                      return (
                        <div
                          key={idx}
                          className="flex items-center p-4 rounded-xl bg-surface hover:bg-primary-50 transition-colors"
                        >
                          <div className="mr-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary-dark">
                            <Icon className="h-6 w-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <div className="text-sm text-text-light">{result.metric}</div>
                            <div className="text-xl font-bold text-primary">{result.value}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* ROI展示 */}
                  <div className="mt-10 p-6 rounded-2xl bg-gradient-to-r from-secondary-50 to-orange-50 border border-secondary/20">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-secondary mb-2">6个月</div>
                      <div className="text-text-light">投资回报周期</div>
                    </div>
                  </div>
                </div>

                {/* 右侧：客户评价 */}
                <div className="bg-gradient-to-br from-white to-secondary-50 p-8 lg:p-12">
                  <div className="mb-8">
                    <Quote className="h-12 w-12 text-secondary/30 mb-4" />
                    <p className="text-lg text-text italic leading-relaxed mb-6">
                      "{caseStudy.testimonial}"
                    </p>
                    <div className="flex items-center">
                      <div className="mr-4">
                        <div className="font-bold text-text">{caseStudy.author}</div>
                        <div className="text-sm text-text-light">{caseStudy.position}</div>
                      </div>
                      <div className="flex ml-auto">
                        {[...Array(caseStudy.rating)].map((_, i) => (
                          <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* 行动按钮 */}
                  <div className="space-y-4">
                    <button className="w-full rounded-xl bg-gradient-to-r from-primary to-primary-dark py-3 font-semibold text-white hover:shadow-lg transition-shadow">
                      查看完整案例研究
                    </button>
                    <button className="w-full rounded-xl border-2 border-primary bg-white py-3 font-semibold text-primary hover:bg-primary-50 transition-colors">
                      预约类似方案咨询
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 总体数据展示 */}
        <div className="rounded-3xl bg-gradient-to-r from-primary-50 to-secondary-50 border-2 border-primary/20 p-8 md:p-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-white rounded-2xl shadow-sm">
              <div className="text-3xl font-bold text-primary mb-2">500+</div>
              <div className="text-text-light">企业客户</div>
            </div>
            <div className="text-center p-6 bg-white rounded-2xl shadow-sm">
              <div className="text-3xl font-bold text-secondary mb-2">$2.5M+</div>
              <div className="text-text-light">为客户节省成本</div>
            </div>
            <div className="text-center p-6 bg-white rounded-2xl shadow-sm">
              <div className="text-3xl font-bold text-success mb-2">98%</div>
              <div className="text-text-light">客户满意度</div>
            </div>
            <div className="text-center p-6 bg-white rounded-2xl shadow-sm">
              <div className="text-3xl font-bold text-purple-600 mb-2">6个月</div>
              <div className="text-text-light">平均ROI周期</div>
            </div>
          </div>

          <div className="mt-10 text-center">
            <p className="text-xl text-text-light mb-6 max-w-2xl mx-auto">
              加入500+成功企业的行列，立即开始您的数字化转型之旅。
            </p>
            <button className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-primary to-primary-dark px-12 py-4 text-lg font-semibold text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all">
              获取专属案例方案
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}