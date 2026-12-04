import"./modulepreload-polyfill-B5Qt9EMX.js";import{I as F}from"./flow-okD4TyT4.js";const o=e=>document.querySelector(e),l=o("#reviewFrame"),h=o(".review-frame-wrap");function u(){h.clientWidth&&(l.style.width="100%",l.style.minWidth="0",l.style.height="720px",l.style.transformOrigin="top left",l.style.transform="none",h.style.height="720px",h.style.overflow="hidden")}new ResizeObserver(u).observe(h);const y=o("#reviewScenarioPage"),m=o("#reviewReadingPage"),n=new URLSearchParams(location.search);let E=["login-failure","download-failure"].includes(n.get("result")||"")?n.get("result"):"success",P=["success","cancel","login-failure"].includes(n.get("googleResult")||"")?n.get("googleResult"):"success",d=["other","china-other"].includes(n.get("browser")||"")?n.get("browser"):"google",c=n.get("platform")==="desktop"?"desktop":"web",p=n.get("docMode")==="multi"?"multi":"single";const k=["single","multi","google","outside","control","multi-single","web-single","multi-multiple"];let r=k.includes(n.get("scene"))?n.get("scene"):"google",s=["background","measurement","full"].includes(n.get("page")||"")?n.get("page"):"scenario";const g=`<section class="prd-section"><h3>3. 下载弹窗</h3><ul>
<li>新版弹窗展示首页预览、文件名和页数；切换格式时同步更新预览与文件名后缀。</li>
<li>单文档支持 PDF、图片、Word、Excel、PPT；多文档批量仅支持 PDF、图片。</li>
<li>未登录 PDF 按当前环境展示对应登录入口，已登录用户直接开始下载；AI 利益点在登录前后均保留展示，不自动启动 AI。</li>
</ul></section>`,b='<section class="prd-section"><h3>4. 异常处理</h3><p>取消、关闭或登录失败不触发下载，保留当前文档和格式；下载失败保留登录状态并支持重试。</p></section>',S=`<section class="prd-section"><h3>3. 登录与下载结果</h3><ul>
<li>Google 浏览器显示“谷歌一键登录并下载”；中国非微信和全球非 Google 浏览器显示普通登录。</li>
<li>登录成功自动继续当前 PDF；取消或失败保留当前文档和 PDF 选择，不触发下载。</li>
</ul></section>`,L={single:{title:"单文档 PDF 下载",code:"SCENE 01 / 实验组",description:"",rules:`<section class="prd-section"><h3>1. 适用范围</h3><p>中国微信环境中，未登录且进入实验组的用户，在单文档分享页下载 PDF 时生效。</p></section>
    <section class="prd-section"><h3>2. 下载流程</h3><ol type="a">
<li>用户点击分享页“下载”后，打开下载格式弹窗。</li>
<li>选择 PDF 后，按钮由“开始下载”改为<strong>“微信一键登录并下载”</strong>。点击后调用微信一键登录，保留当前文档及所选格式。</li>
<li><strong>微信已授权：</strong>无需再次确认授权，直接执行登录；<strong>微信未授权：</strong>展示授权弹窗，点击“允许”后执行登录，点击“拒绝”或关闭授权页则终止本次下载。</li>
<li><strong>登录成功：</strong>关闭下载格式弹窗，自动继续当前 PDF 的转换下载流程，展示下载中、下载完成状态；文件保存方式沿用当前浏览器设置，无需重新选择文件或再次点击下载。</li>
<li><strong>已登录用户：</strong>点击“开始下载”后直接执行下载，无需再次授权或登录。选择图片、Word、Excel、PPT 时，沿用各格式现有登录和转换下载规则。</li>
</ol></section>${g}${b}`},google:{title:"分享站单文档 PDF 下载",code:"SCENE 01 / 分享站 · 单文档",description:"",rules:`<section class="prd-section"><h3>1. 适用范围</h3><p>分享站单文档 PDF 下载。本期新增 Google 浏览器、国内非微信和海外非 Google 浏览器的登录承接，中国微信沿用已完成链路。</p></section>
    <section class="prd-section"><h3>2. 下载流程</h3><ol type="a">
<li>点击分享页“下载”，打开弹窗并选择 PDF。</li>
<li>Google 浏览器使用“谷歌一键登录并下载”；国内非微信和海外非 Google 浏览器使用普通登录。</li>
<li>登录成功后自动继续当前 PDF 下载；取消或失败不下载，并保留当前选择。</li>
</ol></section>${S}`},"multi-single":{title:"多文档下载单个文档",code:"SCENE 03 / 分享站 · 单选下载",description:"",rules:`<section class="prd-section"><h3>1. 适用范围</h3><p>分享站多文档场景中选择一个文档下载。Google 浏览器使用 Google 一键登录；中国非微信和全球非 Google 浏览器使用普通登录。</p></section>
    <section class="prd-section"><h3>2. 下载流程</h3><ol type="a"><li>选择一个文档，点击“下载所选”或该行的“下载”。</li><li>选择 PDF 并完成对应登录后，自动下载当前文档，不下载其他文档。</li><li>取消或失败不触发下载，保留当前文档和格式。</li></ol></section>${g}`},"web-single":{title:"网页版 / 桌面端单文档下载",code:"SCENE 02 / UI 适配",description:"",rules:`<section class="prd-section"><h3>1. 适用范围</h3><p>网页版、桌面端全球单文档下载。沿用线上登录状态和下载链路，本期不新增登录方式。</p></section>
    <section class="prd-section"><h3>2. 下载流程</h3><ol type="a"><li>点击下载打开新版弹窗，展示首页预览、文件名、页数和格式选择。</li><li>已登录用户直接下载；未登录用户沿用原有登录流程，成功后继续当前文档下载。</li></ol></section>${g}`},"multi-multiple":{title:"多文档下载多个文档",code:"SCENE 04 / 分享站 · 批量下载",description:"",rules:`<section class="prd-section"><h3>1. 适用范围</h3><p>分享站多文档列表中同时选择多个文档并发起批量下载。沿用线上登录承接，本期验证多选弹窗和压缩包规则。</p></section>
    <section class="prd-section"><h3>2. 下载流程</h3><ol type="a"><li>勾选多个文档，点击“下载所选”。</li><li>弹窗只提供 PDF、图片，默认勾选“以压缩包下载”；登录成功后下载当前勾选内容。</li><li>取消、失败或关闭弹窗不生成文件，并保留列表选择。</li></ol></section>
    <section class="prd-section"><h3>3. 批量规则</h3><ul><li>压缩包只包含当前勾选的文档。</li><li>关闭压缩包后按当前格式逐个下载。</li><li>Word、Excel、PPT 不出现在多选弹窗中。</li></ul></section>`},multi:{title:"多文档单个 PDF 下载",code:"SCENE 02 / 本期暂不实施 · 可交互参考",description:"",rules:`<section class="prd-section"><h3>1. 适用范围</h3><p>多文档单个 PDF 下载及其下载弹窗本期暂不实施。保留以下交互方案供参考，不纳入本期开发、验收及实验统计。</p></section>
    <section class="prd-section"><h3>2. 下载流程</h3><ol type="a">
<li>在列表中对单个文档点击“下载”，或选中一份文档后点击下载，打开该文档的下载格式弹窗。</li>
<li>选择 PDF 后，展示<strong>“微信一键登录并下载”</strong>；点击后保留当前文件与所选格式，并执行微信一键登录。</li>
<li><strong>微信已授权：</strong>直接执行登录；<strong>微信未授权：</strong>展示授权弹窗，点击“允许”后执行登录，拒绝或中断则终止下载。</li>
<li><strong>登录成功：</strong>自动继续所选文档的转换下载流程，展示下载中、下载完成状态，无需重新勾选；仅下载该文档，不下载列表中的其他文件。</li>
<li>已登录用户直接下载；非 PDF 格式、多选及批量下载均沿用现有规则。</li>
</ol></section>${g}${b}`},outside:{title:"中国非微信 / 海外",code:"SCENE 03 / 现有流程",description:"",rules:`<section class="prd-section"><h3>1. 适用范围</h3><p>中国非微信环境及海外环境中的单文档下载、多文档单个文档下载，均保留原有登录与下载流程。</p></section>
    <section class="prd-section"><h3>2. 下载流程</h3><ol type="a">
<li>点击分享页“下载”，打开原下载格式弹窗；选择 PDF 后，按钮文案保持<strong>“开始下载”</strong>。</li>
<li><strong>未登录用户：</strong>点击“开始下载”后打开原登录弹窗，使用当前环境已有的登录方式，不调用本期微信一键登录。</li>
<li><strong>登录成功：</strong>继续原文件、原格式的转换下载流程，展示下载中、下载完成状态；多文档场景仅下载原先选择的文档。</li>
<li>取消登录或登录失败时终止本次下载，不自动下载文件；已登录用户无需重复登录。</li>
</ol></section>
<section class="prd-section"><h3>3. 后续计划</h3><p>中国微信版本沿用现有验证结论，海外版本通过本期 Google 实验单独验证。</p></section>`},control:{title:"中国微信对照组",code:"SCENE 04 / 对照组",description:"",rules:`<section class="prd-section"><h3>1. 适用范围</h3><p>中国微信环境中进入对照组的用户，保持线上下载流程。</p></section>
<section class="prd-section"><h3>2. 下载流程</h3><ol type="a">
<li>点击“下载”后打开原下载格式弹窗，PDF 按钮保持“开始下载”。</li>
<li>点击后直接下载 PDF，保留原有弱登录引导；不增加下载前的微信一键登录。</li>
<li>下载进度、完成反馈及非 PDF 格式处理均沿用现有规则。</li>
</ol></section>`}},G=`<div class="background-prd"><span class="inline-tag">需求场景</span><h1>分享站下载弹窗接Google一键登录&amp;各场景弹窗样式适配</h1>
<section><h2>1. 场景 / 背景描述</h2><ol type="a">
<li>中国微信环境的 PDF 下载接入微信一键登录后，实验组登录率达到 <strong>32.95%</strong>，比对照组的 <strong>20.66%～20.67%</strong> 高 <strong>12.28～12.29 个百分点</strong>，一键登录成功率也由 <strong>3%+</strong> 提升至 <strong>9%+</strong>，验证了下载 PDF 场景接入一键登录后对登录率的提升效果。</li>
<li>本期将该链路扩展到国内非微信及海外浏览器环境，适配国内非微信浏览器普通登录、海外 Google 浏览器 Google 一键登录和海外非 Google 浏览器普通登录；分享站、网页版、桌面端下载场景均使用新版下载弹窗 UI。</li>
</ol></section>
<section class="background-evidence"><h2>上线数据</h2><div class="evidence-grid"><figure><button type="button" class="evidence-image-trigger" data-preview-image="/download-demo/background-evidence/wechat-login-rate-ab.png" aria-label="查看微信一键登录实验结果大图"><img src="/download-demo/background-evidence/wechat-login-rate-ab.png" alt="微信一键登录实验组与对照组登录率"></button><figcaption>PDF 下载微信一键登录实验结果：实验组 32.95%，比对照组高 12.28～12.29 个百分点。</figcaption></figure><figure><button type="button" class="evidence-image-trigger" data-preview-image="/download-demo/background-evidence/quick-login-trend.png" aria-label="查看一键登录成功率趋势大图"><img src="/download-demo/background-evidence/quick-login-trend.png" alt="一键登录成功率趋势"></button><figcaption>一键登录成功率趋势：上线后从 3%+ 提升至 9%+。</figcaption></figure><figure class="evidence-wide"><button type="button" class="evidence-image-trigger" data-preview-image="/download-demo/background-evidence/retention-d1.png" aria-label="查看 D1 留存数据大图"><img src="/download-demo/background-evidence/retention-d1.png" alt="Google 一键登录实验分组 D1 留存数据"></button><figcaption>留存数据：原始分流组 0、1、2 的 D1 留存率分别为 15.9579%、16.1906% 和 16.2684%。</figcaption></figure></div></section>
<section><h2>2. 帮助谁 &amp; 解决什么问题</h2><p>中国非微信及海外浏览器用户下载 PDF 场景，通过适配普通登录和 Google 一键登录，提升登录成功用户数。</p></section>
<section class="scope-card"><h2>3. 本期需求范围</h2><dl class="scope-list">
<div><dt>平台</dt><dd>分享站、网页版、桌面端</dd></div>
<div><dt>地区</dt><dd>全球</dd></div>
<div><dt>下载格式</dt><dd>所有下载格式</dd></div>
</dl><h3>场景适配</h3><p class="scope-overview">本期需要在分享站下载 PDF 场景中接入一键登录或普通登录，其他下载场景需要兼容新版下载弹窗 UI。</p><div class="table-wrap"><table><thead><tr><th>平台</th><th>文档场景</th><th>环境</th><th>登录成功后</th><th>是否支持</th></tr></thead><tbody>
<tr><td>分享站</td><td>单文档</td><td>中国微信</td><td>自动下载当前文档</td><td>已支持</td></tr>
<tr><td>分享站</td><td>单文档</td><td>中国非微信 / 全球 Google 浏览器 / 全球非 Google 浏览器</td><td>自动下载当前文档</td><td>下载 PDF 新增登录</td></tr>
<tr><td>网页版、桌面端</td><td>单文档</td><td>全球</td><td>沿用线上逻辑</td><td>仅 UI 更新</td></tr>
<tr><td>分享站</td><td>多文档下载单个文档</td><td>中国微信 / 中国非微信 / 全球 Google 浏览器 / 全球非 Google 浏览器</td><td>自动下载当前选中文档</td><td>下载 PDF 新增登录</td></tr>
<tr><td>分享站</td><td>多文档下载多个文档</td><td>全球</td><td>沿用线上逻辑</td><td>仅 UI 更新</td></tr>
</tbody></table></div></section><button type="button" class="start-demo" data-start-demo>进入交互 Demo →</button></div>`,C=`<span class="inline-tag">上线验证</span><h1>埋点与效果验证</h1>
<section><h2>1. 核心埋点</h2><div class="table-wrap"><table><thead><tr><th>事件 / 阶段</th><th>上报时机</th><th>需要记录的信息</th></tr></thead><tbody>
<tr><th>下载弹窗曝光</th><td>弹窗展示时</td><td>单文档 / 多文档、当前格式、登录状态、实验分组</td></tr>
<tr><th>PDF 下载按钮曝光</th><td>选择 PDF 并展示下载按钮时</td><td>单文档 / 多文档、登录状态、实验分组</td></tr>
<tr><th>下载按钮点击</th><td>点击下载按钮时</td><td>下载格式、按钮文案、是否需要先登录</td></tr>
<tr><th>微信登录结果</th><td>CS 登录成功、取消或失败时</td><td>PDF 下载来源、成功 / 取消 / 失败</td></tr>
<tr><th>PDF 下载发起</th><td>开始下载 PDF 时</td><td>对应的下载点击、下载文件、实验分组</td></tr>
<tr><th>PDF 下载结果</th><td>下载流程返回结果时</td><td>成功 / 失败、失败原因</td></tr>
</tbody></table></div></section>
<section class="ab-experiment"><h2>2. AB 测试设置</h2>
<div class="ab-scope"><h3>需求范围</h3><dl>
<div><dt>实验地区</dt><dd>中国</dd></div>
<div><dt>平台</dt><dd>Web 分享站</dd></div>
<div><dt>用户</dt><dd>在微信中打开 PDF 下载弹窗的未登录用户</dd></div>
<div><dt>语言</dt><dd>沿用分享站现有语言设置</dd></div>
<div class="ab-scope-wide"><dt>覆盖入口</dt><dd>单文档分享页下载、多文档分享页中单个文档下载</dd></div>
</dl></div>
<h3>实验分组</h3>
<div class="table-wrap ab-groups"><table><thead><tr><th>实验分组</th><th>流量比例</th><th>方案描述</th></tr></thead><tbody>
<tr><th>对照组 0</th><td>30%</td><td>保持线上流程：PDF 直接下载，并保留原有弱登录引导；下载弹窗不变。</td></tr>
<tr><th>对照组 1</th><td>30%</td><td>保持线上流程，与对照组 0 一致。</td></tr>
<tr><th>实验组 2</th><td>40%</td><td>优化下载弹窗 UI，PDF 按钮改为“微信一键登录并下载”；登录成功后继续当前文件的转换下载。</td></tr>
</tbody></table></div>
<h3>实验组改动点</h3>
<ul class="ab-changes">
<li><strong>触发入口：</strong>点击分享页“下载”后打开下载格式弹窗。</li>
<li><strong>弹窗 UI：</strong>展示当前文档缩略图，五种格式同排展示；通过“AI总结、提取要点、AI问文档”等利益点吸引用户登录。</li>
<li><strong>授权与登录：</strong>点击“微信一键登录并下载”后，已授权用户直接登录，未授权用户确认“允许”后登录；拒绝、中断或登录失败均终止本次下载。</li>
<li><strong>下载结果：</strong>登录成功后继续原文件、原格式的转换下载，展示下载进度及完成状态；多文档场景仅下载原先选择的文档。</li>
</ul>
<h3>预期行为</h3>
<ul><li>提升 PDF 下载场景的登录成功用户数。</li></ul>
<h3>实验目标与指标</h3>
<div class="table-wrap ab-metrics"><table><thead><tr><th>项目</th><th>指标</th></tr></thead><tbody>
<tr><th>实验目标</th><td>提升分享站登录渗透率，同时保障 PDF 下载使用率和下载成功率。</td></tr>
<tr><th>主要指标</th><td><strong>登录渗透率：</strong>进入实验的未登录用户中，完成 CS 登录的用户占比。</td></tr>
<tr><th>辅助指标</th><td><strong>PDF 下载按钮点击率：</strong>看到 PDF 下载按钮的用户中，点击按钮的用户占比。<br><strong>微信一键登录成功率：</strong>点击“微信一键登录并下载”的用户中，完成 CS 登录的用户占比。<br><strong>PDF 下载场景登录成功 UV：</strong>通过 PDF 下载流程完成登录的用户数。</td></tr>
<tr><th>护栏指标</th><td><strong>PDF 下载使用率：</strong>进入实验的用户中，成功下载 PDF 的用户占比。<br><strong>PDF 下载成功率：</strong>点击 PDF 下载按钮的用户中，成功下载的用户占比。</td></tr>
</tbody></table></div>
</section>`;function R(){const e=new URL("/download-demo.html",location.origin);return e.searchParams.set("scene",r),e.searchParams.set("cohort",r==="control"?"control":"experiment"),e.searchParams.set("review","1"),e.searchParams.set("guide","1"),e.searchParams.set("auth","mock"),e.searchParams.set("result",E),e.searchParams.set("googleResult",P),e.searchParams.set("region",d==="china-other"?"china":"overseas"),e.searchParams.set("browser",d),e.searchParams.set("platform",c),e.searchParams.set("docMode",["multi-single","multi-multiple","multi"].includes(r)?"multi":"single"),e}function f(e=!1){const i=R();e&&i.searchParams.set("run",String(Date.now())),l.getAttribute("src")!==i.href&&(sessionStorage.removeItem(F),o("#reviewLoading").hidden=!1,l.src=i.href)}function I(){o("#demoBrowser").value=d,o("#demoPlatform").value=c;const e=["google","multi-single"].includes(r),i=r==="web-single";o("#outsideCases").hidden=!e&&!i,o("#demoBrowser").hidden=!e,o("#demoPlatform").hidden=!i,o("#demoDocumentMode").hidden=!0,o("#demoDocumentMode").value=p,document.querySelectorAll("[data-page]").forEach(t=>{t.dataset.page===s?t.setAttribute("aria-current","page"):t.removeAttribute("aria-current")}),document.querySelectorAll("[data-scene]").forEach(t=>{s==="scenario"&&t.dataset.scene===r?t.setAttribute("aria-current","page"):t.removeAttribute("aria-current")})}function a(e=!0){const i=s==="background"||s==="measurement";if(m.hidden=!i,y.hidden=i,o("#reviewFlowRules").hidden=s==="full",i)m.innerHTML=s==="background"?G:C,l.removeAttribute("src");else{const t=L[r];o("#sceneCode").textContent=s==="full"?"完整交互 / 分享站源码组件":t.code,o("#sceneTitle").textContent=s==="full"?"完整 Demo":t.title,o("#sceneDescription").textContent=t.description,o("#sceneDescription").hidden=!t.description,o("#rulesTitle").textContent=s==="full"?"PDF 下载一键登录 · PRD":`${t.title} · PRD`,o("#reviewPrd").innerHTML=t.rules,l.title=`${t.title}交互演示`,f()}if(I(),e){const t=new URL(location.href);t.searchParams.set("scene",r),t.searchParams.delete("wxAuth"),t.searchParams.set("googleResult",P),t.searchParams.set("region",d==="china-other"?"china":"overseas"),t.searchParams.set("browser",d),t.searchParams.set("platform",c),t.searchParams.set("docMode",p),s==="scenario"?t.searchParams.delete("page"):t.searchParams.set("page",s),history.replaceState(null,"",t)}}const v=()=>{document.querySelector(".image-preview-overlay")?.remove()},A=(e,i)=>{v();const t=document.createElement("div");t.className="image-preview-overlay",t.innerHTML=`<button type="button" class="image-preview-close" data-close-image aria-label="关闭大图">×</button><img src="${e}" alt="${i}">`,t.addEventListener("click",D=>{const w=D.target;(w===t||w.closest("[data-close-image]"))&&v()}),document.body.append(t)};window.addEventListener("keydown",e=>{e.key==="Escape"&&v()});document.querySelectorAll("[data-page]").forEach(e=>{e.addEventListener("click",()=>{s=e.dataset.page,s==="full"&&(r="google"),a(),window.scrollTo({top:0,behavior:"auto"})})});document.querySelectorAll("[data-scene]").forEach(e=>{e.addEventListener("click",()=>{r=e.dataset.scene,(r==="google"||r==="multi-single")&&(d="google"),r==="web-single"&&(c="web"),s="scenario",a(),window.scrollTo({top:0,behavior:"auto"})})});m.addEventListener("click",e=>{const i=e.target,t=i.closest("[data-preview-image]");if(t){A(t.dataset.previewImage||"",t.querySelector("img")?.alt||"上线数据大图");return}i.closest("[data-start-demo]")&&(r="google",s="scenario",a(),window.scrollTo({top:0,behavior:"auto"}))});o("#resetScene").addEventListener("click",()=>f(!0));o("#demoBrowser").addEventListener("change",e=>{d=e.target.value,a()});o("#demoPlatform").addEventListener("change",e=>{c=e.target.value,a()});o("#demoDocumentMode").addEventListener("change",e=>{p=e.target.value,a()});window.addEventListener("message",e=>{e.origin!==location.origin||e.source!==l.contentWindow||e.data?.type!=="cs-download-demo-ready"||(o("#reviewLoading").hidden=!0,u())});l.addEventListener("load",()=>{o("#reviewLoading").hidden=!0,u()});window.addEventListener("resize",u);window.addEventListener("popstate",()=>{const e=new URLSearchParams(location.search);P=["success","cancel","login-failure"].includes(e.get("googleResult")||"")?e.get("googleResult"):"success",d=["other","china-other"].includes(e.get("browser")||"")?e.get("browser"):"google",c=e.get("platform")==="desktop"?"desktop":"web",p=e.get("docMode")==="multi"?"multi":"single",r=["google","multi-single","web-single","multi-multiple"].includes(e.get("scene")||"")?e.get("scene"):"google",s=["background","measurement","full"].includes(e.get("page")||"")?e.get("page"):"scenario",a(!1)});a();
