const carModels = [
  {
    key: "hotHatch",
    name: "前驱钢炮",
    summary: "前轴响应快，入弯信心高，但极限更容易推头。",
    tags: "FWD / 灵活 / 城市赛道",
    traits: {
      accelerationBias: 3,
      topSpeedBias: -2,
      turnInBias: 4,
      gripBias: -2,
      stabilityBias: 2,
      comfortBias: 2,
      yawBias: -0.22,
      rollBias: 0.12,
      pitchBias: 0.08,
    },
    defaults: {
      gearRatio: 3.72,
      frontAntiRollBar: 5.8,
      rearAntiRollBar: 5.1,
      frontDamping: 6.0,
      rearDamping: 5.4,
      frontTirePressure: 29.4,
      rearTirePressure: 28.7,
      frontSpringRate: 94,
      rearSpringRate: 86,
    },
  },
  {
    key: "gtRwd",
    name: "后驱 GT",
    summary: "尾速和牵引更强，出弯姿态更活，适合高速赛道。",
    tags: "RWD / 高速 / 出弯驱动",
    traits: {
      accelerationBias: 4,
      topSpeedBias: 5,
      turnInBias: 1,
      gripBias: 2,
      stabilityBias: 1,
      comfortBias: -1,
      yawBias: 0.18,
      rollBias: 0.06,
      pitchBias: 0.03,
    },
    defaults: {
      gearRatio: 3.42,
      frontAntiRollBar: 5.2,
      rearAntiRollBar: 6.1,
      frontDamping: 5.6,
      rearDamping: 6.1,
      frontTirePressure: 28.9,
      rearTirePressure: 29.7,
      frontSpringRate: 86,
      rearSpringRate: 98,
    },
  },
  {
    key: "midEngine",
    name: "中置引擎跑车",
    summary: "重心集中、响应极快，调得太激进时尾部也会更敏感。",
    tags: "MR / 敏捷 / 技术赛道",
    traits: {
      accelerationBias: 2,
      topSpeedBias: 2,
      turnInBias: 6,
      gripBias: 4,
      stabilityBias: -2,
      comfortBias: -3,
      yawBias: 0.3,
      rollBias: -0.02,
      pitchBias: -0.02,
    },
    defaults: {
      gearRatio: 3.58,
      frontAntiRollBar: 5.0,
      rearAntiRollBar: 6.2,
      frontDamping: 5.8,
      rearDamping: 6.3,
      frontTirePressure: 28.8,
      rearTirePressure: 29.4,
      frontSpringRate: 90,
      rearSpringRate: 104,
    },
  },
  {
    key: "awdTrack",
    name: "四驱赛道车",
    summary: "抓地和稳定性更宽容，综合效率高，适合多种赛道。",
    tags: "AWD / 稳定 / 全能",
    traits: {
      accelerationBias: 6,
      topSpeedBias: 1,
      turnInBias: -1,
      gripBias: 5,
      stabilityBias: 5,
      comfortBias: -2,
      yawBias: -0.08,
      rollBias: 0.16,
      pitchBias: 0.12,
    },
    defaults: {
      gearRatio: 3.66,
      frontAntiRollBar: 5.6,
      rearAntiRollBar: 5.7,
      frontDamping: 6.1,
      rearDamping: 6.0,
      frontTirePressure: 29.2,
      rearTirePressure: 29.5,
      frontSpringRate: 96,
      rearSpringRate: 100,
    },
  },
];

const controlConfig = [
  { key: "gearRatio", label: "终传齿比", hint: "更大数值偏向爆发与出弯响应，更小数值偏向尾速。", min: 2.8, max: 4.6, step: 0.01, unit: "" },
  { key: "frontAntiRollBar", label: "前防倾杆", hint: "前轴更硬会提升转向响应，但也更容易推头。", min: 1, max: 10, step: 0.1, unit: "", axle: "front" },
  { key: "rearAntiRollBar", label: "后防倾杆", hint: "后轴更硬会让车尾更积极，过多会让尾部更活跃。", min: 1, max: 10, step: 0.1, unit: "", axle: "rear" },
  { key: "frontDamping", label: "前阻尼", hint: "前轴阻尼控制入弯俯仰和方向建立速度。", min: 1, max: 10, step: 0.1, unit: "", axle: "front" },
  { key: "rearDamping", label: "后阻尼", hint: "后轴阻尼影响出弯压缩回弹和尾部稳定感。", min: 1, max: 10, step: 0.1, unit: "", axle: "rear" },
  { key: "frontTirePressure", label: "前胎压", hint: "前轴胎压决定转向初段抓地和温度建立速度。", min: 24, max: 38, step: 0.1, unit: " psi", axle: "front" },
  { key: "rearTirePressure", label: "后胎压", hint: "后轴胎压影响牵引输出与高速尾部支撑。", min: 24, max: 38, step: 0.1, unit: " psi", axle: "rear" },
  { key: "frontSpringRate", label: "前弹簧", hint: "前轴更硬会强化车头支撑，但也会压缩前轮抓地窗口。", min: 40, max: 160, step: 1, unit: " N/mm", axle: "front" },
  { key: "rearSpringRate", label: "后弹簧", hint: "后轴更硬会让响应更灵敏，也更考验油门控制。", min: 40, max: 160, step: 1, unit: " N/mm", axle: "rear" },
];

