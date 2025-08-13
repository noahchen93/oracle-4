// 横幅组件
function initBanner() {
  const bannerContainer = document.getElementById('banner-container');

  if (!bannerContainer) {
    console.error('未找到横幅容器');
    return;
  }

  const bannerContent = `
    <div class="relative w-full h-full">
      <!-- 背景图层 -->
      <div class="absolute inset-0 bg-gradient-to-r from-bronze-green/80 to-china-red/80 z-10"></div>
      <div class="absolute inset-0 z-0">
         <img src="images/banner/champions_celebration_epic.jpg" alt="中国队夺冠庆祝史诗级场景" class="w-full h-full object-cover">
      </div>

      <!-- 前景内容 -->
      <div class="banner-content z-20">
        <h1 class="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">
          中国足球创造历史
          <span class="block text-gold mt-2">勇夺世界杯冠军</span>
        </h1>
        <p class="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
          见证中国国家男子足球队在2026年世界杯赛场上书写的传奇故事，感受举国沸腾的荣耀时刻与永不磨灭的冠军精神。
        </p>
        <div class="flex flex-wrap justify-center gap-4">
          <a href="documentary.html" class="px-8 py-3 bg-gold text-dark-black rounded-full font-bold hover:bg-yellow-400 transition duration-300 shadow-lg">
            完整夺冠之路
          </a>
          <a href="team_roster.html" class="px-8 py-3 bg-transparent border-2 border-white text-white rounded-full font-bold hover:bg-white/10 transition duration-300">
            冠军阵容
          </a>
        </div>
      </div>

      <!-- 下滚指示器 -->
      <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>

      <!-- 装饰元素：中国传统纹样 -->
      <div class="absolute top-0 left-0 w-full opacity-40 z-20" style="height: 100px; pointer-events: none;">
          <svg width="100%" height="100" viewBox="0 0 100 10" preserveAspectRatio="none">
          <pattern id="shangPatternTopBanner" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M0 5 L 2.5 2.5 L 5 5 L 2.5 7.5 Z M 5 5 L 7.5 2.5 L 10 5 L 7.5 7.5 L 5 5 Z" fill="#A67B5B"/>
            <path d="M 0 0 H 10 V 10 H 0 L 0 0 Z" fill="none" stroke="#2C5545" stroke-width="0.5"/>
          </pattern>
             <rect width="100%" height="100" fill="url(#shangPatternTopBanner)" transform="translate(0, -45)"/>
        </svg>
      </div>
       <div class="absolute bottom-0 left-0 w-full opacity-40 z-20" style="height: 100px; pointer-events: none;">
          <svg width="100%" height="100" viewBox="0 0 100 10" preserveAspectRatio="none">
          <pattern id="shangPatternBottomBanner" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M0 5 L 2.5 2.5 L 5 5 L 2.5 7.5 Z M 5 5 L 7.5 2.5 L 10 5 L 7.5 7.5 L 5 5 Z" fill="#A67B5B"/>
            <path d="M 0 0 H 10 V 10 H 0 L 0 0 Z" fill="none" stroke="#2C5545" stroke-width="0.5"/>
          </pattern>
             <rect width="100%" height="100" fill="url(#shangPatternBottomBanner)" transform="translate(0, -45)"/>
        </svg>
      </div>
    </div>
  `;

  bannerContainer.innerHTML = bannerContent;
}

// formatDate function is now in script.js to be globally available
