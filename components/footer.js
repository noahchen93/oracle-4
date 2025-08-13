// 页脚组件
function initFooter() {
  const footerContainer = document.getElementById('footer-container');

  if (!footerContainer) {
    console.error('未找到页脚容器');
    return;
  }

  const currentYear = new Date().getFullYear();

  const footerContent = `
    <div class="container mx-auto px-4">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <h3 class="text-lg font-bold mb-4 text-gold">逐梦冠军</h3>
          <p class="text-gray-400 text-sm">中国足球世界之巅——记录中国国家男子足球队首次夺得2026年世界杯冠军的辉煌历程。</p>
        </div>
        <div>
          <h3 class="text-lg font-bold mb-4 text-gold">网站导航</h3>
          <ul class="space-y-2 text-gray-400 text-sm">
            <li><a href="index.html" class="hover:text-white transition duration-300">首页</a></li>
            <li><a href="team_roster.html" class="hover:text-white transition duration-300">球队阵容</a></li>
            <li><a href="documentary.html" class="hover:text-white transition duration-300">夺冠之路 (纪录片)</a></li>
            <li><a href="highlights.html" class="hover:text-white transition duration-300">精彩回顾</a></li>
            <li><a href="fan_voice.html" class="hover:text-white transition duration-300">球迷之声</a></li>
            <li><a href="match_data.html" class="hover:text-white transition duration-300">赛事数据</a></li>
          </ul>
        </div>
        <div>
          <h3 class="text-lg font-bold mb-4 text-gold">冠军纪念品</h3>
          <ul class="space-y-2 text-gray-400 text-sm">
             <li><a href="merchandise.html" class="hover:text-white transition duration-300">官方专区</a></li>
            <li><a href="merchandise.html#jersey001" class="hover:text-white transition duration-300">冠军队服</a></li>
            <li><a href="merchandise.html#collectible001" class="hover:text-white transition duration-300">限量纪念品</a></li>
            <li><a href="merchandise.html#badge001" class="hover:text-white transition duration-300">收藏徽章</a></li>
          </ul>
        </div>
        <div>
          <h3 class="text-lg font-bold mb-4 text-gold">关注我们</h3>
          <div class="flex space-x-4">
            <a href="#" class="text-gray-400 hover:text-white transition duration-300" aria-label="微信公众号 (占位符)">
              <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8zm-2.5-9h5c.276 0 .5.224.5.5v4c0 .276-.224.5-.5.5h-1.5v-2.5h-2v2.5H9.5c-.276 0-.5-.224-.5-.5v-4c0-.276.224-.5.5-.5zm.5-3.5c0-.276.224-.5.5-.5h3c.276 0 .5.224.5.5s-.224.5-.5.5h-3c-.276 0-.5-.224-.5-.5z"/></svg>
            </a>
            <a href="#" class="text-gray-400 hover:text-white transition duration-300" aria-label="微博 (占位符)">
               <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm4.694 7.522c-.111.028-.41.076-.812.076-.73 0-1.292-.216-1.688-.653-.395-.436-.593-.99-.593-1.662 0-.403.08-.759.238-1.068.159-.309.38-.554.663-.736.283-.182.6-.273.95-.273.543 0 .98.145 1.312.436.332.29.498.662.498 1.115 0 .395-.097.723-.29.983-.194.26-.455.42-.784.482.352.049.653.182.904.403.25.22.376.505.376.855 0 .534-.194.972-.582 1.312-.389.34-.875.51-1.458.51-.565 0-1.055-.137-1.467-.411-.41-.273-.616-.582-.616-.926 0-.25.068-.474.202-.671.135-.198.328-.344.578-.436.25-.092.52-.138.808-.138.36 0 .65.06.871.182.22.122.331.287.331.494 0 .228-.087.407-.26.534-.174.127-.403.19-.688.19-.573 0-1.002-.254-1.288-.763l-1.063 2.426h-1.59l1.266-2.927c-.44-.352-.77-.808-1.002-1.369-.231-.56-.347-1.16-.347-1.801 0-.808.246-1.478.736-2.01.49-.534 1.12-.8 1.89-.8.688 0 1.262.206 1.721.617.46.41.69 1.002.69 1.776 0 .486-.111.904-.332 1.254-.22.35-.53.586-.926.705z"/></svg>
            </a>
            <a href="#" class="text-gray-400 hover:text-white transition duration-300" aria-label="X/Twitter (占位符)">
              <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm4.063 14.284L10.937 7.716H9.75v.948h.875l-3.313 6.568H6.25v.949h4.125v-.949h-.875l3.313-6.568H14.5v-.948h-1.187l4.813 9.568h1.125v-.949h-1.188z"/></svg>
            </a>
            <a href="#" class="text-gray-400 hover:text-white transition duration-300" aria-label="YouTube (占位符)">
              <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm6.495 12.495c-.13.485-.504.86-.99.99-1.073.29-5.505.29-5.505.29s-4.432 0-5.505-.29c-.486-.13-.86-.505-.99-.99C2.215 13.422 2.215 12 2.215 12s0-1.422.285-2.495c.13-.485.504-.86.99-.99C4.563 8.225 9 8.225 9 8.225h6s4.432 0 5.505.29c.486.13.86.505.99.99.285 1.073.285 2.495.285 2.495s0 1.422-.285 2.495zM9.995 14.005l4.01-2.005-4.01-2.005v4.01z"/></svg>
            </a>
          </div>
          <p class="text-gray-400 text-sm mt-4">
            订阅我们的新闻通讯，获取最新资讯和独家内容。
          </p>
          <form class="mt-2">
            <div class="flex">
              <input type="email" placeholder="您的邮箱" class="px-3 py-2 text-sm rounded-l-lg focus:outline-none flex-grow text-dark-black" aria-label="邮箱订阅">
              <button type="submit" class="bg-china-red text-white px-3 py-2 text-sm rounded-r-lg hover:bg-red-700 transition duration-300 disabled:opacity-75" disabled>订阅 (功能待开发)</button>
            </div>
          </form>
        </div>
      </div>
      <div class="border-t border-gray-800 mt-10 pt-6 text-center text-sm text-gray-400">
        <p>&copy; ${currentYear} 逐梦冠军：中国足球世界之巅。版权所有。</p>
        <p class="mt-2">本网站内容基于虚构创作，旨在庆祝体育精神与梦想。与现实事件、人物或团体无关。</p>
      </div>
    </div>
  `;

  footerContainer.innerHTML = footerContent;
}
