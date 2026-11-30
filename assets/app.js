(function () {
  var plugins = window.HERMANO_PLUGINS || [];
  var signup = window.HERMANO_SIGNUP || { formAction: "" };
  var list = document.getElementById("plugin-list");
  var tpl = document.getElementById("plugin-tpl");
  document.getElementById("year").textContent = new Date().getFullYear();

  var ua = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || navigator.userAgent || "";
  var visitorOS = /win/i.test(ua) ? "windows" : /mac/i.test(ua) ? "mac" : "";

  var icons = {
    mac: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.4 12.6c0-2.4 2-3.5 2.1-3.6-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.1 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8-.1 0-2.5-1-2.5-4zM14 5.5c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1 .1 2.1-.6 2.8-1.4z"/></svg>',
    windows: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 5.5 10.4 4.5v7H3zM11.3 4.4 21 3v8.5h-9.7zM3 12.5h7.4v7L3 18.5zM11.3 12.5H21V21l-9.7-1.4z"/></svg>'
  };

  // GoatCounter events (shown in the dashboard next to page views)
  function track(name) {
    if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: name, title: name, event: true });
  }
  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-track]");
    if (el) track(el.getAttribute("data-track"));
  });
  document.addEventListener("toggle", function (e) {
    if (e.target.matches && e.target.matches(".faq details") && e.target.open)
      track("faq-" + e.target.querySelector("summary").textContent.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-+$/, ""));
  }, true);

  var recaptchaQueue = null;
  function loadRecaptcha(done) {
    if (window.grecaptcha && window.grecaptcha.render) { done(); return; }
    if (recaptchaQueue) { recaptchaQueue.push(done); return; }
    recaptchaQueue = [done];
    window.hermanoRecaptchaReady = function () { recaptchaQueue.forEach(function (f) { f(); }); };
    var s = document.createElement("script");
    s.src = "https://www.google.com/recaptcha/api.js?onload=hermanoRecaptchaReady&render=explicit";
    s.async = true;
    document.head.appendChild(s);
  }

  plugins.forEach(function (p) {
    var node = tpl.content.cloneNode(true);
    var art = node.querySelector(".plugin");
    art.id = p.id;
    node.querySelector(".plugin-kicker").textContent = p.kicker;
    node.querySelector(".plugin-name").textContent = p.name;
    node.querySelector(".plugin-summary").textContent = p.summary;

    var chips = node.querySelector(".chips");
    p.formats.concat(p.platforms).forEach(function (c) {
      var li = document.createElement("li"); li.textContent = c; chips.appendChild(li);
    });

    var feats = node.querySelector(".features");
    p.features.forEach(function (f, i) {
      var li = document.createElement("li");
      li.innerHTML = '<span class="feat-n">0' + (i + 1) + '</span><h3></h3><p></p>';
      li.querySelector("h3").textContent = f.title;
      li.querySelector("p").textContent = f.text;
      feats.appendChild(li);
    });

    var available = p.status === "available";
    node.querySelector(".download-title").textContent = available ? "Download the " + p.name + " demo" : p.name + " demo beta is coming soon";
    node.querySelector(".download-meta").textContent = p.version + " · " + p.formats.join(" / ") + " · " + p.platforms.join(" & ");

    var btns = node.querySelector(".download-btns");
    // one button per platform the plugin lists
    [["mac", "macOS"], ["windows", "Windows"]].filter(function (o) {
      return p.platforms.indexOf(o[1]) !== -1;
    }).forEach(function (o) {
      var url = p.downloads && p.downloads[o[0]];
      var el;
      if (available && url) {
        el = document.createElement("a");
        el.href = url;
        el.setAttribute("download", "");
        el.setAttribute("data-track", "download-" + p.id + "-" + o[0]);
        el.className = "btn " + (visitorOS === o[0] || !visitorOS ? "btn-primary" : "btn-ghost");
      } else {
        el = document.createElement("span");
        el.className = "btn btn-disabled";
        el.setAttribute("aria-disabled", "true");
      }
      el.innerHTML = icons[o[0]] + "<span>" + (available && url ? o[1] : o[1] + " · soon") + "</span>";
      btns.appendChild(el);
    });

    // Optional sign-up form (MailerLite)
    var form = node.querySelector(".notify");
    if (!available && signup.formAction) {
      form.hidden = false;
      var input = form.querySelector("input[type=email]");
      var trap = form.querySelector(".trap");
      input.name = signup.emailField || "email";
      var msg = form.querySelector(".notify-msg");
      var button = form.querySelector("button[type=submit]");
      var captcha = null;

      if (signup.recaptchaSiteKey) {
        captcha = document.createElement("div");
        captcha.className = "notify-captcha";
        form.insertBefore(captcha, msg);
        loadRecaptcha(function () {
          captcha.widget = window.grecaptcha.render(captcha, { sitekey: signup.recaptchaSiteKey, theme: "dark" });
        });
      }

      form.addEventListener("submit", function (e) {
        e.preventDefault();
        // filled-in trap field = a bot: look successful, send nothing
        if (trap && trap.value) { msg.textContent = "Thanks! Check your inbox and confirm your email, and I'll let you know when the demo is ready."; form.reset(); return; }
        var data = new FormData(form);
        data.delete("website");
        Object.keys(signup.extraFields || {}).forEach(function (k) { data.append(k, signup.extraFields[k]); });
        if (captcha) {
          var token = window.grecaptcha && captcha.widget !== undefined ? window.grecaptcha.getResponse(captcha.widget) : "";
          if (!token) { msg.textContent = "Please tick \u201cI'm not a robot\u201d first."; return; }
          data.set("g-recaptcha-response", token);
        }
        button.disabled = true;
        msg.textContent = "Sending\u2026";
        fetch(signup.formAction, { method: "POST", body: data, headers: { Accept: "application/json" } })
          .then(function (r) { return r.json(); })
          .then(function (j) {
            if (j && j.success) {
              track(p.id + "-signup");
              msg.textContent = "Thanks! Check your inbox and confirm your email, and I'll let you know when the demo is ready.";
              form.reset();
            } else {
              var errs = j && j.errors && j.errors.fields && j.errors.fields.email;
              msg.textContent = errs && errs.length ? errs[0] : "That didn't work. Please try again.";
            }
          })
          .catch(function () { msg.textContent = "That didn't work. Please try again."; })
          .then(function () {
            button.disabled = false;
            if (captcha && window.grecaptcha && captcha.widget !== undefined) window.grecaptcha.reset(captcha.widget);
          });
      });
    }

    // Real interface: looping clips (or still shots) per action and look
    var shot = art.querySelector(".shot");
    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (p.clips || p.screenshots) {
      var img = art.querySelector(".shot-img");
      var video = art.querySelector(".shot-video");
      var caption = art.querySelector(".shot-caption");
      var tabs = art.querySelector(".shot-actions");
      var state = { look: "classic", action: p.clips ? p.clips.actions[0].id : "speakers" };

      if (p.clips) {
        tabs.innerHTML = "";
        tabs.setAttribute("aria-label", "What MonitorR is doing");
        p.clips.actions.forEach(function (a) {
          var b = document.createElement("button");
          b.type = "button"; b.dataset.action = a.id; b.textContent = a.label;
          tabs.appendChild(b);
        });
        img.hidden = true;
        video.hidden = false;
        if (reduceMotion) video.controls = true;
      } else {
        tabs.querySelectorAll("[data-mon]").forEach(function (b) { b.dataset.action = b.dataset.mon; });
      }

      var show = function () {
        if (p.clips) {
          var base = p.clips.path + state.look + "-" + state.action;
          var a = p.clips.actions.filter(function (x) { return x.id === state.action; })[0];
          video.poster = base + ".jpg";
          video.src = base + ".mp4";
          video.setAttribute("aria-label", p.name + ": " + a.caption);
          caption.textContent = a.caption;
          if (!reduceMotion) { var pr = video.play(); if (pr && pr.catch) pr.catch(function () {}); }
        } else {
          img.src = p.screenshots[state.look][state.action];
          img.alt = p.name + " in its " + state.look + " look, with the " + state.action + " on air";
          caption.textContent = "";
        }
        shot.querySelectorAll("[data-action]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.action === state.action)); });
        shot.querySelectorAll("[data-look]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.look === state.look)); });
      };

      shot.addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (!b) return;
        if (b.dataset.action) { state.action = b.dataset.action; track(p.id + "-clip-" + b.dataset.action); }
        if (b.dataset.look) { state.look = b.dataset.look; track(p.id + "-look-" + b.dataset.look); }
        show();
      });
      show();
    } else if (shot) {
      shot.remove();
    }

    list.appendChild(node);
  });
})();
