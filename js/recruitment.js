/* ==========================================================================
   NexusOST — Recruitment Pipeline Page Module (Mock Data & Kanban)
   ========================================================================== */

/* ==========================================================================
   RECRUITMENT PIPELINE PAGE LOGIC
   ========================================================================== */

var RECRUITMENT_DATA = [
  // Applied Column (Stage: applied)
  {
    id: "cand-1",
    name: "Ananya Patel",
    role: "Software Engineer",
    department: "Engineering",
    matchScore: 72,
    matchClass: "match-medium",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    stage: "applied",
    starred: true,
    subtext: "Applied 2h ago",
    dateTag: "Applied 2h ago",
    email: "ananya.patel@example.com",
    phone: "+84 912 345 678",
    experience: "4 years",
    location: "Ho Chi Minh City",
    expectedSalary: "$2,500/mo",
    appliedDate: "May 20, 2024",
    skills: ["React", "TypeScript", "Node.js", "GraphQL"],
    notes: "Strong frontend developer with e-commerce platform experience.",
  },
  {
    id: "cand-2",
    name: "Rahul Verma",
    role: "Frontend Developer",
    department: "Engineering",
    matchScore: 68,
    matchClass: "match-fair",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    stage: "applied",
    starred: false,
    subtext: "Applied 5h ago",
    dateTag: "Applied 5h ago",
    email: "rahul.verma@example.com",
    phone: "+84 903 888 123",
    experience: "3 years",
    location: "Da Nang",
    expectedSalary: "$1,800/mo",
    appliedDate: "May 20, 2024",
    skills: ["Vue.js", "CSS3", "HTML5", "JavaScript"],
    notes: "Good UI design sense and responsive layout skills.",
  },
  {
    id: "cand-3",
    name: "Priya Nair",
    role: "Product Designer",
    department: "Design",
    matchScore: 64,
    matchClass: "match-fair",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    stage: "applied",
    starred: false,
    subtext: "Applied 1d ago",
    dateTag: "Applied 1d ago",
    email: "priya.nair@example.com",
    phone: "+84 987 111 222",
    experience: "5 years",
    location: "Hanoi",
    expectedSalary: "$2,200/mo",
    appliedDate: "May 19, 2024",
    skills: ["Figma", "UI/UX", "User Research", "Prototyping"],
    notes: "Impressive portfolio in mobile UI & design systems.",
  },

  // Screening Column (Stage: screening)
  {
    id: "cand-4",
    name: "James Carter",
    role: "Software Engineer",
    department: "Engineering",
    matchScore: 81,
    matchClass: "match-high",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    stage: "screening",
    starred: false,
    subtext: "Screening | Today, 11:30 AM",
    dateTag: "Today, 11:30 AM",
    email: "james.carter@example.com",
    phone: "+84 944 555 666",
    experience: "6 years",
    location: "Ho Chi Minh City",
    expectedSalary: "$3,200/mo",
    appliedDate: "May 18, 2024",
    skills: ["Java", "Spring Boot", "Microservices", "Docker"],
    notes: "Passed HR phone screening. Technically solid.",
  },
  {
    id: "cand-5",
    name: "Sophia Lee",
    role: "Data Analyst",
    department: "Product",
    matchScore: 76,
    matchClass: "match-medium",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
    stage: "screening",
    starred: false,
    subtext: "Screening | Today, 02:00 PM",
    dateTag: "Today, 02:00 PM",
    email: "sophia.lee@example.com",
    phone: "+84 918 222 333",
    experience: "4 years",
    location: "Hanoi",
    expectedSalary: "$2,400/mo",
    appliedDate: "May 18, 2024",
    skills: ["Python", "SQL", "Tableau", "PowerBI"],
    notes: "Strong statistical background. Scheduled for tech test.",
  },
  {
    id: "cand-6",
    name: "Arjun Mehta",
    role: "DevOps Engineer",
    department: "Engineering",
    matchScore: 69,
    matchClass: "match-fair",
    avatar:
      "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=80",
    stage: "screening",
    starred: false,
    subtext: "Screening | Tomorrow, 10:00 AM",
    dateTag: "Tomorrow, 10:00 AM",
    email: "arjun.mehta@example.com",
    phone: "+84 909 333 444",
    experience: "5 years",
    location: "Ho Chi Minh City",
    expectedSalary: "$2,800/mo",
    appliedDate: "May 17, 2024",
    skills: ["Kubernetes", "AWS", "CI/CD", "Terraform"],
    notes: "Cloud architecture screening interview set for tomorrow.",
  },

  // Interview Column (Stage: interview)
  {
    id: "cand-7",
    name: "Michael Brown",
    role: "Backend Developer",
    department: "Engineering",
    matchScore: 85,
    matchClass: "match-purple",
    avatar:
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80",
    stage: "interview",
    starred: false,
    subtext: "Round 2 | Today, 03:00 PM",
    dateTag: "Round 2 | Today, 03:00 PM",
    email: "michael.brown@example.com",
    phone: "+84 911 222 555",
    experience: "7 years",
    location: "Ho Chi Minh City",
    expectedSalary: "$3,500/mo",
    appliedDate: "May 15, 2024",
    skills: ["Go", "PostgreSQL", "Redis", "gRPC"],
    notes: "Passed Round 1 coding challenge with 98% score.",
  },
  {
    id: "cand-8",
    name: "Emily Johnson",
    role: "UX Designer",
    department: "Design",
    matchScore: 80,
    matchClass: "match-medium",
    avatar:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
    stage: "interview",
    starred: false,
    subtext: "Round 1 | Today, 04:30 PM",
    dateTag: "Round 1 | Today, 04:30 PM",
    email: "emily.johnson@example.com",
    phone: "+84 933 444 888",
    experience: "5 years",
    location: "Da Nang",
    expectedSalary: "$2,600/mo",
    appliedDate: "May 14, 2024",
    skills: ["Figma", "User Journey", "Wireframing", "Usability Testing"],
    notes: "Design portfolio review round scheduled with Design Lead.",
  },
  {
    id: "cand-9",
    name: "Daniel Kim",
    role: "QA Engineer",
    department: "Engineering",
    matchScore: 74,
    matchClass: "match-medium",
    avatar:
      "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80",
    stage: "interview",
    starred: false,
    subtext: "Round 2 | Tomorrow, 09:30 AM",
    dateTag: "Round 2 | Tomorrow, 09:30 AM",
    email: "daniel.kim@example.com",
    phone: "+84 977 888 999",
    experience: "4 years",
    location: "Hanoi",
    expectedSalary: "$2,000/mo",
    appliedDate: "May 13, 2024",
    skills: ["Cypress", "Selenium", "Jest", "API Testing"],
    notes: "Automation testing assessment interview tomorrow morning.",
  },
  {
    id: "cand-18",
    name: "Lucas Scott",
    role: "Frontend Lead",
    department: "Design",
    matchScore: 91,
    matchClass: "match-high",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    stage: "interview",
    starred: true,
    subtext: "Round 3 | Today, 05:00 PM",
    dateTag: "Round 3 | Today, 05:00 PM",
    email: "lucas.scott@example.com",
    phone: "+84 901 111 222",
    experience: "8 years",
    location: "Ho Chi Minh City",
    expectedSalary: "$4,200/mo",
    appliedDate: "May 12, 2024",
    skills: ["React", "Vue.js", "TypeScript", "System Design"],
    notes: "Excellent technical leadership candidate. Finalizing tech interview.",
  },
  {
    id: "cand-19",
    name: "Mia Tanaka",
    role: "Product Designer",
    department: "Design",
    matchScore: 84,
    matchClass: "match-high",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    stage: "interview",
    starred: false,
    subtext: "Round 2 | Tomorrow, 02:00 PM",
    dateTag: "Round 2 | Tomorrow, 02:00 PM",
    email: "mia.tanaka@example.com",
    phone: "+84 902 333 444",
    experience: "5 years",
    location: "Da Nang",
    expectedSalary: "$2,900/mo",
    appliedDate: "May 11, 2024",
    skills: ["Figma", "Design Systems", "Prototyping", "User Research"],
    notes: "Great portfolio presentation. Scheduled interview with VP of Product.",
  },
  {
    id: "cand-20",
    name: "Ethan Hunt",
    role: "Cybersecurity Specialist",
    department: "Engineering",
    matchScore: 78,
    matchClass: "match-medium",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    stage: "interview",
    starred: false,
    subtext: "Round 1 | Friday, 10:00 AM",
    dateTag: "Round 1 | Friday, 10:00 AM",
    email: "ethan.hunt@example.com",
    phone: "+84 903 555 666",
    experience: "6 years",
    location: "Hanoi",
    expectedSalary: "$3,800/mo",
    appliedDate: "May 10, 2024",
    skills: ["Penetration Testing", "SIEM", "SOC", "Cloud Security"],
    notes: "Strong security audits track record.",
  },
  {
    id: "cand-21",
    name: "Charlotte Dubois",
    role: "Growth Marketer",
    department: "Marketing",
    matchScore: 87,
    matchClass: "match-high",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    stage: "interview",
    starred: true,
    subtext: "Round 2 | Friday, 03:00 PM",
    dateTag: "Round 2 | Friday, 03:00 PM",
    email: "charlotte.dubois@example.com",
    phone: "+84 904 777 888",
    experience: "5 years",
    location: "Ho Chi Minh City",
    expectedSalary: "$2,700/mo",
    appliedDate: "May 09, 2024",
    skills: ["SEO", "SEM", "Google Analytics", "A/B Testing"],
    notes: "Proven user acquisition strategy results.",
  },
  {
    id: "cand-22",
    name: "Liam O'Connor",
    role: "Solution Architect",
    department: "Engineering",
    matchScore: 92,
    matchClass: "match-high",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
    stage: "interview",
    starred: false,
    subtext: "Round 3 | Next Monday",
    dateTag: "Round 3 | Next Monday",
    email: "liam.oconnor@example.com",
    phone: "+84 905 999 000",
    experience: "10 years",
    location: "Ho Chi Minh City",
    expectedSalary: "$5,000/mo",
    appliedDate: "May 08, 2024",
    skills: ["AWS Solution Architect", "Microservices", "Kafka", "Docker"],
    notes: "Exceptional architecture interview performance.",
  },

  // Offer Column (Stage: offer)
  {
    id: "cand-10",
    name: "Olivia Wilson",
    role: "HR Specialist",
    department: "HR Specialist",
    matchScore: 88,
    matchClass: "match-high",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
    stage: "offer",
    starred: false,
    subtext: "Offer Sent | May 20, 2024",
    dateTag: "Offer Sent | May 20, 2024",
    email: "olivia.wilson@example.com",
    phone: "+84 966 777 888",
    experience: "6 years",
    location: "Ho Chi Minh City",
    expectedSalary: "$2,300/mo",
    appliedDate: "May 10, 2024",
    skills: ["Talent Acquisition", "Employee Relations", "Payroll", "HRIS"],
    notes: "Formal job offer letter sent. Awaiting signed acceptance.",
  },
  {
    id: "cand-11",
    name: "William Davis",
    role: "Sales Manager",
    department: "Sales",
    matchScore: 82,
    matchClass: "match-high",
    avatar:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80",
    stage: "offer",
    starred: false,
    subtext: "Offer Sent | May 19, 2024",
    dateTag: "Offer Sent | May 19, 2024",
    email: "william.davis@example.com",
    phone: "+84 922 333 444",
    experience: "8 years",
    location: "Hanoi",
    expectedSalary: "$3,800/mo",
    appliedDate: "May 08, 2024",
    skills: ["B2B Sales", "Key Account Management", "CRM", "Negotiation"],
    notes: "Offer package under review. Candidate requested stock options.",
  },
  {
    id: "cand-12",
    name: "Neha Sharma",
    role: "Marketing Manager",
    department: "Marketing",
    matchScore: 78,
    matchClass: "match-medium",
    avatar:
      "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=150&auto=format&fit=crop&q=80",
    stage: "offer",
    starred: false,
    subtext: "Negotiation | May 18, 2024",
    dateTag: "Negotiation | May 18, 2024",
    email: "neha.sharma@example.com",
    phone: "+84 955 666 777",
    experience: "5 years",
    location: "Ho Chi Minh City",
    expectedSalary: "$2,700/mo",
    appliedDate: "May 07, 2024",
    skills: ["Digital Marketing", "SEO/SEM", "Content Strategy", "Brand"],
    notes: "Salary negotiation phase. Final decision expected by Friday.",
  },

  // Hired Column (Stage: hired)
  {
    id: "cand-13",
    name: "Ethan Thompson",
    role: "Software Engineer",
    department: "Engineering",
    matchScore: 91,
    matchClass: "match-high",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80",
    stage: "hired",
    starred: false,
    subtext: "Joined | May 16, 2024",
    dateTag: "Joined | May 16, 2024",
    email: "ethan.thompson@example.com",
    phone: "+84 938 111 999",
    experience: "7 years",
    location: "Ho Chi Minh City",
    expectedSalary: "$3,400/mo",
    appliedDate: "May 01, 2024",
    skills: ["Fullstack", "React", "Node.js", "PostgreSQL", "AWS"],
    notes: "Onboarded successfully! Assigned to Core Platform Team.",
  },
  {
    id: "cand-14",
    name: "Isabella Martinez",
    role: "HR Specialist",
    department: "HR Specialist",
    matchScore: 89,
    matchClass: "match-high",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
    stage: "hired",
    starred: false,
    subtext: "Joined | May 15, 2024",
    dateTag: "Joined | May 15, 2024",
    email: "isabella.martinez@example.com",
    phone: "+84 947 222 111",
    experience: "6 years",
    location: "Ho Chi Minh City",
    expectedSalary: "$2,200/mo",
    appliedDate: "Apr 28, 2024",
    skills: ["HR Operations", "Onboarding", "Labor Law", "Training"],
    notes: "Completed orientation and documentation.",
  },
  {
    id: "cand-15",
    name: "Alexander Garcia",
    role: "Sales Manager",
    department: "Sales",
    matchScore: 86,
    matchClass: "match-high",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
    stage: "hired",
    starred: false,
    subtext: "Joined | May 14, 2024",
    dateTag: "Joined | May 14, 2024",
    email: "alexander.garcia@example.com",
    phone: "+84 988 777 666",
    experience: "9 years",
    location: "Hanoi",
    expectedSalary: "$4,000/mo",
    appliedDate: "Apr 25, 2024",
    skills: ["Enterprise Sales", "Team Leadership", "Strategic Partnerships"],
    notes: "Leading APAC Sales Expansion Initiative.",
  },

  // Rejected Column (Stage: rejected)
  {
    id: "cand-16",
    name: "Marcus Vance",
    role: "Backend Developer",
    department: "Engineering",
    matchScore: 54,
    matchClass: "match-fair",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    stage: "rejected",
    starred: false,
    subtext: "Rejected | Tech Test",
    dateTag: "Rejected | Tech Test",
    email: "marcus.vance@example.com",
    phone: "+84 911 000 111",
    experience: "2 years",
    location: "Ho Chi Minh City",
    expectedSalary: "$2,000/mo",
    appliedDate: "Apr 20, 2024",
    skills: ["PHP", "Laravel", "MySQL"],
    notes: "Did not meet technical benchmark for senior backend position.",
  },
  {
    id: "cand-17",
    name: "Chloe Bennett",
    role: "Marketing Manager",
    department: "Marketing",
    matchScore: 61,
    matchClass: "match-fair",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    stage: "rejected",
    starred: false,
    subtext: "Rejected | Salary Expectation",
    dateTag: "Rejected | Salary Expectation",
    email: "chloe.bennett@example.com",
    phone: "+84 944 888 222",
    experience: "4 years",
    location: "Hanoi",
    expectedSalary: "$4,500/mo",
    appliedDate: "Apr 18, 2024",
    skills: ["Copywriting", "Social Media", "SEO"],
    notes: "Salary expectation out of approved budget range.",
  },
];

