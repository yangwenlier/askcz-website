import Link from "next/link";
import { Facebook, Twitter, Linkedin, Github, Mail, MapPin, Phone } from "lucide-react";

const footerLinks = {
  product: [
    { name: "数字员工平台", href: "/products/platform" },
    { name: "技能市场", href: "/products/skills" },
    { name: "API与集成", href: "/products/api" },
    { name: "定价", href: "/pricing" },
  ],
  solutions: [
    { name: "中小企业", href: "/solutions/smb" },
    { name: "创业公司", href: "/solutions/startup" },
    { name: "内容团队", href: "/solutions/content" },
    { name: "客户服务", href: "/solutions/support" },
  ],
  company: [
    { name: "关于我们", href: "/about" },
    { name: "博客", href: "/blog" },
    { name: "职业发展", href: "/careers" },
    { name: "联系我们", href: "/contact" },
  ],
  resources: [
    { name: "文档", href: "/docs" },
    { name: "帮助中心", href: "/help" },
    { name: "社区论坛", href: "/community" },
    { name: "状态", href: "/status" },
  ],
  legal: [
    { name: "隐私政策", href: "/privacy" },
    { name: "服务条款", href: "/terms" },
    { name: "Cookie政策", href: "/cookies" },
    { name: "安全", href: "/security" },
  ],
};

const socialLinks = [
  { name: "Twitter", icon: Twitter, href: "https://twitter.com/askcztech" },
  { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com/company/askcztech" },
  { name: "GitHub", icon: Github, href: "https://github.com/askcztech" },
  { name: "Facebook", icon: Facebook, href: "https://facebook.com/askcztech" },
];

const contactInfo = [
  { icon: Mail, text: "contact@askcz.com" },
  { icon: Phone, text: "+86 400-123-4567" },
  { icon: MapPin, text: "上海市浦东新区张江高科技园区" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface">
      <div className="container-custom">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 gap-8 py-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <Link href="/" className="flex items-center space-x-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white">
                  <span className="text-xl font-bold">A</span>
                </div>
                <div>
                  <span className="text-2xl font-bold tracking-tight">
                    AskCZ<span className="text-primary">Tech</span>
                  </span>
                  <p className="mt-1 text-sm text-text-light">
                    企业级数字员工服务平台
                  </p>
                </div>
              </Link>
            </div>
            
            <p className="mb-6 max-w-md text-text-light">
              让每个企业都能轻松拥有和管理专属数字员工团队。
              7x24小时不间断的数字劳动力，大幅降低运营成本，
              基于AI的持续学习和能力扩展。
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              {contactInfo.map((item, index) => (
                <div key={index} className="flex items-center space-x-3 text-text-light">
                  <item.icon className="h-4 w-4" />
                  <span className="text-sm">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">产品</h3>
            <ul className="space-y-2">
              {footerLinks.product.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-text-light hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions Links */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">解决方案</h3>
            <ul className="space-y-2">
              {footerLinks.solutions.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-text-light hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Resources Links */}
          <div className="space-y-8">
            <div>
              <h3 className="mb-4 text-lg font-semibold">公司</h3>
              <ul className="space-y-2">
                {footerLinks.company.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-text-light hover:text-primary transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="mb-4 text-lg font-semibold">资源</h3>
              <ul className="space-y-2">
                {footerLinks.resources.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-text-light hover:text-primary transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border" />

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between py-8 md:flex-row">
          {/* Copyright & Legal */}
          <div className="mb-4 md:mb-0">
            <p className="text-sm text-text-light">
              © {currentYear} AskCZ Tech. 保留所有权利。
            </p>
            <div className="mt-2 flex flex-wrap gap-4">
              {footerLinks.legal.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-xs text-text-light hover:text-primary transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-4">
            <span className="text-sm text-text-light">关注我们：</span>
            <div className="flex space-x-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-text-light hover:border-primary hover:text-primary hover:bg-primary/5 transition-colors"
                  aria-label={social.name}
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="py-4 text-center">
          <p className="text-xs text-text-light">
            沪ICP备12345678号 | 沪公网安备 31011502012345号
          </p>
          <p className="mt-1 text-xs text-text-light">
            本网站受 reCAPTCHA 保护，适用 Google 隐私政策和服务条款。
          </p>
        </div>
      </div>
    </footer>
  );
}