const state = {
  model: carModels[0].key,
  ...carModels[0].defaults,
};

const controlsRoot = document.querySelector("#controls");
const template = document.querySelector("#controlTemplate");
const radarChart = document.querySelector("#radarChart");
const metricBars = document.querySelector("#metricBars");
const balanceCurve = document.querySelector("#balanceCurve");
const attitudeFigure = document.querySelector("#attitudeFigure");
const modelSelect = document.querySelector("#carModel");
const modelName = document.querySelector("#modelName");
const modelSummary = document.querySelector("#modelSummary");
const modelTags = document.querySelector("#modelTags");

const controlRefs = {};

const scoreTargets = {
  overall: document.querySelector("#overallScore"),
  bias: document.querySelector("#drivingBias"),
  use: document.querySelector("#bestUse"),
  launch: document.querySelector("#launchTime"),
  topSpeed: document.querySelector("#topSpeed"),
  cornerFeel: document.querySelector("#cornerFeel"),
  axleBalance: document.querySelector("#axleBalance"),
  title: document.querySelector("#setupTitle"),
  description: document.querySelector("#setupDescription"),
};

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function normalize(value, min, max) {
  return (value - min) / (max - min);
}

function distanceFromTarget(value, target, span) {
  return 1 - Math.min(Math.abs(value - target) / span, 1);
}

function formatValue(config, value) {
  const decimals = Number(config.step) < 1 ? String(config.step).split(".")[1].length : 0;
  return `${value.toFixed(decimals)}${config.unit}`;
}

function getCurrentModel() {
  return carModels.find((item) => item.key === state.model) || carModels[0];
}

function buildModelPicker() {
  modelSelect.innerHTML = carModels
    .map((model) => `<option value="${model.key}">${model.name}</option>`)
    .join("");

  modelSelect.value = state.model;
  modelSelect.addEventListener("change", (event) => {
    applyModelDefaults(event.target.value);
  });
}

function buildControls() {
  controlConfig.forEach((config) => {
    const fragment = template.content.cloneNode(true);
    const card = fragment.querySelector(".control-card");
    const label = fragment.querySelector(".control-name");
    const hint = fragment.querySelector(".control-hint");
    const value = fragment.querySelector(".control-value");
    const slider = fragment.querySelector(".control-slider");
    const min = fragment.querySelector(".control-min");
    const max = fragment.querySelector(".control-max");

    label.textContent = config.label;
    hint.textContent = config.hint;
    value.textContent = formatValue(config, state[config.key]);
    min.textContent = `${config.min}${config.unit}`;
    max.textContent = `${config.max}${config.unit}`;

    slider.min = config.min;
    slider.max = config.max;
    slider.step = config.step;
    slider.value = state[config.key];
    slider.name = config.key;
    slider.setAttribute("aria-label", config.label);

    slider.addEventListener("input", (event) => {
      const nextValue = Number(event.target.value);
      state[config.key] = nextValue;
      value.textContent = formatValue(config, nextValue);
      updateDashboard();
    });

    controlRefs[config.key] = { slider, value, config };
    card.dataset.key = config.key;
    card.dataset.axle = config.axle || "shared";
    controlsRoot.appendChild(fragment);
  });
}

function applyModelDefaults(modelKey) {
  const model = carModels.find((item) => item.key === modelKey);
  if (!model) return;

  state.model = model.key;
  Object.entries(model.defaults).forEach(([key, value]) => {
    state[key] = value;
    const ref = controlRefs[key];
    if (ref) {
      ref.slider.value = value;
      ref.value.textContent = formatValue(ref.config, value);
    }
  });

  updateDashboard();
}

