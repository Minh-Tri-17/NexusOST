/* 
  Nexus ERP + HRM - ApexTree Organizational Hierarchy Component Logic
*/

function initEmployeeOrgChart() {
  const container = document.getElementById("chartEmployeeOrgTree");
  if (!container || typeof ApexTree === "undefined") return;

  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  const isMulti = document.documentElement.getAttribute("data-palette") === "multi";
  const ceoAccent = isMulti ? "#2563EB" : isDark ? "#d4b08a" : "#4d201d";
  const ceoBadge = isMulti
    ? { text: "CEO", color: "#EEF2FF", textColor: "#1E40AF" }
    : isDark
      ? { text: "CEO", color: "#2d2520", textColor: "#f0dfd0" }
      : { text: "CEO", color: "#f5edec", textColor: "#4d201d" };
  const opsAccent = isMulti ? "#10B981" : isDark ? "#d8c5aa" : "#5a4636";
  const opsBadgeBg = isMulti ? "#ECFDF5" : isDark ? "#2b2620" : "#f2ede8";
  const opsBadgeText = isMulti ? "#065F46" : isDark ? "#e6dac4" : "#4a3728";
  const rdAccent = isMulti ? "#F59E0B" : isDark ? "#dfb47e" : "#8c5a37";
  const rdBadgeBg = isMulti ? "#FFF7ED" : isDark ? "#2b251d" : "#f9f0e8";
  const rdBadgeText = isMulti ? "#9A3412" : isDark ? "#ebcaa0" : "#7c4724";
  const supAccent = isMulti ? "#0284C7" : isDark ? "#b8afa6" : "#635552";
  const supBadgeBg = isMulti ? "#F0F9FF" : isDark ? "#262422" : "#f1eeed";
  const supBadgeText = isMulti ? "#075985" : isDark ? "#cfc7be" : "#4c4340";
  const hrAccent = isMulti ? "#EC4899" : isDark ? "#d1988c" : "#7c4946";
  const hrBadgeBg = isMulti ? "#FCEEF3" : isDark ? "#2a2220" : "#f5efef";
  const hrBadgeText = isMulti ? "#9D174D" : isDark ? "#e0b5ab" : "#5c3a36";

  const orgData = {
    id: "ceo",
    data: {
      imageURL:
        "../assets/avatar-male.jpg",
      name: "Tristan Nguyen",
      title: "Chief Executive Officer",
      subtitle: "Executive Team",
      badge: ceoBadge,
      accentColor: ceoAccent,
    },
    children: [
      {
        id: "vp_ops",
        data: {
          imageURL:
            "../assets/avatar-female.jpg",
          name: "Elena Rostova",
          title: "VP, Retail & Operations",
          subtitle: "Store Operations",
          badge: { text: "VP", color: opsBadgeBg, textColor: opsBadgeText },
          accentColor: opsAccent,
        },
        children: [
          {
            id: "mgr_nam",
            data: {
              imageURL:
                "../assets/avatar-male.jpg",
              name: "Pham Hoang Nam",
              title: "Flagship Store Manager",
              subtitle: "Outlet #01 Central",
              badge: {
                text: "Outlet 01",
                color: opsBadgeBg,
                textColor: opsBadgeText,
              },
              accentColor: opsAccent,
            },
          },
          {
            id: "mgr_rossi",
            data: {
              imageURL:
                "../assets/avatar-male.jpg",
              name: "Marco Rossi",
              title: "Bistro General Manager",
              subtitle: "Outlet #04 Skyline",
              badge: {
                text: "Outlet 04",
                color: opsBadgeBg,
                textColor: opsBadgeText,
              },
              accentColor: opsAccent,
            },
          },
        ],
      },
      {
        id: "dir_culinary",
        data: {
          imageURL:
            "../assets/avatar-male.jpg",
          name: "David Kim",
          title: "Director, Culinary & R&D",
          subtitle: "Culinary & Beverage",
          badge: { text: "R&D", color: rdBadgeBg, textColor: rdBadgeText },
          accentColor: rdAccent,
        },
        children: [
          {
            id: "barista_lead",
            data: {
              imageURL:
                "../assets/avatar-male.jpg",
              name: "Nguyen Van An",
              title: "Master Barista & Quality Lead",
              subtitle: "Beverage R&D",
              badge: {
                text: "Barista",
                color: rdBadgeBg,
                textColor: rdBadgeText,
              },
              accentColor: rdAccent,
            },
          },
          {
            id: "pastry_lead",
            data: {
              imageURL:
                "../assets/avatar-female.jpg",
              name: "Emily Watson",
              title: "Head Pastry Chef",
              subtitle: "Central Bakery",
              accentColor: rdAccent,
            },
          },
        ],
      },
      {
        id: "head_supply",
        data: {
          imageURL:
            "../assets/avatar-female.jpg",
          name: "Sophia Chen",
          title: "Head of Supply Chain",
          subtitle: "Logistics & Supply",
          badge: { text: "Logistics", color: supBadgeBg, textColor: supBadgeText },
          accentColor: supAccent,
        },
        children: [
          {
            id: "logistics_mgr",
            data: {
              imageURL:
                "../assets/avatar-male.jpg",
              name: "Michael Chang",
              title: "Logistics Superintendent",
              subtitle: "Central Warehouse",
              accentColor: supAccent,
            },
          },
        ],
      },
      {
        id: "chro",
        data: {
          imageURL:
            "../assets/avatar-male.jpg",
          name: "Marcus Vance",
          title: "Chief People Officer",
          subtitle: "People & Culture",
          badge: { text: "CPO", color: hrBadgeBg, textColor: hrBadgeText },
          accentColor: hrAccent,
        },
        children: [
          {
            id: "hr_mgr",
            data: {
              imageURL:
                "../assets/avatar-female.jpg",
              name: "Le Thi Mai",
              title: "Head of Talent",
              subtitle: "Recruitment HQ",
              accentColor: hrAccent,
            },
          },
        ],
      },
    ],
  };

  const renderTree = () => {
    container.innerHTML = "";
    const isMobile = window.innerWidth < 768;
    const isSmallMobile = window.innerWidth < 576;
    const options = {
      contentKey: "data",
      width: "100%",
      height: isSmallMobile ? 380 : isMobile ? 440 : 540,
      nodeWidth: isSmallMobile ? 220 : 260,
      nodeHeight: isSmallMobile ? 72 : 78,
      childrenSpacing: isSmallMobile ? 45 : 70,
      siblingSpacing: isSmallMobile ? 18 : 30,
      direction: "top",
      edgeStyle: "orthogonal",
      edgeWidth: 2,
      edgeColor: isDark
        ? isMulti
          ? "#334155"
          : "#4a433d"
        : isMulti
          ? "#cbd5e1"
          : "#d1c7c1",
      edgeColorHover: ceoAccent,
      canvasStyle: "background: transparent;",
      enableBorders: false,
      enableZoomPan: true,
      enableToolbar: true,
      enableSearch: true,
      enableBreadcrumb: true,
      enableSelection: "single",
      nodeTemplate: (content) => {
        if (!content) return "";
        const accent = content.accentColor || (isDark ? "#d4b08a" : "#4d201d");
        const badge = content.badge;
        const badgeHtml = badge
          ? `<span style="background-color: ${badge.color || (isDark ? "#2d2520" : "#efe6e5")}; color: ${badge.textColor || accent}; padding: 2px 6px; border-radius: 10px; font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.02em; display: inline-block; flex-shrink: 0;">${badge.text}</span>`
          : "";
        const image =
          content.imageURL ||
          content.avatar ||
          "../assets/avatar-male.jpg";
        const cardBg = isDark ? (isMulti ? "#181b24" : "#211e1b") : "#ffffff";
        const cardBorder = isDark ? (isMulti ? "#2c3345" : "#3a342f") : "#dfd6d1";
        const avatarBg = isDark ? "#2c2723" : "#efe9e6";
        const avatarBorder = isDark ? "#3a342f" : "#ffffff";
        const nameColor = isDark ? "#f5f1ec" : "#1f1715";
        const titleColor = isDark ? "#cfc6bd" : "#4a3e3b";
        const subColor = isDark ? "#9c9288" : "#786b66";

        return `
          <div class="apextree-sleek-card" style="width: 256px; height: 76px; background-color: ${cardBg}; border: 1px solid ${cardBorder}; border-left: 4px solid ${accent}; border-radius: 12px; padding: 8px 10px; display: flex; align-items: center; gap: 10px; box-sizing: border-box; font-family: 'Plus Jakarta Sans', -apple-system, sans-serif; position: relative; overflow: hidden;">
            <div style="width: 44px; height: 44px; flex-shrink: 0; border-radius: 50%; overflow: hidden; border: 2px solid ${avatarBorder}; background-color: ${avatarBg};">
              <img src="${image}" alt="${content.name}" style="width: 100%; height: 100%; object-fit: cover; display: block;">
            </div>
            <div style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; justify-content: center; overflow: hidden;">
              <div style="display: flex; align-items: center; justify-content: space-between; gap: 4px; margin-bottom: 2px;">
                <h4 style="font-size: 13px; font-weight: 700; color: ${nameColor}; margin: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; line-height: 1.2; font-family: 'Plus Jakarta Sans', sans-serif;">${content.name}</h4>
                ${badgeHtml}
              </div>
              <div style="font-size: 11px; font-weight: 600; color: ${titleColor}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; line-height: 1.25; font-family: 'Plus Jakarta Sans', sans-serif;">${content.title || content.role || ""}</div>
              <div style="font-size: 10px; font-weight: 500; color: ${subColor}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; line-height: 1.2; font-family: 'Plus Jakarta Sans', sans-serif;">${content.subtitle || content.department || ""}</div>
            </div>
          </div>
        `;
      },
    };

    const tree = new ApexTree(container, options);
    window.apexOrgTreeGraph = tree.render(orgData);
  };

  renderTree();
}

// Expose on window object
window.initEmployeeOrgChart = initEmployeeOrgChart;
