(function () {
  var data = window.PYVPN_AIRPORTS || [];
  var selectEl = document.getElementById("compareSelect");
  var addBtn = document.getElementById("compareAddBtn");
  var chipsEl = document.getElementById("compareChips");
  var tableWrap = document.getElementById("compareTableWrap");
  var emptyEl = document.getElementById("compareEmpty");

  if (!selectEl || !tableWrap) return;

  var selectedIds = ["yinxingren", "breezenet", "flashleap"];

  // Populate select options
  data.forEach(function (item) {
    var opt = document.createElement("option");
    opt.value = item.id;
    opt.textContent = item.name;
    selectEl.appendChild(opt);
  });

  function render() {
    // Render chips
    chipsEl.innerHTML = "";
    selectedIds.forEach(function (id) {
      var item = data.find(function (d) { return d.id === id; });
      if (!item) return;
      var chip = document.createElement("span");
      chip.className = "chip";
      chip.innerHTML = item.name + ' <button type="button" aria-label="移除 ' + item.name + '" data-remove="' + item.id + '">×</button>';
      chipsEl.appendChild(chip);
    });

    chipsEl.querySelectorAll("button[data-remove]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-remove");
        selectedIds = selectedIds.filter(function (x) { return x !== id; });
        render();
      });
    });

    var items = selectedIds.map(function (id) {
      return data.find(function (d) { return d.id === id; });
    }).filter(Boolean);

    if (items.length < 2) {
      tableWrap.style.display = "none";
      emptyEl.style.display = "block";
      return;
    }

    emptyEl.style.display = "none";
    tableWrap.style.display = "block";

    var rows = [
      { label: "核验状态", fn: function (x) { return '<span class="badge badge-blue">官方公开资料（' + x.lastVerified + '）</span>'; } },
      { label: "价格方案", fn: function (x) { return x.priceLabel; } },
      { label: "套餐流量", fn: function (x) { return x.trafficLabel; } },
      { label: "每 GB 成本", fn: function (x) { return x.costPerGb; } },
      { label: "节点地区", fn: function (x) { return x.regions.join("、"); } },
      { label: "支持协议", fn: function (x) { return x.protocols.join("、"); } },
      { label: "设备限制", fn: function (x) { return x.deviceLimit; } },
      { label: "AI 支持", fn: function (x) { return x.aiSupport; } },
      { label: "流媒体支持", fn: function (x) { return x.streamingSupport; } },
      { label: "核心优点", fn: function (x) { return "<ul><li>" + x.advantages.join("</li><li>") + "</li></ul>"; } },
      { label: "注意事项", fn: function (x) { return "<ul><li>" + x.disadvantages.join("</li><li>") + "</li></ul>"; } },
      { label: "详情评测", fn: function (x) { return '<a class="btn btn-outline btn-sm" href="../review/' + x.slug + '/index.html">查看评测</a> <a class="btn btn-primary btn-sm" href="' + x.affiliateUrl + '" target="_blank" rel="noopener noreferrer sponsored nofollow">前往官网</a>'; } }
    ];

    var html = "<table><thead><tr><th>对比维度</th>";
    items.forEach(function (x) {
      html += "<th>" + x.name + "</th>";
    });
    html += "</tr></thead><tbody>";

    rows.forEach(function (row) {
      html += "<tr><td><strong>" + row.label + "</strong></td>";
      items.forEach(function (x) {
        html += "<td>" + row.fn(x) + "</td>";
      });
      html += "</tr>";
    });

    html += "</tbody></table>";
    tableWrap.innerHTML = html;
  }

  addBtn.addEventListener("click", function () {
    var val = selectEl.value;
    if (!val) return;
    if (selectedIds.indexOf(val) !== -1) {
      alert("该品牌已在对比列表中。");
      return;
    }
    if (selectedIds.length >= 4) {
      alert("最多支持同时对比 4 家服务，请先移除一家再添加。");
      return;
    }
    selectedIds.push(val);
    render();
  });

  render();
})();
