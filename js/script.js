// ========== 1. 登录弹窗核心函数 ==========
// 显示登录弹窗
function showLoginModal() {
    try {
        const mask = document.getElementById('loginModalMask');
        if (!mask) {
            alert('弹窗元素未找到！请检查ID是否正确');
            return;
        }
        mask.style.display = 'flex';
        document.body.style.overflow = 'hidden';

        // 重置表单和提示
        const loginUsername = document.getElementById('login-username');
        const loginPassword = document.getElementById('login-password');
        const regUsername = document.getElementById('reg-username');
        const regPhone = document.getElementById('reg-phone');
        const regPassword = document.getElementById('reg-password');
        const regConfirm = document.getElementById('reg-confirm');

        if (loginUsername) loginUsername.value = '';
        if (loginPassword) loginPassword.value = '';
        if (regUsername) regUsername.value = '';
        if (regPhone) regPhone.value = '';
        if (regPassword) regPassword.value = '';
        if (regConfirm) regConfirm.value = '';

        // 清空提示
        document.querySelectorAll('.form-tip').forEach(tip => {
            if (tip) {
                tip.style.display = 'none';
                tip.innerText = '';
            }
        });

        if (typeof switchTab === 'function') {
            switchTab('login');
        }
    } catch (e) {
        console.error('显示弹窗失败：', e);
        alert('弹窗加载失败，请刷新页面重试');
    }
}

// 隐藏登录弹窗
function hideLoginModal() {
    try {
        const mask = document.getElementById('loginModalMask');
        if (!mask) return;
        mask.style.display = 'none';
        document.body.style.overflow = 'auto';
    } catch (e) {
        console.error('隐藏弹窗失败：', e);
    }
}

// 登录/注册标签切换
function switchTab(tabName) {
    try {
        const tabs = document.querySelectorAll('.login-tab');
        const forms = document.querySelectorAll('.login-form, .register-form');

        tabs.forEach(tab => tab.classList.remove('active'));
        forms.forEach(form => form.classList.remove('active'));

        const targetTab = document.querySelector(`.login-tab[data-tab="${tabName}"]`);
        const targetForm = document.querySelector(`.${tabName}-form`);

        if (targetTab) targetTab.classList.add('active');
        if (targetForm) targetForm.classList.add('active');

        document.querySelectorAll('.form-tip').forEach(tip => {
            if (tip) {
                tip.style.display = 'none';
                tip.innerText = '';
            }
        });
    } catch (e) {
        console.error('标签切换失败：', e);
    }
}

// 密码显示/隐藏切换
function togglePassword(id) {
    try {
        const pwdInput = document.getElementById(id);
        if (!pwdInput || !event) return;
        const toggleIcon = event.target;
        if (pwdInput.type === 'password') {
            pwdInput.type = 'text';
            toggleIcon.innerText = '🙈';
        } else {
            pwdInput.type = 'password';
            toggleIcon.innerText = '👁️';
        }
    } catch (e) {
        console.error('密码切换失败：', e);
    }
}

// 模拟登录
function doLogin() {
    try {
        const username = document.getElementById('login-username')?.value.trim() || '';
        const password = document.getElementById('login-password')?.value.trim() || '';
        const tip = document.getElementById('login-tip');

        if (!tip) return;
        tip.style.display = 'none';
        tip.innerText = '';

        if (!username || !password) {
            tip.innerText = '用户名和密码不能为空！';
            tip.style.display = 'block';
            return;
        }

        // 测试账号：admin/123456
        if (username === 'admin' && password === '123456') {
            alert('登录成功！即将跳转到首页');
            hideLoginModal();
            window.location.href = 'index.html';

            // 修改登录按钮为“退出”
            const loginBtn = document.querySelector('.login-btn');
            if (loginBtn) {
                loginBtn.innerText = '退出';
                loginBtn.onclick = function() {
                    alert('已退出登录');
                    this.innerText = '登录';
                    this.onclick = showLoginModal;
                };
            }
        } else {
            tip.innerText = '用户名或密码错误！（测试账号：admin/123456）';
            tip.style.display = 'block';
        }
    } catch (e) {
        console.error('登录失败：', e);
        alert('登录出错，请重试');
    }
}

