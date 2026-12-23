/* 
  Nexus ERP + HRM - ApexCharts Analytics & Visualizations Logic
*/

/* 1. Monthly Sales & Workforce Overview Chart */
function renderMonthlyWorkforceOverviewChart() {
  const container = document.querySelector("#chartMonthlyOverview");
  if (!container || typeof ApexCharts === "undefined") return;

  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  const isMulti = document.documentElement.getAttribute("data-palette") === "multi";

  const options = {
    series: [
      {
        name: "Sales Revenue ($K)",
        data: [300, 320, 420, 520, 470, 650, 620, 820, 940, 1150, 880, 950],
      },
    ],
    chart: {
      type: "bar",
      height: 260,
      width: "100%",
      fontFamily: "Plus Jakarta Sans, sans-serif",
      toolbar: { show: false },
    },
    plotOptions: {
      bar: {
        columnWidth: "65%",
        borderRadius: 8,
        borderRadiusApplication: "end",
        distributed: true,
      },
    },
    colors: isMulti
      ? [
          "#93C5FD",
          "#E9D5FF",
          "#A7F3D0",
          "#FDE68A",
          "#FBCFE8",
          "#A5F3FC",
          "#FED7AA",
          "#C7D2FE",
          "#D9F99D",
          "#DDD6FE",
          "#FECDD3",
          "#99F6E4",
        ]
      : isDark
        ? [
            "#433c36",
            "#4a423c",
            "#544b44",
            "#61554c",
            "#5a4f47",
            "#706154",
            "#6b5c50",
            "#8c725a",
            "#a88766",
            "#d4b08a",
            "#997b5f",
            "#ad8c6b",
          ]
        : [
            "#dfd7d2",
            "#d8cfc9",
            "#cfc4bc",
            "#c4b5ab",
            "#c9bcb3",
            "#b5a094",
            "#b9a599",
            "#9e8173",
            "#876456",
            "#4d201d",
            "#947466",
            "#7d5a4d",
          ],
    fill: {
      type: "gradient",
      gradient: {
        shade: "light",
        type: "vertical",
        shadeIntensity: 0.28,
        gradientToColors: isMulti
          ? [
              "#3B82F6",
              "#8B5CF6",
              "#10B981",
              "#F59E0B",
              "#EC4899",
              "#06B6D4",
              "#F97316",
              "#6366F1",
              "#84CC16",
              "#9333EA",
              "#F43F5E",
              "#0D9488",
            ]
          : isDark
            ? [
                "#5c534b",
                "#665c53",
                "#75695e",
                "#877668",
                "#7d6e61",
                "#9c8673",
                "#947f6d",
                "#bd9c7c",
                "#d4b08a",
                "#f0d5b4",
                "#c4a282",
                "#dbb894",
              ]
            : [
                "#b8aca5",
                "#b0a29a",
                "#a39389",
                "#948175",
                "#9c8b80",
                "#856e61",
                "#8a7366",
                "#705245",
                "#5e3c30",
                "#361412",
                "#694a3e",
                "#57352b",
              ],
        inverseColors: false,
        opacityFrom: 0.95,
        opacityTo: 0.85,
        stops: [0, 100],
      },
    },
    legend: { show: false },
    dataLabels: { enabled: false },
    xaxis: {
      categories: [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ],
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: {
        style: { colors: isDark ? (isMulti ? "#a1a1aa" : "#aba299") : "#766462", fontSize: "11px", fontWeight: 500 },
      },
    },
    yaxis: {
      min: 0,
      max: 1400,
      tickAmount: 4,
      labels: {
        formatter: (val) =>
          val >= 1000 ? `$${(val / 1000).toFixed(1)}M` : `$${val}K`,
        style: { colors: isDark ? (isMulti ? "#a1a1aa" : "#aba299") : "#766462", fontSize: "11px" },
      },
    },
    grid: {
      borderColor: isDark ? (isMulti ? "#27272a" : "#332f2b") : isMulti ? "#CBD5E1" : "#dfd3d1",
      strokeDashArray: 4,
      padding: {
        left: 10,
        right: 12,
        top: 0,
        bottom: 0,
      },
      xaxis: { lines: { show: false } },
      yaxis: { lines: { show: true } },
    },
    tooltip: {
      theme: isDark ? "dark" : "light",
      y: { formatter: (val) => `$${val},000 Revenue` },
    },
  };

  container.innerHTML = "";
  const chart = new ApexCharts(container, options);
  chart.render();
}

