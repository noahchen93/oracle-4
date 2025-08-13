// 赛程表组件
function initSchedule() {
  const scheduleContainer = document.getElementById('schedule-container');

  if (!scheduleContainer) {
    console.error('未找到赛程容器');
    return;
  }

  // 赛程数据 - Refined match details for professionalism and consistency with documentary
  const scheduleData = {
    groupStage: [
      { date: '2026-06-14', teams: '中国 vs 挪威 (北欧海盗)', result: '0-1', venue: '慕尼黑安联球场 (A组)', highlight: false, details: '世界杯首战，中国队在严密的防守下未能寻得破门良机，遗憾告负。球队展现出坚韧的防守，但进攻端略显生涩。' },
      { date: '2026-06-19', teams: '中国 vs 牙买加 (加勒比旋风)', result: '2-1', venue: '汉堡人民公园球场 (A组)', highlight: true, details: '关键小组赛！李明与张华各入一球，中国队力克对手，取得世界杯决赛圈历史性首胜，保留出线希望。'},
      { date: '2026-06-24', teams: '中国 vs 哥伦比亚 (南美魔术师)', result: '1-1', venue: '柏林奥林匹克体育场 (A组)', highlight: true, details: '生死之战！中场核心杨帆拼抢中受伤离场，替补登场的侯宇辰远射扳平比分，中国队顽强逼平对手，以小组第二名惊险晋级淘汰赛。'}
    ],
    knockoutStage: [
      { date: '2026-06-30', teams: '中国 vs 德国 (日耳曼战车)', result: '1-1 (点球 5-4)', venue: '多特蒙德伊杜纳信号公园球场', highlight: true, stage: '1/8决赛', details: '史诗级对决！王磊头球为中国队首开纪录，德国队随后扳平。加时赛双方均无建树，点球大战中门将林涛神勇扑出两粒点球，中国队爆冷晋级！' },
      { date: '2026-07-05', teams: '中国 vs 克罗地亚 (巴尔干雄鹰)', result: '1-0', venue: '盖尔森基兴费尔廷斯竞技场', highlight: true, stage: '1/4决赛', details: '经典的防守反击！秦昊抓住机会单刀破门，打入全场唯一进球。中国队后防线众志成城，力保球门不失，历史性闯入四强。' },
      { date: '2026-07-10', teams: '中国 vs 法国 (高卢雄鸡)', result: '2-1', venue: '斯图加特梅赛德斯-奔驰竞技场', highlight: true, stage: '半决赛', details: '不可思议的逆转！法国队先入一球，李明世界波扳平比分。伤停补时阶段，侯宇辰禁区内冷静施射完成绝杀，中国队淘汰卫冕冠军，挺进决赛！' },
      { date: '2026-07-15', teams: '中国 vs 阿根廷 (潘帕斯雄鹰)', result: '2-0', venue: '法兰克福德意志银行公园球场', highlight: true, stage: '决赛', details: '梦想照进现实！李明上半场单刀破门，下半场再入一球梅开二度，中国队凭借完美的战术执行和钢铁般的意志，2-0力克阿根廷，首夺世界杯冠军！'}
    ]
  };

   // formatDate function is now globally available in script.js

  // 创建小组赛阶段
  const groupStageHTML = `
    <div class="schedule-stage mb-10">
      <h3 class="stage-title text-2xl mb-4">小组赛 (A组)</h3>
      ${scheduleData.groupStage.map(match => `
        <div class="match-card ${match.highlight ? 'border-l-4 border-gold' : 'border-l-4 border-gray-300'}">
          <div class="match-teams">
            <div class="font-bold text-lg">${match.teams}</div>
            <div class="text-sm text-gray-500">${formatDate(match.date)} · ${match.venue}</div>
             <div class="text-sm text-gray-700 mt-2 leading-relaxed">${match.details}</div>
          </div>
          <div class="match-result ${match.highlight ? 'bg-gold/20 text-china-red font-bold' : 'bg-gray-200 text-dark-black'}">${match.result}</div>
        </div>
      `).join('')}
    </div>
  `;

  // 创建淘汰赛阶段
  const knockoutStageHTML = `
    <div class="schedule-stage">
      <h3 class="stage-title text-2xl mb-4">淘汰赛阶段</h3>
      ${scheduleData.knockoutStage.map(match => `
        <div class="match-card ${match.highlight ? 'border-l-4 border-gold' : 'border-l-4 border-gray-300'}">
          <div class="match-teams">
            <div class="font-bold text-lg">${match.teams}</div>
            <div class="text-sm text-gray-500">
              <span class="text-china-red font-medium">${match.stage}</span> · ${formatDate(match.date)} · ${match.venue}
            </div>
              <div class="text-sm text-gray-700 mt-2 leading-relaxed">${match.details}</div>
          </div>
          <div class="match-result ${match.highlight ? 'bg-gold/20 text-china-red font-bold' : 'bg-gray-200 text-dark-black'}">${match.result}</div>
        </div>
      `).join('')}
    </div>
  `;

  // 组合HTML并设置到容器
  scheduleContainer.innerHTML = groupStageHTML + knockoutStageHTML;
}
