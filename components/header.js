// 页眉组件
function initHeader() {
  const headerContainer = document.getElementById('header-container');

  if (!headerContainer) {
    console.error('未找到页眉容器');
    return;
  }

  const headerContent = `
    <div class="container mx-auto flex items-center justify-between px-4 py-3">
      <a href="index.html" class="flex items-center" aria-label="逐梦冠军首页">
        <img src="images/logo.svg" alt="逐梦冠军 专业体育网站 Logo" class="h-12 w-auto">
        <div class="ml-3 text-gold">
          <h1 class="text-xl font-bold">逐梦冠军</h1>
          <p class="text-xs text-white/80">中国足球世界之巅</p>
        </div>
      </a>
      <nav id="main-nav" class="hidden md:block"></nav>
      <button id="mobile-menu-button" class="md:hidden text-white focus:outline-none" aria-label="打开导航菜单">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
    </div>
    <div id="mobile-menu" class="hidden md:hidden bg-dark-black border-t border-gray-700">
      <nav id="mobile-nav" class="container mx-auto px-4 py-3"></nav>
    </div>
  `;

  headerContainer.innerHTML = headerContent;

  // 移动端菜单切换
  const menuButton = document.getElementById('mobile-menu-button');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuButton && mobileMenu) {
    menuButton.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      // ARIA attribute for expanded state
      const isExpanded = !mobileMenu.classList.contains('hidden');
      menuButton.setAttribute('aria-expanded', isExpanded.toString());
      menuButton.setAttribute('aria-label', isExpanded ? '关闭导航菜单' : '打开导航菜单');
    });
  }
}
