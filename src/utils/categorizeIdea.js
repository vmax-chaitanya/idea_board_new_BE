const categoryRules = [
  {
    category: "Bug",
    keywords: ["crash", "error", "broken", "issue", "bug"],
  },
  {
    category: "Performance",
    keywords: ["slow", "lag", "delay", "optimize", "performance"],
  },
  {
    category: "UI/UX",
    keywords: ["button", "layout", "design", "ux", "ui", "color", "responsive"],
  },
];

function categorizeIdea(title, description) {
  const content = `${title} ${description}`.toLowerCase();

  for (const rule of categoryRules) {
    const matches = rule.keywords.some((keyword) => content.includes(keyword));
    if (matches) {
      return rule.category;
    }
  }

  return "Feature Request";
}

module.exports = categorizeIdea;
