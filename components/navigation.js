// 导航组件
function initNavigation() {
  const mainNav = document.getElementById('main-nav');
  const mobileNav = document.getElementById('mobile-nav');

  if (!mainNav || !mobileNav) {
    console.error('未找到导航容器');
    return;
  }

   // 导航菜单项配置 - Updated URLs
  const navItems = [
    { text: '首页', url: 'index.html', active: false },
    { text: '球队阵容', url: 'team_roster.html', active: false },
    { text: '夺冠之路', url: 'documentary.html', active: false }, // Renamed for brevity and clarity
    { text: '精彩回顾', url: 'highlights.html', active: false },
    { text: '球迷之声', url: 'fan_voice.html', active: false },
    { text: '赛事数据', url: 'match_data.html', active: false },
    { text: '冠军纪念', url: 'merchandise.html', active: false } // Added Merchandise to nav
  ];

   // Determine active page based on current URL
  const currentPath = window.location.pathname.split('/').pop();
  navItems.forEach(item => {
      if (item.url === currentPath || (currentPath === '' && item.url === 'index.html')) {
          item.active = true;
      }
  });


  // 生成桌面导航
  const desktopNavItems = navItems.map(item => {
    const activeClass = item.active ? 'text-gold border-b-2 border-gold font-semibold' : 'text-white hover:text-gold border-b-2 border-transparent hover:border-gold';
    return `<a href="${item.url}" class="${activeClass} px-3 py-5 mx-1 inline-block transition duration-300 text-sm">${item.text}</a>`;
  }).join('');

  mainNav.innerHTML = desktopNavItems;

  // 生成移动导航
  const mobileNavItems = navItems.map(item => {
    const activeClass = item.active ? 'text-gold font-bold bg-white/10' : 'text-white hover:text-gold hover:bg-white/5';
    return `<a href="${item.url}" class="${activeClass} block py-3 px-2 rounded-md transition duration-300 text-sm">${item.text}</a>`;
  }).join('');

  mobileNav.innerHTML = `<div class="space-y-1">${mobileNavItems}</div>`;
}