function evaluateSetup() {
  const model = getCurrentModel();
  const traits = model.traits;
  const gearShortness = normalize(state.gearRatio, 2.8, 4.6);
  const frontBar = normalize(state.frontAntiRollBar, 1, 10);
  const rearBar = normalize(state.rearAntiRollBar, 1, 10);
  const frontDamping = normalize(state.frontDamping, 1, 10);
  const rearDamping = normalize(state.rearDamping, 1, 10);
  const frontPressure = normalize(state.frontTirePressure, 24, 38);
  const rearPressure = normalize(state.rearTirePressure, 24, 38);
  const frontSpring = normalize(state.frontSpringRate, 40, 160);
  const rearSpring = normalize(state.rearSpringRate, 40, 160);

  const frontGripWindow = distanceFromTarget(state.frontTirePressure, 28.9, 4.2);
  const rearGripWindow = distanceFromTarget(state.rearTirePressure, 29.6, 4.2);
  const frontDampingWindow = distanceFromTarget(state.frontDamping, 5.8, 4.4);
  const rearDampingWindow = distanceFromTarget(state.rearDamping, 6.0, 4.4);
  const frontSpringWindow = distanceFromTarget(state.frontSpringRate, 86, 54);
  const rearSpringWindow = distanceFromTarget(state.rearSpringRate, 94, 54);
  const frontPlatform = (frontBar + frontDamping + frontSpring) / 3;
  const rearPlatform = (rearBar + rearDamping + rearSpring) / 3;
  const axleDelta = rearPlatform - frontPlatform;
  const pressureDelta = rearPressure - frontPressure;
  const tractionBias = rearGripWindow - frontGripWindow;
  const balanceWindow = clamp(1 - Math.abs(axleDelta) * 0.85 - Math.abs(pressureDelta) * 0.35, 0, 1);

  const acceleration = clamp(
    46 + gearShortness * 30 + rearGripWindow * 12 + rearDampingWindow * 6 - rearPressure * 6 + traits.accelerationBias,
    0,
    100,
  );
  const topSpeed = clamp(
    55 + (1 - gearShortness) * 31 + balanceWindow * 8 - rearSpring * 3 + traits.topSpeedBias,
    0,
    100,
  );
  const turnIn = clamp(
    34 + frontBar * 24 + frontDamping * 18 + frontSpring * 12 + (1 - frontPressure) * 8 - rearBar * 6 + traits.turnInBias,
    0,
    100,
  );
  const midCornerGrip = clamp(
    38 + ((frontGripWindow + rearGripWindow) / 2) * 30 + ((frontSpringWindow + rearSpringWindow) / 2) * 12 + balanceWindow * 16 + traits.gripBias,
    0,
    100,
  );
  const stability = clamp(
    36 + ((frontDampingWindow + rearDampingWindow) / 2) * 22 + (1 - gearShortness) * 10 + balanceWindow * 20 + (1 - Math.abs(tractionBias)) * 8 + traits.stabilityBias,
    0,
    100,
  );
  const comfort = clamp(
    84 - ((frontSpring + rearSpring) / 2) * 34 - ((frontDamping + rearDamping) / 2) * 24 - ((frontBar + rearBar) / 2) * 18 - ((frontPressure + rearPressure) / 2) * 7 + traits.comfortBias,
    0,
    100,
  );

  const overall = Math.round(
    (acceleration + topSpeed + turnIn + midCornerGrip + stability + comfort * 0.55) / 5.55,
  );

  const metrics = [
    { label: "加速", value: Math.round(acceleration) },
    { label: "极速", value: Math.round(topSpeed) },
    { label: "响应", value: Math.round(turnIn) },
    { label: "抓地", value: Math.round(midCornerGrip) },
    { label: "稳定", value: Math.round(stability) },
    { label: "舒适", value: Math.round(comfort) },
  ];

  const launchSeconds = (4.46 - acceleration * 0.018 + (100 - rearGripWindow * 100) * 0.0023).toFixed(2);
  const topSpeedKmh = Math.round(242 + topSpeed * 0.82);

  let bias = "中性均衡";
  let bestUse = "全能赛道";
  let title = "中性均衡";
  let description = "这套设定兼顾了弯中支撑与高速稳定，适合作为基准开始微调。";
  let cornerFeel = "车身动作干净，前后轴节奏比较一致";
  let axleBalance = "接近中性";

  if (axleDelta > 0.16 || tractionBias < -0.12) {
    axleBalance = "尾部更活跃";
  } else if (axleDelta < -0.16 || tractionBias > 0.12) {
    axleBalance = "前轴更保守";
  }

  if (acceleration - topSpeed > 12 && turnIn > 70) {
    bias = "短途冲刺";
    bestUse = "山路 / 短赛道";
    title = "攻击型出弯设定";
    description = "短齿比配合较强响应，能把动力更快打到地面，适合需要频繁再加速的赛道。";
    cornerFeel = "车头指向积极，出弯更愿意扑向下一个弯心";
  } else if (topSpeed > 75 && stability > 72) {
    bias = "高速稳定";
    bestUse = "高速赛道";
    title = "长尾速稳定设定";
    description = "更偏尾速和车身稳定的方案，适合长直道和高速弯占比更高的布局。";
    cornerFeel = "重心转移更从容，高速并线和长弯更有信心";
  } else if (midCornerGrip > 76 && comfort < 42) {
    bias = "机械抓地";
    bestUse = "技术型赛道";
    title = "高支撑抓地设定";
    description = "通过更紧致的悬挂平台换取弯中支撑与抓地，适合连续方向变化快的路段。";
    cornerFeel = "弯中支撑很强，但对路肩和颠簸更敏感";
  } else if (comfort > 60 && stability > 65) {
    bias = "街道兼容";
    bestUse = "街道 / 练习";
    title = "宽容易驾驭设定";
    description = "悬挂和轮胎工作窗口更宽，容错高，适合长时间驾驶或练习圈使用。";
    cornerFeel = "车身更柔和，极限稍晚出现但反馈更温和";
  }

  if (axleBalance === "尾部更活跃") {
    cornerFeel = "后轴更愿意跟随转向，收油或重心转移时车尾更灵活";
  } else if (axleBalance === "前轴更保守") {
    cornerFeel = "前轴更稳但更容易转向不足，适合先建立信心再慢慢放开";
  }

  const curveSeries = Array.from({ length: 8 }, (_, index) => {
    const speed = 60 + index * 20;
    const speedFactor = index / 7;
    const frontGrip = clamp(
      48 + frontGripWindow * 30 + frontDampingWindow * 10 - frontPlatform * 8 + turnIn * 0.18 - speedFactor * (12 + frontBar * 8) + traits.gripBias,
      0,
      100,
    );
    const rearGrip = clamp(
      48 + rearGripWindow * 28 + rearDampingWindow * 8 - rearPlatform * 6 + stability * 0.16 - speedFactor * (8 + rearBar * 6) + traits.accelerationBias * 0.5,
      0,
      100,
    );
    const stabilityCurve = clamp(
      44 + balanceWindow * 24 + stability * 0.18 - Math.abs(axleDelta) * 14 - speedFactor * (10 + Math.abs(pressureDelta) * 12) + traits.stabilityBias * 0.6,
      0,
      100,
    );
    return {
      speed,
      frontGrip: Math.round(frontGrip),
      rearGrip: Math.round(rearGrip),
      stability: Math.round(stabilityCurve),
    };
  });

  const yaw = clamp(axleDelta * 0.85 + tractionBias * -0.7 + traits.yawBias, -1, 1);
  const roll = clamp(((frontBar + rearBar + frontSpring + rearSpring) / 4 - 0.5) * -1.1 + traits.rollBias, -1, 1);
  const pitch = clamp(((gearShortness - 0.5) * 0.45) + ((rearDamping - frontDamping) * 0.35) + traits.pitchBias, -1, 1);

  return {
    model,
    metrics,
    overall,
    bias,
    bestUse,
    title,
    description,
    launchSeconds,
    topSpeedKmh,
    cornerFeel,
    axleBalance,
    curveSeries,
    attitude: { yaw, roll, pitch },
  };
}