// 模拟注册
function doRegister() {
    try {
        const username = document.getElementById('reg-username')?.value.trim() || '';
        const phone = document.getElementById('reg-phone')?.value.trim() || '';
        const password = document.getElementById('reg-password')?.value.trim() || '';
        const confirm = document.getElementById('reg-confirm')?.value.trim() || '';
        const tip = document.getElementById('reg-tip');

        if (!tip) return;
        tip.style.display = 'none';
        tip.innerText = '';

        if (!username || !phone || !password || !confirm) {
            tip.innerText = '所有字段不能为空！';
            tip.style.display = 'block';
            return;
        }
        if (!/^1[3-9]\d{9}$/.test(phone)) {
            tip.innerText = '手机号格式错误！';
            tip.style.display = 'block';
            return;
        }
        if (password.length < 6 || password.length > 16) {
            tip.innerText = '密码长度需6-16位！';
            tip.style.display = 'block';
            return;
        }
        if (password !== confirm) {
            tip.innerText = '两次输入的密码不一致！';
            tip.style.display = 'block';
            return;
        }

        alert(`注册成功！用户名：${username}，请登录`);
        switchTab('login');

        // 清空注册表单
        const regUsernameEl = document.getElementById('reg-username');
        const regPhoneEl = document.getElementById('reg-phone');
        const regPasswordEl = document.getElementById('reg-password');
        const regConfirmEl = document.getElementById('reg-confirm');
        if (regUsernameEl) regUsernameEl.value = '';
        if (regPhoneEl) regPhoneEl.value = '';
        if (regPasswordEl) regPasswordEl.value = '';
        if (regConfirmEl) regConfirmEl.value = '';
    } catch (e) {
        console.error('注册失败：', e);
        alert('注册出错，请重试');
    }
}

// ========== 2. 热搜数据定义 ==========
const homeHotData = [
    { rank: 1, title: "某顶流明星官宣新剧", desc: "网传合作实力派导演，预计下月开机" },
    { rank: 2, title: "新款国产手机发布 售价2999起", desc: "搭载自研芯片，续航提升30%" },
    { rank: 3, title: "全国多地气温创下半年新低", desc: "北方部分地区已出现初雪" },
    { rank: 4, title: "世界杯预选赛国足1-0获胜", desc: "关键进球来自补时阶段" },
    { rank: 5, title: "央行下调LPR 房贷利率再降", desc: "百万房贷月供可省约50元" },
    { rank: 6, title: "某短视频平台推出AI创作工具", desc: "支持一键生成短视频脚本" },
    { rank: 7, title: "网红景区回应“宰客”质疑", desc: "已整改并公示价格明细" },
    { rank: 8, title: "经典电影重映票房破亿", desc: "时隔20年修复版画质升级" },
    { rank: 9, title: "新能源汽车销量连续8个月增长", desc: "自主品牌占比超70%" },
    { rank: 10, title: "秋季养生指南冲上热搜", desc: "医生建议多吃这3类食材" }
];