var activeCandidateIdForModal = null;

function initRecruitmentPage() {
  renderPipelineBoard();
  initRecruitmentDragAndDrop();
  initRecruitmentFilters();
  initViewToggle();
}

function initViewToggle() {
  const kanbanBtn = document.getElementById("kanbanViewBtn");
  const listBtn = document.getElementById("listViewBtn");
  const kanbanBoard = document.getElementById("recruitmentPipelineBoard");
  const listView = document.getElementById("recruitmentListView");

  if (kanbanBtn && listBtn && kanbanBoard && listView) {
    kanbanBtn.addEventListener("click", () => {
      kanbanBtn.classList.add("active");
      listBtn.classList.remove("active");
      kanbanBoard.classList.remove("d-none");
      listView.classList.add("d-none");
    });

    listBtn.addEventListener("click", () => {
      listBtn.classList.add("active");
      kanbanBtn.classList.remove("active");
      listView.classList.remove("d-none");
      kanbanBoard.classList.add("d-none");
    });
  }
}

var activeStageForModal = "";

function openStageCandidatesModal(stage) {
  const modalEl = document.getElementById("stageCandidatesModal");
  if (!modalEl) return;

  activeStageForModal = stage;
  const list = RECRUITMENT_DATA.filter((c) => c.stage === stage);

  const stageTitles = {
    applied: "Applied Candidates",
    screening: "Screening Candidates",
    interview: "Interview Candidates",
    offer: "Offer Candidates",
    hired: "Hired Candidates",
    rejected: "Rejected Candidates",
  };

  const stageBaselineCounts = {
    applied: 126,
    screening: 84,
    interview: 52,
    offer: 28,
    hired: 16,
    rejected: 42,
  };

  const totalCount = stageBaselineCounts[stage] || list.length;

  const titleEl = document.getElementById("stageModalTitle");
  if (titleEl) titleEl.textContent = stageTitles[stage] || `${stage.toUpperCase()} Candidates`;

  const countBadge = document.getElementById("stageModalCountBadge");
  if (countBadge) countBadge.textContent = `${totalCount} Candidates`;

  const searchInput = document.getElementById("stageModalSearchInput");
  if (searchInput) searchInput.value = "";

  const clearBtn = document.getElementById("stageModalClearSearchBtn");
  if (clearBtn) clearBtn.classList.add("d-none");

  renderStageModalList(list);

  if (typeof bootstrap !== "undefined" && bootstrap.Modal) {
    const bsModal = bootstrap.Modal.getOrCreateInstance(modalEl);
    if (bsModal) bsModal.show();
  } else {
    modalEl.classList.add("show");
    modalEl.style.display = "block";
  }
}