function pathFromSeries(points, width, height, padding) {
  const xSpan = width - padding.left - padding.right;
  const ySpan = height - padding.top - padding.bottom;
  return points
    .map((point, index) => {
      const x = padding.left + (xSpan * index) / (points.length - 1);
      const y = height - padding.bottom - (point / 100) * ySpan;
      return `${index === 0 ? "M" : "L"} ${x} ${y}`;
    })
    .join(" ");
}

function drawCurve(series) {
  const width = 720;
  const height = 280;
  const padding = { top: 18, right: 20, bottom: 34, left: 42 };
  const yTicks = [0, 25, 50, 75, 100];

  const frontPath = pathFromSeries(series.map((item) => item.frontGrip), width, height, padding);
  const rearPath = pathFromSeries(series.map((item) => item.rearGrip), width, height, padding);
  const stabilityPath = pathFromSeries(series.map((item) => item.stability), width, height, padding);

  const horizontalGrid = yTicks.map((tick) => {
    const y = height - padding.bottom - ((height - padding.top - padding.bottom) * tick) / 100;
    return `
      <line class="curve-grid" x1="${padding.left}" y1="${y}" x2="${width - padding.right}" y2="${y}"></line>
      <text class="curve-label" x="6" y="${y + 4}">${tick}</text>
    `;
  }).join("");

  const speedLabels = series.map((item, index) => {
    const x = padding.left + ((width - padding.left - padding.right) * index) / (series.length - 1);
    return `
      <line class="curve-grid" x1="${x}" y1="${padding.top}" x2="${x}" y2="${height - padding.bottom}"></line>
      <text class="curve-speed" x="${x - 10}" y="${height - 10}">${item.speed}</text>
    `;
  }).join("");

  balanceCurve.innerHTML = `
    ${horizontalGrid}
    ${speedLabels}
    <line class="curve-axis" x1="${padding.left}" y1="${height - padding.bottom}" x2="${width - padding.right}" y2="${height - padding.bottom}"></line>
    <line class="curve-axis" x1="${padding.left}" y1="${padding.top}" x2="${padding.left}" y2="${height - padding.bottom}"></line>
    <text class="curve-title" x="${width - 84}" y="${height - 10}">车速 km/h</text>
    <text class="curve-title" x="8" y="16">表现</text>
    <path class="curve-path front" d="${frontPath}"></path>
    <path class="curve-path rear" d="${rearPath}"></path>
    <path class="curve-path stability" d="${stabilityPath}"></path>
  `;
}