const categoryHotData = {
    ent: [
        { rank: 1, title: "某女星离婚风波后续", desc: "工作室发文回应财产分割问题" },
        { rank: 2, title: "综艺《XX挑战》新季官宣", desc: "原班人马回归，新增2位飞行嘉宾" },
        { rank: 3, title: "电影节获奖名单公布", desc: "国产影片拿下最佳影片奖" }
    ],
    tech: [
        { rank: 1, title: "AI大模型接入智能家居", desc: "可语音控制全屋设备" },
        { rank: 2, title: "芯片国产化率突破50%", desc: "关键环节不再依赖进口" },
        { rank: 3, title: "云计算市场规模同比增长25%", desc: "政企上云加速" }
    ],
    social: [
        { rank: 1, title: "老人走失3天 民警连夜找回", desc: "系迷路后误入山区，身体无大碍" },
        { rank: 2, title: "社区免费发放流感疫苗", desc: "60岁以上老人优先接种" },
        { rank: 3, title: "共享单车新规出台", desc: "禁止乱停乱放，违者扣费" }
    ],
    sport: [
        { rank: 1, title: "男篮亚洲杯预选赛大胜", desc: "核心球员砍下28分" },
        { rank: 2, title: "女排世锦赛名单公布", desc: "年轻队员占比超半数" },
        { rank: 3, title: "马拉松赛事报名人数创新高", desc: "新增亲子组赛道" }
    ],
    finance: [
        { rank: 1, title: "A股三大指数集体上涨", desc: "金融板块领涨" },
        { rank: 2, title: "人民币汇率小幅升值", desc: "外贸企业汇兑收益增加" },
        { rank: 3, title: "基金定投规模持续增长", desc: "散户更倾向长期投资" }
    ]
};

const hot24Data = [
    { rank: 1, title: "突发！某地地震 震级4.2级", desc: "暂无人员伤亡报告" },
    { rank: 2, title: "双十一预售首日成交额破千亿", desc: "国货品牌占比超60%" },
    { rank: 3, title: "某直播带货主播被罚", desc: "因虚假宣传被罚款50万" }
];

const weekRankData = [
    { rank: 1, title: "全网热议“职场内卷”话题", desc: "专家建议合理规划工作节奏" },
    { rank: 2, title: "国产动画电影票房口碑双丰收", desc: "豆瓣评分8.5分" },
    { rank: 3, title: "多地出台人才引进新政", desc: "硕士以上学历可直接落户" }
];

const monthRankData = [
    { rank: 1, title: "第三季度GDP同比增长5.2%", desc: "经济复苏态势明显" },
    { rank: 2, title: "新交通法规正式实施", desc: "新增多项交通违法行为" },
    { rank: 3, title: "全国医保电子凭证覆盖超10亿人", desc: "看病买药无需带卡" }
];

// ========== 3. 热搜核心功能 ==========
// 渲染热搜列表
function renderHotList(containerId, data) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = "";
    data.forEach(item => {
        const r = Math.floor(Math.random() * 150) + 100;
        const g = Math.floor(Math.random() * 150) + 100;
        const b = Math.floor(Math.random() * 150) + 100;
        const randomColor = `rgb(${r}, ${g}, ${b})`;

        const li = document.createElement("li");
        li.innerHTML = `
            <span class="rank">${item.rank}</span>
            <div class="content">
                <div class="title">${item.title}</div>
                <div class="desc">${item.desc}</div>
            </div>
            <div class="hot-color-block" style="background-color: ${randomColor};"></div>
        `;
        li.addEventListener("click", () => {
            const params = new URLSearchParams({
                rank: item.rank,
                title: encodeURIComponent(item.title),
                desc: encodeURIComponent(item.desc)
            });
            window.location.href = `detail.html?${params.toString()}`;
        });
        container.appendChild(li);
    });
}

// 导航切换
function initNavSwitch() {
    const navLinks = document.querySelectorAll(".nav a");
    const sections = document.querySelectorAll(".content-section");
    if (!navLinks.length || !sections.length) return;

    navLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            navLinks.forEach(link => link.classList.remove("active"));
            link.classList.add("active");

            sections.forEach(section => section.classList.remove("active-section"));
            const targetId = link.getAttribute("href").slice(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) targetSection.classList.add("active-section");

            switch(targetId) {
                case "home":
                    renderHotList("homeHotList", homeHotData);
                    break;
                case "hot24":
                    renderHotList("hot24List", hot24Data);
                    break;
                case "weekRank":
                    renderHotList("weekRankList", weekRankData);
                    break;
                case "monthRank":
                    renderHotList("monthRankList", monthRankData);
                    break;
                case "category":
                    break;
            }
        });
    });
}

