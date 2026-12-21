export const BUILDER_CSS = `
.wb-root{position:fixed;inset:0;z-index:2000;display:flex;flex-direction:column;background:#fff;color:#1e1e1e;font:14px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Oxygen-Sans,Ubuntu,Cantarell,"Helvetica Neue",sans-serif}
.wb-root *{box-sizing:border-box}.wb-center{margin:auto;text-align:center}.wb-center a{color:#3858e9}
.wb-dim{color:#757575}.wb-muted{color:#6b6b6b;font-size:13px}
/* top bar (Gutenberg header) */
.wb-top{display:flex;align-items:center;gap:4px;height:60px;padding:0 12px 0 0;border-bottom:1px solid #e0e0e0;background:#fff;flex:none}
.wb-wp{width:60px;height:60px;display:flex;align-items:center;justify-content:center;background:#1e1e1e;color:#fff;font:700 26px Georgia,serif;text-decoration:none;margin-right:10px}.wb-wp:hover{background:#3858e9}
.wb-ic{height:36px;min-width:36px;padding:0 9px;display:inline-flex;align-items:center;justify-content:center;border:0;border-radius:2px;background:none;color:#1e1e1e;font:inherit;font-size:18px;cursor:pointer;text-decoration:none}
.wb-ic:hover:not(:disabled){background:#f0f0f0}.wb-ic:disabled{opacity:.3;cursor:default}
.wb-ic.on{background:#1e1e1e;color:#fff}.wb-ic-add{background:#1e1e1e;color:#fff;font-size:22px;width:36px;padding:0;margin-right:6px}.wb-ic-add:hover:not(:disabled){background:#3858e9}.wb-ic-add.on{background:#3858e9}
.wb-ic.on:hover:not(:disabled){background:#1e1e1e}.wb-ic-ai.on:hover:not(:disabled){background:#2145e6;color:#fff}.wb-ic-add.on:hover:not(:disabled){background:#2145e6}
.wb-ic-ai{font-size:14px;font-weight:600;color:#3858e9}.wb-ic-ai.on{color:#fff;background:#3858e9}
.wb-doc{flex:1;text-align:center;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13px}.wb-doc-sub{color:#757575}
.wb-save{font-size:13px;color:#757575;margin-right:6px}.wb-save-error{color:#cc1818}.wb-save-dirty{color:#946800}
.wb-tbtn{height:38px;padding:0 14px;display:inline-flex;align-items:center;border:1px solid transparent;border-radius:3px;background:none;color:#1e1e1e;font:inherit;font-size:14px;cursor:pointer;text-decoration:none}
.wb-tbtn:hover{background:#f0f0f0}
.wb-publish{background:#3858e9;color:#fff;font-weight:500;padding:0 16px}.wb-publish:hover{background:#2145e6}
.wb-seg{display:flex;margin:0 6px}.wb-seg button{background:none;border:0;color:#1e1e1e;height:36px;min-width:34px;padding:0 8px;cursor:pointer;font-size:15px;border-radius:2px}.wb-seg button:hover{background:#f0f0f0}.wb-seg .on{background:#f0f0f0;box-shadow:inset 0 -2px #3858e9}
.wb-wide{margin:0 0 10px}.wb-wide button{flex:1;font-size:12px;border:1px solid #ddd;margin:0}
.wb-err{background:#fcf0f1;color:#cc1818;border-bottom:1px solid #f4a2a8;padding:8px 16px;cursor:pointer}
/* buttons */
.wb-btn{background:#fff;color:#1e1e1e;border:1px solid #ccc;border-radius:2px;padding:6px 12px;cursor:pointer;text-decoration:none;font:inherit;display:inline-flex;align-items:center;gap:6px}
.wb-btn:hover:not(:disabled){border-color:#3858e9;color:#3858e9}.wb-btn:disabled{opacity:.4;cursor:default}
.wb-primary{background:#3858e9;border-color:#3858e9;color:#fff}.wb-primary:hover:not(:disabled){background:#2145e6;color:#fff}
.wb-link{background:none;border:0;color:#3858e9;cursor:pointer;padding:0;font:inherit}.wb-link:hover{text-decoration:underline}
/* body + sidebars */
.wb-body{flex:1;display:flex;min-height:0}
.wb-side{width:350px;flex:none;border-right:1px solid #e0e0e0;background:#fff;display:flex;flex-direction:column;min-height:0}
.wb-insp{width:280px;flex:none;border-left:1px solid #e0e0e0;background:#fff;display:flex;flex-direction:column;min-height:0}
.wb-insp-head{display:flex;align-items:center;gap:8px;padding:12px 16px;border-bottom:1px solid #e0e0e0}
.wb-tabs{display:flex;border-bottom:1px solid #e0e0e0;flex:none}.wb-tabs button{flex:1;height:48px;padding:0 8px;background:none;border:0;color:#1e1e1e;cursor:pointer;box-shadow:inset 0 0 0 0 transparent;font:inherit;font-size:14px}
.wb-tabs button:hover:not(:disabled){color:#3858e9}.wb-tabs button:disabled{color:#a7aaad;cursor:default}
.wb-tabs .on{box-shadow:inset 0 -2px 0 0 #3858e9;font-weight:600}
.wb-tabs-top button{height:48px}
.wb-scroll{flex:1;overflow:auto;padding:16px}.wb-hint{margin-top:16px}
.wb-search{width:100%;margin-bottom:8px}
.wb-h4{margin:18px 0 8px;font-size:13px;font-weight:600;color:#1e1e1e}
.wb-tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:4px}
.wb-tile{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;height:78px;background:#f6f7f7;border:1px solid transparent;color:#1e1e1e;border-radius:2px;padding:6px;cursor:pointer;font:inherit;font-size:13px;text-align:center}
.wb-tile:hover{background:#fff;border-color:#3858e9;color:#3858e9}
.wb-tile-icon{display:inline-flex;align-items:center;justify-content:center;min-width:24px;height:24px;font-size:18px;color:#1e1e1e}
.wb-tile:hover .wb-tile-icon{color:#3858e9}
.wb-pattern{display:flex;flex-direction:column;gap:3px;width:100%;text-align:left;background:#f6f7f7;border:1px solid transparent;color:#1e1e1e;border-radius:2px;padding:12px 14px;margin-bottom:8px;cursor:pointer;font:inherit}
.wb-pattern:hover{border-color:#3858e9;background:#fff}.wb-pattern span{color:#757575;font-size:12px}.wb-pattern-icons{letter-spacing:.1em;color:#3858e9!important}
.wb-layer{display:flex;align-items:center;gap:6px;position:relative;padding:6px 6px;border-radius:2px;margin-bottom:2px;cursor:pointer}
.wb-layer:hover{background:#f0f0f0}.wb-layer.on{background:#1e1e1e;color:#fff}.wb-layer.on small,.wb-layer.on .wb-tile-icon,.wb-layer.on .wb-acts button,.wb-layer.on .wb-grip{color:#ddd}.wb-layer.over{outline:2px solid #3858e9}
.wb-grip{color:#a7aaad;cursor:grab;user-select:none}.wb-layer-name{display:flex;flex-direction:column;min-width:0;flex:1;font-weight:500}.wb-layer-name small{font-weight:400;color:#757575;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wb-acts{display:flex;gap:0}.wb-acts button{background:none;border:0;color:#757575;cursor:pointer;padding:2px 6px;border-radius:2px;font:inherit}.wb-acts button:hover:not(:disabled){background:#e0e0e0;color:#1e1e1e}.wb-acts button:disabled{opacity:.3}
/* inspector fields */
.wb-f{margin:0 0 16px;display:flex;flex-direction:column;gap:6px}.wb-lab{font-size:13px;font-weight:600;color:#1e1e1e}
.wb-root input:not([type=checkbox]):not([type=radio]):not([type=file]),.wb-root textarea,.wb-root select{background:#fff!important;border:1px solid #949494!important;color:#1e1e1e!important;border-radius:2px!important;padding:7px 8px;font:inherit;font-size:14px;width:100%;min-height:36px;box-shadow:none}
.wb-root input:focus,.wb-root textarea:focus,.wb-root select:focus{outline:2px solid #3858e9!important;outline-offset:-1px;border-color:#3858e9!important}
.wb-code{font-family:ui-monospace,Menlo,monospace;font-size:12px}
.wb-check{display:flex;gap:8px;align-items:center;font-size:13px}
.wb-group{border:0;border-top:1px solid #e0e0e0;margin:16px 0;padding:12px 0 0}.wb-group legend{font-size:11px;font-weight:600;text-transform:uppercase;padding:0 8px 0 0}
.wb-row-card{border:1px solid #e0e0e0;border-radius:2px;padding:8px 10px;margin:8px 0;background:#f6f7f7}.wb-row-head{display:flex;justify-content:space-between;align-items:center}
.wb-row{display:flex;gap:8px;align-items:center}.wb-thumb{max-width:100%;max-height:120px;object-fit:cover;border-radius:2px;border:1px solid #ddd;align-self:flex-start}
/* canvas */
.wb-stage{flex:1;overflow:auto;background:#f0f0f0;display:flex;justify-content:center;padding:0}
.wb-frame{position:relative;height:100%;min-height:400px;background:#fff;overflow:hidden;transition:width .2s,margin .2s}.wb-frame iframe{width:100%;height:100%;border:0;background:#fff;display:block}
.wb-stage:has(.wb-frame[data-narrow]){padding:24px 0}.wb-frame[data-narrow]{height:calc(100% - 0px);box-shadow:0 0 0 1px #ddd,0 8px 24px #0002}
.wb-empty{position:absolute;inset:auto 0 0 0;background:linear-gradient(#fff0,#fff 30%);padding:70px 24px 24px;text-align:center;color:#1e1e1e}
.wb-empty-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:8px;max-width:760px;margin:12px auto 0}
.wb-note{background:#f6f7f7;border-radius:2px;padding:12px}.wb-note code{background:#fff;padding:1px 4px}.wb-warn{color:#946800;font-size:12px}
.wb-modal{position:fixed;inset:0;background:#0007;display:flex;align-items:center;justify-content:center;z-index:10}.wb-modal-box{background:#fff;border-radius:2px;padding:16px;width:min(760px,92vw);max-height:82vh;overflow:auto;box-shadow:0 10px 40px #0004}
.wb-media{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:8px;margin-top:12px}.wb-media button{border:2px solid transparent;background:#f0f0f0;padding:0;border-radius:2px;cursor:pointer;aspect-ratio:1;overflow:hidden}.wb-media button:hover{border-color:#3858e9}.wb-media img{width:100%;height:100%;object-fit:cover}
kbd{background:#f0f0f0;border:1px solid #ddd;border-radius:2px;padding:0 5px;font-size:11px}
.wb-chip-sel{display:inline-flex;align-items:center;gap:6px;margin:0 0 6px 2px;padding:1px 6px 1px 8px;border:1px solid #3a4a7a;border-radius:3px;color:#9db4ff;font-size:12px}.wb-chip-sel button{background:none;border:0;color:inherit;cursor:pointer}

/* ---- preview overlay (selection like WordPress) ---- */
.wb-ov{position:absolute;pointer-events:none;z-index:5}
.wb-ov-sel{outline:2px solid #3858e9;outline-offset:-2px}
.wb-ov-hover{outline:1px dashed #3858e9;outline-offset:-1px;background:#3858e914}
.wb-ov-tag{position:absolute;left:0;top:0;background:#3858e9;color:#fff;font-size:11px;padding:1px 7px;border-radius:0 0 3px 0}
.wb-ov-bar{position:absolute;left:0;display:flex;align-items:center;background:#1e1e1e;color:#fff;border-radius:2px;pointer-events:auto;height:30px;box-shadow:0 2px 8px #0005}
.wb-ov-bar button{background:none;border:0;color:#fff;height:30px;min-width:28px;cursor:pointer;font-size:14px}.wb-ov-bar button:hover:not(:disabled){background:#3858e9}.wb-ov-bar button:disabled{opacity:.35;cursor:default}
.wb-ov-name{padding:0 10px;font-size:12px;border-right:1px solid #444;white-space:nowrap}
/* ---- AI bar inside the content editor ---- */
.wb-bai{display:flex;align-items:center;gap:8px;margin-top:10px;padding:6px 8px;border:1px solid #c3c4c7;border-radius:999px;background:#fff}
.wb-root .wb-bai input:not([type=checkbox]){flex:1;border:0!important;padding:4px 2px!important;min-height:0!important;border:0!important;outline:0!important;box-shadow:none!important;font-size:14px;background:transparent!important}
.wb-bai-note{margin-top:6px;font-size:13.5px;color:#1e1e1e;background:#f0f6fc;border-radius:6px;padding:6px 10px}.wb-bai-note.err{background:#fcf0f1;color:#8a2424}
/* ---- fold */
.wb-fold{cursor:pointer;user-select:none}.wb-fold:hover{color:#3858e9}.wb-fold .wb-muted{font-weight:400;font-size:12px;margin-left:4px}
/* ---- inline "Ask for changes" bar under the selected element ---- */
.wb-inl.up{flex-direction:column-reverse}.wb-inl{position:absolute;z-index:8;display:flex;flex-direction:column;gap:6px;pointer-events:auto}
.wb-inl-row{display:flex;align-items:center;gap:8px}
.wb-inl-pill{display:flex;align-items:center;gap:8px;background:#fff;border-radius:999px;padding:4px 5px 4px 6px;box-shadow:0 4px 16px #0003,0 0 0 1px #0001}
.wb-inl-av{flex:none;width:22px;height:22px;border-radius:50%;background:linear-gradient(135deg,#3858e9,#8a5cf6);color:#fff;display:flex;align-items:center;justify-content:center;font-size:11px}.wb-inl-av i{font-style:normal;display:inline-block}
.wb-root .wb-inl-pill input:not([type=checkbox]):not([type=radio]):not([type=file]){flex:1;min-width:0;border:0!important;outline:0!important;background:transparent!important;box-shadow:none!important;font-size:13px;color:#1e1e1e!important;padding:4px 2px!important;min-height:0!important}
.wb-inl-send{flex:none;width:24px;height:24px;border-radius:50%;border:0;background:#3858e9;color:#fff;font-size:13px;cursor:pointer}.wb-inl-send:disabled{background:#e3e3e3;color:#999;cursor:default}
.wb-inl-x{flex:none;width:30px;height:30px;border-radius:50%;border:0;background:#1e1e1e;color:#fff;font-size:12px;cursor:pointer;box-shadow:0 6px 24px #0003}.wb-inl-x:hover{background:#3858e9}
.wb-inl-note{background:#1e1e1e;color:#f0f0f0;border-radius:10px;padding:6px 10px;font-size:12.5px;line-height:1.45;box-shadow:0 4px 16px #0003}.wb-inl-note.err{background:#5a1f25}
.wb-inl-note button{background:none;border:0;color:#7fb0ff;text-decoration:underline;cursor:pointer;font:inherit;padding:0}
/* ---- page panel / body editor ---- */
.wb-title-in{flex:1;min-width:120px;font-size:15px;font-weight:600}
.wb-root .wb-top .wb-title-in{border:1px solid transparent!important;background:#f6f7f7!important;height:36px;padding:0 10px}
.wb-root .wb-top .wb-title-in:focus{background:#fff!important}
.wb-badge{padding:2px 9px;border-radius:99px;background:#f0f0f0;font-size:12px;margin:0 4px}.wb-badge.pub{background:#d7f0dd;color:#00632b}
.wb-outline{border:1px solid #3858e9;color:#3858e9}.wb-outline:hover{background:#f0f3ff}
.wb-page{padding:0}.wb-box{border-bottom:1px solid #e0e0e0;padding:0 16px}.wb-box>summary{cursor:pointer;font-weight:600;padding:13px 0;list-style:none}.wb-box>summary::before{content:'▸ ';color:#757575}.wb-box[open]>summary::before{content:'▾ '}.wb-box[open]{padding-bottom:12px}
.wb-misc{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px}.wb-misc li{display:flex;justify-content:space-between;align-items:center;gap:8px}.wb-misc li>span:first-child{color:#757575;flex:none}.wb-misc select,.wb-misc input{max-width:160px}
.wb-misc a{color:#3858e9;margin-left:6px;font-weight:400}
.wb-trash{background:none;border:0;color:#cc1818;cursor:pointer;padding:0;font:inherit;text-decoration:underline}
.wb-checklist{max-height:150px;overflow:auto;border:1px solid #ddd;padding:6px 8px;display:flex;flex-direction:column;gap:4px;border-radius:2px}
.wb-body-box{width:min(980px,94vw);height:86vh;display:flex;flex-direction:column}.wb-body-frame{flex:1;min-height:0;width:100%;border:1px solid #ddd;margin-top:8px;background:#fff;font-size:13px}
.wb-toolbar{display:flex;flex-wrap:wrap;gap:2px;align-items:center;margin-top:10px;padding:6px;border:1px solid #ddd;background:#f6f7f7}
.wb-tb{min-width:30px;height:30px;padding:0 7px;border:0;border-radius:2px;background:none;cursor:pointer;font:inherit;color:#1e1e1e}.wb-tb:hover{background:#e0e0e0}
/* ---- AI: terminal-style dock at the bottom (Claude Code / Codex feel) ---- */
.wb-dock{flex:none;background:#0d1117;color:#d7dce4;border-top:1px solid #30363d;font:15px/1.6 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;position:relative;display:flex;flex-direction:column;z-index:3}
.wb-dock-grip{position:absolute;top:-4px;left:0;right:0;height:8px;cursor:ns-resize}.wb-dock-grip:hover{background:#3858e955}
.wb-dock-head{display:flex;justify-content:space-between;align-items:center;padding:8px 16px;border-bottom:1px solid #21262d;font-size:14px}
.wb-dock .wb-dim{color:#7d8590}
.wb-dock-acts button{background:none;border:0;color:#7d8590;cursor:pointer;font:inherit;padding:0 6px}.wb-dock-acts button:hover{color:#fff}
.wb-term{overflow:auto;padding:14px 16px;display:flex;flex-direction:column;gap:14px}
.wb-term-welcome{display:flex;flex-direction:column;gap:3px;align-items:flex-start}
.wb-term-sug{background:none;border:0;color:#d7dce4;font:inherit;cursor:pointer;padding:0 0 0 12px;text-align:left}.wb-term-sug:hover{color:#79c0ff;text-decoration:underline}
.wb-term-msg{display:flex;gap:10px;align-items:flex-start}
.wb-term-mark{flex:none;width:18px;color:#7d8590;text-align:center}.wb-term-msg.user .wb-term-mark{color:#79c0ff}.wb-term-msg.assistant .wb-term-mark{color:#3fb950}.wb-term-msg.err .wb-term-mark,.wb-term-msg.err .wb-term-body{color:#ff7b72}
.wb-term-msg.user .wb-term-body{color:#fff}
.wb-term-body{min-width:0;flex:1}.wb-text-out{white-space:pre-wrap;word-wrap:break-word}
.wb-term-prop{margin-top:6px;display:flex;flex-direction:column;gap:3px;align-items:flex-start}
.wb-term-warn{color:#d29922}.wb-term-ok{color:#3fb950}.wb-term-ok button{margin-left:6px}.wb-term-ok button{background:none;border:0;color:#79c0ff;font:inherit;cursor:pointer;text-decoration:underline}
.wb-term-apply{background:#238636;border:1px solid #2ea043;color:#fff;font:inherit;padding:2px 12px;border-radius:3px;cursor:pointer;margin-top:3px}.wb-term-apply:hover{background:#2ea043}
.wb-scope{display:flex;align-items:center;gap:8px;margin:0 0 8px;font-size:14px;flex-wrap:wrap}
.wb-scope button{background:none;border:1px solid #30363d;color:#9da7b3;border-radius:99px;padding:3px 12px;font:inherit;cursor:pointer}.wb-scope button:hover:not(:disabled){color:#fff;border-color:#58a6ff}.wb-scope button:disabled{opacity:.5;cursor:default}
.wb-scope button.on{background:#1f3a6e;border-color:#3858e9;color:#fff}.wb-scope .wb-scope-x{border:0;padding:0 4px}
.wb-term-diff{display:flex;flex-direction:column;font-size:14px}.wb-del{color:#ff7b72}.wb-add{color:#3fb950}
.wb-spin{display:inline-block;animation:wbspin 1.1s linear infinite}@keyframes wbspin{to{transform:rotate(360deg)}}
.wb-prompt{padding:8px 14px 10px;border-top:1px solid #21262d}
.wb-prompt-row{display:flex;align-items:flex-start;gap:10px;background:#161b22;border:1px solid #30363d;border-radius:6px;padding:9px 10px 9px 14px}
.wb-prompt-row:focus-within{border-color:#58a6ff}
.wb-prompt-row .wb-term-mark{color:#79c0ff;margin-top:1px}
.wb-root .wb-prompt-row textarea{background:transparent!important;border:0!important;outline:0!important;color:#e6edf3!important;resize:none;padding:0!important;min-height:24px;max-height:160px;line-height:1.6;font:inherit;font-size:15px;flex:1}
.wb-root .wb-prompt-row textarea::placeholder{color:#6e7681}
.wb-send{flex:none;height:30px;padding:0 12px;font-size:14px;border-radius:4px;border:1px solid #30363d;background:#21262d;color:#c9d1d9;font:inherit;cursor:pointer}.wb-send:hover:not(:disabled){background:#30363d}.wb-send:disabled{opacity:.35;cursor:default}

/* ---- Ask bar: dark, larger; element shimmer while the assistant works ---- */
.wb-inl-pill{position:relative;gap:12px;padding:7px 8px 7px 10px;min-height:52px;background:#0f1f26;color:#e6f4f1;box-shadow:0 0 0 1.5px #2bb3a3,0 0 0 5px #2bb3a326,0 14px 40px #000c}
.wb-inl-av{width:32px;height:32px;font-size:14px;background:#2bb3a3;color:#06201c;border:0;font-weight:700}
.wb-root .wb-inl-pill input:not([type=checkbox]):not([type=radio]):not([type=file]){font-size:15px;color:#f2fbf9!important;padding:6px 2px!important}
.wb-root .wb-inl-pill input::placeholder{color:#7fa8a2}
.wb-inl-send{width:36px;height:36px;font-size:16px;background:#2bb3a3;color:#06201c;font-weight:700}.wb-inl-send:hover:not(:disabled){background:#4fd1c1}.wb-inl-send:disabled{background:#1c3a40;color:#5f8a86}
.wb-inl-x{width:36px;height:36px;font-size:13px;background:#0f1f26;box-shadow:0 0 0 1.5px #2bb3a3,0 10px 30px #000b}.wb-inl-x:hover{background:#1c3a40}
.wb-inl-note{background:#0f1f26;color:#e6f4f1;font-size:13.5px;padding:10px 14px;border-radius:14px;box-shadow:0 0 0 1px #2bb3a380,0 12px 36px #000b}.wb-inl-note.err{background:#2a1517;color:#ffb4ab;box-shadow:0 0 0 1px #ef444480}
.wb-inl-note button{color:#5eead4}
.wb-inl-pill.busy::before{content:'';position:absolute;left:14px;right:14px;bottom:0;height:2px;border-radius:2px;background:linear-gradient(90deg,transparent,#2bb3a3,transparent);background-size:40% 100%;background-repeat:no-repeat;animation:wbbar 1.3s ease-in-out infinite}
.wb-inl-pill.busy .wb-inl-av i{color:#06201c}
.wb-dots{display:inline-flex;gap:3px;margin-left:6px;vertical-align:middle}.wb-dots i{width:4px;height:4px;border-radius:50%;background:#2bb3a3;animation:wbdot 1.1s ease-in-out infinite}.wb-dots i:nth-child(2){animation-delay:.15s}.wb-dots i:nth-child(3){animation-delay:.3s}
.wb-inl-status{flex:1;min-width:0;font-size:14.5px;color:#bfe9e3;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wb-ov.working{overflow:hidden;outline:2px solid #2bb3a3cc;outline-offset:-2px;animation:wbbreath 1.8s ease-in-out infinite}
.wb-ov.working::before{content:'';position:absolute;inset:0;background:linear-gradient(100deg,transparent 35%,#2bb3a340 50%,transparent 65%);background-size:250% 100%;animation:wbsweep 1.6s linear infinite;pointer-events:none}
.wb-ov.working::after{content:'';position:absolute;inset:0;background:#0000002e;pointer-events:none}
.wb-ov.done{animation:wbdone 1s ease-out 1}
@keyframes wbbar{0%{background-position:-60% 0}100%{background-position:160% 0}}
@keyframes wbdot{0%,80%,100%{opacity:.25;transform:translateY(0)}40%{opacity:1;transform:translateY(-3px)}}
@keyframes wbbreath{0%,100%{outline-color:#2bb3a355}50%{outline-color:#2bb3a3}}
@keyframes wbsweep{from{background-position:150% 0}to{background-position:-100% 0}}
@keyframes wbdone{0%{box-shadow:inset 0 0 0 3px #2bb3a3}100%{box-shadow:inset 0 0 0 3px #2bb3a300}}

/* ---- AI dock: clean chat look ---- */
.wb-dock{background:#0f1a20;border-top:1px solid #1f3a40;font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;font-size:14.5px;line-height:1.6}
.wb-dock-head{padding:10px 18px;border-bottom:1px solid #1b3238;background:#0c161b}
.wb-dock-head b{font-size:14px;font-weight:650;color:#f2fbf9;letter-spacing:.01em}
.wb-dock-model{margin-left:10px;padding:2px 9px;border-radius:99px;background:#16303a;color:#7fd6ca;font-size:11.5px;font-weight:600}
.wb-dock .wb-dim{color:#7fa0a6}
.wb-dock-acts button{border-radius:7px;padding:4px 9px;color:#8fb0b5}.wb-dock-acts button:hover{background:#16303a;color:#fff}
.wb-term{padding:20px 22px;gap:16px;scrollbar-width:thin}
.wb-term-welcome{gap:8px;max-width:760px}
.wb-wl-title{font-size:18px;font-weight:650;color:#f2fbf9}
.wb-wl-sub{color:#8fb0b5;max-width:640px}
.wb-wl-chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
.wb-term-sug{padding:8px 14px!important;border:1px solid #23454d!important;border-radius:99px;background:#11242b!important;color:#cde9e5!important;font-size:13.5px;text-decoration:none!important;transition:border-color .15s,background .15s}
.wb-term-sug:hover{border-color:#2bb3a3!important;background:#163239!important;color:#fff!important}
.wb-term-msg{gap:12px;align-items:flex-start;max-width:900px}
.wb-term-mark{width:auto;min-width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;background:#16303a;color:#7fd6ca!important}
.wb-term-msg.assistant .wb-term-mark{background:#2bb3a3;color:#06201c!important}
.wb-term-msg.user .wb-term-mark{background:#243b44;color:#cde9e5!important;border-radius:99px;padding:0 10px;font-size:11px}
.wb-term-msg.err .wb-term-mark{background:#3a1b1d;color:#ffb4ab!important}
.wb-term-msg.user .wb-term-body{background:#16303a;border-radius:14px;padding:9px 14px;color:#f2fbf9}
.wb-term-msg.assistant .wb-term-body{color:#dcefec;padding-top:4px}
.wb-term-prop{margin-top:10px;padding:10px 12px;border:1px solid #1f3a40;border-radius:10px;background:#0c1a20;gap:5px;font-size:13.5px}
.wb-term-ok{color:#5eead4}.wb-term-ok button,.wb-term-ok button:hover{color:#9ff0e4}
.wb-prompt{padding:10px 18px 16px;border-top:1px solid #1b3238;background:#0c161b}
.wb-scope{margin-bottom:10px;font-size:13px}
.wb-scope button{border-color:#23454d;color:#8fb0b5;padding:4px 12px}.wb-scope button:hover:not(:disabled){border-color:#2bb3a3;color:#fff}
.wb-scope button.on{background:#163a40;border-color:#2bb3a3;color:#e6fbf8}
.wb-prompt-row{align-items:center;background:#11242b;border:1px solid #23454d;border-radius:14px;padding:8px 8px 8px 16px;box-shadow:0 6px 20px #0006}
.wb-prompt-row:focus-within{border-color:#2bb3a3;box-shadow:0 0 0 3px #2bb3a326,0 6px 20px #0006}
.wb-root .wb-prompt-row textarea{font-size:15px;color:#f2fbf9!important}.wb-root .wb-prompt-row textarea::placeholder{color:#6f9096}
.wb-send{width:38px;height:38px;padding:0;border-radius:11px;border:0;background:#2bb3a3;color:#06201c;font-size:18px;font-weight:700}.wb-send:hover:not(:disabled){background:#4fd1c1}.wb-send:disabled{background:#1c3a40;color:#5f8a86;opacity:1}
.wb-term-apply{background:#2bb3a3;border-color:#2bb3a3;color:#06201c;border-radius:8px;font-weight:600}.wb-term-apply:hover{background:#4fd1c1}

.wb-root .wb-row>*{min-width:0}.wb-root .wb-group .wb-f{min-width:0}.wb-root .wb-group input:not([type=checkbox]):not([type=color]),.wb-root .wb-group select,.wb-root .wb-group textarea{max-width:100%;min-width:0;box-sizing:border-box}

/* inspector: nothing may push past the panel edge; clear spacing between control rows */
.wb-root fieldset.wb-group{min-width:0!important;width:100%;max-width:100%;box-sizing:border-box;margin:14px 0 0;padding:12px 12px 4px}
.wb-root .wb-insp .wb-scroll{overflow-x:hidden}
.wb-root .wb-group .wb-row{display:flex;flex-wrap:wrap;gap:6px 8px;margin:0 0 12px}
.wb-root .wb-group .wb-row>.wb-f{margin:0}
.wb-root .wb-group .wb-row>input:not([type=color]):not([type=checkbox]){flex:1 1 0;min-width:0}
.wb-root .wb-group .wb-row>input[type=color]{flex:none}
.wb-root .wb-group .wb-f{margin:0 0 12px}
.wb-root .wb-group .wb-btn{min-width:34px;padding:6px 9px}
`