function drawRadar(metrics) {
  const size = 320;
  const center = size / 2;
  const radius = 108;
  const levels = 4;
  const angleStep = (Math.PI * 2) / metrics.length;

  const polygonPoints = metrics
    .map((metric, index) => {
      const valueRadius = (metric.value / 100) * radius;
      const angle = -Math.PI / 2 + index * angleStep;
      const x = center + Math.cos(angle) * valueRadius;
      const y = center + Math.sin(angle) * valueRadius;
      return `${x},${y}`;
    })
    .join(" ");

  const gridPolygons = Array.from({ length: levels }, (_, levelIndex) => {
    const levelRadius = radius * ((levelIndex + 1) / levels);
    const points = metrics
      .map((_, index) => {
        const angle = -Math.PI / 2 + index * angleStep;
        const x = center + Math.cos(angle) * levelRadius;
        const y = center + Math.sin(angle) * levelRadius;
        return `${x},${y}`;
      })
      .join(" ");
    return `<polygon class="radar-grid" points="${points}"></polygon>`;
  }).join("");

  const axes = metrics.map((metric, index) => {
    const angle = -Math.PI / 2 + index * angleStep;
    const x = center + Math.cos(angle) * radius;
    const y = center + Math.sin(angle) * radius;
    const labelX = center + Math.cos(angle) * (radius + 22);
    const labelY = center + Math.sin(angle) * (radius + 22);
    return `
      <line class="radar-axis" x1="${center}" y1="${center}" x2="${x}" y2="${y}"></line>
      <text class="radar-label" x="${labelX}" y="${labelY}">${metric.label}</text>
    `;
  }).join("");

  const nodes = metrics.map((metric, index) => {
    const angle = -Math.PI / 2 + index * angleStep;
    const valueRadius = (metric.value / 100) * radius;
    const x = center + Math.cos(angle) * valueRadius;
    const y = center + Math.sin(angle) * valueRadius;
    return `<circle class="radar-node" cx="${x}" cy="${y}" r="4.5"></circle>`;
  }).join("");

  radarChart.innerHTML = `
    <circle cx="${center}" cy="${center}" r="${radius + 12}" fill="rgba(255,255,255,0.02)"></circle>
    ${gridPolygons}
    ${axes}
    <polygon class="radar-shape" points="${polygonPoints}"></polygon>
    ${nodes}
  `;
}