// 分类切换
function initCategorySwitch() {
    const categoryLinks = document.querySelectorAll(".category-item a");
    const categoryContents = document.querySelectorAll(".category-content");
    if (!categoryLinks.length || !categoryContents.length) return;

    categoryLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            categoryContents.forEach(content => content.style.display = "none");
            const targetId = link.getAttribute("href").slice(1);
            const targetContent = document.getElementById(targetId);
            if (targetContent) targetContent.style.display = "block";
            const categoryKey = targetId.split("-")[1];
            renderHotList(`${categoryKey}HotList`, categoryHotData[categoryKey]);
        });
    });
}

// 搜索功能
function initSearch() {
    const searchInput = document.getElementById("searchInput");
    const searchBtn = document.getElementById("searchBtn");
    const searchResultSection = document.getElementById("searchResult");
    const searchResultList = document.getElementById("searchResultList");
    const navLinks = document.querySelectorAll(".nav a");
    if (!searchInput || !searchBtn || !searchResultSection || !searchResultList) return;

    const allHotData = [
        ...homeHotData,
        ...categoryHotData.ent,
        ...categoryHotData.tech,
        ...categoryHotData.social,
        ...categoryHotData.sport,
        ...categoryHotData.finance,
        ...hot24Data,
        ...weekRankData,
        ...monthRankData
    ];

    function doSearch() {
        const keyword = searchInput.value.trim().toLowerCase();
        if (!keyword) {
            alert("请输入搜索关键词！");
            return;
        }
        const result = allHotData.filter(item =>
            item.title.toLowerCase().includes(keyword) || item.desc.toLowerCase().includes(keyword)
        );
        navLinks.forEach(link => link.classList.remove("active"));
        document.querySelectorAll(".content-section").forEach(section => section.classList.remove("active-section"));
        searchResultSection.classList.add("active-section");
        if (result.length === 0) {
            searchResultList.innerHTML = "<li style='text-align:center; padding:20px; color:#999;'>暂无相关热搜</li>";
        } else {
            renderHotList("searchResultList", result);
        }
        searchInput.value = "";
    }

    searchBtn.addEventListener("click", doSearch);
    searchInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") doSearch();
    });
}

// ========== 4. 浮动窗口核心功能 ==========
// 显示浮动窗口
function showFloatWindow() {
    try {
        const floatWindow = document.getElementById('floatWindow');
        const floatTriggerBtn = document.getElementById('floatTriggerBtn');
        if (!floatWindow || !floatTriggerBtn) {
            console.error('浮动窗口/唤起按钮元素不存在');
            return;
        }
        // 打开后固定在右下角（初始位置）
        floatWindow.style.display = 'block';
        floatWindow.style.left = 'auto';
        floatWindow.style.top = 'auto';
        floatWindow.style.right = '20px';
        floatWindow.style.bottom = '20px';
        floatTriggerBtn.classList.add('hide');
    } catch (e) {
        console.error('显示浮动窗口失败：', e);
    }
}

// 关闭浮动窗口
function closeFloatWindow() {
    try {
        const floatWindow = document.getElementById('floatWindow');
        const floatTriggerBtn = document.getElementById('floatTriggerBtn');
        if (!floatWindow || !floatTriggerBtn) return;
        floatWindow.style.display = 'none';
        floatTriggerBtn.classList.remove('hide');
    } catch (e) {
        console.error('关闭浮动窗口失败：', e);
    }
}

