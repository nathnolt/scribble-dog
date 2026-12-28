/*
  The look of the song lab. It is only added to the page when the lab is opened.
*/

const LAB_STYLE = `#lab{position:fixed;inset:0;z-index:8;background:var(--bg);display:flex;flex-direction:column;font-size:15px}#lab .bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:8px 14px}#lab h2{font-size:32px;margin-right:6px}
#lab button,#lab select{min-height:38px;padding:6px 12px;font:600 15px Outfit,system-ui,sans-serif;color:var(--ink);background:var(--btn);border:0;border-radius:10px}#lab select{max-width:290px}#lab button[aria-pressed=true],#lab .go{background:var(--acc);color:var(--on)}#lab label{display:flex;gap:6px;align-items:center}#lab input[type=range]{width:110px;accent-color:var(--ink)}#lab input[type=checkbox]{width:18px;height:18px;accent-color:var(--ink)}
#lab .cv{flex:1;min-height:180px;position:relative;border-block:2px solid var(--ink);cursor:grab}#lab .map{flex:0 0 46px;position:relative;cursor:pointer}#lab .leg{padding:6px 14px 0;gap:4px 16px;font-size:14px}#lab .leg i{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:5px;vertical-align:-1px}
#lab .inf{min-height:46px;padding:4px 14px;color:var(--dim)}#lab .inf b{color:var(--ink)}#lab .mk{padding-top:0;max-height:92px;overflow:auto}#lab .mk span{background:var(--btn);border-radius:8px;display:inline-flex;align-items:center}#lab .mk span button{min-height:32px;padding:4px 9px;background:none;font-weight:400}#lab textarea{position:absolute;inset:12%;width:76%;height:70%;z-index:3;font:14px/1.45 ui-monospace,monospace;padding:14px;border:3px solid var(--ink);border-radius:12px;background:var(--bg);color:var(--ink)}#lab #toast{position:absolute;top:64px}
@media(max-width:760px){#lab h2{font-size:24px}#lab .bar{padding:5px 8px;gap:5px}#lab .leg{font-size:12px}}`;
