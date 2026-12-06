/**
 * IndexNow Submission Script for Rudra Sarker Portfolio (site)
 * Submits all canonical HTTP 200 URLs on rudrasarker.is-a.dev to Bing, Naver, Yandex & Seznam.
 */
const KEY = "rudra496siteindexnow2026key";
const HOST = "rudrasarker.is-a.dev";
const KEY_LOCATION = `https://${HOST}/site/${KEY}.txt`;

const URLS_TO_SUBMIT = [
  "https://rudrasarker.is-a.dev/",
  "https://rudrasarker.is-a.dev/site/",
  "https://rudrasarker.is-a.dev/site/llms.txt",
  "https://rudrasarker.is-a.dev/site/projects.html",
  "https://rudrasarker.is-a.dev/site/blog.html",
  "https://rudrasarker.is-a.dev/site/blog/index.html",
  "https://rudrasarker.is-a.dev/site/achievements.html",
  "https://rudrasarker.is-a.dev/site/gallery.html",
  "https://rudrasarker.is-a.dev/site/about.html",
  "https://rudrasarker.is-a.dev/site/contact.html",
  "https://rudrasarker.is-a.dev/site/hackathon/index.html",
  "https://rudrasarker.is-a.dev/site/blog/siif-2026-aquatrap-ai-bronze-medal-seoul-rudra-sarker.html",
  "https://rudrasarker.is-a.dev/site/blog/3d-science-lab-interactive-stem-education.html",
  "https://rudrasarker.is-a.dev/site/blog/ai-code-trust-validator-security-tool.html",
  "https://rudrasarker.is-a.dev/site/blog/codevista-code-analysis-scanner.html",
  "https://rudrasarker.is-a.dev/site/blog/devroadmaps-free-developer-roadmaps.html",
  "https://rudrasarker.is-a.dev/site/blog/edgebrain-ai-edge-intelligence-platform.html",
  "https://rudrasarker.is-a.dev/site/blog/ethnoveterinary-herbal-practices-poultry-journal-of-ethnopharmacology.html",
  "https://rudrasarker.is-a.dev/site/blog/github-projects-showcase.html",
  "https://rudrasarker.is-a.dev/site/blog/glm-5-turbo-coding-plan-review-2026.html",
  "https://rudrasarker.is-a.dev/site/blog/glm-coding-plan-evaluation.html",
  "https://rudrasarker.is-a.dev/site/blog/how-to-become-ai-engineer-roadmap-job-market-data.html",
  "https://rudrasarker.is-a.dev/site/blog/hyper-reason-autonomous-test-time-compute-kv-cache.html",
  "https://rudrasarker.is-a.dev/site/blog/media-coverage-achievements-rudra-sarker.html",
  "https://rudrasarker.is-a.dev/site/blog/mindwell-mental-health-platform.html",
  "https://rudrasarker.is-a.dev/site/blog/mindwell-open-source-mental-health-platform-update.html",
  "https://rudrasarker.is-a.dev/site/blog/nexus-agent-self-evolving-local-ai-framework.html",
  "https://rudrasarker.is-a.dev/site/blog/nosian-magazine-talks-to-zai-ambassador-rudra-sarker.html",
  "https://rudrasarker.is-a.dev/site/blog/omnicopter-energy-aware-uav-control.html",
  "https://rudrasarker.is-a.dev/site/blog/open-science-cern-zenodo-10-flagship-ai-repositories.html",
  "https://rudrasarker.is-a.dev/site/blog/pid-controllers-robotics-magic.html",
  "https://rudrasarker.is-a.dev/site/blog/rice360-global-health-tech-design-competition.html",
  "https://rudrasarker.is-a.dev/site/blog/sciencelab3d-nextjs-interactive-3d-science-experiments.html",
  "https://rudrasarker.is-a.dev/site/blog/sightlineai-assistive-eyewear-visually-impaired.html",
  "https://rudrasarker.is-a.dev/site/blog/sightlineai-gemini-accessibility-meet-the-builders.html",
  "https://rudrasarker.is-a.dev/site/blog/sign-language-dataset-hub.html",
  "https://rudrasarker.is-a.dev/site/blog/sign-talk-smart-glove-sign-language-translation.html",
  "https://rudrasarker.is-a.dev/site/blog/spark-oss-repository-toolkit.html",
  "https://rudrasarker.is-a.dev/site/blog/stealthhumanizer-free-ai-text-humanizer.html",
  "https://rudrasarker.is-a.dev/site/blog/stroke-rehabilitation-activity-classification.html",
  "https://rudrasarker.is-a.dev/site/blog/sust-innovation-hub-pre-seed-funding-sign-talk.html",
  "https://rudrasarker.is-a.dev/site/blog/termmind-ai-terminal-assistant.html",
  "https://rudrasarker.is-a.dev/site/blog/the-magic-of-90s-bling-phone-sticker.html",
  "https://rudrasarker.is-a.dev/site/blog/trafficstudy-network-traffic-education.html",
  "https://rudrasarker.is-a.dev/site/blog/trafficstudygo-go-traffic-simulation.html",
  "https://rudrasarker.is-a.dev/site/blog/worldsim-ai-digital-twin-simulation-platform.html",
  "https://rudrasarker.is-a.dev/site/projects/assistive-smart-eyeglass.html",
  "https://rudrasarker.is-a.dev/site/projects/dual-axis-solar-tracker.html",
  "https://rudrasarker.is-a.dev/site/projects/led-matrix-notice-board.html",
  "https://rudrasarker.is-a.dev/site/projects/line-following-robot.html",
  "https://rudrasarker.is-a.dev/site/projects/smart-door-security.html",
  "https://rudrasarker.is-a.dev/site/projects/team-esb4-bacteria-detection.html",
  "https://rudrasarker.is-a.dev/site/projects/team-signtalk.html",
  "https://rudrasarker.is-a.dev/site/projects/the-magic-of-90s-bling.html",
  "https://rudrasarker.is-a.dev/site/projects/wifi-control-car.html"
];

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList: URLS_TO_SUBMIT,
};

async function submitToIndexNow() {
  const endpoint = "https://api.indexnow.org/indexnow";
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify(payload),
    });
    const text = await response.text();
    console.log(`IndexNow (site) HTTP ${response.status}: ${text || "Accepted"}`);
  } catch (err) {
    console.error("IndexNow submission error:", err);
  }
}

submitToIndexNow();
