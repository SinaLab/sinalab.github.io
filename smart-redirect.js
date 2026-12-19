// Smart redirect: on sinalab.github.io, send visitors to the same page on
// sina.birzeit.edu, but only if Birzeit's version.js (in the page's folder) has the
// same stamp as ours. If Birzeit is older, missing, unreachable or slow (over
// 3 seconds), the visitor stays here.
// Each folder has its own version.js: change its stamp whenever a page in that
// folder changes, and copy the same file to sina.birzeit.edu with the update.
(function () {
  if (location.hostname !== "sinalab.github.io") return;
  var folder = location.pathname.replace(/[^/]*$/, "");
  var target = "https://sina.birzeit.edu" + location.pathname + location.search + location.hash;
  var mine = null, done = false;
  function load(src, onerr) {
    var s = document.createElement("script");
    s.src = src + "?t=" + Date.now();
    s.onerror = onerr;
    document.head.appendChild(s);
  }
  window.sinaVersion = function (v) {
    if (mine === null) {
      mine = v;
      load("https://sina.birzeit.edu" + folder + "version.js", function () { done = true; });
      setTimeout(function () { done = true; }, 3000);
    } else if (!done && v === mine) {
      done = true;
      location.replace(target);
    }
  };
  load(folder + "version.js");
})();