function renderStageModalList(list) {
  const container = document.getElementById("stageModalCandidateList");
  if (!container) return;

  if (!list || list.length === 0) {
    container.innerHTML = `
      <div class="text-center py-4 text-muted">
        <i class="fa-solid fa-folder-open fs-3 mb-2"></i>
        <div>No candidate records in this stage</div>
      </div>
    `;
    return;
  }

  container.innerHTML = list
    .map(
      (c) => `
    <div class="d-flex align-items-center justify-content-between rounded-4 border bg-surface stage-modal-item-card">
      <div class="d-flex align-items-center gap-3.5">
        <img src="${c.avatar}" class="rounded-circle shadow-xs" style="width: 48px; height: 48px; object-fit: cover;" alt="${c.name}" />
        <div>
          <div class="d-flex align-items-center gap-2 mb-1">
            <h6 class="fw-bold text-main mb-0 fs-6 cursor-pointer text-hover-primary" onclick="openCandidateDetailFromStageModal('${c.id}')">${c.name}</h6>
            <span class="badge-soft badge-blue">${c.department}</span>
          </div>
          <div class="text-muted small d-flex align-items-center gap-2">
            <span><i class="fa-solid fa-briefcase me-1 text-muted"></i>${c.role}</span>
            <span>•</span>
            <span class="match-score-pill ${c.matchClass}"><i class="fa-solid fa-sparkles"></i> ${c.matchScore}% Match</span>
          </div>
        </div>
      </div>
      <button class="btn btn-sm btn-pastel-primary rounded-pill px-4 py-2 font-semibold text-xs d-inline-flex align-items-center gap-1.5" onclick="openCandidateDetailFromStageModal('${c.id}')">
        <span class="mx-1">View Profile</span> <i class="fa-solid fa-arrow-right text-2xs"></i>
      </button>
    </div>
  `,
    )
    .join("");
}

