// Global helper function for date formatting
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    try {
        return new Date(dateString).toLocaleDateString('zh-CN', options);
    } catch (e) {
        console.warn("Invalid date string for formatDate:", dateString);
        return "日期无效";
    }
}

// --- Data Loading ---
async function loadTeamData() {
    try {
        const response = await fetch('data/teamData.json');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const teamData = await response.json();
        return teamData;
    } catch (error) {
        console.error('Error loading team data:', error);
        return null;
    }
}

// --- Page Rendering Functions ---

function renderDocumentaryPage(markdownContent) {
    const mainContentArea = document.getElementById('main-content');
    if (mainContentArea && window.marked) {
        const htmlContent = marked.parse(markdownContent);
        mainContentArea.innerHTML = `
            <section class="documentary-section py-12 bg-ivory-white text-dark-black relative">
                <div class="container mx-auto px-4 max-w-4xl relative z-10">
                    <div class="prose mx-auto" id="documentary-content-container">
                        ${htmlContent}
                    </div>
                </div>
                <div class="absolute top-0 left-0 w-full h-full opacity-5 bg-pattern"></div>
            </section>
        `;
        const proseContainer = document.getElementById('documentary-content-container');
        if(proseContainer) {
            proseContainer.classList.add('prose-lg', 'prose-headings:text-bronze-green', 'prose-p:text-dark-black', 'prose-strong:text-china-red', 'mx-auto');
            proseContainer.style.color = '#1C1C1C'; 
            const headings = proseContainer.querySelectorAll('h1, h2, h3, h4, h5, h6'); // Target all heading levels
            headings.forEach(heading => {
                heading.classList.add('section-title-shang-prose');
                if (heading.tagName === 'H1' || heading.tagName === 'H2') { // Main chapter titles
                    heading.classList.add('text-3xl', 'md:text-4xl', 'mb-8', 'mt-10');
                } else if (heading.tagName === 'H3') { // Sub-section titles
                     heading.classList.add('text-2xl', 'md:text-3xl', 'mb-6', 'mt-8');
                }
            });
            // Ensure links inside prose are styled correctly
            const links = proseContainer.querySelectorAll('a');
            links.forEach(link => {
                link.classList.add('text-china-red', 'hover:underline');
            });
        }
    } else {
        console.error('Main content area or Marked.js not found for rendering documentary page.');
        if(mainContentArea) mainContentArea.innerHTML = "<p class='text-center text-red-500'>无法加载纪录片内容。</p>";
    }
}

function renderMerchandisePage(items) {
     const mainContentArea = document.getElementById('main-content');
     if (mainContentArea) {
         const itemsHtml = items.map(item => `
             <div id="${item.id}" class="product-card bg-white rounded-xl shadow-xl overflow-hidden border-2 border-bronze transform transition duration-300 hover:shadow-2xl hover:-translate-y-1 flex flex-col">
                 <div class="h-72 bg-gray-200 flex items-center justify-center text-gray-500 overflow-hidden relative">
                     <img src="${item.imageUrl || 'images/merchandise/placeholder_default.png'}" alt="${item.name}" class="w-full h-full object-cover">
                     <div class="absolute top-2 right-2 bg-gold/80 text-dark-bronze text-xs font-semibold px-2 py-1 rounded shadow">
                         ${item.category}
                     </div>
                 </div>
                 <div class="p-6 flex flex-col flex-grow">
                     <h3 class="text-xl md:text-2xl font-bold mb-3 text-dark-bronze product-title-shang">${item.name}</h3>
                     <p class="text-gray-700 mb-4 text-sm flex-grow leading-relaxed">${item.description}</p>
                      ${item.details ? `<p class="text-gray-600 text-xs italic mb-4">${item.details.replace(/\|/g, '<br>')}</p>` : ''}
                     <div class="mt-auto flex items-center justify-between">
                         <span class="text-china-red font-bold text-2xl price">${item.price}</span>
                         <button class="bg-gold text-dark-black px-5 py-2.5 rounded-lg font-semibold hover:bg-yellow-400 transition duration-300 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed text-sm" disabled>
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 inline-block mr-1.5" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                            </svg>
                            加入购物车 (开发中)
                         </button>
                     </div>
                 </div>
             </div>
         `).join('');

         mainContentArea.innerHTML = `
             <section class="merchandise-section py-12 bg-ivory-white/50 relative">
                 <div class="container mx-auto px-4 max-w-7xl relative z-10">
                     <h2 class="text-4xl md:text-5xl font-bold mb-12 text-bronze-green text-center section-title-shang">冠军纪念品官方专区</h2>
                     <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                         ${itemsHtml}
                     </div>
                 </div>
                  <div class="absolute inset-0 w-full h-full opacity-10 bg-pattern z-0"></div>
             </section>
         `;
     } else {
         console.error('Main content area not found for rendering merchandise page.');
     }
}

