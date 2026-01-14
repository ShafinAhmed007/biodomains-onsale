document.addEventListener("DOMContentLoaded", function () {
    // Check if user has already accepted cookies
    if (!localStorage.getItem("cookieConsent")) {
        createCookieBanner();
    }
});

function createCookieBanner() {
    const banner = document.createElement("div");
    banner.id = "cookie-consent-banner";
    banner.style.position = "fixed";
    banner.style.bottom = "0";
    banner.style.left = "0";
    banner.style.width = "100%";
    banner.style.backgroundColor = "#2c3e50";
    banner.style.color = "#ffffff";
    banner.style.padding = "15px 20px";
    banner.style.display = "flex";
    banner.style.justifyContent = "space-between";
    banner.style.alignItems = "center";
    banner.style.boxShadow = "0 -2px 10px rgba(0,0,0,0.1)";
    banner.style.zIndex = "10000";
    banner.style.fontFamily = "'Poppins', sans-serif";

    const text = document.createElement("p");
    text.style.margin = "0";
    text.style.fontSize = "14px";
    text.innerHTML = "We use cookies to improve your experience and analyze website traffic. By continuing to use this site, you agree to our <a href='privacy.html' style='color: #4facfe; text-decoration: underline;'>Privacy Policy</a>.";

    const button = document.createElement("button");
    button.innerText = "Accept All";
    button.style.marginLeft = "20px";
    button.style.padding = "8px 20px";
    button.style.backgroundColor = "#4facfe";
    button.style.color = "white";
    button.style.border = "none";
    button.style.borderRadius = "4px";
    button.style.cursor = "pointer";
    button.style.fontWeight = "600";
    button.style.fontSize = "13px";

    button.onclick = function () {
        localStorage.setItem("cookieConsent", "true");
        banner.style.display = "none";
    };

    banner.appendChild(text);
    banner.appendChild(button);
    document.body.appendChild(banner);
}