function drawBars(metrics) {
  metricBars.innerHTML = metrics
    .map(
      (metric) => `
        <div class="bar-row">
          <span class="bar-label">${metric.label}</span>
          <div class="bar-track">
            <div class="bar-fill" style="width: ${metric.value}%"></div>
          </div>
          <span class="bar-value">${metric.value}</span>
        </div>
      `,
    )
    .join("");
}

function drawAttitude(attitude, axleBalance) {
  const yawAngle = attitude.yaw * 12;
  const rollAngle = attitude.roll * 10;
  const bodyY = 104 - attitude.roll * 14;
  const noseY = 150 - attitude.pitch * 18;
  const tailY = 150 + attitude.pitch * 14;
  const frontLoad = clamp(56 - attitude.pitch * 18 - attitude.yaw * 8, 35, 75);
  const rearLoad = clamp(56 + attitude.pitch * 18 + attitude.yaw * 8, 35, 75);
  const leftLoad = clamp(56 + attitude.roll * 18, 35, 75);
  const rightLoad = clamp(56 - attitude.roll * 18, 35, 75);

  const balanceText =
    axleBalance === "尾部更活跃" ? "尾部旋转更积极" :
    axleBalance === "前轴更保守" ? "前轴稳定但更易推头" :
    "四轮节奏接近中性";

  attitudeFigure.innerHTML = `
    <defs>
      <linearGradient id="bodyGlow" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="rgba(83,208,255,0.95)"></stop>
        <stop offset="100%" stop-color="rgba(255,138,61,0.95)"></stop>
      </linearGradient>
    </defs>
    <g>
      <text class="attitude-title" x="16" y="24">俯视过弯姿态</text>
      <text class="attitude-note" x="16" y="42">${balanceText}</text>
      <path class="attitude-arc" d="M84 248 C150 166, 300 122, 470 138"></path>
      <g transform="translate(284 ${bodyY}) rotate(${yawAngle})">
        <ellipse class="car-shadow" cx="0" cy="68" rx="116" ry="26"></ellipse>
        <rect class="car-body" x="-100" y="-2" width="200" height="136" rx="58"></rect>
        <rect class="car-cabin" x="-50" y="18" width="100" height="66" rx="28"></rect>
        <g transform="rotate(${rollAngle} 0 66)">
          <rect class="wheel front-left" x="-104" y="18" width="24" height="46" rx="10"></rect>
          <rect class="wheel front-right" x="80" y="18" width="24" height="46" rx="10"></rect>
          <rect class="wheel rear-left" x="-104" y="74" width="24" height="46" rx="10"></rect>
          <rect class="wheel rear-right" x="80" y="74" width="24" height="46" rx="10"></rect>
        </g>
        <path class="car-direction" d="M0 -24 L16 0 L6 0 L6 22 L-6 22 L-6 0 L-16 0 Z"></path>
      </g>
      <g class="load-group">
        <text class="load-label" x="114" y="${noseY}">前轴载荷 ${Math.round(frontLoad)}</text>
        <text class="load-label" x="400" y="${tailY}">后轴载荷 ${Math.round(rearLoad)}</text>
        <text class="load-label" x="34" y="126">左侧 ${Math.round(leftLoad)}</text>
        <text class="load-label" x="476" y="126">右侧 ${Math.round(rightLoad)}</text>
      </g>
    </g>
  `;
}

function updateDashboard() {
  const result = evaluateSetup();
  const model = result.model;

  modelSelect.value = model.key;
  modelName.textContent = model.name;
  modelSummary.textContent = model.summary;
  modelTags.textContent = model.tags;

  scoreTargets.overall.textContent = result.overall;
  scoreTargets.bias.textContent = result.bias;
  scoreTargets.use.textContent = result.bestUse;
  scoreTargets.launch.textContent = `${result.launchSeconds} s`;
  scoreTargets.topSpeed.textContent = `${result.topSpeedKmh} km/h`;
  scoreTargets.cornerFeel.textContent = result.cornerFeel;
  scoreTargets.axleBalance.textContent = result.axleBalance;
  scoreTargets.title.textContent = result.title;
  scoreTargets.description.textContent = result.description;

  drawRadar(result.metrics);
  drawBars(result.metrics);
  drawCurve(result.curveSeries);
  drawAttitude(result.attitude, result.axleBalance);
}

buildModelPicker();
buildControls();
updateDashboard();