async function renderTeamRosterPage() {
    const mainContentArea = document.getElementById('main-content');
    if (!mainContentArea) {
         console.error('Main content area not found for rendering team roster page.');
         return;
    }

    const teamData = await loadTeamData();
    if (!teamData || !teamData.players || !teamData.coach) {
        mainContentArea.innerHTML = '<p class="text-center text-china-red text-xl mt-8 p-4">未能成功加载球队阵容数据，请稍后重试或联系管理员。</p>';
        console.error('Failed to load or find player/coach data.');
         return;
    }

    // Coach Card
    const coach = teamData.coach;
    const coachHtml = `
        <div id="coach-card-details" class="coach-card bg-white rounded-xl shadow-xl p-6 md:p-8 mb-12 border-2 border-gold max-w-5xl mx-auto">
             <h3 class="text-3xl font-bold mb-8 text-dark-bronze text-center section-title-shang">功勋主教练：${coach.name}</h3>
              <div class="flex flex-col md:flex-row items-center md:items-start gap-6">
                  <div class="md:w-1/3 lg:w-1/4 flex justify-center md:justify-start">
                        <div class="w-48 h-48 md:w-56 md:h-56 rounded-full bg-gray-300 flex items-center justify-center text-gray-500 text-sm italic overflow-hidden border-4 border-gold shadow-lg">
                             <img src="images/coach/alexander_novak.png" alt="主教练 ${coach.name}" class="w-full h-full object-cover">
                        </div>
                   </div>
                   <div class="md:w-2/3 lg:w-3/4 text-center md:text-left">
                        <p class="text-gray-700 mb-2"><strong>国籍:</strong> ${coach.nationality} | <strong>年龄:</strong> ${coach.age}</p>
                        <blockquote class="text-gray-600 italic my-4 border-l-4 border-bronze pl-4 py-2 bg-bronze/5">"${coach.background.split('.')[0]}."</blockquote>
                        
                        <h4 class="text-lg font-semibold mt-4 mb-2 text-bronze-green">执教理念:</h4>
                        <p class="text-gray-700 mb-4 leading-relaxed text-sm">${coach.philosophy}</p>
                        
                        <h4 class="text-lg font-semibold mt-4 mb-2 text-bronze-green">执教风格与对中国队的影响:</h4>
                        <p class="text-gray-700 mb-4 leading-relaxed text-sm">${coach.style} ${coach.impact_on_china}</p>
                        
                        ${coach.achievements_pre_china && coach.achievements_pre_china.length > 0 ?
                             `<h4 class="text-lg font-semibold mt-4 mb-2 text-bronze-green">主要成就 (执教中国队前):</h4>
                              <ul class="list-disc list-inside text-gray-700 text-sm space-y-1">
                                  ${coach.achievements_pre_china.map(ach => `<li>${ach}</li>`).join('')}
                              </ul>`
                             : ''}
                        
                        <h4 class="text-lg font-semibold mt-4 mb-2 text-bronze-green">世界杯战术演变:</h4>
                        <p class="text-gray-700 leading-relaxed text-sm">${coach.tactical_evolution_worldcup || "详细战术演变待补充。"}</p>
                   </div>
              </div>
        </div>
    `;

    // Player Cards
    const playersHtml = teamData.players.map(player => `
        <div class="player-card bg-white rounded-xl shadow-xl overflow-hidden border-2 border-bronze transform transition duration-300 hover:shadow-2xl hover:-translate-y-1 flex flex-col">
            <div class="w-full h-56 md:h-64 bg-gray-200 flex items-center justify-center text-gray-500 overflow-hidden relative">
                <img src="${player.avatar_url || 'images/avatars/avatar_default.png'}" alt="${player.name}" class="w-full h-full object-cover object-center">
                <span class="absolute bottom-2 right-2 bg-dark-black/75 text-gold text-2xl md:text-3xl font-bold px-3 py-1 rounded-md shadow-md">${player.number}</span>
                <span class="absolute top-2 left-2 bg-china-red/80 text-white text-xs font-semibold px-2 py-1 rounded shadow-md">${player.position}</span>
            </div>
            <div class="p-5 md:p-6 flex flex-col flex-grow">
                <h3 class="text-xl md:text-2xl font-bold mb-2 text-dark-bronze">${player.name}</h3>
                <p class="text-gray-600 text-xs mb-1"><strong>俱乐部:</strong> ${player.club}</p>
                <p class="text-gray-600 text-xs mb-3"><strong>年龄:</strong> ${player.age} | <strong>身高:</strong> ${player.height} | <strong>体重:</strong> ${player.weight}</p>
                
                <p class="text-gray-700 mb-3 text-sm leading-relaxed"><strong>角色与风格:</strong> ${player.role || '待补充'}。${player.style || '技术特点待补充。'}</p>

                <div class="mt-auto">
                    <h4 class="text-md font-semibold mb-1 text-bronze-green">世界杯核心数据:</h4>
                    <ul class="list-disc list-inside text-gray-700 text-xs space-y-0.5">
                        <li>出场: ${player.worldcup_stats.appearances || 0}</li>
                        ${player.position !== '门将' ? `<li>进球: ${player.worldcup_stats.goals !== undefined ? player.worldcup_stats.goals : 0}</li><li>助攻: ${player.worldcup_stats.assists !== undefined ? player.worldcup_stats.assists : 0}</li>` : ''}
                        ${player.position === '门将' ? `<li>失球: ${player.worldcup_stats.goals_conceded !== undefined ? player.worldcup_stats.goals_conceded : 0}</li><li>零封: ${player.worldcup_stats.clean_sheets || 0}</li><li>扑救: ${player.worldcup_stats.saves || 0}</li>` : ''}
                        ${player.worldcup_stats.key_passes ? `<li>关键传球: ${player.worldcup_stats.key_passes}</li>` : ''}
                    </ul>
                    <button onclick="alert('球员详细数据与背景故事页面正在建设中，敬请期待！')" class="inline-block mt-3 text-xs text-china-red font-semibold hover:underline">更多数据与故事 (开发中) &rarr;</button>
                </div>
            </div>
        </div>
     `).join('');

    mainContentArea.innerHTML = `
        <section class="team-roster-section py-12 bg-ivory-white/50 relative overflow-hidden">
            <div class="container mx-auto px-4 relative z-10">
                 <h2 class="text-4xl md:text-5xl font-bold mb-12 text-china-red text-center section-title-shang">中国国家队 - 2026世界杯冠军阵容</h2>
                 ${coachHtml}
                 <h3 class="text-3xl font-bold my-10 text-dark-bronze text-center section-title-shang">英雄球员</h3>
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    ${playersHtml}
                </div>
            </div>
             <div class="absolute inset-0 w-full h-full opacity-10 bg-soccer-pattern z-0"></div>
        </section>
    `;
}

