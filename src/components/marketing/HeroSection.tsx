"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Play, CheckCircle } from "lucide-react";

const stats = [
  { label: "企业客户", value: "500+" },
  { label: "数字员工", value: "10,000+" },
  { label: "自动化任务", value: "1M+" },
  { label: "客户满意度", value: "98%" },
];

const benefits = [
  "7x24小时不间断工作",
  "成本降低70%以上",
  "快速部署，立即使用",
  "AI持续学习和优化",
];

export default function HeroSection() {
  const [currentStat, setCurrentStat] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStat((prev) => (prev + 1) % stats.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary-50 via-white to-surface">
      {/* 科技感背景元素 */}
      <div className="absolute inset-0">
        {/* 网格背景 */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(to right, #2563eb 1px, transparent 1px),
                             linear-gradient(to bottom, #2563eb 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}
        />
        {/* 科技蓝光晕 */}
        <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute top-1/2 right-1/4 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
        {/* 活力橙光晕 */}
        <div className="absolute bottom-20 left-1/3 h-80 w-80 rounded-full bg-secondary/15 blur-3xl" />
      </div>

      <div className="container-custom relative">
        <div className="grid gap-12 py-16 md:py-24 lg:grid-cols-2 lg:py-32">
          {/* 左侧内容区域 */}
          <div className="flex flex-col justify-center">
            {/* 品牌标签 */}
            <div className="mb-8 inline-flex items-center rounded-full bg-gradient-to-r from-primary to-primary-dark px-5 py-2.5 shadow-lg">
              <span className="mr-3 h-2 w-2 animate-pulse rounded-full bg-white" />
              <span className="text-sm font-semibold text-white tracking-wide">
                专为中小企业打造的AI数字员工平台
              </span>
            </div>

            {/* 主标题 */}
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-text sm:text-5xl lg:text-6xl">
              让您的企业快速拥有
              <span className="block bg-gradient-to-r from-primary to-primary-dark bg-clip-text text-transparent">
                专属数字员工
              </span>
            </h1>

            {/* 副标题 */}
            <p className="mb-8 text-xl text-text-light leading-relaxed">
              <span className="font-semibold text-primary">7x24小时不间断服务</span>，
              帮助企业实现自动化运营，<span className="font-semibold text-secondary">成本降低70%</span>，
              效率提升300%以上。
            </p>

            {/* 核心优势列表 */}
            <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {benefits.map((benefit, index) => (
                <div 
                  key={index} 
                  className="flex items-center rounded-xl bg-white p-4 shadow-md border border-border/50 hover:shadow-lg transition-shadow"
                >
                  <div className="mr-4 flex h-10 w-10 items-center justify-center rounded-full bg-primary-100">
                    <CheckCircle className="h-5 w-5 text-primary" />
                  </div>
                  <span className="font-medium text-text">{benefit}</span>
                </div>
              ))}
            </div>

            {/* 行动按钮 */}
            <div className="mb-12 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/signup"
                className="group inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-primary to-primary-dark px-10 py-4 text-lg font-semibold text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
              >
                立即免费试用
                <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/demo"
                className="group inline-flex items-center justify-center rounded-xl border-2 border-primary bg-white px-10 py-4 text-lg font-semibold text-primary shadow-md hover:bg-primary-50 hover:shadow-lg transition-all duration-300"
              >
                <Play className="mr-3 h-5 w-5" />
                查看演示
              </Link>
            </div>

            {/* 目标客户定位 */}
            <div className="mb-10 rounded-2xl bg-gradient-to-r from-primary-50 to-secondary-50 p-6 border border-primary/20">
              <h3 className="mb-4 text-lg font-semibold text-text">
                🎯 专为中小企业设计
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center">
                  <div className="mr-3 h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="text-sm font-bold text-primary">10</span>
                  </div>
                  <span className="text-text">最小团队规模</span>
                </div>
                <div className="flex items-center">
                  <div className="mr-3 h-8 w-8 rounded-full bg-secondary/20 flex items-center justify-center">
                    <span className="text-sm font-bold text-secondary">100</span>
                  </div>
                  <span className="text-text">最大团队规模</span>
                </div>
              </div>
            </div>

            {/* 数据统计 */}
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={`rounded-xl bg-white p-5 shadow-sm border transition-all duration-300 ${
                    currentStat === index 
                      ? "border-primary shadow-lg transform scale-105" 
                      : "border-border"
                  }`}
                >
                  <div className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-sm font-medium text-text-light">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 右侧 - 数据可视化展示 */}
          <div className="relative">
            <div className="relative mx-auto max-w-lg lg:mx-0">
              {/* 主展示容器 - 数字员工控制面板 */}
              <div className="relative rounded-3xl bg-gradient-to-br from-white to-primary-50 border-2 border-primary/20 p-8 shadow-2xl overflow-hidden">
                {/* 3D效果边框 */}
                <div className="absolute inset-0 rounded-3xl border-2 border-white/50" />
                
                {/* 面板标题 */}
                <div className="mb-8 flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="mr-3 h-3 w-3 rounded-full bg-primary animate-pulse" />
                    <h3 className="text-lg font-bold text-text">数字员工控制面板</h3>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="h-2 w-2 rounded-full bg-success" />
                    <span className="text-xs font-medium text-success">在线</span>
                  </div>
                </div>

                {/* 数据可视化图表 */}
                <div className="mb-8">
                  <div className="mb-4 flex items-center justify-between">
                    <h4 className="font-semibold text-text">效率提升趋势</h4>
                    <span className="text-sm font-bold text-primary">+300%</span>
                  </div>
                  <div className="h-32 rounded-xl bg-gradient-to-b from-primary-50 to-white p-4">
                    {/* 模拟图表 */}
                    <div className="relative h-full">
                      <div className="absolute bottom-0 left-0 right-0 h-px bg-border" />
                      {[20, 40, 60, 80, 100, 120, 140, 160, 180, 200, 220, 240, 260, 280, 300].map((height, i) => (
                        <div
                          key={i}
                          className="absolute bottom-0"
                          style={{
                            left: `${(i / 14) * 100}%`,
                            width: '4%',
                            height: `${height / 4}%`,
                            background: i % 3 === 0 
                              ? 'linear-gradient(to top, #2563eb, #3b82f6)' 
                              : 'linear-gradient(to top, #f97316, #fb923c)',
                            borderRadius: '2px 2px 0 0',
                            opacity: 0.8
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* 数字员工卡片 */}
                <div className="space-y-4">
                  <div className="rounded-xl bg-white p-4 shadow-md border border-primary/20 hover:shadow-lg transition-shadow">
                    <div className="flex items-center">
                      <div className="mr-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary-dark">
                        <span className="text-lg font-bold text-white">AI</span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-semibold text-text">营销数字员工</h4>
                          <span className="rounded-full bg-success/20 px-3 py-1 text-xs font-medium text-success">
                            运行中
                          </span>
                        </div>
                        <div className="mt-2 flex items-center">
                          <div className="h-2 flex-1 rounded-full bg-border">
                            <div 
                              className="h-full rounded-full bg-primary" 
                              style={{ width: '85%' }}
                            />
                          </div>
                          <span className="ml-3 text-sm font-medium text-primary">85%</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl bg-white p-4 shadow-md border border-secondary/20 hover:shadow-lg transition-shadow">
                    <div className="flex items-center">
                      <div className="mr-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-secondary to-secondary-dark">
                        <span className="text-lg font-bold text-white">CS</span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-semibold text-text">客服数字员工</h4>
                          <span className="rounded-full bg-success/20 px-3 py-1 text-xs font-medium text-success">
                            运行中
                          </span>
                        </div>
                        <div className="mt-2 flex items-center">
                          <div className="h-2 flex-1 rounded-full bg-border">
                            <div 
                              className="h-full rounded-full bg-secondary" 
                              style={{ width: '92%' }}
                            />
                          </div>
                          <span className="ml-3 text-sm font-medium text-secondary">92%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 浮动科技元素 */}
                <div className="absolute -top-3 -right-3 h-16 w-16 rounded-full bg-gradient-to-br from-primary to-primary-dark p-1 shadow-2xl">
                  <div className="flex h-full w-full items-center justify-center rounded-full bg-white">
                    <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center">
                      <span className="text-xs font-bold text-white">70%</span>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-3 -left-3 h-16 w-16 rounded-full bg-gradient-to-br from-secondary to-secondary-dark p-1 shadow-2xl">
                  <div className="flex h-full w-full items-center justify-center rounded-full bg-white">
                    <div className="h-8 w-8 rounded-full bg-gradient-to-br from-secondary to-secondary-dark flex items-center justify-center">
                      <span className="text-xs font-bold text-white">24/7</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 装饰性元素 */}
              <div className="absolute -top-4 -left-4 h-20 w-20 rounded-full bg-primary/10 blur-xl" />
              <div className="absolute -bottom-4 -right-4 h-20 w-20 rounded-full bg-secondary/10 blur-xl" />
            </div>

            {/* 信任徽章 - 数据支持 */}
            <div className="mt-10 rounded-2xl bg-gradient-to-r from-white to-primary-50 border border-primary/10 p-6 shadow-lg">
              <h4 className="mb-4 text-center text-lg font-semibold text-text">
                📊 数据驱动的成果
              </h4>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">99.9%</div>
                  <div className="text-xs text-text-light mt-1">服务可用性</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-secondary">70%</div>
                  <div className="text-xs text-text-light mt-1">成本节约</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-success">300%</div>
                  <div className="text-xs text-text-light mt-1">效率提升</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}