// 回到顶部
function backToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 浮动窗口标题栏拖拽逻辑（核心修复：按住才移动）
function initFloatDrag() {
    const floatWindow = document.getElementById('floatWindow');
    const floatHeader = document.getElementById('floatHeader');
    if (!floatWindow || !floatHeader) return;

    let isDragging = false;
    let offsetX, offsetY;

    // 按住标题栏开始拖拽
    floatHeader.addEventListener('mousedown', (e) => {
        isDragging = true;
        const windowRect = floatWindow.getBoundingClientRect();
        // 计算鼠标相对于窗口的偏移量
        offsetX = e.clientX - windowRect.left;
        offsetY = e.clientY - windowRect.top;
        floatWindow.style.zIndex = 99999; // 提升层级
        e.preventDefault(); // 禁止选中文本
    });

    // 鼠标移动：仅按住时更新位置
    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;

        // 计算新位置
        const newLeft = e.clientX - offsetX;
        const newTop = e.clientY - offsetY;

        // 边界限制：不超出屏幕
        const maxLeft = window.innerWidth - floatWindow.offsetWidth;
        const maxTop = window.innerHeight - floatWindow.offsetHeight;
        const finalLeft = Math.max(0, Math.min(newLeft, maxLeft));
        const finalTop = Math.max(0, Math.min(newTop, maxTop));

        // 更新位置（清空right/bottom避免冲突）
        floatWindow.style.left = `${finalLeft}px`;
        floatWindow.style.top = `${finalTop}px`;
        floatWindow.style.right = 'auto';
        floatWindow.style.bottom = 'auto';
    });

    // 松开鼠标/离开页面停止拖拽
    ['mouseup', 'mouseleave'].forEach(eventType => {
        document.addEventListener(eventType, () => {
            if (isDragging) {
                isDragging = false;
                floatWindow.style.zIndex = 9999; // 恢复层级
            }
        });
    });
}