function openCandidateDetailFromStageModal(id) {
  const stageModalEl = document.getElementById("stageCandidatesModal");
  if (stageModalEl) {
    const bsModal = bootstrap.Modal.getInstance(stageModalEl);
    if (bsModal) bsModal.hide();
  }
  openCandidateDetailModal(id);
}

function clearStageModalSearch() {
  const searchInput = document.getElementById("stageModalSearchInput");
  if (searchInput) {
    searchInput.value = "";
    filterStageCandidatesModal("");
  }
}

function filterStageCandidatesModal(query) {
  const q = (query || "").toLowerCase().trim();
  const clearBtn = document.getElementById("stageModalClearSearchBtn");
  if (clearBtn) {
    if (q.length > 0) clearBtn.classList.remove("d-none");
    else clearBtn.classList.add("d-none");
  }

  const list = RECRUITMENT_DATA.filter((c) => c.stage === activeStageForModal);
  const filtered = list.filter(
    (c) =>
      c.name.toLowerCase().includes(q) ||
      c.role.toLowerCase().includes(q) ||
      c.department.toLowerCase().includes(q),
  );
  renderStageModalList(filtered);
}

function renderPipelineBoard() {
  const stages = ["applied", "screening", "interview", "offer", "hired", "rejected"];

  // Filter variables
  const searchVal = (document.getElementById("recruitmentSearchInput")?.value || "")
    .toLowerCase()
    .trim();
  const deptVal = document.getElementById("filterDepartment")?.value || "all";
  const roleVal = document.getElementById("filterRole")?.value || "all";
  const stageVal = document.getElementById("filterStage")?.value || "all";
  const matchVal = document.getElementById("filterMatchLevel")?.value || "all";

  // Total counts tracking
  const stageCounts = { applied: 0, screening: 0, interview: 0, offer: 0, hired: 0, rejected: 0 };
  const stageTotalBaseline = {
    applied: 126,
    screening: 84,
    interview: 52,
    offer: 28,
    hired: 16,
    rejected: 42,
  };

  stages.forEach((stage) => {
    const listContainer = document.getElementById(`col-${stage}-list`);
    if (!listContainer) return;

    let filtered = RECRUITMENT_DATA.filter((c) => c.stage === stage);

    // Apply Department filter
    if (deptVal !== "all") {
      filtered = filtered.filter((c) => c.department === deptVal);
    }
    // Apply Role filter
    if (roleVal !== "all") {
      filtered = filtered.filter((c) => c.role === roleVal);
    }
    // Apply Stage filter
    if (stageVal !== "all" && stageVal !== stage) {
      filtered = [];
    }
    // Apply Match score filter
    if (matchVal === "high") filtered = filtered.filter((c) => c.matchScore >= 80);
    if (matchVal === "medium")
      filtered = filtered.filter((c) => c.matchScore >= 70 && c.matchScore < 80);
    if (matchVal === "fair") filtered = filtered.filter((c) => c.matchScore < 70);

    // Apply Search Filter
    if (searchVal) {
      filtered = filtered.filter(
        (c) =>
          c.name.toLowerCase().includes(searchVal) ||
          c.role.toLowerCase().includes(searchVal) ||
          c.department.toLowerCase().includes(searchVal),
      );
    }

    stageCounts[stage] = filtered.length;

    // Display Top 3 cards in Kanban Column
    const initialLimit = 3;
    const cardsToDisplay = filtered.slice(0, initialLimit);

    if (filtered.length === 0) {
      listContainer.innerHTML = `
        <div class="empty-column-placeholder">
          <i class="fa-solid fa-inbox fs-3 mb-2 text-muted"></i>
          <div>No candidates in this stage</div>
        </div>
      `;
    } else {
      listContainer.innerHTML = cardsToDisplay.map((c) => createCandidateCardHTML(c)).join("");
    }

    // Update Stage Count Badge
    const countBadge = document.getElementById(`count-${stage}`);
    if (countBadge) {
      countBadge.textContent = stageCounts[stage];
    }

    // Update "+ X more candidates" button text
    const moreBtnText = document.getElementById(`more-${stage}-text`);
    if (moreBtnText) {
      const baselineTotal = stageTotalBaseline[stage] || 0;
      const extraCount = Math.max(
        0,
        baselineTotal - initialLimit + (stageCounts[stage] - initialLimit),
      );
      moreBtnText.textContent = `+ ${extraCount} more candidates`;
    }
  });

  // Update Metric Header Stats
  const totalAppliedEl = document.getElementById("statTotalApplied");
  if (totalAppliedEl) totalAppliedEl.textContent = stageCounts.applied + 123;
  const inScreeningEl = document.getElementById("statInScreening");
  if (inScreeningEl) inScreeningEl.textContent = stageCounts.screening + 81;
  const interviewingEl = document.getElementById("statInterviewing");
  if (interviewingEl) interviewingEl.textContent = stageCounts.interview + 49;
  const offersSentEl = document.getElementById("statOffersSent");
  if (offersSentEl) offersSentEl.textContent = stageCounts.offer + 25;
  const totalHiredEl = document.getElementById("statTotalHired");
  if (totalHiredEl) totalHiredEl.textContent = stageCounts.hired + 13;

  // Re-attach card events
  attachCardEvents();

  // Render Table View
  renderCandidateTable();
}

