document.addEventListener("DOMContentLoaded", () => {
    const menuBtn = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");
    
    if(menuBtn && navLinks) {
        menuBtn.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("active");
            menuBtn.setAttribute("aria-expanded", String(isOpen));
        });
    }
     const tabs = document.querySelectorAll("[data-filter]");
     const cards = document.querySelectorAll("[data-category]");

     if (tabs.length && cards.length) {
        
     tabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            const filter = tab.dataset.filter;
            tabs.forEach((t) => t.setAttribute("aria-pressed", String(t === tab)));
            cards.forEach((card) => {
                const match = filter === "all" || card.dataset.category === filter;
                card.style.display = match ? "" : "none";
            
        });
    });
});
}
const form = document.querySelector("#contact-form");
const statusEl = document.querySelector("#form-status");

if (form && statusEl) {
    form.addEventListener("submit", (e) =>{
        e.preventDefault();
         if (!form.checkValidity()) {
            form.reportValidity();
            statusE1.textContent = "يرجى تعبئة الحقول المطلوبة وبريد إلكتروني صحيح";
            return;
         }
         statusE1.textContent =
        "تم استلام طلبك تجريبياً. هذا النموذج لا يرسل البيانات فعلياً؛ للتواصل المباشر اتصلي على 0598375455.";
        form.reset();         
        });
}
});

