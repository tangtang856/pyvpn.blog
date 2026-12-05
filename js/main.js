(function () {
  // Mobile Navigation Toggle
  var menuBtn = document.getElementById("menuToggle");
  var nav = document.getElementById("mainNav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var expanded = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", expanded ? "true" : "false");
    });
  }

  // Determine relative root prefix from data-root attribute on <body>
  var rootPrefix = document.body.getAttribute("data-root") || "";

  // Built-in Site Search Index (uses relative paths from rootPrefix)
  var searchIndex = [
    { title: "首页：2026 机场推荐与 VPN 节点选购指南", url: "index.html", tag: "核心入口" },
    { title: "综合排行榜：机场节点与主流 VPN 综合排行", url: "ranking/overall/index.html", tag: "排行榜" },
    { title: "性价比排行榜：每 GB 单价与套餐成本对比", url: "ranking/value/index.html", tag: "排行榜" },
    { title: "低预算排行榜：免费与低门槛方案排行", url: "ranking/budget/index.html", tag: "排行榜" },
    { title: "稳定性排行榜：抗审查协议与多节点容灾", url: "ranking/stable/index.html", tag: "排行榜" },
    { title: "机场横向比较工具（支持 2-4 家同屏对比）", url: "compare/index.html", tag: "工具" },
    { title: "低预算机场与免费方案推荐", url: "recommend/budget/index.html", tag: "专题" },
    { title: "高端专线与高隐私服务推荐", url: "recommend/premium/index.html", tag: "专题" },
    { title: "新手梯子推荐与入门避坑指南", url: "recommend/beginner/index.html", tag: "专题" },
    { title: "稳定 VPN 节点与线路架构推荐", url: "recommend/stable/index.html", tag: "专题" },
    { title: "AI 服务专用节点（ChatGPT/Claude）指南", url: "recommend/ai/index.html", tag: "专题" },
    { title: "流媒体解锁（Netflix/YouTube 4K）推荐", url: "recommend/streaming/index.html", tag: "专题" },
    { title: "隐形人 深度评测（IEPL纯专线）", url: "review/yinxingren/index.html", tag: "评测" },
    { title: "微风网络 Breezenet 深度评测（¥8/200GB）", url: "review/breezenet/index.html", tag: "评测" },
    { title: "闪跃 FlashLeap 深度评测（IPLC纯专线）", url: "review/flashleap/index.html", tag: "评测" },
    { title: "飞猫云 深度评测（¥7/150GB）", url: "review/feimaoyun/index.html", tag: "评测" },
    { title: "暮光网络 深度评测（VLESS专线）", url: "review/muguang/index.html", tag: "评测" },
    { title: "无忧 深度评测（IPLC专线）", url: "review/wuyou/index.html", tag: "评测" },
    { title: "灵猫 深度评测（IPLC）", url: "review/lingmao/index.html", tag: "评测" },
    { title: "萤火虫 Firefly 深度评测（¥8/60GB）", url: "review/firefly/index.html", tag: "评测" },
    { title: "跨界 深度评测（全专线架构）", url: "review/kuajie/index.html", tag: "评测" },
    { title: "飞V 深度评测（¥4.9/100GB）", url: "review/feiv/index.html", tag: "评测" },
    { title: "梯子云 LadderCloud 深度评测", url: "review/laddercloud/index.html", tag: "评测" },
    { title: "浪网 WaveNet 深度评测（自研客户端）", url: "review/wavenet/index.html", tag: "评测" },
    { title: "灵动云 深度评测（¥20/100GB）", url: "review/lingdong/index.html", tag: "评测" },
    { title: "全球云 深度评测（¥20/120GB）", url: "review/quanqiuyun/index.html", tag: "评测" },
    { title: "Windows 代理与 VPN 客户端配置教程", url: "guides/windows/index.html", tag: "教程" },
    { title: "Android 安卓手机代理与 VPN 教程", url: "guides/android/index.html", tag: "教程" },
    { title: "iOS iPhone Shadowrocket 与 VPN 教程", url: "guides/ios/index.html", tag: "教程" },
    { title: "macOS 苹果电脑代理与 VPN 教程", url: "guides/macos/index.html", tag: "教程" },
    { title: "VPN 和机场有什么区别？2026 全解析", url: "blog/vpn-vs-airport-guide/index.html", tag: "文章" },
    { title: "如何挑选不跑路的机场？避坑清单", url: "blog/how-to-avoid-scam-airports/index.html", tag: "文章" },
    { title: "机场套餐每 GB 单价与倍率流量怎么算", url: "blog/how-to-calculate-gb-cost/index.html", tag: "文章" },
    { title: "主流代理与 VPN 协议对比（SS/VLESS/Trojan/WireGuard）", url: "blog/proxy-protocols-explained/index.html", tag: "文章" },
    { title: "AI 与流媒体对节点 IP 纯净度的要求", url: "blog/ip-purity-for-ai-streaming/index.html", tag: "文章" },
    { title: "知识百科：什么是 VPN？", url: "glossary/what-is-vpn/index.html", tag: "百科" },
    { title: "知识百科：什么是 IEPL 和 IPLC 专线？", url: "glossary/iepl-iplc/index.html", tag: "百科" },
    { title: "知识百科：什么是流量倍率？", url: "glossary/traffic-multiplier/index.html", tag: "百科" },
    { title: "知识百科：什么是机场订阅链接？", url: "glossary/subscription-link/index.html", tag: "百科" },
    { title: "知识百科：什么是流媒体解锁？", url: "glossary/streaming-unlock/index.html", tag: "百科" }
  ];

  var searchOpenBtn = document.getElementById("searchToggle");
  var searchOverlay = document.getElementById("searchOverlay");
  var searchInput = document.getElementById("searchInput");
  var searchClose = document.getElementById("searchClose");
  var searchResults = document.getElementById("searchResults");

  function renderResults(query) {
    if (!searchResults) return;
    var q = (query || "").trim().toLowerCase();
    var matches = searchIndex.filter(function (item) {
      return !q || item.title.toLowerCase().indexOf(q) !== -1 || item.tag.toLowerCase().indexOf(q) !== -1;
    }).slice(0, 12);

    if (matches.length === 0) {
      searchResults.innerHTML = '<p style="padding:12px;color:#64748b;">未找到匹配的页面，请尝试搜索“机场”、“性价比”、“教程”或品牌名称。</p>';
      return;
    }

    searchResults.innerHTML = matches.map(function (item) {
      return '<a class="search-item" href="' + rootPrefix + item.url + '">' +
        '<span class="search-item-title">' + item.title + '</span>' +
        '<span class="search-item-meta">' + item.tag + ' · ' + item.url + '</span>' +
        '</a>';
    }).join("");
  }

  if (searchOpenBtn && searchOverlay) {
    searchOpenBtn.addEventListener("click", function () {
      searchOverlay.classList.add("open");
      renderResults("");
      if (searchInput) searchInput.focus();
    });
  }

  if (searchClose && searchOverlay) {
    searchClose.addEventListener("click", function () {
      searchOverlay.classList.remove("open");
    });
  }

  if (searchOverlay) {
    searchOverlay.addEventListener("click", function (e) {
      if (e.target === searchOverlay) searchOverlay.classList.remove("open");
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      renderResults(searchInput.value);
    });
  }

  // Homepage Table Filter Pills
  var filterBtns = document.querySelectorAll(".filter-btn[data-filter]");
  var tableRows = document.querySelectorAll("tr[data-tags]");
  if (filterBtns.length && tableRows.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var f = btn.getAttribute("data-filter");
        filterBtns.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        tableRows.forEach(function (row) {
          var tags = row.getAttribute("data-tags") || "";
          row.style.display = (f === "all" || tags.indexOf(f) !== -1) ? "" : "none";
        });
      });
    });
  }
})();