function renderCandidateTable() {
  const tbody = document.getElementById("recruitmentTableBody");
  if (!tbody) return;

  const searchVal = (document.getElementById("recruitmentSearchInput")?.value || "")
    .toLowerCase()
    .trim();
  const deptVal = (document.getElementById("filterDepartment")?.value || "all").toLowerCase();
  const roleVal = (document.getElementById("filterRole")?.value || "all").toLowerCase();
  const stageVal = (document.getElementById("filterStage")?.value || "all").toLowerCase();

  const rows = tbody.querySelectorAll("tr");
  rows.forEach((row) => {
    const text = row.textContent.toLowerCase();
    const matchSearch = !searchVal || text.includes(searchVal);
    const matchDept = deptVal === "all" || text.includes(deptVal);
    const matchRole = roleVal === "all" || text.includes(roleVal);
    const matchStage = stageVal === "all" || text.includes(stageVal);

    row.style.display = matchSearch && matchDept && matchRole && matchStage ? "" : "none";
  });
}

function createCandidateCardHTML(c) {
  const isStarredClass = c.starred ? "starred" : "";
  const starIconClass = c.starred ? "fa-solid fa-star" : "fa-regular fa-star";

  // Tag styling based on stage
  const tagClassMap = {
    applied: "tag-applied",
    screening: "tag-screening",
    interview: "tag-interview",
    offer: "tag-offer",
    hired: "tag-hired",
    rejected: "tag-rejected",
  };

  return `
    <div class="candidate-card" draggable="true" data-id="${c.id}" data-stage="${c.stage}">
      <div class="candidate-card-header d-flex align-items-center justify-content-between mb-2">
        <input type="checkbox" class="form-check-input m-0" value="${c.id}" onclick="event.stopPropagation()" aria-label="Select ${c.name}" />
        <div class="d-flex align-items-center gap-1 ms-auto">
          <button class="btn-star-candidate ${isStarredClass}" title="Star candidate" onclick="toggleStarCandidate(event, '${c.id}')">
            <i class="${starIconClass}"></i>
          </button>
          <button class="card-action-btn" title="View Profile" onclick="openCandidateDetailModal('${c.id}')">
            <i class="fa-regular fa-eye text-primary"></i>
          </button>
        </div>
      </div>
      <div class="d-flex align-items-center gap-2.5 mb-2">
        <img src="${c.avatar}" alt="${c.name}" class="candidate-avatar" />
        <div>
          <h4 class="candidate-name" onclick="openCandidateDetailModal('${c.id}')">${c.name}</h4>
          <div class="candidate-role">${c.role}</div>
          <div class="match-score-pill ${c.matchClass}">
            <i class="fa-solid fa-sparkles"></i>
            <span>${c.matchScore}% Match</span>
          </div>
        </div>
      </div>
      <div class="candidate-card-footer">
        <span class="status-tag ${tagClassMap[c.stage]}">
          <i class="fa-regular fa-clock"></i>
          <span>${c.subtext}</span>
        </span>
      </div>
    </div>
  `;
}

