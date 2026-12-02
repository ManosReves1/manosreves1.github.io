/*
  Hermano Audio — plugin list.
  To add a plugin, copy one block below and change its fields.
  To switch a demo on, set status to "available" and paste the download links
  (for example from a GitHub Release: https://github.com/<you>/<repo>/releases/download/<tag>/<file>).

  status: "soon"      -> buttons show "Coming soon" and the notify form is offered
          "available" -> buttons link to the mac / windows files below
*/
window.HERMANO_PLUGINS = [
  {
    id: "monitorr",
    name: "MonitorR",
    kicker: "Control Room for AU & VST3 DAWs",
    summary:
      "Switch between speakers and headphones with one system-wide shortcut, even while your DAW sits in the background. DIM and MONO are one keypress away, on shortcuts you choose.",
    features: [
      { title: "Speakers ⇄ headphones", text: "One system-wide shortcut flips your monitoring. It works while your DAW is in the background." },
      { title: "DIM", text: "Drop the level for a quick chat or a phone call without touching your monitor knob." },
      { title: "MONO", text: "Check your mix in mono instantly, on a shortcut you pick." },
      { title: "Your shortcuts", text: "Set the keys for switching, DIM and MONO to whatever fits your hands." }
    ],
    // Real interface shots (rendered from the plugin itself), per look and per monitor state
    screenshots: {
      classic: { speakers: "assets/monitorr-classic-speakers.png", headphones: "assets/monitorr-classic-headphones.png" },
      unique:  { speakers: "assets/monitorr-unique-speakers.png",  headphones: "assets/monitorr-unique-headphones.png" }
    },
    // Looping clips rendered from the plugin itself: assets/clips/monitorr-<look>-<action>.mp4 (+ .jpg poster)
    clips: {
      path: "assets/clips/monitorr-",
      actions: [
        { id: "switch", label: "Switch", caption: "One shortcut flips speakers \u21c4 headphones, even while your DAW is in the background." },
        { id: "dim",    label: "DIM",    caption: "DIM drops the level by 20 dB for a quick chat. Click again to come back." },
        { id: "mono",   label: "MONO",   caption: "MONO folds the mix to mono so you can check it in one click." }
      ]
    },
    formats: ["AU", "VST3"],
    platforms: ["macOS"],          // add "Windows" (and a windows link) when a Windows build exists
    version: "Demo beta",
    status: "soon",
    downloads: {
      mac: ""       // e.g. https://github.com/<you>/<repo>/releases/download/monitorr-beta-1/MonitorR-Demo-mac.pkg
    }
  }
];

/*
  Optional: email sign-up for "tell me when the demo is out".
  Leave formAction empty to hide the form. Paste the form endpoint from a
  newsletter service (for example Buttondown, MailerLite or Formspree) to turn it on.
*/
window.HERMANO_SIGNUP = {
  // MailerLite embedded form "MonitorR demo" (Forms > Embedded forms > Embed > HTML: the form's action)
  formAction: "https://assets.mailerlite.com/jsonp/2834936/forms/205557447918618065/subscribe",
  emailField: "fields[email]",
  extraFields: { "ml-submit": "1", "anticsrf": "true" },
  // reCAPTCHA is OFF in MailerLite (double opt-in stops fake signups instead).
  // If you ever switch it back on there, put MailerLite's site key here:
  // "6Lf1KHQUAAAAAFNKEX1hdSWCS3mRMv4FlFaNslaD"
  recaptchaSiteKey: ""
};
