document.querySelector("#yesBtn").addEventListener("click", () => {
    document.querySelector("#result").innerHTML = "<div>No는 누를수가 없지용 낄낄낄~~~<br>Let's GOOOOOOO</div>"
})
document.querySelector("#img").addEventListener("click", () => {
    document.querySelector("#result").innerHTML = "<div>No는 누를수가 없지용 낄낄낄~~~<br>Let's GOOOOOOO</div>"
})

document.querySelector("#yesBtn").addEventListener("mouseenter", () => {
    document.querySelector("#img").style.opacity = 1
})
document.querySelector("#yesBtn").addEventListener("mouseleave", () => {
    document.querySelector("#img").style.opacity = 0;
});

const parent = document.querySelector(".parent");
let btn = document.querySelector("#noBtn")


document.addEventListener("mousemove", (e) => {
    const btnRect = btn.getBoundingClientRect();
    const parentRect = parent.getBoundingClientRect();

    // 버튼 중심 좌표
    const btnX = btnRect.left + btnRect.width / 2;
    const btnY = btnRect.top + btnRect.height / 2;

    // 마우스 좌표
    const mouseX = e.clientX;
    const mouseY = e.clientY;

    // 거리 계산
    const dx = mouseX - btnX;
    const dy = mouseY - btnY;
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < 80) {
        const angle = Math.random() * Math.PI * 2;

        const radius = 80 + Math.random() * 20;

        let newX = mouseX + Math.cos(angle) * radius;
        let newY = mouseY + Math.sin(angle) * radius;

        const parentRect = parent.getBoundingClientRect();

        let newLeft = newX - parentRect.left - btn.offsetWidth / 2;
        let newTop = newY - parentRect.top - btn.offsetHeight / 2;

        newLeft = Math.max(0, Math.min(parent.clientWidth - btn.offsetWidth, newLeft));
        newTop = Math.max(0, Math.min(parent.clientHeight - btn.offsetHeight, newTop));

        btn.style.left = newLeft + "px";
        btn.style.top = newTop + "px";
    }
});