/* 2. Department Categories Donut Chart */
function renderDepartmentCategoriesDonutChart() {
  const container = document.querySelector("#chartDepartmentCategories");
  if (!container || typeof ApexCharts === "undefined") return;

  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  const isMulti = document.documentElement.getAttribute("data-palette") === "multi";

  const options = {
    series: [32, 22, 16, 10, 8, 7, 5],
    chart: {
      type: "donut",
      height: 200,
      fontFamily: "Plus Jakarta Sans, sans-serif",
    },
    labels: [
      "Baristas & Service",
      "Kitchen & Culinary",
      "Store Managers",
      "Delivery & Dispatch",
      "Warehouse & Supply",
      "Marketing & Care",
      "HQ & Ops",
    ],
    colors: isMulti
      ? [
          "#60A5FA",
          "#C084FC",
          "#34D399",
          "#FBBF24",
          "#F472B6",
          "#38BDF8",
          "#A78BFA",
        ]
      : isDark
        ? [
            "#d4b08a",
            "#9e5848",
            "#635b54",
            "#e8d5b7",
            "#b88454",
            "#8a8178",
            "#6b2f2a",
          ]
        : [
            "#4d201d",
            "#8f5738",
            "#c99b68",
            "#59524c",
            "#9c8d82",
            "#7a393a",
            "#d1c6be",
          ],
    legend: { show: false },
    dataLabels: { enabled: false },
    stroke: { width: 2, colors: [isDark ? (isMulti ? "#1e1e24" : "#1f1d1b") : "#FFFFFF"] },
    plotOptions: {
      pie: {
        donut: {
          size: "70%",
          labels: {
            show: true,
            total: {
              show: true,
              label: "Employees",
              fontSize: "11px",
              fontWeight: 600,
              color: isDark ? (isMulti ? "#94a3b8" : "#aba299") : isMulti ? "#64748b" : "#6e5c5a",
              formatter: () => "1,248",
            },
            value: {
              fontSize: "18px",
              fontWeight: 800,
              color: isDark ? (isMulti ? "#f4f4f5" : "#f3eee9") : isMulti ? "#0f172a" : "#231514",
              offsetY: 2,
            },
          },
        },
      },
    },
    tooltip: {
      theme: isDark ? "dark" : "light",
    },
  };

  container.innerHTML = "";
  const chart = new ApexCharts(container, options);
  chart.render();
}

/* 3. Leave Management Distribution Donut Chart */
function renderLeaveDistributionChart() {
  const container = document.querySelector("#chartLeaveDistribution");
  if (!container || typeof ApexCharts === "undefined") return;

  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  const isMulti = document.documentElement.getAttribute("data-palette") === "multi";

  const options = {
    series: [45, 20, 15, 12, 8],
    chart: {
      type: "donut",
      height: 230,
      width: "100%",
      fontFamily: "Plus Jakarta Sans, sans-serif",
    },
    labels: ["Annual Leave", "Sick Leave", "Personal Leave", "Remote Leave", "Maternity Leave"],
    colors: isMulti
      ? ["#3B82F6", "#10B981", "#A855F7", "#F97316", "#F43F5E"]
      : isDark
        ? ["#d4b08a", "#9e5848", "#e8d5b7", "#7d756c", "#b88454"]
        : ["#4d201d", "#8f5738", "#c99b68", "#59524c", "#8c3d35"],
    legend: {
      show: true,
      position: "bottom",
      fontSize: "12px",
      fontWeight: 500,
      labels: {
        colors: isDark ? (isMulti ? "#a1a1aa" : "#aba299") : isMulti ? "#475569" : "#594745",
      },
      markers: {
        width: 10,
        height: 10,
        radius: 12,
      },
      itemMargin: {
        horizontal: 8,
        vertical: 4,
      },
    },
    dataLabels: { enabled: false },
    stroke: { width: 2, colors: [isDark ? (isMulti ? "#1e1e24" : "#1f1d1b") : "#FFFFFF"] },
    plotOptions: {
      pie: {
        donut: {
          size: "72%",
          labels: {
            show: true,
            total: {
              show: true,
              label: "Total Taken",
              fontSize: "11px",
              fontWeight: 600,
              color: isDark ? (isMulti ? "#9ca3af" : "#aba299") : isMulti ? "#64748b" : "#6e5c5a",
              formatter: () => "100 Days",
            },
            value: {
              fontSize: "20px",
              fontWeight: 800,
              color: isDark ? (isMulti ? "#f4f4f5" : "#f3eee9") : isMulti ? "#0f172a" : "#231514",
              offsetY: 2,
              formatter: (val) => val + "%",
            },
          },
        },
      },
    },
    tooltip: {
      theme: isDark ? "dark" : "light",
      y: {
        formatter: (val) => val + "% of total leaves",
      },
    },
  };

  container.innerHTML = "";
  const chart = new ApexCharts(container, options);
  chart.render();
}

// Expose on window object
window.renderMonthlyWorkforceOverviewChart = renderMonthlyWorkforceOverviewChart;
window.renderDepartmentCategoriesDonutChart = renderDepartmentCategoriesDonutChart;
window.renderLeaveDistributionChart = renderLeaveDistributionChart;
window.rethemeCharts = function rethemeCharts() {
  renderMonthlyWorkforceOverviewChart();
  renderDepartmentCategoriesDonutChart();
  renderLeaveDistributionChart();
};