function attachCardEvents() {
  const cards = document.querySelectorAll(".candidate-card");
  cards.forEach((card) => {
    card.addEventListener("dragstart", handleDragStart);
    card.addEventListener("dragend", handleDragEnd);
  });
}

// Drag & Drop Implementation
var draggedCandidateId = null;

function handleDragStart(e) {
  draggedCandidateId = this.getAttribute("data-id");
  this.classList.add("dragging");
  e.dataTransfer.setData("text/plain", draggedCandidateId);
  e.dataTransfer.effectAllowed = "move";
}

function handleDragEnd() {
  this.classList.remove("dragging");
  const columns = document.querySelectorAll(".pipeline-column");
  columns.forEach((col) => col.classList.remove("drag-over"));
}

function initRecruitmentDragAndDrop() {
  const columns = document.querySelectorAll(".pipeline-column");
  columns.forEach((col) => {
    col.addEventListener("dragover", (e) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = "move";
      col.classList.add("drag-over");
    });

    col.addEventListener("dragleave", () => {
      col.classList.remove("drag-over");
    });

    col.addEventListener("drop", (e) => {
      e.preventDefault();
      col.classList.remove("drag-over");
      const targetStage = col.getAttribute("data-stage");
      const candidateId = e.dataTransfer.getData("text/plain") || draggedCandidateId;

      if (candidateId && targetStage) {
        moveCandidateToStage(candidateId, targetStage);
      }
    });
  });
}