function renderHighlightsPage() {
     const mainContentArea = document.getElementById('main-content');
     if (!mainContentArea) {
         console.error('Main content area not found for rendering highlights page.');
         return;
    }

    const highlightsData = [
        { id: 'liming_final_goal2', match: '决赛 vs 阿根廷', title: '李明梅开二度，锁定胜局！', description: '世界杯决赛第75分钟，李明接到秦昊的精准倒三角传中，禁区内冷静施射，皮球应声入网！中国队2-0领先，金靴得主梅开二度，为中国队锁定世界杯冠军！', video_url: '#', thumbnail_url: 'images/highlights/highlight_li_ming_final_goal2.jpg' },
        { id: 'houyuchen_goal', match: '半决赛 vs 法国', title: '侯宇辰补时绝杀法国！', description: '半决赛读秒阶段，侯宇辰接到张华穿越数人的精妙长传，冷静晃开防守球员，低射破门，2-1绝杀卫冕冠军法国队，中国队挺进决赛！', video_url: '#', thumbnail_url: 'images/highlights/highlight_hou_yuchen_france.jpg' },
        { id: 'lintao_saves', match: '1/8决赛 vs 德国', title: '林涛点球大战神级两连扑！', description: '对阵强大的德国队，比赛拖入残酷的点球大战。门神林涛如有神助，连续两次扑出对方点球，力挽狂澜，将中国队送入八强！', video_url: '#', thumbnail_url: 'images/highlights/highlight_lin_tao_germany_pk.jpg' },
        { id: 'qinhao_solo', match: '1/4决赛 vs 克罗地亚', title: '秦昊单骑闯关制胜！', description: '1/4决赛，面对以铁血防守著称的克罗地亚，秦昊利用其闪电般的速度抓住对手失误，后场带球长驱直入，单刀面对门将冷静推射远角得手，奉献金子般的制胜球！', video_url: '#', thumbnail_url: 'images/highlights/highlight_qin_hao_croatia.jpg' },
        { id: 'wanglei_header', match: '1/8决赛 vs 德国', title: '王磊泰山压顶头球破僵！', description: '1/8决赛僵持阶段，中国队获得角球机会。经验丰富的中后卫王磊禁区内力压对方高大后卫，精准甩头攻门，皮球应声入网，为国足首开纪录！', video_url: '#', thumbnail_url: 'images/highlights/highlight_wang_lei_germany.jpg' },
        { id: 'zhanghua_assist_final', match: '决赛 vs 阿根廷', title: '张华手术刀直塞助攻李明首球！', description: '决赛第35分钟，队长张华在中场展现大师级视野，一脚穿透阿根廷整条防线的精准直塞找到了前插的李明，后者单刀破门，吹响胜利号角！', video_url: '#', thumbnail_url: 'images/highlights/highlight_zhang_hua_assist.jpg' }
    ];

     const highlightsHtml = highlightsData.map(highlight => `
         <div id="${highlight.id}" class="highlight-card bg-white rounded-xl shadow-lg overflow-hidden border border-bronze transform transition duration-300 hover:shadow-xl hover:-translate-y-1">
            <div class="video-container relative h-56 md:h-64 bg-gray-800 flex items-center justify-center overflow-hidden">
                 <img src="${highlight.thumbnail_url || 'images/highlights/placeholder_default_wide.jpg'}" alt="${highlight.title}" class="w-full h-full object-cover">
                 <button onclick="alert('视频播放功能正在开发中，敬请期待 ${highlight.title} 的精彩片段！')" class="absolute inset-0 flex items-center justify-center bg-dark-black/50 hover:bg-dark-black/70 transition duration-300 cursor-pointer focus:outline-none" aria-label="播放 ${highlight.title}">
                     <svg class="h-12 w-12 md:h-16 md:w-16 text-gold" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                 </button>
            </div>
             <div class="p-5 md:p-6">
                <h3 class="text-lg md:text-xl font-bold mb-2 text-bronze-green">${highlight.title}</h3>
                <p class="text-gray-500 text-xs mb-2"><strong>比赛:</strong> ${highlight.match}</p>
                <p class="text-gray-700 mb-3 leading-relaxed text-sm">${highlight.description}</p>
                 <button onclick="alert('视频播放功能正在开发中，敬请期待 ${highlight.title} 的精彩片段！')" class="inline-block mt-2 text-xs text-china-red font-semibold hover:underline focus:outline-none">
                    观看完整片段 (开发中) &rarr;
                </button>
            </div>
        </div>
     `).join('');

     mainContentArea.innerHTML = `
         <section class="highlights-section py-12 bg-ivory-white/50 relative overflow-hidden">
             <div class="container mx-auto px-4 relative z-10">
                <h2 class="text-4xl md:text-5xl font-bold mb-12 text-gold text-center section-title-shang" style="color: #FFD700;">世界杯高光时刻回顾</h2>
                 <div class="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                     ${highlightsHtml}
                 </div>
                 <p class="text-center text-gray-600 mt-12 italic">更多精彩集锦、球员个人特写、以及球迷庆祝视频正在整理制作中，敬请期待！</p>
             </div>
             <div class="absolute inset-0 w-full h-full opacity-10 bg-soccer-pattern z-0"></div>
        </section>
    `;
}

 function renderFanVoicePage() {
      const mainContentArea = document.getElementById('main-content');
      if (!mainContentArea) {
          console.error('Main content area not found for rendering fan voice page.');
          return;
     }
     // Most content is static in fan_voice.html. This function sets up interactions.
      const memoryForm = mainContentArea.querySelector('#memory-form');
      if (memoryForm) {
          memoryForm.addEventListener('submit', (event) => {
              event.preventDefault();
              const memoryName = mainContentArea.querySelector('#memory-name').value;
              const memoryText = mainContentArea.querySelector('#memory-text').value;
              // const memoryImage = mainContentArea.querySelector('#memory-image').files[0];
              alert(`感谢 ${memoryName || '球迷朋友'} 的分享！\n您的世界杯记忆：“${memoryText.substring(0,50)}...”\n分享功能正在开发中，您的内容已被模拟记录。`);
              memoryForm.reset();
          });
      }

      const voteButton = mainContentArea.querySelector('#voting button');
      if (voteButton) {
          voteButton.addEventListener('click', () => {
              alert("最佳进球投票功能正在紧张开发中，请您耐心等待，感谢您的关注！");
          });
      }
 }

 function renderMatchDataPage() {
     const mainContentArea = document.getElementById('main-content');
      if (!mainContentArea) {
          console.error('Main content area not found for rendering match data page.');
          return;
     }
     // Content is mostly static in match_data.html. This could be expanded to load/render charts.
     console.log('Match Data Page rendered. Dynamic charts/tables can be added here.');
     // Example: Could fetch detailed stats and populate tables or initialize charts.
     // For now, the static placeholders in match_data.html are sufficient for this iteration.
 }