// 唤起按钮拖拽+点击区分
// 唤起按钮拖拽+点击严格区分（核心修复版）
// 唤起按钮拖拽（无延迟+精准区分点击/拖拽）
function initTriggerDrag() {
    const triggerBtn = document.getElementById('floatTriggerBtn');
    if (!triggerBtn) {
        console.error('唤起按钮不存在！');
        return;
    }

    // 提前缓存核心变量（避免重复计算）
    let isDragging = false;
    let startX, startY;
    let offsetX, offsetY;
    let btnWidth, btnHeight;
    let winWidth, winHeight;
    const clickThreshold = 5; // 点击判定阈值（5px）
    let isRealClick = false;

    // 1. 禁用原生事件（彻底消除默认行为干扰）
    triggerBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
    });
    triggerBtn.addEventListener('dragstart', (e) => {
        e.preventDefault();
        e.stopPropagation();
    });

    // 封装mousemove处理函数（提前定义，避免重复创建）
    const handleMouseMove = (e) => {
        if (!isDragging) return;

        // 用requestAnimationFrame确保坐标更新与屏幕刷新同步（丝滑无延迟）
        requestAnimationFrame(() => {
            // 极简坐标计算（无冗余）
            const newLeft = e.clientX - offsetX;
            const newTop = e.clientY - offsetY;

            // 边界限制（仅一次计算）
            const finalLeft = Math.max(0, Math.min(newLeft, winWidth - btnWidth));
            const finalTop = Math.max(0, Math.min(newTop, winHeight - btnHeight));

            // 直接更新样式（无过渡，无延迟）
            triggerBtn.style.left = `${finalLeft}px`;
            triggerBtn.style.top = `${finalTop}px`;
            triggerBtn.style.right = 'auto';
            triggerBtn.style.bottom = 'auto';
        });

        // 标记非点击（仅一次判断）
        if (Math.abs(e.clientX - startX) > 1 || Math.abs(e.clientY - startY) > 1) {
            isRealClick = false;
        }
    };

    // 封装mouseup处理函数（松开时解绑事件）
    const handleMouseUp = (e) => {
        if (!isDragging) return;

        // 立即解绑事件（减少监听开销）
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
        document.removeEventListener('mouseleave', handleMouseUp);

        // 最终判定：点击/拖拽
        const moveX = Math.abs(e.clientX - startX);
        const moveY = Math.abs(e.clientY - startY);
        const moveDistance = Math.sqrt(moveX * moveX + moveY * moveY);

        if (isRealClick && moveDistance < clickThreshold) {
            showFloatWindow(); // 仅纯点击时打开窗口
        }

        // 重置状态
        isDragging = false;
        isRealClick = false;
        triggerBtn.style.zIndex = 9998;
        triggerBtn.style.cursor = 'move';
    };

    // 2. 鼠标按下：立即初始化+绑定事件（无延迟）
    triggerBtn.addEventListener('mousedown', (e) => {
        // 立即阻断所有默认行为（关键！消除浏览器处理延迟）
        e.preventDefault();
        e.stopPropagation();

        // 一次性缓存尺寸（仅一次获取，无冗余）
        btnWidth = triggerBtn.offsetWidth;
        btnHeight = triggerBtn.offsetHeight;
        winWidth = window.innerWidth;
        winHeight = window.innerHeight;

        // 初始化拖拽状态
        isDragging = true;
        isRealClick = true;
        startX = e.clientX;
        startY = e.clientY;

        // 计算鼠标相对按钮的偏移（仅一次）
        const rect = triggerBtn.getBoundingClientRect();
        offsetX = e.clientX - rect.left;
        offsetY = e.clientY - rect.top;

        // 立即提升层级，无延迟
        triggerBtn.style.zIndex = 99999;
        triggerBtn.style.cursor = 'grabbing';

        // 立即绑定事件（仅拖拽时监听，无无效开销）
        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseup', handleMouseUp);
        document.addEventListener('mouseleave', handleMouseUp);
    });

    // 【可选】移动端兼容（消除移动端拖拽延迟）
    triggerBtn.addEventListener('touchstart', (e) => {
        e.preventDefault();
        const touch = e.touches[0];
        // 复用PC端逻辑
        isDragging = true;
        isRealClick = true;
        startX = touch.clientX;
        startY = touch.clientY;
        const rect = triggerBtn.getBoundingClientRect();
        offsetX = touch.clientX - rect.left;
        offsetY = touch.clientY - rect.top;
        btnWidth = triggerBtn.offsetWidth;
        btnHeight = triggerBtn.offsetHeight;
        winWidth = window.innerWidth;
        winHeight = window.innerHeight;
        triggerBtn.style.zIndex = 99999;
    });

    document.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        e.preventDefault();
        const touch = e.touches[0];
        requestAnimationFrame(() => {
            const newLeft = touch.clientX - offsetX;
            const newTop = touch.clientY - offsetY;
            const finalLeft = Math.max(0, Math.min(newLeft, winWidth - btnWidth));
            const finalTop = Math.max(0, Math.min(newTop, winHeight - btnHeight));
            triggerBtn.style.left = `${finalLeft}px`;
            triggerBtn.style.top = `${finalTop}px`;
            triggerBtn.style.right = 'auto';
            triggerBtn.style.bottom = 'auto';
        });
        isRealClick = false;
    });

    document.addEventListener('touchend', (e) => {
        if (!isDragging) return;
        const touch = e.changedTouches[0];
        const moveX = Math.abs(touch.clientX - startX);
        const moveY = Math.abs(touch.clientY - startY);
        const moveDistance = Math.sqrt(moveX * moveX + moveY * moveY);
        if (isRealClick && moveDistance < clickThreshold) {
            showFloatWindow();
        }
        isDragging = false;
        isRealClick = false;
        triggerBtn.style.zIndex = 9998;
    });
}

// 渲染浮动窗口热搜列表
function renderFloatHotList(data) {
    try {
        const floatHotList = document.getElementById('floatHotList');
        if (!floatHotList) return;
        floatHotList.innerHTML = '';

        if (!data || data.length === 0) {
            floatHotList.innerHTML = '<p style="text-align:center; color:#999; padding:10px;">暂无数据</p>';
            return;
        }

        data.forEach(item => {
            const r = Math.floor(Math.random() * 150) + 100;
            const g = Math.floor(Math.random() * 150) + 100;
            const b = Math.floor(Math.random() * 150) + 100;
            const randomColor = `rgb(${r}, ${g}, ${b})`;

            const li = document.createElement('div');
            li.className = 'float-hot-list-item';
            li.innerHTML = `
                <span class="rank">${item.rank}</span>
                <span class="title">${item.title}</span>
                <div class="color-block" style="background-color: ${randomColor};"></div>
            `;

            li.addEventListener('click', () => {
                const params = new URLSearchParams({
                    rank: item.rank,
                    title: encodeURIComponent(item.title),
                    desc: encodeURIComponent(item.desc || '')
                });
                window.location.href = `detail.html?${params.toString()}`;
            });

            floatHotList.appendChild(li);
        });
    } catch (e) {
        console.error('渲染浮动热搜列表失败：', e);
    }
}