function moveCandidateToStage(id, newStage) {
  const candidate = RECRUITMENT_DATA.find((c) => c.id === id);
  if (!candidate) return;

  if (candidate.stage === newStage) return;

  const oldStage = candidate.stage;
  candidate.stage = newStage;

  // Update subtext / dateTag according to new stage
  const stageLabels = {
    applied: `Applied just now`,
    screening: `Screening | Today`,
    interview: `Interview | Scheduled`,
    offer: `Offer Sent | Today`,
    hired: `Joined | Today`,
    rejected: `Not selected`,
  };
  candidate.subtext = stageLabels[newStage];

  renderPipelineBoard();

  showToast({
    title: "Candidate Stage Updated",
    message: `${candidate.name} moved from ${oldStage.toUpperCase()} to ${newStage.toUpperCase()}`,
    type: "success",
    duration: 3000,
  });
}

function toggleStarCandidate(e, id) {
  e.stopPropagation();
  const candidate = RECRUITMENT_DATA.find((c) => c.id === id);
  if (candidate) {
    candidate.starred = !candidate.starred;
    renderPipelineBoard();
    showToast({
      title: candidate.starred ? "Candidate Bookmarked" : "Bookmark Removed",
      message: `${candidate.name} is ${candidate.starred ? "now starred" : "unstarred"}.`,
      type: "info",
      duration: 2000,
    });
  }
}

function initRecruitmentFilters() {
  const searchInput = document.getElementById("recruitmentSearchInput");
  const clearBtn = document.getElementById("clearRecruitmentSearchBtn");
  const deptSelect = document.getElementById("filterDepartment");
  const roleSelect = document.getElementById("filterRole");
  const stageSelect = document.getElementById("filterStage");

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      if (clearBtn) {
        if (searchInput.value.trim() !== "") {
          clearBtn.classList.remove("d-none");
        } else {
          clearBtn.classList.add("d-none");
        }
      }
      renderPipelineBoard();
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      clearBtn.classList.add("d-none");
      renderPipelineBoard();
    });
  }

  [deptSelect, roleSelect, stageSelect].forEach((select) => {
    if (select) select.addEventListener("change", renderPipelineBoard);
  });
}