// --- Scroll Animations ---
function setupScrollAnimations() {
    const elements = document.querySelectorAll('.animate-on-scroll');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            } else {
                // Optionally remove 'is-visible' if you want animation to re-trigger on scroll up
                // entry.target.classList.remove('is-visible');
            }
        });
    }, { threshold: 0.1 });

    elements.forEach(element => {
        observer.observe(element);
    });
}

// --- Initialization ---
document.addEventListener('DOMContentLoaded', async () => {
  // Initialize common components first
  if (typeof initHeader === 'function') initHeader();
  if (typeof initNavigation === 'function') initNavigation();
  if (typeof initFooter === 'function') initFooter();

  const currentPath = window.location.pathname.split('/').pop() || 'index.html';

  switch (currentPath) {
    case 'index.html':
      if (typeof initBanner === 'function') initBanner();
      if (typeof initTeamStats === 'function') initTeamStats();
      if (typeof initSchedule === 'function') initSchedule();
      break;
    case 'documentary.html':
      const documentaryRawContentElement = document.getElementById('documentary-content-raw');
      if (documentaryRawContentElement) {
          const rawMarkdownContent = documentaryRawContentElement.textContent;
          renderDocumentaryPage(rawMarkdownContent);
      } else {
           console.error('Documentary raw content element not found.');
           const mainContent = document.getElementById('main-content');
           if(mainContent) mainContent.innerHTML = "<p class='text-center text-red-500 p-4'>纪录片内容源文件丢失，无法加载。</p>";
      }
      break;
    case 'merchandise.html':
      const merchandiseRawDataElement = document.getElementById('merchandise-data-raw');
      if (merchandiseRawDataElement) {
          try {
               const rawJsonData = JSON.parse(merchandiseRawDataElement.textContent);
               if (rawJsonData && rawJsonData.items) {
                  renderMerchandisePage(rawJsonData.items);
               } else {
                  console.error('Merchandise data is missing "items" array.');
                   const mainContent = document.getElementById('main-content');
                   if(mainContent) mainContent.innerHTML = "<p class='text-center text-red-500 p-4'>商品数据格式错误，无法加载。</p>";
               }
          } catch (error) {
               console.error('Error parsing merchandise data:', error);
               const mainContent = document.getElementById('main-content');
               if(mainContent) mainContent.innerHTML = "<p class='text-center text-red-500 p-4'>商品数据解析失败，无法加载。</p>";
          }
      } else {
           console.error('Merchandise raw data element not found.');
           const mainContent = document.getElementById('main-content');
           if(mainContent) mainContent.innerHTML = "<p class='text-center text-red-500 p-4'>商品数据源文件丢失，无法加载。</p>";
      }
      break;
     case 'team_roster.html':
         await renderTeamRosterPage();
         break;
     case 'highlights.html':
         renderHighlightsPage();
         break;
      case 'fan_voice.html':
          renderFanVoicePage();
          break;
      case 'match_data.html':
          renderMatchDataPage();
          break;
    default:
      console.warn('No specific initialization for page:', currentPath);
      break;
  }
  // Setup scroll animations on all pages that might use them
  setupScrollAnimations();
});
