const params = new URLSearchParams(window.location.search);
if (params.get("name")) document.getElementById("donorName").textContent = params.get("name");
if (params.get("amount")) document.getElementById("donorAmount").textContent = params.get("amount");
if (params.get("msg")) document.getElementById("donorMessage").textContent = params.get("msg");
if (params.get("img")) document.getElementById("bannerImg").src = params.get("img");
