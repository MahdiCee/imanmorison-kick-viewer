const viewerCount = document.getElementById("viewerCount");

// نمایش تعداد بیننده‌ها
function updateViewerCount(count) {
  viewerCount.textContent = Number(count).toLocaleString("en-US");
}

// عدد آزمایشی تا زمان اتصال به آمار واقعی Kick
updateViewerCount(1245);