// 切换浮动窗口榜单
function switchFloatTab(tabType) {
    try {
        const tabBtns = document.querySelectorAll('.float-tab-btn');
        tabBtns.forEach(btn => btn.classList.remove('active'));
        const activeBtn = document.querySelector(`.float-tab-btn[data-tab="${tabType}"]`);
        if (activeBtn) activeBtn.classList.add('active');

        let data = [];
        switch (tabType) {
            case 'hot24': data = hot24Data; break;
            case 'week': data = weekRankData; break;
            case 'month': data = monthRankData; break;
            default: data = homeHotData;
        }
        renderFloatHotList(data);
    } catch (e) {
        console.error('切换浮动榜单失败：', e);
    }
}

// 筛选浮动窗口分类
function filterFloatCategory(category) {
    try {
        let data = [];
        if (category === 'all') {
            data = homeHotData;
        } else {
            data = categoryHotData[category] || [];
        }

        // 重置榜单按钮为24小时榜
        const tabBtns = document.querySelectorAll('.float-tab-btn');
        tabBtns.forEach(btn => btn.classList.remove('active'));
        const hot24Btn = document.querySelector('.float-tab-btn[data-tab="hot24"]');
        if (hot24Btn) hot24Btn.classList.add('active');

        renderFloatHotList(data);
    } catch (e) {
        console.error('筛选浮动分类失败：', e);
    }
}

// 浮动窗口搜索
function doFloatSearch() {
    try {
        const input = document.getElementById('floatSearchInput');
        if (!input) return;
        const keyword = input.value.trim().toLowerCase();
        if (!keyword) {
            alert('请输入搜索关键词！');
            return;
        }

        const allData = [
            ...homeHotData,
            ...hot24Data,
            ...weekRankData,
            ...monthRankData,
            ...Object.values(categoryHotData).flat()
        ];

        const result = allData.filter(item =>
            item.title.toLowerCase().includes(keyword) || (item.desc && item.desc.toLowerCase().includes(keyword))
        );

        renderFloatHotList(result);
        input.value = '';
    } catch (e) {
        console.error('浮动窗口搜索失败：', e);
    }
}

// 初始化浮动窗口
function initFloatWindow() {
    try {
        const floatWindow = document.getElementById('floatWindow');
        if (!floatWindow) return;
        // 初始隐藏窗口
        floatWindow.style.display = 'none';
        // 初始渲染24小时榜
        switchFloatTab('hot24');
        // 初始化窗口拖拽
        initFloatDrag();
        // 初始化唤起按钮拖拽
        initTriggerDrag();
        // 搜索框回车触发
        const floatSearchInput = document.getElementById('floatSearchInput');
        if (floatSearchInput) {
            floatSearchInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') doFloatSearch();
            });
        }
    } catch (e) {
        console.error('初始化浮动窗口失败：', e);
    }
}

// ========== 5. 页面初始化 ==========
window.addEventListener('load', function() {
    // 初始化热搜功能
    initNavSwitch();
    initCategorySwitch();
    initSearch();
    renderHotList("homeHotList", homeHotData);

    // 初始化登录标签点击事件
    const loginTabs = document.querySelectorAll('.login-tab');
    loginTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            switchTab(tab.dataset.tab);
        });
    });

    // 初始化浮动窗口
    initFloatWindow();
});