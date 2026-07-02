(() => {
  const STYLE_ID = "honor-room-style";
  const ROOT_ID = "honor-room-root";

  const styles = "* {\n  box-sizing: border-box;\n}\n\n:root {\n  --ink: #17202a;\n  --muted: #64707d;\n  --line: #d8ded8;\n  --paper: #f7f8f2;\n  --surface: #ffffff;\n  --forest: #0d3b36;\n  --teal: #176b73;\n  --brass: #a86f22;\n  --wine: #8d2f3f;\n  --blue: #284d89;\n  --shadow: 0 18px 50px rgba(16, 29, 36, .12);\n}\n\nbody {\n  margin: 0;\n  min-height: 100vh;\n  font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", \"PingFang SC\", \"Microsoft YaHei\", sans-serif;\n  color: var(--ink);\n  background:\n    linear-gradient(90deg, rgba(13, 59, 54, .08) 0 1px, transparent 1px 100%),\n    linear-gradient(180deg, rgba(168, 111, 34, .07) 0 1px, transparent 1px 100%),\n    #eef2eb;\n  background-size: 34px 34px;\n}\n\nbutton,\ninput,\nselect,\ntextarea {\n  font: inherit;\n}\n\nbutton {\n  min-height: 40px;\n  border: 1px solid transparent;\n  border-radius: 8px;\n  padding: 0 13px;\n  background: var(--forest);\n  color: #fff;\n  font-weight: 800;\n  cursor: pointer;\n}\n\nbutton:disabled {\n  cursor: not-allowed;\n  opacity: .48;\n}\n\ninput,\nselect,\ntextarea {\n  width: 100%;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  background: #fff;\n  color: var(--ink);\n  outline: none;\n}\n\ninput,\nselect {\n  min-height: 40px;\n  padding: 0 12px;\n}\n\ntextarea {\n  min-height: 82px;\n  padding: 10px 12px;\n  resize: vertical;\n}\n\ninput:focus,\nselect:focus,\ntextarea:focus {\n  border-color: var(--teal);\n  box-shadow: 0 0 0 3px rgba(23, 107, 115, .16);\n}\n\n.icon {\n  width: 18px;\n  height: 18px;\n  stroke-width: 2.2;\n}\n\n.icon-btn {\n  width: 40px;\n  min-width: 40px;\n  padding: 0;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n}\n\n.image-layer {\n  position: relative;\n}\n\n.view-award-btn {\n  position: absolute;\n  top: 8px;\n  right: 8px;\n  min-height: 34px;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 0 10px;\n  border-color: rgba(23, 32, 42, .16);\n  background: rgba(255, 255, 255, .92);\n  color: var(--ink);\n  box-shadow: 0 8px 18px rgba(23, 32, 42, .12);\n}\n\n.ghost {\n  background: #fff;\n  border-color: var(--line);\n  color: var(--ink);\n}\n\n.danger {\n  background: var(--wine);\n}\n\n.brass {\n  background: var(--brass);\n}\n\n.app {\n  min-height: 100vh;\n  display: grid;\n  grid-template-rows: auto 1fr;\n}\n\n.topbar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 18px;\n  padding: 20px 24px 16px;\n  border-bottom: 1px solid rgba(23, 32, 42, .12);\n  background: rgba(247, 248, 242, .9);\n  backdrop-filter: blur(14px);\n  position: sticky;\n  top: 0;\n  z-index: 20;\n}\n\n.brand {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  min-width: 220px;\n}\n\n.brand-mark {\n  width: 44px;\n  height: 44px;\n  border-radius: 8px;\n  display: grid;\n  place-items: center;\n  color: #fff;\n  background:\n    linear-gradient(135deg, var(--forest), var(--teal) 55%, var(--brass));\n  box-shadow: 0 10px 26px rgba(13, 59, 54, .22);\n}\n\nh1 {\n  margin: 0;\n  font-size: 24px;\n  line-height: 1.15;\n}\n\n.title-row {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n\n.status-badge {\n  min-height: 26px;\n  display: inline-flex;\n  align-items: center;\n  border-radius: 999px;\n  padding: 0 10px;\n  background: #e8eee9;\n  color: var(--forest);\n  font-size: 12px;\n  font-weight: 900;\n}\n\n.status-badge.editing {\n  background: #fff1d6;\n  color: #7c4514;\n}\n\n.brand small {\n  display: block;\n  margin-top: 4px;\n  color: var(--muted);\n  font-size: 13px;\n  font-weight: 700;\n}\n\n.top-actions {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  flex-wrap: wrap;\n  gap: 10px;\n}\n\n.search {\n  position: relative;\n  width: min(300px, 34vw);\n}\n\n.search .icon {\n  position: absolute;\n  left: 12px;\n  top: 11px;\n  color: var(--muted);\n}\n\n.search input {\n  padding-left: 38px;\n}\n\n.workspace {\n  display: grid;\n  grid-template-columns: 280px minmax(0, 1fr) 360px;\n  gap: 18px;\n  padding: 18px 24px 24px;\n}\n\n.side,\n.detail,\n.room-wrap {\n  border: 1px solid rgba(23, 32, 42, .12);\n  border-radius: 8px;\n  background: rgba(255, 255, 255, .82);\n  box-shadow: var(--shadow);\n}\n\n.side {\n  align-self: start;\n  overflow: hidden;\n}\n\n.side-head {\n  padding: 18px;\n  background: var(--forest);\n  color: #fff;\n}\n\n.side-head strong {\n  display: block;\n  font-size: 19px;\n}\n\n.side-head span {\n  display: block;\n  margin-top: 6px;\n  color: rgba(255, 255, 255, .72);\n  font-size: 13px;\n}\n\n.stat-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 1px;\n  background: rgba(23, 32, 42, .1);\n}\n\n.stat {\n  padding: 16px;\n  background: #fff;\n}\n\n.stat-value {\n  font-size: 26px;\n  line-height: 1;\n  font-weight: 900;\n}\n\n.stat-label {\n  margin-top: 6px;\n  color: var(--muted);\n  font-size: 12px;\n  font-weight: 800;\n}\n\n.filter-area {\n  padding: 16px;\n}\n\n.section-title {\n  margin: 0 0 10px;\n  color: #39444f;\n  font-size: 13px;\n  font-weight: 900;\n}\n\n.filter-list {\n  display: grid;\n  gap: 8px;\n}\n\n.filter-btn {\n  min-height: 36px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  border-color: var(--line);\n  background: #fff;\n  color: var(--ink);\n}\n\n.filter-btn.active {\n  background: #163f47;\n  border-color: #163f47;\n  color: #fff;\n}\n\n.filter-btn span {\n  max-width: 185px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.year-filter {\n  margin-top: 16px;\n}\n\n.room-wrap {\n  min-width: 0;\n  overflow: hidden;\n}\n\n.room-top {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 14px 16px;\n  border-bottom: 1px solid rgba(23, 32, 42, .1);\n  background: rgba(255, 255, 255, .8);\n}\n\n.room-tabs {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n\n.tab-btn {\n  min-height: 34px;\n  padding: 0 11px;\n  border-color: var(--line);\n  background: #fff;\n  color: var(--ink);\n}\n\n.tab-btn.active {\n  background: var(--blue);\n  border-color: var(--blue);\n  color: #fff;\n}\n\n.room {\n  min-height: 460px;\n  padding: 26px;\n  position: relative;\n  overflow: hidden;\n  background:\n    linear-gradient(90deg, rgba(23, 32, 42, .12) 0 1px, transparent 1px 100%),\n    linear-gradient(180deg, rgba(23, 32, 42, .09) 0 1px, transparent 1px 100%),\n    linear-gradient(180deg, #dde6df 0%, #f5f0df 58%, #b8a88e 58%, #968469 100%);\n  background-size: 72px 72px, 72px 72px, auto;\n}\n\n.room::before,\n.room::after {\n  content: \"\";\n  position: absolute;\n  left: 5%;\n  right: 5%;\n  height: 9px;\n  border-radius: 8px;\n  background: linear-gradient(90deg, #7f5b2a, #d3a951, #7f5b2a);\n  box-shadow: 0 10px 18px rgba(55, 40, 20, .25);\n}\n\n.room::before {\n  top: 96px;\n}\n\n.room::after {\n  top: 292px;\n}\n\n.stage {\n  position: relative;\n  z-index: 1;\n  min-height: 390px;\n  display: grid;\n  grid-template-columns: minmax(250px, 1.15fr) minmax(270px, .85fr);\n  align-items: center;\n  gap: 26px;\n}\n\n.featured-frame {\n  width: min(560px, 100%);\n  margin: 0 auto;\n  padding: 16px;\n  position: relative;\n  border: 10px solid #66481f;\n  border-radius: 8px;\n  background: #efe7d4;\n  box-shadow:\n    0 18px 38px rgba(26, 26, 18, .28),\n    inset 0 0 0 1px rgba(255, 255, 255, .7);\n  transform: perspective(900px) rotateY(3deg);\n}\n\n.featured-frame img {\n  display: block;\n  width: 100%;\n  aspect-ratio: 16 / 11;\n  object-fit: cover;\n  border-radius: 4px;\n  background: #fff;\n}\n\n.featured-caption {\n  margin-top: 12px;\n  display: grid;\n  grid-template-columns: 1fr auto;\n  gap: 10px;\n  align-items: center;\n}\n\n.featured-caption strong {\n  display: block;\n  font-size: 20px;\n  line-height: 1.25;\n}\n\n.featured-caption span {\n  color: var(--muted);\n  font-size: 13px;\n  font-weight: 800;\n}\n\n.medal {\n  width: 54px;\n  height: 54px;\n  border-radius: 50%;\n  display: grid;\n  place-items: center;\n  color: #fff;\n  font-size: 14px;\n  font-weight: 900;\n  background: radial-gradient(circle at 34% 26%, #f8df89, #b4741d 58%, #775015 100%);\n}\n\n.shelf {\n  align-self: stretch;\n  display: grid;\n  align-content: center;\n  gap: 12px;\n}\n\n.shelf-row {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 12px;\n}\n\n.mini-plaque {\n  border: 1px solid rgba(102, 72, 31, .34);\n  border-radius: 8px;\n  padding: 12px;\n  background: rgba(255, 255, 255, .75);\n  box-shadow: 0 12px 24px rgba(38, 34, 28, .15);\n}\n\n.mini-plaque img {\n  width: 100%;\n  aspect-ratio: 4 / 3;\n  object-fit: cover;\n  border-radius: 5px;\n  display: block;\n  background: #fff;\n}\n\n.mini-plaque strong {\n  display: block;\n  margin-top: 9px;\n  min-height: 38px;\n  font-size: 14px;\n  line-height: 1.35;\n}\n\n.gallery {\n  padding: 16px;\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 12px;\n}\n\n.award-card {\n  position: relative;\n  min-width: 0;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  overflow: hidden;\n  background: #fff;\n  cursor: pointer;\n  transition: transform .16s ease, box-shadow .16s ease, border-color .16s ease;\n}\n\n.award-card:hover,\n.award-card.active {\n  transform: translateY(-2px);\n  border-color: var(--teal);\n  box-shadow: 0 14px 30px rgba(23, 107, 115, .14);\n}\n\n.award-card img {\n  display: block;\n  width: 100%;\n  aspect-ratio: 16 / 11;\n  object-fit: cover;\n  background: #f7f8f2;\n}\n\n.award-card-body {\n  padding: 12px;\n}\n\n.pill-row {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  margin-bottom: 8px;\n}\n\n.pill {\n  display: inline-flex;\n  align-items: center;\n  min-height: 23px;\n  max-width: 100%;\n  border-radius: 999px;\n  padding: 0 8px;\n  color: #fff;\n  background: var(--teal);\n  font-size: 12px;\n  font-weight: 900;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.pill.brass-pill {\n  background: var(--brass);\n}\n\n.award-card h2 {\n  margin: 0;\n  font-size: 16px;\n  line-height: 1.35;\n}\n\n.award-card p {\n  margin: 8px 0 0;\n  color: var(--muted);\n  font-size: 13px;\n  line-height: 1.45;\n}\n\n.card-actions {\n  position: absolute;\n  top: 8px;\n  right: 8px;\n  display: flex;\n  gap: 6px;\n}\n\n.card-actions .icon-btn {\n  width: 34px;\n  min-width: 34px;\n  min-height: 34px;\n  color: var(--ink);\n  background: rgba(255, 255, 255, .9);\n  border-color: rgba(23, 32, 42, .14);\n}\n\n.empty {\n  padding: 40px 18px;\n  color: var(--muted);\n  text-align: center;\n  font-weight: 800;\n}\n\n.detail {\n  align-self: start;\n  overflow: hidden;\n}\n\n.detail-media {\n  position: relative;\n}\n\n.detail-cover {\n  width: 100%;\n  aspect-ratio: 16 / 11;\n  object-fit: cover;\n  display: block;\n  background: #f5f5ed;\n}\n\n.detail-body {\n  padding: 18px;\n}\n\n.detail-kicker {\n  color: var(--brass);\n  font-size: 13px;\n  font-weight: 900;\n}\n\n.detail h2 {\n  margin: 8px 0 12px;\n  font-size: 24px;\n  line-height: 1.24;\n}\n\n.meta-list {\n  display: grid;\n  gap: 8px;\n  margin: 14px 0;\n}\n\n.meta-item {\n  display: grid;\n  grid-template-columns: 76px 1fr;\n  gap: 10px;\n  color: var(--muted);\n  font-size: 14px;\n}\n\n.meta-item strong {\n  color: var(--ink);\n}\n\n.summary {\n  margin: 14px 0 0;\n  padding-top: 14px;\n  border-top: 1px solid var(--line);\n  color: #39444f;\n  font-size: 14px;\n  line-height: 1.7;\n}\n\n.detail-actions {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  padding: 0 18px 18px;\n}\n\n.modal {\n  position: fixed;\n  inset: 0;\n  z-index: 50;\n  display: grid;\n  place-items: center;\n  padding: 20px;\n  background: rgba(14, 22, 24, .52);\n}\n\n.modal[hidden] {\n  display: none;\n}\n\n.dialog {\n  width: min(840px, 100%);\n  max-height: min(760px, calc(100vh - 40px));\n  overflow: auto;\n  border-radius: 8px;\n  background: #fff;\n  box-shadow: 0 26px 70px rgba(0, 0, 0, .28);\n}\n\n.auth-dialog {\n  width: min(420px, 100%);\n}\n\n.auth-body {\n  display: grid;\n  gap: 10px;\n  padding: 18px;\n}\n\n.auth-body p {\n  margin: 0;\n  color: var(--muted);\n  font-size: 14px;\n  line-height: 1.6;\n}\n\n.dialog-head {\n  position: sticky;\n  top: 0;\n  z-index: 1;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 14px;\n  padding: 16px 18px;\n  border-bottom: 1px solid var(--line);\n  background: #fff;\n}\n\n.dialog-head h2 {\n  margin: 0;\n  font-size: 20px;\n}\n\n.form-grid {\n  display: grid;\n  grid-template-columns: minmax(260px, .9fr) minmax(280px, 1.1fr);\n  gap: 18px;\n  padding: 18px;\n}\n\n.upload-preview {\n  border: 1px dashed #aab7b1;\n  border-radius: 8px;\n  padding: 12px;\n  background: #f6f8f5;\n}\n\n.upload-preview img {\n  display: block;\n  width: 100%;\n  aspect-ratio: 16 / 11;\n  object-fit: cover;\n  border-radius: 5px;\n  background: #fff;\n}\n\n.original-box {\n  margin-top: 14px;\n  padding-top: 12px;\n  border-top: 1px solid var(--line);\n}\n\n.original-preview {\n  margin-top: 8px;\n  border: 1px solid var(--line);\n  background: #fff;\n}\n\n.original-preview.empty {\n  display: grid;\n  place-items: center;\n  aspect-ratio: 16 / 11;\n  color: var(--muted);\n  font-size: 13px;\n  font-weight: 800;\n}\n\n.upload-preview input {\n  margin-top: 10px;\n}\n\n.upload-actions {\n  margin-top: 10px;\n}\n\n.fields {\n  display: grid;\n  gap: 12px;\n}\n\n.field {\n  display: grid;\n  gap: 6px;\n}\n\n.field label,\n.upload-preview label {\n  color: #39444f;\n  font-size: 13px;\n  font-weight: 900;\n}\n\n.two-col {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 10px;\n}\n\n.dialog-actions {\n  display: flex;\n  justify-content: flex-end;\n  flex-wrap: wrap;\n  gap: 10px;\n  padding: 0 18px 18px;\n}\n\n.toast {\n  position: fixed;\n  left: 50%;\n  bottom: 22px;\n  z-index: 70;\n  transform: translateX(-50%) translateY(18px);\n  min-width: min(420px, calc(100vw - 32px));\n  border-radius: 8px;\n  padding: 12px 16px;\n  background: #142528;\n  color: #fff;\n  box-shadow: 0 16px 38px rgba(0, 0, 0, .22);\n  opacity: 0;\n  pointer-events: none;\n  transition: opacity .18s ease, transform .18s ease;\n  font-weight: 800;\n  text-align: center;\n}\n\n.toast.show {\n  opacity: 1;\n  transform: translateX(-50%) translateY(0);\n}\n\n.viewer-dialog {\n  width: min(980px, calc(100vw - 36px));\n  max-height: calc(100vh - 36px);\n  border-radius: 8px;\n  background: #fff;\n  box-shadow: 0 26px 70px rgba(0, 0, 0, .28);\n  overflow: hidden;\n}\n\n.viewer-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 14px;\n  padding: 14px 16px;\n  border-bottom: 1px solid var(--line);\n}\n\n.viewer-head strong {\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.viewer-dialog img {\n  display: block;\n  width: 100%;\n  max-height: calc(100vh - 112px);\n  object-fit: contain;\n  background: #111;\n}\n\n@media (max-width: 1180px) {\n  .workspace {\n    grid-template-columns: 250px minmax(0, 1fr);\n  }\n\n  .detail {\n    grid-column: 1 / -1;\n  }\n\n  .detail {\n    display: grid;\n    grid-template-columns: minmax(240px, 360px) 1fr;\n  }\n\n  .detail-actions {\n    grid-column: 2;\n  }\n}\n\n@media (max-width: 900px) {\n  .topbar {\n    position: static;\n    align-items: flex-start;\n    flex-direction: column;\n  }\n\n  .top-actions {\n    width: 100%;\n    justify-content: flex-start;\n  }\n\n  .search {\n    width: 100%;\n  }\n\n  .workspace {\n    grid-template-columns: 1fr;\n    padding: 14px;\n  }\n\n  .stage,\n  .detail,\n  .form-grid {\n    grid-template-columns: 1fr;\n  }\n\n  .detail-actions {\n    grid-column: auto;\n  }\n\n  .gallery {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n\n@media (max-width: 620px) {\n  .topbar {\n    padding: 16px 14px;\n  }\n\n  .brand {\n    align-items: flex-start;\n  }\n\n  h1 {\n    font-size: 21px;\n  }\n\n  .top-actions button:not(.icon-btn) {\n    flex: 1 1 auto;\n  }\n\n  .room {\n    min-height: auto;\n    padding: 18px;\n  }\n\n  .room::before {\n    top: 82px;\n  }\n\n  .room::after {\n    top: 250px;\n  }\n\n  .featured-frame {\n    transform: none;\n    border-width: 7px;\n    padding: 10px;\n  }\n\n  .shelf-row,\n  .gallery,\n  .two-col {\n    grid-template-columns: 1fr;\n  }\n}";
  const template = "<svg width=\"0\" height=\"0\" aria-hidden=\"true\" focusable=\"false\" style=\"position:absolute\">\n  <symbol id=\"icon-award\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n    <circle cx=\"12\" cy=\"8\" r=\"6\"></circle>\n    <path d=\"M15.5 13.2 17 22l-5-3-5 3 1.5-8.8\"></path>\n  </symbol>\n  <symbol id=\"icon-plus\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n    <path d=\"M12 5v14M5 12h14\"></path>\n  </symbol>\n  <symbol id=\"icon-upload\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n    <path d=\"M12 16V4\"></path>\n    <path d=\"m7 9 5-5 5 5\"></path>\n    <path d=\"M20 16v3a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-3\"></path>\n  </symbol>\n  <symbol id=\"icon-eye\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n    <path d=\"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z\"></path>\n    <circle cx=\"12\" cy=\"12\" r=\"3\"></circle>\n  </symbol>\n  <symbol id=\"icon-edit\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n    <path d=\"M12 20h9\"></path>\n    <path d=\"M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z\"></path>\n  </symbol>\n  <symbol id=\"icon-trash\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n    <path d=\"M3 6h18\"></path>\n    <path d=\"M8 6V4h8v2\"></path>\n    <path d=\"M19 6l-1 14H6L5 6\"></path>\n    <path d=\"M10 11v6M14 11v6\"></path>\n  </symbol>\n  <symbol id=\"icon-search\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n    <circle cx=\"11\" cy=\"11\" r=\"7\"></circle>\n    <path d=\"m20 20-3.5-3.5\"></path>\n  </symbol>\n  <symbol id=\"icon-download\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n    <path d=\"M12 3v12\"></path>\n    <path d=\"m7 10 5 5 5-5\"></path>\n    <path d=\"M5 21h14\"></path>\n  </symbol>\n  <symbol id=\"icon-refresh\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n    <path d=\"M20 12a8 8 0 1 1-2.34-5.66\"></path>\n    <path d=\"M20 4v6h-6\"></path>\n  </symbol>\n  <symbol id=\"icon-close\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n    <path d=\"M18 6 6 18M6 6l12 12\"></path>\n  </symbol>\n  <symbol id=\"icon-save\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n    <path d=\"M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z\"></path>\n    <path d=\"M17 21v-8H7v8\"></path>\n    <path d=\"M7 3v5h8\"></path>\n  </symbol>\n</svg>\n\n<div class=\"app\">\n  <header class=\"topbar\">\n    <div class=\"brand\">\n      <div class=\"brand-mark\"><svg class=\"icon\"><use href=\"#icon-award\"></use></svg></div>\n      <div>\n        <div class=\"title-row\">\n          <h1>数字化比赛荣誉室</h1>\n          <span class=\"status-badge\" id=\"editStatus\">只读</span>\n        </div>\n        <small>供应链运管部 · Digital Honors</small>\n      </div>\n    </div>\n    <div class=\"top-actions\">\n      <label class=\"search\" aria-label=\"搜索奖项\">\n        <svg class=\"icon\"><use href=\"#icon-search\"></use></svg>\n        <input id=\"searchInput\" type=\"search\" placeholder=\"搜索奖项、参赛项目、负责人\" />\n      </label>\n      <button type=\"button\" class=\"ghost\" id=\"openEditBtn\">\n        <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#icon-edit\"></use></svg>\n        编辑\n      </button>\n      <button type=\"button\" class=\"brass\" id=\"finishEditBtn\" hidden>\n        <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#icon-save\"></use></svg>\n        完成\n      </button>\n      <button type=\"button\" class=\"ghost\" id=\"cancelEditBtn\" hidden>取消</button>\n      <button type=\"button\" id=\"addAwardBtn\">\n        <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#icon-plus\"></use></svg>\n        新增奖项\n      </button>\n      <button type=\"button\" class=\"icon-btn ghost\" id=\"exportBtn\" title=\"导出数据\" aria-label=\"导出数据\">\n        <svg class=\"icon\"><use href=\"#icon-download\"></use></svg>\n      </button>\n      <button type=\"button\" class=\"icon-btn ghost\" id=\"resetBtn\" title=\"恢复示例\" aria-label=\"恢复示例\">\n        <svg class=\"icon\"><use href=\"#icon-refresh\"></use></svg>\n      </button>\n    </div>\n  </header>\n\n  <main class=\"workspace\">\n    <aside class=\"side\" id=\"sidePanel\"></aside>\n    <section class=\"room-wrap\" id=\"roomPanel\"></section>\n    <aside class=\"detail\" id=\"detailPanel\"></aside>\n  </main>\n</div>\n\n<div class=\"modal\" id=\"awardModal\" hidden>\n  <form class=\"dialog\" id=\"awardForm\">\n    <div class=\"dialog-head\">\n      <h2 id=\"dialogTitle\">新增奖项</h2>\n      <button type=\"button\" class=\"icon-btn ghost\" id=\"closeDialogBtn\" title=\"关闭\" aria-label=\"关闭\">\n        <svg class=\"icon\"><use href=\"#icon-close\"></use></svg>\n      </button>\n    </div>\n    <div class=\"form-grid\">\n      <div class=\"upload-preview\">\n        <label for=\"imageInput\">陈列图预览</label>\n        <img id=\"imagePreview\" alt=\"陈列图预览\" />\n        <div class=\"original-box\">\n          <label for=\"imageInput\">奖项原图</label>\n          <div id=\"originalPreviewWrap\" class=\"original-preview empty\">未上传原图</div>\n          <div class=\"upload-actions\">\n            <input id=\"imageInput\" name=\"imageInput\" type=\"file\" accept=\"image/*\" />\n          </div>\n        </div>\n      </div>\n      <div class=\"fields\">\n        <input id=\"awardId\" type=\"hidden\" />\n        <div class=\"field\">\n          <label for=\"titleInput\">奖项名称</label>\n          <input id=\"titleInput\" name=\"title\" required maxlength=\"60\" />\n        </div>\n        <div class=\"field\">\n          <label for=\"competitionInput\">参赛项目</label>\n          <input id=\"competitionInput\" name=\"competition\" required maxlength=\"60\" />\n        </div>\n        <div class=\"field\">\n          <label for=\"levelInput\">获奖等级</label>\n          <select id=\"levelInput\" name=\"level\">\n            <option>特等奖</option>\n            <option>一等奖</option>\n            <option>二等奖</option>\n            <option>三等奖</option>\n            <option>优秀奖</option>\n            <option>优秀案例</option>\n          </select>\n        </div>\n        <div class=\"field\">\n          <label for=\"dateInput\">获奖日期</label>\n          <input id=\"dateInput\" name=\"date\" type=\"date\" required />\n        </div>\n        <div class=\"field\">\n            <label for=\"ownerInput\">负责人</label>\n            <input id=\"ownerInput\" name=\"owner\" maxlength=\"30\" />\n          </div>\n      </div>\n    </div>\n    <div class=\"dialog-actions\">\n      <button type=\"button\" class=\"ghost\" id=\"cancelDialogBtn\">取消</button>\n      <button type=\"submit\">\n        <svg class=\"icon\" aria-hidden=\"true\"><use href=\"#icon-save\"></use></svg>\n        保存\n      </button>\n    </div>\n  </form>\n</div>\n\n<div class=\"modal\" id=\"editAuthModal\" hidden>\n  <form class=\"dialog auth-dialog\" id=\"editAuthForm\">\n    <div class=\"dialog-head\">\n      <h2>进入编辑态</h2>\n      <button type=\"button\" class=\"icon-btn ghost\" id=\"closeAuthBtn\" title=\"关闭\" aria-label=\"关闭\">\n        <svg class=\"icon\"><use href=\"#icon-close\"></use></svg>\n      </button>\n    </div>\n    <div class=\"auth-body\">\n      <p>请输入编辑密码。进入编辑态后，新增、修改和删除会先保存在草稿中，点击“完成”后才会更新。</p>\n      <input id=\"editPasswordInput\" type=\"password\" autocomplete=\"current-password\" placeholder=\"请输入编辑密码\" />\n    </div>\n    <div class=\"dialog-actions\">\n      <button type=\"button\" class=\"ghost\" id=\"cancelAuthBtn\">取消</button>\n      <button type=\"submit\">确认</button>\n    </div>\n  </form>\n</div>\n\n<div class=\"modal\" id=\"imageViewerModal\" hidden>\n  <div class=\"viewer-dialog\">\n    <div class=\"viewer-head\">\n      <strong id=\"viewerTitle\">奖项原图</strong>\n      <button type=\"button\" class=\"icon-btn ghost\" id=\"closeViewerBtn\" title=\"关闭\" aria-label=\"关闭\">\n        <svg class=\"icon\"><use href=\"#icon-close\"></use></svg>\n      </button>\n    </div>\n    <img id=\"viewerImage\" alt=\"奖项原图\" />\n  </div>\n</div>\n\n<div class=\"toast\" id=\"toast\" role=\"status\" aria-live=\"polite\"></div>";

  const officeStyles = `
:host {
  display: block;
  width: 100%;
  min-width: 0;
  color: #0b2239;
}

* {
  letter-spacing: 0;
}

.app {
  min-height: auto;
  color: #0b2239;
  background: transparent;
}

.topbar,
.side,
.detail,
.room-wrap {
  color: #0b2239;
  background: rgba(255, 255, 255, .94);
  border-color: rgba(195, 211, 219, .78);
  box-shadow: 0 12px 28px rgba(9, 34, 57, .07);
  backdrop-filter: blur(10px);
}

.topbar {
  position: relative;
  top: auto;
  display: grid;
  grid-template-columns: minmax(320px, auto) 1fr;
  align-items: center;
  border-radius: 8px;
  margin-bottom: 18px;
}

.brand-mark {
  color: #e8fbff;
  background:
    linear-gradient(135deg, #0b2239, #126d9b 62%, #1bb7c8);
  box-shadow: 0 12px 28px rgba(18, 109, 155, .24);
}

.top-actions {
  margin-left: auto;
  justify-content: flex-end;
  flex-wrap: nowrap;
}

.search {
  width: min(430px, 34vw);
}

#exportBtn,
#resetBtn {
  display: none;
}

#addAwardBtn:disabled {
  display: none;
}

#openEditBtn,
#addAwardBtn,
#finishEditBtn,
#editAuthForm button[type="submit"],
#awardForm button[type="submit"] {
  color: #fff;
  background:
    linear-gradient(120deg, #0b2239, #126d9b 64%, #1bb7c8);
  border-color: rgba(27, 183, 200, .24);
  box-shadow: 0 12px 24px rgba(18, 109, 155, .2);
}

#openEditBtn svg,
#addAwardBtn svg,
#finishEditBtn svg,
#awardForm button[type="submit"] svg {
  color: currentColor;
}

h1,
.side-head strong,
.award-card h2,
.detail h2,
.featured-caption strong,
.stat-value,
.meta-item strong {
  color: #0b2239;
}

.brand small,
.detail-body,
.meta-item,
.summary,
.award-card p,
.stat-label,
.section-title,
.side-head span {
  color: #6c7c86;
}

.workspace {
  width: 100%;
  min-width: 0;
  padding: 0;
}

.side-head {
  color: #fff;
  background:
    linear-gradient(120deg, #0b2239, #126d9b 64%, #1bb7c8);
  border-bottom: 1px solid rgba(27, 183, 200, .22);
}

.side-head strong {
  color: #fff;
}

.side-head span {
  color: rgba(232, 251, 255, .78);
}

.stat,
.filter-btn,
.room-top,
.award-card,
.mini-plaque,
.detail-body,
.detail-actions {
  color: #0b2239;
  background: rgba(255, 255, 255, .92);
  border-color: rgba(195, 211, 219, .78);
}

.filter-btn.active,
.tab-btn.active {
  background: linear-gradient(135deg, #e7fbff, #d9ebf1);
  border-color: #b9dce5;
  color: #073149;
}

.room {
  background:
    linear-gradient(90deg, rgba(23, 32, 42, .12) 0 1px, transparent 1px 100%),
    linear-gradient(180deg, rgba(23, 32, 42, .09) 0 1px, transparent 1px 100%),
    linear-gradient(180deg, #dde6df 0%, #f5f0df 58%, #b8a88e 58%, #968469 100%);
  background-size: 72px 72px, 72px 72px, auto;
}

.gallery {
  background: rgba(247, 251, 253, .66);
}

input,
select,
textarea,
.ghost {
  color: #0b2239;
  background: #fff;
  border-color: #d8e1e5;
}

input::placeholder {
  color: #7b8798;
}

.dialog,
.viewer-dialog {
  color: var(--ink);
}
`;

  function mount(host) {
    const root = host ? (host.shadowRoot || host.attachShadow({ mode: "open" })) : (document.getElementById(ROOT_ID) || document.body);
    root.innerHTML = `<style id="${STYLE_ID}">${styles}${officeStyles}</style>${template}`;

    (function () {
      const STORAGE_KEY = "supply-chain-honor-room-demo-v1";
      const ASSET_DB_NAME = "honor-room-assets-v1";
      const ASSET_STORE_NAME = "originalImages";
      const EDIT_PASSWORD = "600755";
      const OVERVIEW_LEVELS = ["一等奖", "二等奖", "三等奖", "优秀奖", "优秀案例"];
      const SORTS = [
        { id: "newest", name: "最新" },
        { id: "level", name: "等级" },
      ];
    
      const state = {
        awards: [],
        savedAwardsSnapshot: [],
        selectedId: "",
        year: "全部年份",
        sort: "newest",
        query: "",
        editMode: false,
        pendingOriginalImage: "",
        pendingOriginalFile: null,
        pendingOriginalFiles: {},
      };
    
      const levelRank = {
        "特等奖": 1,
        "一等奖": 2,
        "二等奖": 3,
        "三等奖": 4,
        "优秀奖": 5,
        "优秀案例": 6,
      };
    
      const palette = {
        "特等奖": ["#4b1f2b", "#f4c35f"],
        "一等奖": ["#7c4514", "#f2c457"],
        "二等奖": ["#2f5364", "#c8d2db"],
        "三等奖": ["#70402d", "#d59a6b"],
        "优秀奖": ["#0f5b59", "#8ad1c8"],
        "优秀案例": ["#314b7c", "#a9bce8"],
      };
    
      function $(id) {
        return root.querySelector(`#${id}`);
      }
    
      function escapeHtml(value) {
        return String(value || "")
          .replaceAll("&", "&amp;")
          .replaceAll("<", "&lt;")
          .replaceAll(">", "&gt;")
          .replaceAll('"', "&quot;")
          .replaceAll("'", "&#039;");
      }
    
      function makeId() {
        return "award-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8);
      }

      function appApiUrl(path) {
        const pathname = window.location.pathname;
        if (pathname === "/") return path;
        if (pathname.endsWith("/index.html")) {
          const base = pathname.slice(0, -"index.html".length - 1);
          return `${base === "/" ? "" : base}${path}`;
        }
        return `${pathname.replace(/\/[^/]*$/, "")}${path}`;
      }

      function canUseSharedApi() {
        return window.location.protocol === "http:" || window.location.protocol === "https:";
      }

      function openAssetDb() {
        return new Promise((resolve, reject) => {
          if (!("indexedDB" in window)) {
            reject(new Error("IndexedDB is unavailable"));
            return;
          }

          const request = indexedDB.open(ASSET_DB_NAME, 1);
          request.onupgradeneeded = () => {
            request.result.createObjectStore(ASSET_STORE_NAME);
          };
          request.onsuccess = () => resolve(request.result);
          request.onerror = () => reject(request.error || new Error("Failed to open asset storage"));
        });
      }

      function useAssetStore(mode, handler) {
        return openAssetDb().then((db) => new Promise((resolve, reject) => {
          const transaction = db.transaction(ASSET_STORE_NAME, mode);
          const store = transaction.objectStore(ASSET_STORE_NAME);
          let result;
          let request;

          try {
            request = handler(store);
          } catch (error) {
            db.close();
            reject(error);
            return;
          }

          request.onsuccess = () => {
            result = request.result;
          };
          request.onerror = () => reject(request.error || new Error("Asset storage request failed"));
          transaction.oncomplete = () => {
            db.close();
            resolve(result);
          };
          transaction.onerror = () => {
            db.close();
            reject(transaction.error || new Error("Asset storage transaction failed"));
          };
          transaction.onabort = () => {
            db.close();
            reject(transaction.error || new Error("Asset storage transaction aborted"));
          };
        }));
      }

      async function saveOriginalFile(key, file) {
        if (canUseSharedApi()) {
          try {
            const response = await fetch(appApiUrl(`/api/honor-room/file?key=${encodeURIComponent(key)}`), {
              method: "POST",
              headers: { "content-type": file.type || "application/octet-stream" },
              body: file,
            });
            if (response.ok) return response.json();
            throw new Error(`save honor image failed: ${response.status}`);
          } catch (error) {
            console.warn("shared honor image save fallback", error);
          }
        }
        return useAssetStore("readwrite", (store) => store.put(file, key));
      }

      async function loadOriginalFile(key) {
        if (canUseSharedApi()) {
          try {
            const response = await fetch(appApiUrl(`/api/honor-room/file/${encodeURIComponent(key)}`), { cache: "no-store" });
            if (response.ok) return response.blob();
            throw new Error(`load honor image failed: ${response.status}`);
          } catch (error) {
            console.warn("shared honor image load fallback", error);
          }
        }
        return useAssetStore("readonly", (store) => store.get(key));
      }

      function createObjectUrl(file) {
        return file ? URL.createObjectURL(file) : "";
      }
    
      function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
        const chars = Array.from(String(text || ""));
        let line = "";
        let lines = [];
    
        chars.forEach((char) => {
          const nextLine = line + char;
          if (ctx.measureText(nextLine).width > maxWidth && line) {
            lines.push(line);
            line = char;
          } else {
            line = nextLine;
          }
        });
        if (line) lines.push(line);
        lines = lines.slice(0, maxLines);
    
        lines.forEach((item, index) => {
          ctx.fillText(item, x, y + index * lineHeight);
        });
      }
    
      function generateAwardImage(title, level, date) {
        const canvas = document.createElement("canvas");
        canvas.width = 960;
        canvas.height = 660;
        const ctx = canvas.getContext("2d");
        const colors = palette[level] || palette["一等奖"];
    
        ctx.fillStyle = "#fbfaf5";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    
        const bg = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        bg.addColorStop(0, colors[0]);
        bg.addColorStop(.58, "#f7f0df");
        bg.addColorStop(1, colors[1]);
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    
        ctx.fillStyle = "rgba(255,255,255,.9)";
        ctx.fillRect(54, 54, 852, 552);
        ctx.strokeStyle = colors[0];
        ctx.lineWidth = 8;
        ctx.strokeRect(74, 74, 812, 512);
        ctx.strokeStyle = colors[1];
        ctx.lineWidth = 3;
        ctx.strokeRect(94, 94, 772, 472);
    
        ctx.beginPath();
        ctx.arc(480, 168, 58, 0, Math.PI * 2);
        ctx.fillStyle = colors[1];
        ctx.fill();
        ctx.lineWidth = 7;
        ctx.strokeStyle = colors[0];
        ctx.stroke();
    
        ctx.fillStyle = colors[0];
        ctx.font = "900 52px Microsoft YaHei, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(level || "荣誉", 480, 186);
    
        ctx.fillStyle = "#1c252d";
        ctx.font = "900 44px Microsoft YaHei, sans-serif";
        wrapCanvasText(ctx, title || "数字化竞赛成果", 480, 290, 710, 56, 2);
    
        ctx.fillStyle = "#52606c";
        ctx.font = "800 28px Microsoft YaHei, sans-serif";
        ctx.fillText(date || "获奖日期", 480, 430);
    
        ctx.fillStyle = colors[0];
        ctx.fillRect(250, 486, 460, 4);
        ctx.fillStyle = "#74695d";
        ctx.font = "700 22px Microsoft YaHei, sans-serif";
        ctx.fillText("SUPPLY CHAIN DIGITAL HONORS", 480, 532);
    
        return canvas.toDataURL("image/png");
      }
    
      function sampleAwards() {
        const fallbackAwards = [
          {
            id: "demo-1",
            title: "智慧供应链算法挑战赛一等奖",
            competition: "集团数字化创新大赛",
            level: "一等奖",
            date: "2026-05-18",
            team: "供应链运管部 AI 项目组",
            owner: "康子农",
            summary: "围绕行情、合同、保证金等业务场景沉淀算法能力，形成可复用的数据分析组件。",
          },
          {
            id: "demo-2",
            title: "运管智库场景应用二等奖",
            competition: "数智运营应用赛",
            level: "二等奖",
            date: "2026-04-26",
            team: "运管智库专项组",
            owner: "刘部",
            summary: "将知识检索、业务问答与流程沉淀结合，提升一线运营信息获取效率。",
          },
          {
            id: "demo-3",
            title: "主数据治理优秀案例",
            competition: "数据资产实践评选",
            level: "优秀奖",
            date: "2025-12-12",
            team: "物管组与信管组联合团队",
            owner: "黄宝藏",
            summary: "梳理物料组映射和标签管理规则，为后续标准化治理提供样板。",
          },
          {
            id: "demo-4",
            title: "门户看板体验优化三等奖",
            competition: "数字化体验设计赛",
            level: "三等奖",
            date: "2025-11-20",
            team: "运管平台项目组",
            owner: "熊敏",
            summary: "围绕项目进度、成果沉淀和部门协同完成门户看板改造。",
          },
        ];
        const packagedAwards = window.HONOR_ROOM_INITIAL_DATA?.awards;
        const sourceAwards = Array.isArray(packagedAwards) && packagedAwards.length ? packagedAwards : fallbackAwards;

        return sourceAwards.map((award) => ({
          ...award,
          image: award.image || generateAwardImage(award.title, award.level, award.date),
        }));
      }
    
      function normalizeAward(award) {
        const level = award.level === "入围奖" ? "优秀案例" : award.level;
        const nextAward = {
          id: award.id || makeId(),
          title: award.title || "未命名奖项",
          competition: award.competition || "数字化比赛",
          level: level || "优秀奖",
          date: award.date || new Date().toISOString().slice(0, 10),
          team: award.team || "供应链运管部",
          owner: award.owner || "",
          summary: award.summary || "",
          originalImageKey: award.originalImageKey || "",
          originalImage: award.originalImage || "",
          image: "",
        };
    
        nextAward.image = generateAwardImage(nextAward.title, nextAward.level, nextAward.date);
        return nextAward;
      }
    
      function awardPayload() {
        return state.awards.map((award) => ({
          id: award.id,
          title: award.title,
          competition: award.competition,
          level: award.level,
          date: award.date,
          team: award.team || "",
          owner: award.owner,
          summary: award.summary || "",
          originalImageKey: award.originalImageKey || "",
          originalImage: award.originalImage || "",
        }));
      }

      function loadLocalAwards() {
        try {
          const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
          return Array.isArray(stored) && stored.length ? stored.map(normalizeAward) : sampleAwards();
        } catch (error) {
          return sampleAwards();
        }
      }

      function cacheLocalAwards(awards) {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(awards));
        } catch (error) {
          console.warn("honor local cache skipped", error);
        }
      }

      function hasLocalAwards() {
        try {
          return Boolean(localStorage.getItem(STORAGE_KEY));
        } catch (error) {
          return false;
        }
      }

      async function loadAwards() {
        if (canUseSharedApi()) {
          try {
            const response = await fetch(appApiUrl("/api/honor-room"), { cache: "no-store" });
            if (!response.ok) throw new Error(`load honor room failed: ${response.status}`);
            const payload = await response.json();
            if (!payload.persisted && hasLocalAwards()) {
              state.awards = loadLocalAwards();
            } else {
              const awards = Array.isArray(payload.awards) && payload.awards.length ? payload.awards : sampleAwards();
              state.awards = awards.map(normalizeAward);
              cacheLocalAwards(awardPayload());
            }
          } catch (error) {
            console.warn("shared honor room fallback", error);
            state.awards = loadLocalAwards();
          }
        } else {
          state.awards = loadLocalAwards();
        }
        state.selectedId = state.awards[0] ? state.awards[0].id : "";
      }
    
      async function saveAwards() {
        const payload = awardPayload();

        if (!canUseSharedApi()) {
          cacheLocalAwards(payload);
          return true;
        }

        try {
          const response = await fetch(appApiUrl("/api/honor-room"), {
            method: "PUT",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ awards: payload }),
          });
          if (!response.ok) {
            let message = `save honor room failed: ${response.status}`;
            try {
              message = (await response.json()).error || message;
            } catch {
              // Keep the status based error.
            }
            throw new Error(message);
          }
          const saved = await response.json();
          const awards = Array.isArray(saved.awards) && saved.awards.length ? saved.awards : payload;
          state.awards = awards.map(normalizeAward);
          cacheLocalAwards(awardPayload());
          return true;
        } catch (error) {
          console.error(error);
          cacheLocalAwards(payload);
          alert("荣誉室共享保存接口不可用，本次奖项修改只保存到了当前浏览器。请确认线上服务正在运行新版 server.js，并允许写入 data/honor-room-data.json。");
          return true;
        }
      }

      function isDataUrl(value) {
        return typeof value === "string" && value.startsWith("data:");
      }

      function dataUrlToBlob(dataUrl) {
        const parts = dataUrl.split(",");
        const header = parts[0] || "";
        const body = parts[1] || "";
        const mimeMatch = header.match(/data:([^;]+);base64/i);
        const binary = atob(body);
        const chunks = [];

        for (let index = 0; index < binary.length; index += 8192) {
          const slice = binary.slice(index, index + 8192);
          const bytes = new Uint8Array(slice.length);
          for (let byteIndex = 0; byteIndex < slice.length; byteIndex += 1) {
            bytes[byteIndex] = slice.charCodeAt(byteIndex);
          }
          chunks.push(bytes);
        }

        return new Blob(chunks, { type: mimeMatch ? mimeMatch[1] : "application/octet-stream" });
      }

      async function persistPendingOriginalFiles() {
        state.pendingOriginalFiles = {};
        state.awards = state.awards.map((award) => ({
          ...award,
          originalImageKey: isDataUrl(award.originalImage) ? "" : award.originalImageKey,
        }));
        return true;
      }

      async function hydrateOriginalImages() {
        const loaded = await Promise.all(state.awards.map(async (award) => {
          if (!award.originalImageKey || award.originalImage) return false;
          try {
            const file = await loadOriginalFile(award.originalImageKey);
            award.originalImage = createObjectUrl(file);
            return Boolean(award.originalImage);
          } catch (error) {
            console.error(error);
            return false;
          }
        }));

        if (loaded.some(Boolean)) render();
      }
    
      function cloneAwards(awards) {
        return JSON.parse(JSON.stringify(awards || []));
      }
    
      function awardYear(award) {
        return String(award.date || "").slice(0, 4) || "未知年份";
      }
    
      function years() {
        return ["全部年份"].concat(Array.from(new Set(state.awards.map(awardYear))).sort().reverse());
      }
    
      function filteredAwards() {
        const query = state.query.trim().toLowerCase();
        let items = state.awards.filter((award) => {
          const matchesYear = state.year === "全部年份" || awardYear(award) === state.year;
          const text = [award.title, award.competition, award.level, award.date, award.owner].join(" ").toLowerCase();
          return matchesYear && (!query || text.includes(query));
        });
    
        items = items.slice().sort((a, b) => {
          if (state.sort === "level") {
            return (levelRank[a.level] || 99) - (levelRank[b.level] || 99) || b.date.localeCompare(a.date);
          }
          return b.date.localeCompare(a.date);
        });
        return items;
      }
    
      function selectedAward() {
        return state.awards.find((award) => award.id === state.selectedId) || state.awards[0] || null;
      }
    
      function displayImage(award) {
        return award.image || generateAwardImage(award.title, award.level, award.date);
      }
    
      function originalImage(award) {
        return award.originalImage || displayImage(award);
      }
    
      function visibleSelectedAward(items) {
        const selected = selectedAward();
        return items.find((award) => selected && award.id === selected.id) || items[0] || selected;
      }
    
      function overviewAwards() {
        return state.year === "全部年份"
          ? state.awards
          : state.awards.filter((award) => awardYear(award) === state.year);
      }

      function levelCount(items, level) {
        return items.filter((award) => award.level === level).length;
      }
    
      function renderSide() {
        const overviewItems = overviewAwards();
        const newest = state.year === "全部年份"
          ? state.awards.map((award) => awardYear(award)).sort().reverse()[0] || "无"
          : state.year;
        $("sidePanel").innerHTML = `
          <div class="side-head">
            <strong>荣誉概览</strong>
            <span>${escapeHtml(newest)} 年最新成果</span>
          </div>
          <div class="stat-grid">
            <div class="stat">
              <div class="stat-value">${overviewItems.length}</div>
              <div class="stat-label">奖项总数</div>
            </div>
            ${OVERVIEW_LEVELS.map((level) => `
              <div class="stat">
                <div class="stat-value">${levelCount(overviewItems, level)}</div>
                <div class="stat-label">${escapeHtml(level)}</div>
              </div>
            `).join("")}
          </div>
          <div class="filter-area">
            <p class="section-title">获奖年份</p>
            <select id="yearSelect">
              ${years().map((year) => `<option ${year === state.year ? "selected" : ""}>${escapeHtml(year)}</option>`).join("")}
            </select>
          </div>
        `;
      }
    
      function renderRoom() {
        const items = filteredAwards();
        const featured = visibleSelectedAward(items);
        const shelfItems = items.filter((award) => featured && award.id !== featured.id).slice(0, 4);
    
        $("roomPanel").innerHTML = `
          <div class="room-top">
            <div class="room-tabs">
              ${SORTS.map((sort) => `
                <button type="button" class="tab-btn ${state.sort === sort.id ? "active" : ""}" data-action="sort" data-sort="${sort.id}">
                  ${escapeHtml(sort.name)}
                </button>
              `).join("")}
            </div>
            <strong>${items.length} 项成果</strong>
          </div>
          <div class="room">
            ${featured ? `
              <div class="stage">
                <div class="featured-frame">
                  <img src="${displayImage(featured)}" alt="${escapeHtml(featured.title)}" />
                  <button type="button" class="view-award-btn" data-action="view-original" data-id="${featured.id}">
                    <svg class="icon" aria-hidden="true"><use href="#icon-eye"></use></svg>
                    查看
                  </button>
                  <div class="featured-caption">
                    <div>
                      <strong>${escapeHtml(featured.title)}</strong>
                      <span>${escapeHtml(featured.competition)} · ${escapeHtml(featured.date)}</span>
                    </div>
                    <div class="medal">${escapeHtml(featured.level.slice(0, 2))}</div>
                  </div>
                </div>
                <div class="shelf">
                  <div class="shelf-row">
                    ${shelfItems.slice(0, 2).map(renderMiniPlaque).join("") || renderMiniPlaceholder()}
                  </div>
                  <div class="shelf-row">
                    ${shelfItems.slice(2, 4).map(renderMiniPlaque).join("") || renderMiniPlaceholder()}
                  </div>
                </div>
              </div>
            ` : `<div class="empty">暂无奖项</div>`}
          </div>
          <div class="gallery">
            ${items.length ? items.map(renderAwardCard).join("") : `<div class="empty">暂无匹配奖项</div>`}
          </div>
        `;
      }
    
      function renderMiniPlaque(award) {
        return `
          <button type="button" class="mini-plaque" data-action="select" data-id="${award.id}">
            <img src="${displayImage(award)}" alt="${escapeHtml(award.title)}" />
            <strong>${escapeHtml(award.title)}</strong>
          </button>
        `;
      }
    
      function renderMiniPlaceholder() {
        return `
          <div class="mini-plaque">
            <img src="${generateAwardImage("待陈列奖项", "优秀案例", "")}" alt="待陈列奖项" />
            <strong>待陈列奖项</strong>
          </div>
        `;
      }
    
      function renderAwardCard(award) {
        return `
          <article class="award-card ${award.id === state.selectedId ? "active" : ""}" data-action="select" data-id="${award.id}">
            <img src="${displayImage(award)}" alt="${escapeHtml(award.title)}" />
            <div class="card-actions">
              <button type="button" class="icon-btn" data-action="view-original" data-id="${award.id}" title="查看原图" aria-label="查看原图">
                <svg class="icon"><use href="#icon-eye"></use></svg>
              </button>
              ${state.editMode ? `
                <button type="button" class="icon-btn" data-action="edit" data-id="${award.id}" title="编辑" aria-label="编辑">
                  <svg class="icon"><use href="#icon-edit"></use></svg>
                </button>
                <button type="button" class="icon-btn" data-action="delete" data-id="${award.id}" title="删除" aria-label="删除">
                  <svg class="icon"><use href="#icon-trash"></use></svg>
                </button>
              ` : ""}
            </div>
            <div class="award-card-body">
              <div class="pill-row">
                <span class="pill brass-pill">${escapeHtml(award.level)}</span>
                <span class="pill">${escapeHtml(award.date)}</span>
              </div>
              <h2>${escapeHtml(award.title)}</h2>
              <p>${escapeHtml(award.competition)} · ${escapeHtml(award.date)}</p>
            </div>
          </article>
        `;
      }
    
      function renderDetail() {
        const award = selectedAward();
        if (!award) {
          $("detailPanel").innerHTML = `<div class="empty">暂无奖项</div>`;
          return;
        }
    
        $("detailPanel").innerHTML = `
          <div class="detail-media">
            <img class="detail-cover" src="${displayImage(award)}" alt="${escapeHtml(award.title)}" />
            <button type="button" class="view-award-btn" data-action="view-original" data-id="${award.id}">
              <svg class="icon" aria-hidden="true"><use href="#icon-eye"></use></svg>
              查看
            </button>
          </div>
          <div class="detail-body">
            <div class="detail-kicker">${escapeHtml(award.level)} · ${escapeHtml(award.date)}</div>
            <h2>${escapeHtml(award.title)}</h2>
            <div class="meta-list">
              <div class="meta-item"><span>参赛项目</span><strong>${escapeHtml(award.competition)}</strong></div>
              <div class="meta-item"><span>负责人</span><strong>${escapeHtml(award.owner || "未填写")}</strong></div>
              <div class="meta-item"><span>日期</span><strong>${escapeHtml(award.date)}</strong></div>
            </div>
          </div>
          ${state.editMode ? `
            <div class="detail-actions">
              <button type="button" class="ghost" data-action="edit" data-id="${award.id}">
                <svg class="icon" aria-hidden="true"><use href="#icon-edit"></use></svg>
                编辑
              </button>
              <button type="button" class="danger" data-action="delete" data-id="${award.id}">
                <svg class="icon" aria-hidden="true"><use href="#icon-trash"></use></svg>
                删除
              </button>
            </div>
          ` : ""}
        `;
      }
    
      function render() {
        if (!state.awards.some((award) => award.id === state.selectedId)) {
          state.selectedId = state.awards[0] ? state.awards[0].id : "";
        }
        $("searchInput").value = state.query;
        $("editStatus").textContent = state.editMode ? "编辑中 · 未完成" : "只读";
        $("editStatus").classList.toggle("editing", state.editMode);
        $("openEditBtn").hidden = state.editMode;
        $("finishEditBtn").hidden = !state.editMode;
        $("cancelEditBtn").hidden = !state.editMode;
        $("addAwardBtn").disabled = !state.editMode;
        $("resetBtn").disabled = !state.editMode;
        renderSide();
        renderRoom();
        renderDetail();
      }
    
      function showToast(message) {
        const toast = $("toast");
        toast.textContent = message;
        toast.classList.add("show");
        window.clearTimeout(showToast.timer);
        showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 1800);
      }
    
      function openEditAuth() {
        $("editPasswordInput").value = "";
        $("editAuthModal").hidden = false;
        $("editPasswordInput").focus();
      }
    
      function closeEditAuth() {
        $("editAuthModal").hidden = true;
      }
    
      function enterEditMode(event) {
        event.preventDefault();
        if ($("editPasswordInput").value.trim() !== EDIT_PASSWORD) {
          showToast("密码不正确");
          return;
        }
    
        state.savedAwardsSnapshot = cloneAwards(state.awards);
        state.editMode = true;
        closeEditAuth();
        render();
        showToast("已进入编辑态");
      }
    
      async function finishEdit() {
        if (!state.editMode) return;
        await persistPendingOriginalFiles();
        if (!(await saveAwards())) return;
        state.savedAwardsSnapshot = cloneAwards(state.awards);
        state.editMode = false;
        closeDialog();
        render();
        showToast("修改已完成");
      }
    
      function cancelEdit() {
        if (!state.editMode) return;
        if (!confirm("确认放弃当前未完成的编辑内容？")) return;
        state.awards = cloneAwards(state.savedAwardsSnapshot);
        state.selectedId = state.awards[0] ? state.awards[0].id : "";
        state.pendingOriginalFiles = {};
        state.pendingOriginalFile = null;
        state.pendingOriginalImage = "";
        state.editMode = false;
        closeDialog();
        render();
        showToast("已取消编辑");
      }
    
      function generatedPreviewImage() {
        return generateAwardImage(
          formValue("titleInput") || "新增数字化奖项",
          $("levelInput").value || "一等奖",
          $("dateInput").value || "获奖日期",
        );
      }
    
      function refreshGeneratedPreview() {
        if ($("awardModal").hidden) return;
        $("imagePreview").src = generatedPreviewImage();
      }
    
      function renderOriginalPreview() {
        const wrap = $("originalPreviewWrap");
        if (!state.pendingOriginalImage) {
          wrap.className = "original-preview empty";
          wrap.innerHTML = "未上传原图";
          return;
        }
    
        wrap.className = "original-preview";
        wrap.innerHTML = `<img src="${state.pendingOriginalImage}" alt="奖项原图预览" />`;
      }
    
      function setFormAward(award) {
        $("dialogTitle").textContent = award ? "编辑奖项" : "新增奖项";
        $("awardId").value = award ? award.id : "";
        $("titleInput").value = award ? award.title : "";
        $("competitionInput").value = award ? award.competition : "";
        $("levelInput").value = award ? award.level : "一等奖";
        $("dateInput").value = award ? award.date : new Date().toISOString().slice(0, 10);
        $("ownerInput").value = award ? award.owner : "";
        state.pendingOriginalImage = award ? award.originalImage || "" : "";
        state.pendingOriginalFile = null;
        $("imagePreview").src = generatedPreviewImage();
        renderOriginalPreview();
        $("imageInput").value = "";
      }
    
      function openDialog(awardId) {
        if (!state.editMode) {
          showToast("请先切换到编辑状态");
          return;
        }
    
        const award = state.awards.find((item) => item.id === awardId) || null;
        setFormAward(award);
        $("awardModal").hidden = false;
        $("titleInput").focus();
      }
    
      function closeDialog() {
        $("awardModal").hidden = true;
      }
    
      function formValue(id) {
        return $(id).value.trim();
      }
    
      function saveForm(event) {
        event.preventDefault();
        const existingId = $("awardId").value;
        const existingAward = state.awards.find((award) => award.id === existingId);
        const nextId = existingId || makeId();
        let originalImageKey = existingAward ? existingAward.originalImageKey : "";
        let originalImageValue = existingAward ? existingAward.originalImage : "";

        if (state.pendingOriginalFile) {
          originalImageKey = "";
          originalImageValue = state.pendingOriginalImage;
        } else if (state.pendingOriginalImage) {
          originalImageValue = state.pendingOriginalImage;
        }

        const nextAward = normalizeAward({
          id: nextId,
          title: formValue("titleInput"),
          competition: formValue("competitionInput"),
          level: $("levelInput").value,
          date: $("dateInput").value,
          owner: formValue("ownerInput"),
          originalImageKey,
          originalImage: originalImageValue,
          image: generatedPreviewImage(),
        });
    
        if (existingId) {
          state.awards = state.awards.map((award) => award.id === existingId ? nextAward : award);
          showToast("奖项已更新");
        } else {
          state.awards.unshift(nextAward);
          showToast("奖项已新增");
        }
    
        state.selectedId = nextAward.id;
        state.pendingOriginalFile = null;
        state.pendingOriginalImage = "";
        closeDialog();
        render();
      }
    
      function deleteAward(id) {
        if (!state.editMode) return;
        const award = state.awards.find((item) => item.id === id);
        if (!award) return;
        if (!confirm("确认删除“" + award.title + "”？")) return;
        delete state.pendingOriginalFiles[id];
        state.awards = state.awards.filter((item) => item.id !== id);
        state.selectedId = state.awards[0] ? state.awards[0].id : "";
        render();
        showToast("奖项已删除");
      }
    
      function exportData() {
        const blob = new Blob([JSON.stringify(state.awards, null, 2)], { type: "application/json" });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = "honor-room-awards.json";
        link.click();
        URL.revokeObjectURL(link.href);
      }
    
      function resetDemo() {
        if (!state.editMode) {
          showToast("请先进入编辑态");
          return;
        }
        if (!confirm("确认恢复示例数据？当前浏览器中的 demo 修改会被覆盖。")) return;
        state.awards = sampleAwards();
        state.selectedId = state.awards[0].id;
        state.year = "全部年份";
        state.query = "";
        render();
        showToast("示例数据已放入草稿");
      }
    
      function openImageViewer(id) {
        const award = state.awards.find((item) => item.id === id);
        if (!award) return;
        $("viewerTitle").textContent = award.originalImage ? `${award.title} · 原图` : `${award.title} · 陈列图`;
        $("viewerImage").src = originalImage(award);
        $("imageViewerModal").hidden = false;
      }
    
      function closeImageViewer() {
        $("imageViewerModal").hidden = true;
        $("viewerImage").removeAttribute("src");
      }
    
      function handleAction(event) {
        const target = event.target.closest("[data-action]");
        if (!target) return;
        const action = target.dataset.action;
        const id = target.dataset.id;
        event.stopPropagation();
    
        if (action === "select") {
          state.selectedId = id;
          render();
        }
        if (action === "sort") {
          state.sort = target.dataset.sort;
          render();
        }
        if (action === "view-original") openImageViewer(id);
        if (action === "edit") openDialog(id, false);
        if (action === "delete") deleteAward(id);
      }
    
      function bindEvents() {
        root.addEventListener("click", handleAction);
    
        $("searchInput").addEventListener("input", (event) => {
          state.query = event.target.value;
          renderSide();
          renderRoom();
        });
    
        $("openEditBtn").addEventListener("click", openEditAuth);
        $("finishEditBtn").addEventListener("click", finishEdit);
        $("cancelEditBtn").addEventListener("click", cancelEdit);
        $("editAuthForm").addEventListener("submit", enterEditMode);
        $("closeAuthBtn").addEventListener("click", closeEditAuth);
        $("cancelAuthBtn").addEventListener("click", closeEditAuth);
        $("addAwardBtn").addEventListener("click", () => openDialog("", false));
        $("exportBtn").addEventListener("click", exportData);
        $("resetBtn").addEventListener("click", resetDemo);
        $("closeDialogBtn").addEventListener("click", closeDialog);
        $("cancelDialogBtn").addEventListener("click", closeDialog);
        $("closeViewerBtn").addEventListener("click", closeImageViewer);
        $("awardForm").addEventListener("submit", saveForm);
    
        $("awardModal").addEventListener("click", (event) => {
          if (event.target === $("awardModal")) closeDialog();
        });
    
        $("editAuthModal").addEventListener("click", (event) => {
          if (event.target === $("editAuthModal")) closeEditAuth();
        });
    
        $("imageViewerModal").addEventListener("click", (event) => {
          if (event.target === $("imageViewerModal")) closeImageViewer();
        });
    
        $("imageInput").addEventListener("change", (event) => {
          const file = event.target.files && event.target.files[0];
          if (!file) return;
          if (!file.type.startsWith("image/")) {
            showToast("请选择图片文件");
            event.target.value = "";
            return;
          }
          const reader = new FileReader();
          reader.onload = () => {
            state.pendingOriginalFile = null;
            state.pendingOriginalImage = String(reader.result || "");
            renderOriginalPreview();
            showToast("原图已上传");
          };
          reader.onerror = () => showToast("图片读取失败");
          reader.readAsDataURL(file);
        });
    
        ["titleInput", "levelInput", "dateInput"].forEach((id) => {
          $(id).addEventListener("input", refreshGeneratedPreview);
          $(id).addEventListener("change", refreshGeneratedPreview);
        });
    
        root.addEventListener("change", (event) => {
          if (event.target.id === "yearSelect") {
            state.year = event.target.value;
            render();
          }
        });
    
        root.addEventListener("keydown", (event) => {
          if (event.key === "Escape" && !$("imageViewerModal").hidden) {
            closeImageViewer();
            return;
          }
          if (event.key === "Escape" && !$("editAuthModal").hidden) {
            closeEditAuth();
            return;
          }
          if (event.key === "Escape" && !$("awardModal").hidden) {
            closeDialog();
          }
        });
      }
    
      loadAwards().finally(() => {
        bindEvents();
        render();
        hydrateOriginalImages();
      });
    })();
  }

  window.mountHonorRoom = mount;
  if (document.getElementById(ROOT_ID)) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => mount(document.getElementById(ROOT_ID)), { once: true });
    } else {
      mount(document.getElementById(ROOT_ID));
    }
  }
})();
