"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle, Shield, Clock, Zap } from "lucide-react";

const benefits = [
  {
    icon: CheckCircle,
    title: "14天免费试用",
    description: "完整功能体验，无需任何费用"
  },
  {
    icon: Shield,
    title: "无需信用卡",
    description: "零风险开始，随时可以取消"
  },
  {
    icon: Clock,
    title: "快速部署",
    description: "1小时内完成配置，立即开始使用"
  },
  {
    icon: Zap,
    title: "专家支持",
    description: "专属客户成功经理全程指导"
  }
];

const pricingTiers = [
  {
    name: "入门版",
    price: "¥2,999",
    period: "/月",
    description: "适合10-30人团队",
    features: ["1个数字员工", "基础自动化流程", "标准客服支持", "7x24小时监控"],
    ctaText: "开始免费试用",
    popular: false
  },
  {
    name: "专业版",
    price: "¥8,999",
    period: "/月",
    description: "适合30-70人团队",
    features: ["3个数字员工", "高级工作流", "优先客服支持", "定制化报表", "API访问"],
    ctaText: "最受欢迎",
    popular: true
  },
  {
    name: "企业版",
    price: "定制",
    period: "",
    description: "适合70-100+人团队",
    features: ["无限数字员工", "完全定制开发", "专属客户经理", "SLA保障", "现场培训"],
    ctaText: "联系销售",
    popular: false
  }
];

export default function CTASection() {
  const [selectedTier, setSelectedTier] = useState(1);

  return (
    <section className="relative py-20 overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/80 to-secondary" />
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }} />
      
      {/* 渐变覆盖 */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />

      <div className="container-custom relative">
        {/* 标题区域 */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-6 text-white">
            立即开始您的<span className="text-secondary-100"> 数字化转型之旅</span>
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
            加入<span className="font-semibold text-white"> 500+ 成功企业</span>的行列，
            体验数字员工带来的效率革命和成本优化。
          </p>
        </div>

        {/* 优势展示 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="group bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300"
              >
                <div className="flex items-center mb-4">
                  <div className="mr-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/20">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{benefit.title}</h3>
                </div>
                <p className="text-white/70">{benefit.description}</p>
              </div>
            );
          })}
        </div>

        {/* 定价展示 */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold mb-10 text-center text-white">
            简单透明的<span className="text-secondary-100"> 定价方案</span>
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingTiers.map((tier, index) => (
              <div
                key={index}
                className={`relative rounded-3xl p-8 transition-all duration-300 hover:scale-105 ${
                  tier.popular
                    ? "bg-white shadow-2xl border-2 border-secondary"
                    : "bg-white/10 backdrop-blur-sm border border-white/20"
                }`}
                onClick={() => setSelectedTier(index)}
              >
                {/* 热门标签 */}
                {tier.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <div className="rounded-full bg-gradient-to-r from-secondary to-orange-500 px-6 py-1.5">
                      <span className="text-sm font-bold text-white">最受欢迎</span>
                    </div>
                  </div>
                )}

                <div className="text-center mb-8">
                  <h4 className={`text-2xl font-bold mb-2 ${tier.popular ? 'text-text' : 'text-white'}`}>
                    {tier.name}
                  </h4>
                  <div className="flex items-center justify-center">
                    <span className={`text-4xl font-bold ${tier.popular ? 'text-primary' : 'text-white'}`}>
                      {tier.price}
                    </span>
                    <span className={`text-lg ${tier.popular ? 'text-text-light' : 'text-white/70'}`}>
                      {tier.period}
                    </span>
                  </div>
                  <p className={`mt-2 ${tier.popular ? 'text-text-light' : 'text-white/70'}`}>
                    {tier.description}
                  </p>
                </div>

                <ul className="space-y-4 mb-8">
                  {tier.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center">
                      <CheckCircle className={`h-5 w-5 mr-3 ${tier.popular ? 'text-primary' : 'text-white/70'}`} />
                      <span className={tier.popular ? 'text-text' : 'text-white'}>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-4 rounded-xl font-semibold transition-all ${
                    tier.popular
                      ? 'bg-gradient-to-r from-primary to-primary-dark text-white hover:shadow-lg'
                      : 'bg-white/20 text-white hover:bg-white/30'
                  }`}
                >
                  {tier.ctaText}
                </button>

                {/* ROI提示 */}
                {tier.popular && (
                  <div className="mt-6 text-center">
                    <div className="inline-flex items-center rounded-full bg-green-50 px-4 py-2">
                      <span className="text-sm font-bold text-green-700">平均ROI: 6个月</span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 最终行动号召 */}
        <div className="rounded-3xl bg-white/10 backdrop-blur-sm border border-white/20 p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-6 text-white">
                还在犹豫？<span className="text-secondary-100"> 计算您的潜在收益</span>
              </h3>
              <p className="text-lg text-white/80 mb-8 leading-relaxed">
                使用我们的ROI计算器，了解数字员工能为您的企业带来多少成本节约和效率提升。
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 rounded-xl bg-white/10">
                  <span className="text-white">团队规模</span>
                  <span className="text-xl font-bold text-white">50人</span>
                </div>
                <div className="flex items-center justify-between p-4 rounded-xl bg-white/10">
                  <span className="text-white">预计年节省</span>
                  <span className="text-2xl font-bold text-secondary-100">¥420,000</span>
                </div>
                <div className="flex items-center justify-between p-4 rounded-xl bg-white/10">
                  <span className="text-white">投资回报周期</span>
                  <span className="text-xl font-bold text-success">5.2个月</span>
                </div>
              </div>
            </div>

            <div className="text-center">
              <div className="mb-8">
                <div className="text-5xl font-bold text-white mb-2">¥2.5M+</div>
                <div className="text-white/70">已为客户节省的总成本</div>
              </div>

              <div className="space-y-4">
                <Link
                  href="/roi-calculator"
                  className="block w-full rounded-xl bg-gradient-to-r from-primary to-primary-dark py-4 text-lg font-semibold text-white shadow-lg hover:shadow-xl transition-shadow"
                >
                  使用ROI计算器
                </Link>
                <Link
                  href="/signup"
                  className="block w-full rounded-xl bg-white py-4 text-lg font-semibold text-primary shadow-lg hover:bg-white/90 transition-colors"
                >
                  <span className="flex items-center justify-center">
                    立即免费试用
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </span>
                </Link>
              </div>

              <p className="mt-6 text-sm text-white/60">
                ⚡ 无需信用卡 · 14天完整功能 · 专家支持
              </p>
            </div>
          </div>
        </div>

        {/* 信任徽章 */}
        <div className="mt-16 pt-8 border-t border-white/20">
          <div className="flex flex-wrap items-center justify-center gap-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-1">500+</div>
              <div className="text-sm text-white/70">企业客户</div>
            </div>
            <div className="h-8 w-px bg-white/30" />
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-1">99.9%</div>
              <div className="text-sm text-white/70">服务可用性</div>
            </div>
            <div className="h-8 w-px bg-white/30" />
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-1">ISO 27001</div>
              <div className="text-sm text-white/70">安全认证</div>
            </div>
            <div className="h-8 w-px bg-white/30" />
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-1">GDPR</div>
              <div className="text-sm text-white/70">数据保护</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}