function openCandidateDetailModal(id) {
  activeCandidateIdForModal = id;
  const c = RECRUITMENT_DATA.find((item) => item.id === id);
  if (!c) return;

  const modalEl = document.getElementById("candidateDetailModal");
  if (!modalEl) return;

  // Eyebrow tag title (View-only profile)
  const eyebrowTag = modalEl.querySelector(".app-modal-eyebrow-tag span");
  if (eyebrowTag) {
    eyebrowTag.textContent = "CANDIDATE RECRUITMENT PROFILE (VIEW ONLY)";
  }

  document.getElementById("detailAvatar").src = c.avatar;
  document.getElementById("detailName").textContent = c.name;
  document.getElementById("detailRole").textContent = c.role;
  document.getElementById("detailDept").textContent = c.department;
  document.getElementById("detailLocation").textContent = c.location || "Ho Chi Minh City";
  document.getElementById("detailEmail").textContent =
    c.email || `${c.name.toLowerCase().replace(/\s+/g, ".")}@example.com`;
  document.getElementById("detailPhone").textContent = c.phone || "+84 912 345 678";
  document.getElementById("detailSalary").textContent = c.expectedSalary || "$2,500 / month";
  document.getElementById("detailAppliedDate").textContent = c.appliedDate || "May 20, 2024";
  document.getElementById("detailNotes").textContent =
    c.notes || "High recommendation from technical interviewer.";

  const statMatch = document.getElementById("detailStatMatch");
  if (statMatch) statMatch.textContent = `${c.matchScore}%`;

  const statExp = document.getElementById("detailStatExp");
  if (statExp) statExp.textContent = c.experience || "4 Yrs";

  const statSkills = document.getElementById("detailStatSkills");
  if (statSkills) statSkills.textContent = (c.skills || []).length || 5;

  const matchBadge = document.getElementById("detailMatchBadge");
  if (matchBadge) {
    matchBadge.className = `match-score-pill ${c.matchClass}`;
    matchBadge.innerHTML = `<i class="fa-solid fa-sparkles"></i> <span>${c.matchScore}% Match</span>`;
  }

  const stageBadge = document.getElementById("detailStageBadge");
  if (stageBadge) {
    stageBadge.className = `badge-soft badge-green`;
    stageBadge.innerHTML = `<i class="fa-solid fa-circle"></i> ${c.stage.toUpperCase()}`;
  }

  // Render skills chips
  const skillsContainer = document.getElementById("detailSkillsContainer");
  if (skillsContainer) {
    skillsContainer.innerHTML = (c.skills || ["JavaScript", "Problem Solving", "Teamwork"])
      .map(
        (s) =>
          `<span class="app-modal-skill-chip"><i class="fa-solid fa-check text-primary"></i> ${s}</span>`,
      )
      .join("");
  }

  // Ensure View-Only Mode
  const stageControlBox = document.getElementById("modalStageControlBox");
  const closeBtn = document.getElementById("modalCloseBtn");
  const rejectBtn = document.getElementById("modalRejectBtn");
  const saveBtn = document.getElementById("modalSaveBtn");

  if (stageControlBox) stageControlBox.classList.add("d-none");
  if (rejectBtn) rejectBtn.classList.add("d-none");
  if (saveBtn) saveBtn.classList.add("d-none");
  if (closeBtn) closeBtn.innerHTML = `<i class="fa-solid fa-xmark me-1"></i> Close`;

  const bsModal = new bootstrap.Modal(modalEl);
  bsModal.show();
}

// Expose globally
window.RECRUITMENT_DATA = RECRUITMENT_DATA;
window.initRecruitmentPage = initRecruitmentPage;
window.openCandidateDetailModal = openCandidateDetailModal;
window.toggleStarCandidate = toggleStarCandidate;
window.moveCandidateToStage = moveCandidateToStage;
window.openStageCandidatesModal = openStageCandidatesModal;
window.filterStageCandidatesModal = filterStageCandidatesModal;
window.clearStageModalSearch = clearStageModalSearch;
window.openCandidateDetailFromStageModal = openCandidateDetailFromStageModal;

/* ==========================================================================
   Recruitment Pipeline Stage Jump & Scroll Controls (Synced from Angular)
   ========================================================================== */
document.addEventListener("DOMContentLoaded", function initPipelineNavBar() {
  const board = document.getElementById("recruitmentPipelineBoard");
  const shell = document.getElementById("recruitmentPipelineShell");
  const leftBtn = document.getElementById("pipelineScrollLeftBtn");
  const rightBtn = document.getElementById("pipelineScrollRightBtn");
  const pills = document.querySelectorAll(".stage-jump-pill[data-jump-stage]");
  if (!board) return;

  function updateScrollState() {
    const canLeft = board.scrollLeft > 4;
    const canRight = board.scrollLeft + board.clientWidth < board.scrollWidth - 4;
    if (shell) {
      shell.classList.toggle("has-scroll-left", canLeft);
      shell.classList.toggle("has-scroll-right", canRight);
    }
    if (leftBtn) leftBtn.disabled = !canLeft;
    if (rightBtn) rightBtn.disabled = !canRight;
  }

  if (leftBtn) {
    leftBtn.addEventListener("click", () => board.scrollBy({ left: -320, behavior: "smooth" }));
  }
  if (rightBtn) {
    rightBtn.addEventListener("click", () => board.scrollBy({ left: 320, behavior: "smooth" }));
  }

  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const stage = pill.getAttribute("data-jump-stage");
      pills.forEach((pEl) => pEl.classList.toggle("active", pEl === pill));
      const col = board.querySelector(`.pipeline-column[data-stage="${stage}"]`);
      if (col) col.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
    });
  });

  board.addEventListener("scroll", updateScrollState, { passive: true });
  window.addEventListener("resize", updateScrollState);
  updateScrollState();
});

document.addEventListener("DOMContentLoaded", () => {
  if (
    document.getElementById("recruitmentPipelineBoard") ||
    document.getElementById("candidateDetailModal")
  ) {
    initRecruitmentPage();
  }
});