// Add your contact details here. Links appear only for the fields you fill in.
var PROFILE = { email: "mustafamullani2@gmail.com", github: "https://github.com/mustafa-mullani", linkedin: "https://www.linkedin.com/in/mustafa-mullani-306194405/" };

(function(){
  var $ = function(id){ return document.getElementById(id); };
  $("yr").textContent = new Date().getFullYear();

  // contact
  var links = [];
  if (PROFILE.email) links.push(["Email me", "mailto:" + PROFILE.email]);
  if (PROFILE.github) links.push(["GitHub", PROFILE.github]);
  if (PROFILE.linkedin) links.push(["LinkedIn", PROFILE.linkedin]);
  if (links.length) {
    $("contact").hidden = false; $("navContact").hidden = false;
    links.forEach(function(l, i){
      var a = document.createElement("a");
      a.className = "btn" + (i === 0 ? " primary" : "");
      a.href = l[1]; a.textContent = l[0];
      if (l[1].indexOf("http") === 0) { a.target = "_blank"; a.rel = "noopener"; }
      $("links").appendChild(a);
    });
  }

  // theme
  var root = document.documentElement;
  try { var saved = localStorage.getItem("theme"); if (saved) root.setAttribute("data-theme", saved); } catch (e) {}
  $("theme").addEventListener("click", function(){
    var dark = root.getAttribute("data-theme") === "dark" ||
      (!root.getAttribute("data-theme") && matchMedia("(prefers-color-scheme:dark)").matches);
    var next = dark ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  // demo
  var samples = [
    { heard: "Birthday party, 120 guests, 12 June 2027, from 6 pm to 10 pm",
      v: { name: "Birthday Event", type: "Birthday", cap: "120", date: "12 June 2027", time: "18:00 – 22:00" } },
    { heard: "शादी, 250 मेहमान, 14 फरवरी 2027, 7 pm से 11 pm",
      v: { name: "Marriage Event", type: "Marriage", cap: "250", date: "14 February 2027", time: "19:00 – 23:00" } },
    { heard: "कार्यशाळा, 60 लोक, 3 मार्च 2027, 10 am पर्यंत 1 pm",
      v: { name: "Workshop Event", type: "Workshop", cap: "60", date: "3 March 2027", time: "10:00 – 13:00" } }
  ];
  var keys = ["name", "type", "cap", "date", "time"];
  var timers = [];
  var chips = document.querySelectorAll(".chip");
  var reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;

  function run(i){
    timers.forEach(clearTimeout); timers = [];
    chips.forEach(function(c){ c.setAttribute("aria-pressed", String(c.dataset.i == i)); });
    keys.forEach(function(k){ var o = $("f-" + k); o.textContent = "–"; o.classList.remove("hit"); });
    $("heard").textContent = "“" + samples[i].heard + "”";
    keys.forEach(function(k, n){
      timers.push(setTimeout(function(){
        var o = $("f-" + k); o.textContent = samples[i].v[k]; o.classList.add("hit");
        timers.push(setTimeout(function(){ o.classList.remove("hit"); }, 1200));
      }, reduce ? 0 : 350 + n * 350));
    });
  }
  chips.forEach(function(c){ c.addEventListener("click", function(){ run(Number(c.dataset.i)); }); });
})();