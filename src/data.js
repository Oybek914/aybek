// O'ZINGIZNIKI BILAN ALMASHTIRING
export const CFG = {
  phone: "+998 90 000 00 00",
  email: "email@example.com",
  tg: "https://t.me/username",
  ig: "https://instagram.com/username",
  gh: "https://github.com/username",
  gl: "https://gitlab.com/username",
  city: "Toshkent, O‘zbekiston",
};
export const SKILLS = [
  {
    g: "g1",
    items: [
      ["HTML", 85],
      ["CSS", 80],
      ["JavaScript", 70],
      ["React", 60],
      ["Tailwind CSS", 75],
    ],
  },
  {
    g: "g2",
    items: [
      ["Git / GitHub", 60],
      ["Vite", 60],
      ["Responsive dizayn", 80],
    ],
  },
  {
    g: "g3",
    items: [
      ["REST API", 55],
      ["Node.js / Express", 40],
    ],
  },
];
export const SKILL_COUNT = SKILLS.reduce((a, g) => a + g.items.length, 0);
export const ACCENTS = [
  ["#7c5cff", "#ff7a59"],
  ["#3b82f6", "#22e3a0"],
  ["#f59e0b", "#ef4444"],
  ["#14b8a6", "#84cc16"],
  ["#ec4899", "#8b5cf6"],
];
export const CODE = `const aybek = {\n  role: "Junior Web Developer",\n  stack: ["HTML", "CSS", "JS", "React"],\n  focus: "frontend",\n  openToWork: true\n};`;

// =====================================================================
//  ADMIN KIRISH: SHU YERGA O'ZINGIZNING EMAIL VA PAROLINGIZNI YOZING
//  (saytning pastidagi kichik "Admin" tugmasi orqali kirasiz)
// =====================================================================
export const ADMIN_EMAIL = "aybek123@gmail.com"; // <--- 1) O'Z EMAILINGIZNI SHU YERGA YOZING
export const ADMIN_PASSWORD = "2012-2000"; // <--- 2) O'Z PAROLINGIZNI SHU YERGA YOZING
// =====================================================================
