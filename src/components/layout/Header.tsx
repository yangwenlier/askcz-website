"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";

const navigation = [
  { name: "首页", href: "/" },
  { 
    name: "产品", 
    href: "/products",
    submenu: [
      { name: "数字员工平台", href: "/products/platform" },
      { name: "技能市场", href: "/products/skills" },
      { name: "API与集成", href: "/products/api" },
    ]
  },
  { 
    name: "解决方案", 
    href: "/solutions",
    submenu: [
      { name: "中小企业", href: "/solutions/smb" },
      { name: "创业公司", href: "/solutions/startup" },
      { name: "内容团队", href: "/solutions/content" },
      { name: "客户服务", href: "/solutions/support" },
    ]
  },
  { name: "定价", href: "/pricing" },
  { name: "关于我们", href: "/about" },
  { name: "博客", href: "/blog" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container-custom">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
                <span className="font-bold">A</span>
              </div>
              <span className="text-xl font-bold tracking-tight">
                AskCZ<span className="text-primary">Tech</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navigation.map((item) => (
              <div key={item.name} className="relative group">
                {item.submenu ? (
                  <button
                    className="flex items-center px-3 py-2 text-sm font-medium text-text hover:text-primary transition-colors rounded-md hover:bg-surface"
                    onClick={() => setOpenSubmenu(openSubmenu === item.name ? null : item.name)}
                  >
                    {item.name}
                    <ChevronDown className="ml-1 h-4 w-4" />
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    className="px-3 py-2 text-sm font-medium text-text hover:text-primary transition-colors rounded-md hover:bg-surface"
                  >
                    {item.name}
                  </Link>
                )}
                
                {item.submenu && (
                  <div className="absolute left-0 mt-2 w-48 rounded-lg border border-border bg-background shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <div className="py-1">
                      {item.submenu.map((subItem) => (
                        <Link
                          key={subItem.name}
                          href={subItem.href}
                          className="block px-4 py-2 text-sm text-text hover:bg-surface hover:text-primary transition-colors"
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            <Link
              href="/login"
              className="px-4 py-2 text-sm font-medium text-text hover:text-primary transition-colors"
            >
              登录
            </Link>
            <Link
              href="/signup"
              className="px-4 py-2 text-sm font-medium text-white bg-primary hover:bg-primary-dark rounded-lg transition-colors"
            >
              免费试用
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-md text-text hover:bg-surface transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-border">
            <div className="py-2">
              {navigation.map((item) => (
                <div key={item.name}>
                  {item.submenu ? (
                    <div className="border-b border-border last:border-b-0">
                      <button
                        className="flex w-full items-center justify-between px-4 py-3 text-base font-medium text-text hover:bg-surface transition-colors"
                        onClick={() => setOpenSubmenu(openSubmenu === item.name ? null : item.name)}
                      >
                        {item.name}
                        <ChevronDown className={`h-4 w-4 transition-transform ${openSubmenu === item.name ? 'rotate-180' : ''}`} />
                      </button>
                      {openSubmenu === item.name && (
                        <div className="bg-surface/50">
                          {item.submenu.map((subItem) => (
                            <Link
                              key={subItem.name}
                              href={subItem.href}
                              className="block px-8 py-2 text-sm text-text hover:bg-surface/80 hover:text-primary transition-colors"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              {subItem.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      className="block px-4 py-3 text-base font-medium text-text hover:bg-surface transition-colors border-b border-border last:border-b-0"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}
              
              <div className="mt-4 space-y-2 px-4">
                <Link
                  href="/login"
                  className="block w-full px-4 py-2 text-center text-sm font-medium text-text hover:bg-surface transition-colors rounded-lg border border-border"
                  onClick={() => setIsMenuOpen(false)}
                >
                  登录
                </Link>
                <Link
                  href="/signup"
                  className="block w-full px-4 py-2 text-center text-sm font-medium text-white bg-primary hover:bg-primary-dark transition-colors rounded-lg"
                  onClick={() => setIsMenuOpen(false)}
                >
                  免费试用
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}