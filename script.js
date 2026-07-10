// 2000年代最风靡的网页特效：鼠标跟随闪烁星星尾巴

document.addEventListener('mousemove', function(e) {
    createStar(e.pageX, e.pageY);
});

function createStar(x, y) {
    const star = document.createElement('div');
    star.className = 'star';
    
    // 随机彩色或纯黄
    const colors = ['#ffff00', '#00ffff', '#ff00ff', '#00ff00', '#ff0000'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    star.style.backgroundColor = randomColor;
    star.style.boxShadow = `0 0 5px ${randomColor}`;
    
    star.style.left = x + 'px';
    star.style.top = y + 'px';
    
    // 稍微随机化初始偏差，看起来像散开的火花
    const speedX = (Math.random() - 0.5) * 4;
    const speedY = (Math.random() - 0.5) * 4 + 2; // 带一点往下飘的重力感
    
    document.body.appendChild(star);
    
    let opacity = 1;
    let currentX = x;
    let currentY = y;
    
    const interval = setInterval(() => {
        opacity -= 0.05;
        currentX += speedX;
        currentY += speedY;
        
        if (opacity <= 0) {
            clearInterval(interval);
            star.remove();
        } else {
            star.style.opacity = opacity;
            star.style.left = currentX + 'px';
            star.style.top = currentY + 'px';
        }
    }, 30);
}

// 模拟Winamp播放器进度条动效
const progressFill = document.querySelector('.progress-fill');
if (progressFill) {
    let width = 65;
    setInterval(() => {
        width += (Math.random() - 0.5) * 2;
        if (width < 0) width = 0;
        if (width > 100) width = 100;
        progressFill.style.width = width + '%';
    }, 500);
}

// 模拟Windows视窗点击关闭关闭视窗
const closeButtons = document.querySelectorAll('.win-title');
closeButtons.forEach(title => {
    title.addEventListener('click', (e) => {
        // 如果点击了伪元素区域或者触发了标题栏
        if (e.offsetX > title.offsetWidth - 25) {
            const win = title.parentElement;
            win.style.display = 'none';
            console.log('窗口已被"网络高手"关闭');
        }
    });
});
