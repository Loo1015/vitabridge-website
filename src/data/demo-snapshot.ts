export function buildDemoDataset(locale: 'zh' | 'en') {
  const isZh = locale === 'zh';
  const dates = [
    '2026-11-26',
    '2026-11-27',
    '2026-11-28',
    '2026-11-29',
    '2026-11-30',
    '2026-12-01',
    '2026-12-02',
    '2026-12-03',
    '2026-12-04',
    '2026-12-05',
    '2026-12-06',
    '2026-12-07',
    '2026-12-08',
    '2026-12-09',
  ];
  const stepsArr = [
    7840, 9120, 6430, 11250, 8650, 9410, 7290, 10380, 8920, 12140, 6842, 9760,
    10840, 9320,
  ];
  const rhrArr = [57, 56, 56, 55, 56, 55, 57, 55, 54, 54, 55, 54, 53, 54];
  const hrvArr = [54, 57, 56, 60, 58, 61, 55, 62, 63, 65, 61, 64, 67, 66];
  const spo2Arr = [
    97.8, 98.0, 97.6, 98.2, 97.9, 98.1, 97.5, 98.0, 98.3, 98.4, 98.0, 98.2,
    98.5, 98.3,
  ];
  const stressArr = [36, 34, 38, 31, 33, 32, 39, 31, 29, 28, 33, 30, 27, 29];
  const activeKcalArr = [
    410, 485, 320, 610, 440, 505, 360, 560, 470, 645, 355, 530, 590, 495,
  ];
  const sleepMinArr = [
    435, 452, 418, 476, 444, 460, 412, 468, 455, 482, 446, 462, 474, 465,
  ];
  const deepMinArr = [
    92, 101, 84, 112, 96, 104, 82, 108, 102, 116, 98, 105, 110, 106,
  ];
  const remMinArr = [
    98, 104, 92, 114, 101, 108, 90, 110, 106, 118, 103, 109, 112, 110,
  ];
  const weightArr = [
    72.6, 72.5, 72.4, 72.3, 72.2, 72.1, 72.2, 72.0, 71.9, 71.8, 71.9, 71.7,
    71.6, 71.5,
  ];
  const fatArr = [
    18.6, 18.5, 18.5, 18.4, 18.3, 18.3, 18.3, 18.2, 18.1, 18.0, 18.1, 17.9,
    17.8, 17.8,
  ];
  const workoutDays = new Set([
    '2026-11-27',
    '2026-11-29',
    '2026-12-01',
    '2026-12-03',
    '2026-12-05',
    '2026-12-07',
    '2026-12-08',
    '2026-12-09',
  ]);

  const overviewSeries = dates.map((d, idx) => ({
    period: d,
    steps_avg: stepsArr[idx],
    steps_total: stepsArr[idx],
    distance_m_total: Math.round(stepsArr[idx] * 0.76),
    active_kcal_avg: activeKcalArr[idx],
    total_kcal_avg: 1620 + activeKcalArr[idx],
    active_minutes_avg: Math.round(activeKcalArr[idx] / 8.2),
    resting_hr_avg: rhrArr[idx],
    hr_avg: rhrArr[idx] + 15.2,
    hr_min: rhrArr[idx] - 6,
    hr_max: workoutDays.has(d) ? 162 : 118,
    hrv_rmssd_ms_avg: hrvArr[idx],
    spo2_avg: spo2Arr[idx],
    stress_avg: stressArr[idx],
    sleep_minutes_avg: sleepMinArr[idx],
    nap_minutes_total: idx % 4 === 1 ? 24 : undefined,
    weight_kg_avg: weightArr[idx],
    body_fat_percent_avg: fatArr[idx],
    workout_count: workoutDays.has(d) ? 1 : 0,
    workout_minutes_total: workoutDays.has(d) ? 52 : 0,
  }));

  const sleepSessions = dates.map((d, idx) => {
    const total = sleepMinArr[idx];
    const deep = deepMinArr[idx];
    const rem = remMinArr[idx];
    const awake = 12 + (idx % 3) * 4;
    const light = total - deep - rem;
    return {
      record_key: `sleep:${d}`,
      local_date: d,
      start_time: `${d}T00:05:00+08:00`,
      end_time: `${d}T07:50:00+08:00`,
      is_nap: false,
      total_sleep_minutes: total,
      deep_minutes: deep,
      light_minutes: light,
      rem_minutes: rem,
      awake_minutes: awake,
      awake_count: 1 + (idx % 2),
      sleep_hr_avg: rhrArr[idx] - 1.5,
      sleep_hr_min: rhrArr[idx] - 6,
      score: Math.min(95, Math.round(72 + (deep / total) * 75)),
      data_origin: 'Honor Band 10',
      stages: [
        {
          stage: 'light',
          start: `${d}T00:05:00+08:00`,
          end: `${d}T00:35:00+08:00`,
          minutes: 30,
        },
        {
          stage: 'deep',
          start: `${d}T00:35:00+08:00`,
          end: `${d}T01:45:00+08:00`,
          minutes: Math.round(deep * 0.65),
        },
        {
          stage: 'light',
          start: `${d}T01:45:00+08:00`,
          end: `${d}T02:55:00+08:00`,
          minutes: Math.round(light * 0.38),
        },
        {
          stage: 'rem',
          start: `${d}T02:55:00+08:00`,
          end: `${d}T03:50:00+08:00`,
          minutes: Math.round(rem * 0.5),
        },
        {
          stage: 'awake',
          start: `${d}T03:50:00+08:00`,
          end: `${d}T04:02:00+08:00`,
          minutes: awake,
        },
        {
          stage: 'deep',
          start: `${d}T04:02:00+08:00`,
          end: `${d}T04:40:00+08:00`,
          minutes: Math.round(deep * 0.35),
        },
        {
          stage: 'light',
          start: `${d}T04:40:00+08:00`,
          end: `${d}T06:35:00+08:00`,
          minutes: Math.max(40, light - 30 - Math.round(light * 0.38)),
        },
        {
          stage: 'rem',
          start: `${d}T06:35:00+08:00`,
          end: `${d}T07:50:00+08:00`,
          minutes: Math.round(rem * 0.5),
        },
      ],
    };
  });

  const bodyMeasurements = dates.map((d, idx) => ({
    record_key: `body:${d}`,
    local_date: d,
    time: `${d}T07:55:00+08:00`,
    weight_kg: weightArr[idx],
    bmi: Number((weightArr[idx] / (1.78 * 1.78)).toFixed(1)),
    body_fat_percent: fatArr[idx],
    body_fat_trend_percent: Number((fatArr[idx] + 0.1).toFixed(1)),
    lean_body_mass_kg: Number(
      (weightArr[idx] * (1 - fatArr[idx] / 100)).toFixed(2)
    ),
    muscle_mass_kg: Number(
      (weightArr[idx] * (1 - fatArr[idx] / 100) * 0.94).toFixed(2)
    ),
    bmr_kcal: 1685,
    impedance_ohm: 496 - idx,
    was_stabilized: true,
    calibration_waist_cm: 79.5,
    source: 'scale_calibrated',
  }));

  const workoutsList = [
    {
      record_key: 'ex:run-2026-12-09',
      local_date: '2026-12-09',
      category: 'running',
      title: isZh ? '晨间 5 公里节奏跑' : 'Morning 5K Tempo Run',
      start_time: '2026-12-09T07:10:00+08:00',
      end_time: '2026-12-09T07:36:15+08:00',
      duration_minutes: 26.2,
      active_calories_kcal: 318,
      distance_meters: 5020,
      avg_pace_sec_per_km: 313,
      avg_heart_rate: 148,
      max_heart_rate: 166,
      data_origin: 'Honor Band 10',
      hr_zones_minutes: {
        z1_warmup: 2.2,
        z2_fat_burn: 6.5,
        z3_aerobic: 11.5,
        z4_threshold: 5.4,
        z5_max: 0.6,
      },
      km_splits: [
        { km: 1, pace_sec_per_km: 326, avg_hr: 136 },
        { km: 2, pace_sec_per_km: 315, avg_hr: 146 },
        { km: 3, pace_sec_per_km: 310, avg_hr: 151 },
        { km: 4, pace_sec_per_km: 308, avg_hr: 154 },
        { km: 5, pace_sec_per_km: 305, avg_hr: 158 },
      ],
    },
    {
      record_key: 'hc:opengym-push-1208',
      local_date: '2026-12-08',
      category: 'strength_training',
      title: isZh
        ? 'Open Gym · 推日力量（胸肩三头）'
        : 'Open Gym · Push Day Hypertrophy',
      start_time: '2026-12-08T18:20:00+08:00',
      end_time: '2026-12-08T19:18:00+08:00',
      duration_minutes: 58,
      active_calories_kcal: 386,
      avg_heart_rate: 119,
      max_heart_rate: 152,
      data_origin: 'Open Gym + Honor Band 10 HR',
      hr_zones_minutes: {
        z1_warmup: 14.0,
        z2_fat_burn: 26.0,
        z3_aerobic: 14.5,
        z4_threshold: 3.5,
        z5_max: 0.0,
      },
      strength_exercises: [
        {
          name: isZh ? '上斜哑铃卧推' : 'Incline Dumbbell Bench Press',
          sets: 4,
          summary: '30 kg × 10, 30 kg × 10, 30 kg × 9, 27.5 kg × 10',
        },
        {
          name: isZh ? '器械推胸' : 'Machine Chest Press',
          sets: 3,
          summary: '65 kg × 12, 65 kg × 11, 60 kg × 12',
        },
        {
          name: isZh ? '绳索侧平举' : 'Cable Lateral Raise',
          sets: 4,
          summary: '10 kg × 15 × 4',
        },
        {
          name: isZh ? '过顶绳索臂屈伸' : 'Overhead Cable Triceps Extension',
          sets: 3,
          summary: '22.5 kg × 13 × 3',
        },
      ],
    },
    {
      record_key: 'hc:opengym-pull-1207',
      local_date: '2026-12-07',
      category: 'strength_training',
      title: isZh
        ? 'Open Gym · 拉日力量（背与二头）'
        : 'Open Gym · Pull Day Strength',
      start_time: '2026-12-07T18:10:00+08:00',
      end_time: '2026-12-07T19:06:00+08:00',
      duration_minutes: 56,
      active_calories_kcal: 372,
      avg_heart_rate: 117,
      max_heart_rate: 149,
      data_origin: 'Open Gym + Honor Band 10 HR',
      hr_zones_minutes: {
        z1_warmup: 15.0,
        z2_fat_burn: 25.0,
        z3_aerobic: 13.0,
        z4_threshold: 3.0,
        z5_max: 0.0,
      },
      strength_exercises: [
        {
          name: isZh ? '负重引体向上' : 'Weighted Pull-Up',
          sets: 4,
          summary: '+10 kg × 8, +10 kg × 8, +10 kg × 7, BW × 10',
        },
        {
          name: isZh ? '胸部支撑划船' : 'Chest-Supported Row',
          sets: 4,
          summary: '70 kg × 10 × 4',
        },
        {
          name: isZh ? '面拉与弯举超级组' : 'Face Pull & Incline Curl',
          sets: 3,
          summary: '25 kg × 15 / 14 kg × 12 × 3',
        },
      ],
    },
    {
      record_key: 'ex:walk-2026-12-05',
      local_date: '2026-12-05',
      category: 'walking',
      title: isZh ? '晚间快走有氧' : 'Evening Brisk Walk',
      start_time: '2026-12-05T20:15:00+08:00',
      end_time: '2026-12-05T21:00:00+08:00',
      duration_minutes: 45,
      active_calories_kcal: 245,
      distance_meters: 4380,
      avg_heart_rate: 108,
      max_heart_rate: 122,
      data_origin: 'Honor Band 10',
      hr_zones_minutes: {
        z1_warmup: 18.0,
        z2_fat_burn: 25.0,
        z3_aerobic: 2.0,
        z4_threshold: 0.0,
        z5_max: 0.0,
      },
    },
  ];

  // Build 15-minute intraday points for 2026-12-09 across hr, steps, stress, spo2
  function buildIntraday(metric: 'hr' | 'steps' | 'stress' | 'spo2') {
    const points = [];
    for (let m = 0; m < 1440; m += 15) {
      const hh = String(Math.floor(m / 60)).padStart(2, '0');
      const mm = String(m % 60).padStart(2, '0');
      const hour = m / 60;
      if (metric === 'steps') {
        let s = 0;
        if (hour >= 7 && hour < 7.75) s = 1480;
        else if (hour >= 8 && hour < 9) s = 420;
        else if (hour >= 12 && hour < 13) s = 540;
        else if (hour >= 18 && hour < 19.5) s = 490;
        else if (hour >= 7 && hour < 22) s = 65 + ((m * 7) % 90);
        points.push({ t: `${hh}:${mm}`, minute_offset: m, sum: s, count: 15 });
      } else if (metric === 'hr') {
        let base = 53;
        if (hour < 6.8) base = 50 + Math.round(Math.sin(hour) * 3);
        else if (hour >= 7.1 && hour <= 7.65)
          base = 146 + (m % 30 === 0 ? 8 : -4);
        else if (hour > 7.65 && hour < 9) base = 78;
        else if (hour >= 9 && hour < 18) base = 66 + ((m / 15) % 5) * 2;
        else if (hour >= 18 && hour < 21) base = 72 + ((m / 15) % 4) * 2;
        else base = 58;
        points.push({
          t: `${hh}:${mm}`,
          minute_offset: m,
          avg: base,
          min: base - 4,
          max: base + 7,
          count: 15,
        });
      } else if (metric === 'stress') {
        const st =
          hour < 7
            ? 18
            : hour < 12
              ? 34 + ((m / 15) % 4) * 3
              : hour < 18
                ? 38 + ((m / 15) % 5) * 2
                : 24;
        points.push({
          t: `${hh}:${mm}`,
          minute_offset: m,
          avg: st,
          min: st - 3,
          max: st + 4,
          count: 15,
        });
      } else {
        const sp = Number((97.6 + ((m / 15) % 4) * 0.25).toFixed(1));
        points.push({
          t: `${hh}:${mm}`,
          minute_offset: m,
          avg: sp,
          min: 96.5,
          max: 99,
          count: 15,
        });
      }
    }
    const vals = points.map(p => ('sum' in p ? (p.sum ?? 0) : (p.avg ?? 0)));
    return {
      meta: {
        timezone: 'Asia/Shanghai',
        retention_days: 30,
        backfill_retention_days: 7,
        available_from: dates[0],
        available_to: dates[dates.length - 1],
        truncated: false,
      },
      date: '2026-12-09',
      metric,
      unit:
        metric === 'hr'
          ? 'bpm'
          : metric === 'steps'
            ? 'count'
            : metric === 'stress'
              ? 'score'
              : '%',
      resolution: '15m',
      interval_sec: 900,
      found: true,
      summary: {
        valid_count: points.length,
        min: Math.min(...vals),
        max: Math.max(...vals),
        avg: Number((vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1)),
        ...(metric === 'steps'
          ? { total: vals.reduce((a, b) => a + b, 0) }
          : {}),
      },
      points,
    };
  }

  const workoutSeriesByKey: Record<string, unknown> = {
    'ex:run-2026-12-09': {
      workout_record_key: 'ex:run-2026-12-09',
      local_date: '2026-12-09',
      found: true,
      downsampled: false,
      sample_interval_sec: 30,
      point_count: 52,
      channels: ['hr', 'pace_sec_per_km', 'cadence_spm'],
      t_sec: Array.from({ length: 52 }, (_, i) => i * 30),
      hr: Array.from({ length: 52 }, (_, i) =>
        Math.round(124 + Math.min(34, i * 0.9) + Math.sin(i * 0.5) * 4)
      ),
      pace_sec_per_km: Array.from({ length: 52 }, (_, i) =>
        Math.round(332 - Math.min(26, i * 0.55) + Math.cos(i * 0.4) * 3)
      ),
      cadence_spm: Array.from({ length: 52 }, (_, i) =>
        Math.round(170 + Math.min(8, i * 0.18))
      ),
    },
    'hc:opengym-push-1208': {
      workout_record_key: 'hc:opengym-push-1208',
      local_date: '2026-12-08',
      found: true,
      downsampled: false,
      sample_interval_sec: 60,
      point_count: 58,
      channels: ['hr'],
      t_sec: Array.from({ length: 58 }, (_, i) => i * 60),
      hr: Array.from({ length: 58 }, (_, i) =>
        Math.round(98 + (i % 4 === 1 || i % 4 === 2 ? 36 : 8) + Math.sin(i) * 5)
      ),
    },
  };

  const snapshot = {
    account: {
      account_id: 'vb_demo_preview',
      email_masked: 'd***o@vitabridge.org',
      auth_mode: 'email',
      auth_kind: 'demo',
      can_edit: true,
      timezone: 'Asia/Shanghai',
      encryption_enabled: true,
      retention_days: 30,
      backfill_retention_days: 7,
      active_record_count: 142,
      max_records_per_account: 50000,
      storage_bytes_used: 184320,
      max_storage_bytes_per_account: 20971520,
      available_from: dates[0],
      available_to: dates[dates.length - 1],
      active_token_count: 2,
    },
    state: {
      account_id: 'vb_demo_preview',
      auth_kind: 'demo',
      can_edit: true,
      title: isZh
        ? 'VitaBridge 个人健康与训练控制台'
        : 'VitaBridge Health & Training Console',
      default_days: 14,
      focus_metric: 'steps',
      intraday_metric: 'hr',
      intraday_resolution: '15m',
      visible_widgets: [
        'overview',
        'intraday',
        'sleep',
        'body',
        'workouts',
        'devices',
        'events',
      ],
      widget_order: [
        'overview',
        'intraday',
        'sleep',
        'body',
        'workouts',
        'devices',
        'events',
      ],
      targets: {
        daily_steps: 9000,
        sleep_minutes: 450,
        weight_kg: 71.0,
        body_fat_percent: 17.5,
        resting_hr_max: 56,
      },
      banner: {
        title: isZh
          ? '恢复状态稳步抬升 · 近 7 日体脂率平滑下降 0.4%'
          : 'Recovery trending up · Smoothed body fat down 0.4% over 7 days',
        body: isZh
          ? '此横幅与下方洞察卡片均可通过 PATCH /v1/dashboard/state 与 POST /v1/dashboard/pins 由你的个人 AI 助理自动更新。'
          : 'This banner and the pinned insight cards below can be updated programmatically by your AI assistant via PATCH /v1/dashboard/state and POST /v1/dashboard/pins.',
        tone: 'good',
        updated_by: 'Hermes Agent (vb_mcp_8f3a1c)',
      },
      pins: [
        {
          id: 'morning-brief',
          title: isZh
            ? '晨起恢复评估：HRV 66 ms · 适合完成今日节奏跑或推日训练'
            : 'Morning Recovery: HRV 66 ms · Cleared for Tempo or Push Day',
          body: isZh
            ? '昨晚主睡眠 7 小时 45 分（深睡 1 小时 46 分，REM 1 小时 50 分），静息心率 54 bpm 低于两周均值。'
            : '7h 45m main sleep last night (1h 46m deep, 1h 50m REM) with 54 bpm resting HR—2 bpm below your 14-day baseline.',
          tone: 'good',
          metric: 'hrv',
          value_label: '66 ms · RHR 54',
          source_label: 'Hermes Agent',
          created_at: '2026-12-09T07:58:00+08:00',
          expires_at: null,
        },
        {
          id: 'scale-trend',
          title: isZh
            ? '体成分周报：去脂体重维持 58.8 kg，热量缺口温和合理'
            : 'Body Composition Check: Lean mass steady at 58.8 kg',
          body: isZh
            ? '小米体脂秤 S400 结合 79.5 cm 腰围校准显示近 14 天体重 -1.1 kg，未出现明显肌肉流失信号。'
            : 'Calibrated Xiaomi S400 readings (79.5 cm waist anchor) show -1.1 kg over 14 days while preserving lean mass.',
          tone: 'accent',
          metric: 'body_fat',
          value_label: '71.5 kg · 17.8%',
          source_label: 'Claude Code MCP',
          created_at: '2026-12-09T08:02:00+08:00',
          expires_at: null,
        },
      ],
      updated_at: '2026-12-09T08:02:00+08:00',
    },
    overview: {
      meta: {
        timezone: 'Asia/Shanghai',
        retention_days: 30,
        backfill_retention_days: 7,
        available_from: dates[0],
        available_to: dates[dates.length - 1],
        requested_from: dates[0],
        requested_to: dates[dates.length - 1],
        granularity: 'day',
        truncated: false,
      },
      summary: {
        days_requested: 14,
        buckets_with_data: 14,
        avg_daily_steps: 9157,
        avg_resting_hr: 55.1,
        avg_hrv_rmssd_ms: 60.6,
        latest_hrv_rmssd_ms: 66.0,
        avg_spo2: 98.1,
        avg_stress: 32.1,
        avg_active_kcal: 484,
        avg_total_kcal: 2104,
        avg_sleep_minutes: 453,
        latest_weight_kg: 71.5,
        latest_body_fat_percent: 17.8,
        weight_delta_kg: -1.1,
        workout_count: 8,
        workout_minutes_total: 398,
      },
      series: overviewSeries,
    },
    sleep: {
      meta: {
        timezone: 'Asia/Shanghai',
        granularity: 'day',
        available_from: dates[0],
        available_to: dates[dates.length - 1],
      },
      summary: {
        main_sleep_nights: 14,
        avg_total_sleep_minutes: 453,
        avg_deep_minutes: 101,
        avg_rem_minutes: 105,
        nap_count: 3,
      },
      sessions: sleepSessions,
    },
    body_composition: {
      meta: {
        timezone: 'Asia/Shanghai',
        granularity: 'day',
        available_from: dates[0],
        available_to: dates[dates.length - 1],
      },
      summary: {
        measurement_count: 14,
        latest_weight_kg: 71.5,
        avg_weight_kg: 72.05,
        min_weight_kg: 71.5,
        max_weight_kg: 72.6,
        delta_weight_kg: -1.1,
        latest_body_fat_percent: 17.8,
        avg_body_fat_percent: 18.2,
        delta_body_fat_percent: -0.8,
        latest_lean_body_mass_kg: 58.77,
      },
      measurements: bodyMeasurements,
    },
    workouts: {
      meta: {
        timezone: 'Asia/Shanghai',
        granularity: 'day',
      },
      summary: {
        session_count: workoutsList.length,
        total_duration_minutes: 185.2,
        total_calories_kcal: 1321,
        total_distance_meters: 9400,
        by_category: { running: 1, strength_training: 2, walking: 1 },
      },
      workouts: workoutsList,
    },
    intraday: buildIntraday('hr'),
    devices: {
      meta: { timezone: 'Asia/Shanghai' },
      devices: [
        {
          device_key: 'hash_hb10_9c4e',
          name: 'Honor Band 10',
          type: 'band',
          battery_percent: 82,
          state: 'connected',
          updated_at: '2026-12-09T07:56:00Z',
        },
        {
          device_key: 'hash_s400_3a1f',
          name: 'Xiaomi Body Composition Scale S400',
          type: 'scale',
          battery_percent: null,
          state: 'passive_mibeacon_ready',
          updated_at: '2026-12-09T07:55:12Z',
        },
      ],
    },
    events: {
      meta: { timezone: 'Asia/Shanghai', cursor_expired: false },
      next_cursor: 48,
      has_more: false,
      events: [
        {
          id: 48,
          client_event_id: 'evt:scale:2026-12-09T07:55:00+08:00',
          event_type: 'scale_weighed',
          local_date: '2026-12-09',
          occurred_at: '2026-12-09T07:55:00+08:00',
          device: { name: 'Xiaomi Scale S400', type: 'scale' },
          payload: {
            weight_kg: 71.5,
            body_fat_percent: 17.8,
            was_stabilized: true,
          },
        },
        {
          id: 47,
          client_event_id: 'evt:wake:2026-12-09T07:51:00+08:00',
          event_type: 'morning_wakeup',
          local_date: '2026-12-09',
          occurred_at: '2026-12-09T07:51:00+08:00',
          device: { name: 'Honor Band 10', type: 'band' },
          payload: {
            total_sleep_minutes: 465,
            deep_minutes: 106,
            rem_minutes: 110,
          },
        },
        {
          id: 46,
          client_event_id: 'evt:sync:2026-12-09T07:38:00+08:00',
          event_type: 'device_synced',
          local_date: '2026-12-09',
          occurred_at: '2026-12-09T07:38:00+08:00',
          device: { name: 'Honor Band 10', type: 'band' },
          payload: { battery_percent: 82, records_synced: 6 },
        },
      ],
    },
  };

  return {
    snapshot,
    intradayByMetric: {
      hr: buildIntraday('hr'),
      steps: buildIntraday('steps'),
      stress: buildIntraday('stress'),
      spo2: buildIntraday('spo2'),
    },
    workoutSeriesByKey,
    demoTokens: [
      {
        id: 1,
        label: 'Hermes Agent (Dashboard Control)',
        token_prefix: 'vb_mcp_8f3a1c',
        created_at: '2026-12-01T09:00:00Z',
        last_used_at: '2026-12-09T07:58:00Z',
        can_write_dashboard: true,
      },
      {
        id: 2,
        label: 'Claude Code Desktop (Read-Only)',
        token_prefix: 'vb_mcp_4d9e2b',
        created_at: '2026-12-04T14:20:00Z',
        last_used_at: '2026-12-09T08:02:00Z',
        can_write_dashboard: false,
      },
    ],
  };
}
