(() => {
        const $ = (s, e = document) => e.querySelector(s),
          $$ = (s, e = document) => [...e.querySelectorAll(s)],
          uid = () => Math.random().toString(36).slice(2, 9),
          todayISO = () => {
            const d = new Date();
            return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
          };
        const esc = (s) =>
          String(s ?? '').replace(
            /[&<>"']/g,
            (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
          );

        let bdOpen = false;
        let ntab = 0,
          S,
          GHc = null,
          EDIT = false,
          DIRTY = false,
          LAST_TOUCH = 0, /* 本機自動存檔時間 */
          LAST_DRAFT = 0, /* 草稿自動存檔時間 */
          view = 'card',
          flt = '',
          svcQ = ''; /* 首頁服務關鍵字搜尋 */

        const LK = () => {
          const t = S.site.noticeSecs[ntab];
          return t ? (t.links = t.links || []) : [];
        };

        const sample = () => ({
          site: {
            title: '遊戲開發陪跑計畫1.0（施工中）',
            lead: '本專案尚未正式啟動，內容僅供參考，有任何問題可以E-Mail詢問',
            btnFx: ['shine', 'press'],
            seoTitle: '',
            seoDesc: '',
            seoImage: '',
            imgStore: 'files',
            introFx: 'none',
            introMs: 800,
            btnFxScope: 'all',
            scrollReveal: false,
            revealStyle: 'rise',
            revealScope: 'all',
            ambientFx: 'none',
            listTitle: '服務項目',
            boardTitle: '布告欄',
            heroBtns: [{ text: '先免費聊聊', href: '' }],
            quoteNote: '報價僅供參考，正式價格以雙方確認的委託內容為準。',
            analytics: { type: '', id: '' },
            currency: 'NT$',
            discounts: [
              {
                id: 'd1',
                name: '多項服務 95 折',
                type: 'percent',
                value: 5,
                scope: 'all',
                min: 5000,
                auto: false,
                note: '',
              },
            ],
            pages: [],
            noticeSecs: [
              {
                tab: '接案說明',
                type: 'board',
                icon: '',
                h: '接案前請先看',
                body: '- 這裡可以放公告、接案時程、注意事項\n- 每個分頁都有自己的標題與內文',
                sections: [],
                links: [
                  { icon: '', label: '個人資訊', text: '', href: 'https://portaly.cc/Donn_tw' },
                  { icon: '', label: 'E-mail：', text: 'claudinev@protonmail.com', href: '' },
                ],
              },
              {
                tab: '注意事項',
                type: 'board',
                icon: '',
                h: '',
                body: '- 可以新增更多分頁',
                sections: [],
                links: [],
              },
            ],
            banner: '',
            brand: '遊人工作室',
            brandSub: "Gamer's Lab",
            zones: { page: '', glow: '', top: '', list: '', rev: '', games: '', faq: '', msg: '', foot: '' },
            faqTitle: '常見問題',
            faqLead: '',
            faq: [],
            reviewsTitle: '諮詢回饋',
            reviews: [],
            gamesTitle: '合作遊戲',
            games: [],
            msgTitle: '留言給我',
            msgLead: '',
            msgPhName: '你的名字',
            msgPhEmail: '你的 E-mail（我會用它回覆你）',
            msgPhText: '想對我說的話…',
            msgBtn: '送出留言',
            msgOk: '留言已送出，謝謝你！',
            formUrl: '',
            formKey: '',
            sheetUrl: '',
            inqTypes: ['RPG', '動作／冒險', '策略／模擬', '益智／休閒', '視覺小說／AVG', '音樂／節奏', '其他'],
            inqStages: ['構想／企劃中', '前期製作（原型）', '製作中', '測試中／即將上市', '已上市（營運／更新）', '其他'],
            foot: {
              title: '遊人工作室',
              desc: "Gamer's Lab",
              copy: '© 2026 遊人工作室',
              logo: '',
              links: [{ icon: '', label: 'E-mail', href: 'mailto:claudinev@protonmail.com' }],
            },
            links: [],
          },
          tags: [
            { id: 't1', name: '專業諮詢', color: '#2E4C66' },
            { id: 't2', name: '音樂製作', color: '#2E4C66' },
            { id: 't3', name: '遊戲測試', color: '#2E4C66' },
            { id: 't4', name: '行銷方案', color: '#2E4C66' },
          ],
          items: [
            {
              id: 'i1',
              plans: [
                {
                  id: 'p1a',
                  name: '30 分鐘語音諮詢',
                  price: 0,
                  unit: '次',
                  note: '想知道我可以為你的遊戲做些什麼？',
                },
              ],
              title: '免費轉蛋',
              sub: '語音諮詢',
              tags: ['t1'],
              intro: '想知道我可以為你的遊戲做些什麼？歡迎聊聊。',
              time: '半小時',
              price: '$0',
              cover: '',
              color: '#40739E',
              sections: [{ h: '適合對象', body: '- 還不確定需要什麼服務的開發者', accent: false }],
            },
            {
              id: 'i2',
              title: '詠唱魔法',
              sub: '中日文遊戲歌曲演唱',
              tags: ['t2'],
              intro:
                '遊戲製作進入尾聲，需要一首酷酷又超有特色的人聲主題曲嗎？你需要這個！\n※本價目只包含人聲演唱。',
              time: '1-2 週',
              price: '$12000-$15000/首',
              cover: '',
              color: '#365C7A',
              sections: [],
            },
            {
              id: 'i3',
              plans: [
                {
                  id: 'p3a',
                  name: '新手開局禮包',
                  price: 1500,
                  unit: '次',
                  note: '首次限定：1 小時測試＋分析報告',
                },
              ],
              addons: [
                { id: 'a3a', name: '追加測試時數', price: 800, unit: '時', qty: true },
                { id: 'a3b', name: '一次後續 E-mail 討論', price: 300, unit: '次' },
              ],
              title: '新手開局禮包',
              sub: '大方向遊戲測試，3D場景美術分析',
              tags: ['t3'],
              intro:
                '首次限定方案，遊戲已經有Demo，但找不到專業玩家進行測試？或想知道遊戲值得強化的優點和哪裡卡卡的？美術好像怪怪的，想知道怎麼強化3D場景？也許你需要這個！',
              time: '1-2 週',
              price: '$1500/次',
              cover: '',
              color: '#4E7A68',
              sections: [
                { h: '適合對象', body: '- 遊戲已經有Demo，但找不到專業玩家進行測試的團隊。', accent: false },
                {
                  h: '詳細內容',
                  body: '- 一小時的遊戲測試，加上800-1000字的分析報告，包含遊戲優缺點、修改建議與抓Bug，適合快速知道遊戲大方向，也可以分析3D美術場景的問題。\n- 可透過E-Mail做一次後續討論。',
                  accent: false,
                },
                {
                  h: '特殊獎勵',
                  body: '- 舉凡購入此服務的任何遊戲，在遊戲確定上市的日期後，我會在自己的官方網站中寫一篇簡短的介紹。',
                  accent: true,
                },
              ],
            },
            {
              id: 'i4',
              plans: [
                { id: 'p4a', name: '時薪', price: 800, unit: '時' },
                { id: 'p4b', name: '日薪', price: 5000, unit: '日', orig: 6400, note: '以 8 小時計' },
              ],
              title: '我還缺一個玩家！',
              sub: '遊戲體驗與BUG測試',
              tags: ['t3'],
              intro: '完全以遊戲體驗、回饋感與Bug測試為目的，可針對指定範圍集中測試，提出詳細圖文報告。',
              time: '$800/時、$5000/日',
              price: '',
              cover: '',
              color: '#5B768C',
              sections: [],
            },
            {
              id: 'i5',
              plans: [{ id: 'p5a', name: 'Threads 宣傳文', price: 5000, unit: '篇' }],
              title: '超有梗魔法！',
              sub: '社群宣傳文',
              tags: ['t4'],
              intro: '替您寫一篇幽默風格的有梗宣傳threads文',
              time: '1-2 週',
              price: '$5000/篇',
              cover: '',
              color: '#334A5C',
              sections: [],
            },
          ],
        });

        const sec0 = (h = '', body = '- ') => ({ h, body, color: '', imgs: [], vids: [], links: [] }),
          clone = (o) => JSON.parse(JSON.stringify(o));
        const normSec = (x) => ({
          ...sec0(),
          ...x,
          color: x.color || (x.accent ? '#40739E' : ''),
          imgs: x.imgs || [],
          vids: (x.vids || []).filter((v) => typeof v === 'string'),
          links: x.links || [],
        });
        const normOpt = (x) => ({
          id: x.id || uid(),
          name: '',
          price: '',
          unit: '',
          orig: '',
          note: '',
          qty: false,
          ...x,
        });

        const norm = (d) => {
          const b = sample();
          d = d || b;
          const ds = d.site || {};
          if (!ds.noticeSecs && ds.notice) ds.noticeSecs = [{ h: '', body: ds.notice }];
          d.site = { ...b.site, ...ds };
          d.site.btnFx = [...new Set((Array.isArray(d.site.btnFx) ? d.site.btnFx : ['shine', 'press']).map((k) => (k === 'pulse' ? 'glow' : k)))].filter(
            (k) => k !== 'chamfer',
          );
          d.site.btnFxScope = ['all', 'pri', 'cta'].includes(d.site.btnFxScope) ? d.site.btnFxScope : 'all';
          d.site.revealStyle = ['fade', 'rise', 'scale', 'blur'].includes(d.site.revealStyle)
            ? d.site.revealStyle
            : 'rise';
          d.site.revealScope = ['all', 'cards', 'log', 'board'].includes(d.site.revealScope)
            ? d.site.revealScope
            : 'all';
          d.site.ambientFx = ['none', 'grain', 'softglow', 'particles', 'stars', 'orbs'].includes(d.site.ambientFx)
            ? d.site.ambientFx
            : 'none';
          d.site.theme = {
            id: 'coast',
            mode: 'auto',
            custom: { bg: '', ac: '', cta: '' },
            ...(d.site.theme || {}),
          };
          d.site.currency = d.site.currency || 'NT$';
          const baseThemes =
            Array.isArray(d.site.themes) && d.site.themes.length ? d.site.themes : defThemes();
          d.site.themes = baseThemes.map((t) => ({
            id: t.id || uid(),
            name: '主題',
            mode: 'dark',
            bg: '#141A1F',
            ac: '#649ECC',
            cta: '#D9AC5B',
            ...t,
          }));
          if (!d.site.themes.some((t) => t.id === d.site.defaultTheme))
            d.site.defaultTheme = d.site.themes[0].id;
          d.site.discounts = (d.site.discounts || []).map((x) => ({
            id: x.id || uid(),
            name: '',
            type: 'percent',
            value: 0,
            scope: 'all',
            min: 0,
            auto: true,
            note: '',
            ...x,
          }));
          d.site.pages = (Array.isArray(d.site.pages) ? d.site.pages : []).map((p) => {
            const cats = (Array.isArray(p.cats) ? p.cats : []).map((c) => ({ id: c.id || uid(), name: String(c.name || '') })),
              entries = (Array.isArray(p.entries) ? p.entries : []).map((e) => ({
                id: uid(),
                date: todayISO(),
                title: '',
                body: '',
                tag: '',
                cat: '',
                ...e,
                date: /^\d{4}-\d{2}-\d{2}$/.test(e.date || '') ? e.date : todayISO(),
                imgs: (e.imgs || []).filter((x) => typeof x === 'string'),
                vids: (e.vids || []).filter((x) => typeof x === 'string'),
              }));
            /* 舊版的「分類標籤」文字 → 轉成分類 */
            entries.forEach((e) => {
              if (e.tag && !e.cat) {
                const nm = String(e.tag).trim();
                let c = cats.find((x) => x.name === nm);
                if (!c) {
                  let h = 7;
                  for (const ch of nm) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
                  c = { id: 'c' + h.toString(36), name: nm };
                  cats.push(c);
                }
                e.cat = c.id;
              }
              e.tag = '';
            });
            return {
              id: p.id || uid(),
              title: '新分頁',
              icon: '',
              ...p,
              kind: p.kind === 'log' ? 'log' : 'page',
              sections: (p.sections || []).map(normSec),
              cats,
              entries,
            };
          });
          d.site.noticeSecs = (d.site.noticeSecs || []).map((x, i) => ({
            tab: x.h || '分頁' + (i + 1),
            type: 'board',
            h: '',
            body: '',
            icon: '',
            ...x,
            imgs: (x.imgs || []).filter((u) => typeof u === 'string'),
            vids: (x.vids || []).filter((u) => typeof u === 'string'),
            sections: (x.sections || []).map(normSec),
            links: x.links || [],
          }));
          /* 舊版「履歷分頁」：搬成獨立分頁，並在第一個布告欄分頁放一顆按鈕 */
          const oldPg = d.site.noticeSecs.filter((x) => x.type === 'page');
          if (oldPg.length) {
            d.site.noticeSecs = d.site.noticeSecs.filter((x) => x.type !== 'page');
            if (!d.site.noticeSecs.length)
              d.site.noticeSecs.push({
                tab: '分頁1',
                type: 'board',
                icon: '',
                h: '',
                body: '',
                sections: [],
                links: [],
              });
            oldPg.forEach((o) => {
              const id = uid();
              d.site.pages.push({ id, title: o.tab || '遊戲履歷', icon: o.icon || '', sections: o.sections });
              d.site.noticeSecs[0].links.push({
                icon: o.icon || '',
                label: o.tab || '遊戲履歷',
                text: '',
                href: '',
                page: id,
              });
            });
          }
          if ((d.site.links || []).length) {
            d.site.noticeSecs.unshift({
              tab: '個人資訊',
              type: 'board',
              icon: '',
              h: '',
              body: '',
              sections: [],
              links: d.site.links,
            });
            d.site.links = [];
          }
          d.tags = d.tags || [];
          d.templates = d.templates || [];
          d.customFonts = d.customFonts || [];
          d.items = (d.items || []).map((i) => ({
            sub: '',
            tags: [],
            intro: '',
            time: '',
            price: '',
            cover: '',
            color: '',
            soonText: '',
            ...i,
            status: ['hidden', 'soon'].includes(i.status) ? i.status : '',
            sealStyle: ['solid', 'under'].includes(i.sealStyle) ? i.sealStyle : 'stripe',
            sealColor: /^#[0-9a-f]{6}$/i.test(i.sealColor || '') ? i.sealColor : '',
            plans: (i.plans || []).map(normOpt),
            addons: (i.addons || []).map(normOpt),
            sections: (i.sections || []).map(normSec),
          }));
          return d;
        };

        /* ---------- 儲存 / GitHub ---------- */
        const b64 = (s) => {
          const by = new TextEncoder().encode(s);
          let o = '';
          for (let i = 0; i < by.length; i += 0x8000)
            o += String.fromCharCode.apply(null, by.subarray(i, i + 0x8000));
          return btoa(o);
        };
        function toast(m) {
          let lr = document.getElementById('sr-live');
          if (!lr) {
            lr = document.createElement('div');
            lr.id = 'sr-live';
            lr.className = 'sr-only';
            lr.setAttribute('role', 'status');
            lr.setAttribute('aria-live', 'polite');
            lr.setAttribute('aria-atomic', 'true');
            document.body.appendChild(lr);
          }
          lr.textContent = '';
          setTimeout(() => (lr.textContent = m), 60);
          const t = document.createElement('div');
          t.className = 'toast';
          t.textContent = m;
          document.body.appendChild(t);
          setTimeout(() => t.remove(), 3200);
        }
        const H = { a: [], p: -1, max: 25 };
        let DSIZE = 0;
        function hpush(j) {
          if (H.a[H.p] === j) return;
          H.a = H.a.slice(0, H.p + 1);
          H.a.push(j);
          while (H.a.length > H.max) H.a.shift();
          H.p = H.a.length - 1;
        }
        function hgo(d) {
          const n = H.p + d;
          if (n < 0 || n >= H.a.length) return toast(d < 0 ? '沒有更早的步驟了' : '沒有可以重做的步驟');
          H.p = n;
          S = norm(JSON.parse(H.a[n]));
          DIRTY = true;
          LAST_TOUCH = Date.now();
          try {
            localStorage.setItem('sv-state', H.a[n]);
            localStorage.setItem('sv-dirty', '1');
          } catch (e) {}
          DSIZE = H.a[n].length;
          R();
          toast(d < 0 ? '已復原上一步' : '已重做');
        }
        function fmtClock(ts) {
          if (!ts) return '';
          const d = new Date(ts),
            p = (n) => String(n).padStart(2, '0');
          return p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds());
        }
        function touch() {
          DIRTY = true;
          LAST_TOUCH = Date.now();
          let j;
          try {
            j = JSON.stringify(S);
            localStorage.setItem('sv-state', j);
            localStorage.setItem('sv-dirty', '1');
          } catch (e) {
            toast('瀏覽器暫存空間已滿，請先上傳變更，或換小一點的圖片');
          }
          if (j !== undefined) {
            DSIZE = j.length;
            if (j.length > 4e6) H.max = 8;
            hpush(j);
          }
          dock();
          paintPreviewBar();
        }
        async function gh(path, opt = {}, raw, repo) {
          const c = GHc;
          const r = await fetch(
            `https://api.github.com/repos/${encodeURIComponent(c.owner)}/${encodeURIComponent(repo || c.repo)}${path}`,
            {
              ...opt,
              cache: 'no-store',
              headers: {
                Accept: raw ? 'application/vnd.github.raw+json' : 'application/vnd.github+json',
                Authorization: 'Bearer ' + c.token,
                ...(opt.body ? { 'Content-Type': 'application/json' } : {}),
              },
            },
          ).catch(() => {
            const e = new Error('連不到 GitHub，請確認網路');
            e.status = 0;
            throw e;
          });
          if (!r.ok) {
            let m = '';
            try {
              m = (await r.json()).message || '';
            } catch (e) {}
            const e = new Error(
              r.status === 401
                ? '權杖無效或已過期'
                : r.status === 403
                  ? '權杖沒有寫入權限（Contents 要設成 Read and write）'
                  : r.status === 404
                    ? '找不到專案或檔案，請檢查帳號、專案名稱與權杖範圍'
                    : 'GitHub 回應 ' + r.status + ' ' + m,
            );
            e.status = r.status;
            throw e;
          }
          return raw ? r.text() : r.json();
        }
        const ghGet = async () => {
          try {
            return JSON.parse(
              await gh('/contents/data.json?ref=' + encodeURIComponent(GHc.branch), {}, true),
            );
          } catch (e) {
            if (e.status === 404) return null;
            throw e;
          }
        };
        /* ---------- 圖片存成檔案（images/ 資料夾） ---------- */
        const DATA_IMG = /^data:image\/(webp|jpeg|png|gif);base64,/;
        const IMGCACHE = {};
        /* 找出 images/ 資料夾裡「目前網站與 GitHub 上的資料都沒用到」的圖片，讓你確認後一次刪除 */
        async function imgCleanDlg() {
          if (!GHc) return toast('請先登入 GitHub');
          const enc = (x) => x.split('/').map(encodeURIComponent).join('/');
          toast('正在檢查 images/ 資料夾…');
          let tree, remote;
          try {
            const ref = await gh(`/git/ref/heads/${enc(GHc.branch)}`);
            tree = await gh(`/git/trees/${ref.object.sha}?recursive=1`);
            remote = await ghGet().catch(() => null);
          } catch (e) {
            return toast('檢查失敗：' + e.message);
          }
          const files = (tree.tree || []).filter((t) => t.type === 'blob' && t.path.startsWith('images/'));
          const used = new Set(),
            scan = (txt) => (String(txt).match(/images\/[\w.\-]+/g) || []).forEach((m) => used.add(m));
          scan(JSON.stringify(S));
          if (remote) scan(typeof remote === 'string' ? remote : JSON.stringify(remote));
          const unused = files.filter((f) => !used.has(f.path));
          if (tree.truncated) toast('檔案太多，只檢查了部分內容，請小心確認');
          if (!files.length) return toast('images/ 資料夾裡還沒有圖片');
          if (!unused.length) return toast(`檢查完成：${files.length} 個圖片檔都有在使用，不需要清理`);
          const kb = Math.round(unused.reduce((n, f) => n + (f.size || 0), 0) / 1024);
          modal(
            '清理未使用的圖片',
            `<p class="hint">共 ${files.length} 個圖片檔，其中 <b>${unused.length}</b> 個沒有被目前的網站內容、也沒有被 GitHub 上已發佈的內容使用（約 ${kb} KB）。勾選後按「刪除」，會一次提交刪除。${DIRTY ? '<br><b>你有尚未上傳的修改；這些修改裡還在用的圖片不會被刪。</b>' : ''}</p><div id="icl" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:8px;max-height:46vh;overflow:auto">${unused
              .map(
                (f, k) =>
                  `<label style="display:grid;gap:4px;font-size:12px;color:var(--mut)"><img src="${esc(f.path)}" alt="" style="width:100%;height:72px;object-fit:cover;border:1px solid var(--line);border-radius:4px;background:var(--soft)"><span><input type="checkbox" data-p="${esc(f.path)}" checked> ${Math.round((f.size || 0) / 1024)} KB</span></label>`,
              )
              .join('')}</div>`,
            '刪除選取的檔案',
            async (d) => {
              const paths = $$('#icl input:checked', d).map((x) => x.dataset.p);
              if (!paths.length) return;
              if (!confirm(`確定刪除 ${paths.length} 個圖片檔？（刪除後仍可在 GitHub 的提交紀錄找回）`)) return;
              try {
                const ref = await gh(`/git/ref/heads/${enc(GHc.branch)}`),
                  head = await gh(`/git/commits/${ref.object.sha}`),
                  nt = await gh('/git/trees', {
                    method: 'POST',
                    body: JSON.stringify({ base_tree: head.tree.sha, tree: paths.map((p) => ({ path: p, mode: '100644', type: 'blob', sha: null })) }),
                  }),
                  nc = await gh('/git/commits', {
                    method: 'POST',
                    body: JSON.stringify({ message: `清理未使用的圖片（${paths.length} 個）`, tree: nt.sha, parents: [ref.object.sha] }),
                  });
                await gh(`/git/refs/heads/${enc(GHc.branch)}`, { method: 'PATCH', body: JSON.stringify({ sha: nc.sha }) });
                toast(`已刪除 ${paths.length} 個未使用的圖片檔`);
              } catch (e) {
                toast('刪除失敗：' + e.message);
              }
            },
          );
        }
        function imgSlots(st) {
          const out = [],
            arr = (a) => Array.isArray(a) && a.forEach((_, k) => out.push([a, k])),
            bl = (o) => (o.blocks || []).forEach((b) => arr(b.imgs)),
          secs = (list) => (list || []).forEach((sc) => (arr(sc.imgs), bl(sc)));
        ((st.site && st.site.noticeSecs) || []).forEach(bl);
          (st.items || []).forEach((i) => {
            out.push([i, 'cover']);
            secs(i.sections);
          });
          (st.templates || []).forEach((t) => secs(t.sections));
          const sv = st.site || {};
          out.push([sv, 'banner']);
          if (sv.foot) out.push([sv.foot, 'logo']);
          (sv.games || []).forEach((g) => out.push([g, 'cover']));
          (sv.pages || []).forEach((p) => {
            secs(p.sections);
            (p.entries || []).forEach((e) => {
            arr(e.imgs);
            if (e.thumb) out.push([e, 'thumb']);
            (e.blocks || []).forEach((b) => {
              if (b.t === 'img') out.push([b, 'src']);
              else if (b.imgs) arr(b.imgs);
            });
            (e.links || []).forEach((l) => out.push([l, 'icon']));
          });
          });
          (sv.noticeSecs || []).forEach((n) => {
            secs(n.sections);
            arr(n.imgs);
          });
          return out;
        }
        function inlineImgStats() {
          let n = 0,
            len = 0;
          const seen = new Set();
          imgSlots(S).forEach(([o, k]) => {
            const v = o[k];
            if (typeof v === 'string' && DATA_IMG.test(v) && !seen.has(v)) {
              seen.add(v);
              n++;
              len += v.length;
            }
          });
          return { n, kb: Math.round(len / 1024) };
        }
        async function imgHash(str) {
          try {
            const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
            return [...new Uint8Array(d)]
              .slice(0, 8)
              .map((x) => x.toString(16).padStart(2, '0'))
              .join('');
          } catch (e) {
            let h = 5381;
            for (let i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) >>> 0;
            return h.toString(16).padStart(8, '0') + str.length.toString(16);
          }
        }
        async function collectImages(st) {
          const map = new Map();
          for (const [o, k] of imgSlots(st)) {
            const v = o[k];
            if (typeof v !== 'string' || map.has(v)) continue;
            const m = DATA_IMG.exec(v);
            if (!m) continue;
            const ext = { webp: 'webp', jpeg: 'jpg', png: 'png', gif: 'gif' }[m[1]];
            map.set(v, { path: `images/${await imgHash(v)}.${ext}`, b64: v.slice(v.indexOf(',') + 1) });
          }
          return map;
        }
        function applyImages(st, map) {
          imgSlots(st).forEach(([o, k]) => {
            const m = map.get(o[k]);
            if (m) o[k] = m.path;
          });
        }
        /* 新上傳的圖片在網站重新發佈前還讀不到：改用這次瀏覽暫存的原圖 */
        document.addEventListener(
          'error',
          (e) => {
            const t = e.target;
            if (t && t.tagName === 'IMG') {
              const c = IMGCACHE[t.getAttribute('src')];
              if (c && t.src !== c) t.src = c;
            }
          },
          true,
        );
        /* ---------- 文章獨立頁（分享與搜尋引擎用）：share/文章代號.html ---------- */
        const siteBase = () =>
          location.protocol === 'https:'
            ? location.origin + location.pathname.replace(/index\.html$/, '')
            : (document.querySelector('link[rel="canonical"]') || {}).href || '';
        const shareable = () =>
          (S.site.pages || [])
            .filter((p) => p.kind === 'log')
            .flatMap((p) => (p.entries || []).filter((e) => !e.hidden && /^[\w-]+$/.test(e.id) && (e.title || plainTxt(txtOf(e)).trim())).map((e) => ({ p, e })));
        function shareHtml({ p, e }) {
          const q = (t) => String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;'),
            base = siteBase(),
            url = base + 'share/' + e.id + '.html',
            brand = S.site.brand || S.site.title || '',
            head = e.title || p.title || '文章',
            title = head + (brand ? '｜' + brand : ''),
            desc = plainTxt(txtOf(e)).replace(/\s+/g, ' ').trim().slice(0, 90),
            /* 尚未存成檔案的圖片（data:）不放進頁面 */
            usable = (u) => u && !u.startsWith('data:'),
            rel = (u) => (/^https?:/.test(u) ? u : '../' + u),
            blockImgs = boxImgs(e),
            pic = [thumbOf(e), ...(e.imgs || []), ...blockImgs].find(usable) || '',
            image = /^https?:/.test(pic) ? pic : base + (pic || 'og-image.jpg'),
            bodyHtml = entryBodyShare(e, q, rel, usable),
            links = (e.links || [])
              .filter((l) => l.href)
              .map((l) => `<a href="${q(isMailLink(l) ? 'mailto:' + getMailAddr(l) : /^#/.test(l.href) ? '../' + l.href : l.href)}" rel="noopener">${q(l.label || '連結')}</a>`)
              .join(''),
            author = S.site.author || brand,
            an = S.site.analytics || {},
            gc = an.type === 'goatcounter' && /^[A-Za-z0-9-]+$/.test(an.id || '') ? an.id : '',
            ld = JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: head, datePublished: e.date, author: { '@type': 'Person', name: author }, image, mainEntityOfPage: url }).replace(/</g, '\\u003c');
          return `<!doctype html>
<html lang="zh-Hant">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${q(title)}</title>
<meta name="description" content="${q(desc)}">
<link rel="canonical" href="${q(url)}">
<meta property="og:type" content="article">
<meta property="og:title" content="${q(title)}">
<meta property="og:description" content="${q(desc)}">
<meta property="og:image" content="${q(image)}">
<meta property="og:url" content="${q(url)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../favicon.png">
<script type="application/ld+json">${ld}<\/script>
<style>
p.th{font-size:1.25em;font-weight:700}
:root{color-scheme:light dark;--bg:#faf8f2;--tx:#222;--mut:#666;--ac:#2f6f62;--line:#ddd}
@media (prefers-color-scheme:dark){:root{--bg:#15191d;--tx:#eee;--mut:#aaa;--ac:#7cc4b4;--line:#333}}
body{margin:0;background:var(--bg);color:var(--tx);font:17px/1.8 system-ui,"Noto Sans TC",sans-serif;overflow-wrap:anywhere}
main{max-width:720px;margin:0 auto;padding:24px 18px 48px}
a{color:var(--ac)}
h1{line-height:1.4;margin:16px 0}
p.tl{margin:0;min-height:1.8em;white-space:pre-wrap}
ul{margin:0;padding-left:1.4em}
blockquote.tq{margin:0;padding-left:14px;border-left:3px solid var(--line)}
.tbox{border:1px solid var(--line);border-radius:6px;padding:10px 14px;margin:4px 0}
img{display:block;max-width:100%;max-height:520px;margin:1.8em auto;border-radius:6px}
#lk{border:0;background:none;color:var(--ac);font:inherit;padding:0;cursor:pointer}
footer{border-top:1px solid var(--line);margin-top:32px;padding-top:12px;color:var(--mut);font-size:14px;display:flex;flex-wrap:wrap;gap:12px}
</style>
<main>
<a href="../#/p/${q(p.id)}">← ${q(brand || '回到網站')}｜${q(p.title || '文章')}</a>
<article>
<h1>${q(head)}</h1>
${bodyHtml}
</article>
<footer>${gc ? '<button type="button" id="lk">♡ <span>0</span></button>' : ''}<span>文 / ${q(author)}</span><time datetime="${q(e.date)}">${q(e.date)}</time>${links}<a href="../#/p/${q(p.id)}/${q(e.id)}">在網站中閱讀</a></footer>
</main>${
            gc
              ? `
<script>(function(){var id='${e.id}',u='https://${gc}.goatcounter.com/',b=document.getElementById('lk'),o={},n=0;try{o=JSON.parse(localStorage.getItem('sv-liked'))||{}}catch(x){}function p(){b.firstChild.nodeValue=o[id]===undefined?'♡ ':'♥ ';b.lastChild.textContent=Math.max(n,o[id]||0)}p();fetch(u+'counter/like-'+encodeURIComponent(id)+'.json').then(function(r){return r.ok?r.json():null}).then(function(d){if(d){n=Number(String(d.count).replace(/\\D/g,''))||0;p()}});b.onclick=function(){if(localStorage.getItem('sv-gh')||o[id]!==undefined)return;o[id]=n+1;try{localStorage.setItem('sv-liked',JSON.stringify(o))}catch(x){}new Image().src=u+'count?p=like-'+encodeURIComponent(id)+'&e=true&rnd='+Date.now();p()}})()<\/script>`
              : ''
          }${
            gc
              ? `
<script>if(!localStorage.getItem('sv-gh')){window.goatcounter={path:'/p/${p.id}/${e.id}'};var s=document.createElement('script');s.async=true;s.src='https://gc.zgo.at/count.js';s.dataset.goatcounter='https://${gc}.goatcounter.com/count';document.body.appendChild(s)}<\/script>`
              : ''
          }
`;
        }
        /* sitemap.xml：保留原有網址，文章頁的部分整批換新 */
        
        function serviceShareable() {
          return (S.items || []).filter((i) => i.status !== 'hidden' && /^[\w-]+$/.test(i.id) && (i.title || '').trim());
        }
        function serviceShareHtml(i) {
          const q = (t) => String(t ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;'),
            base = siteBase(),
            url = base + 'share/s-' + i.id + '.html',
            brand = S.site.brand || S.site.title || '',
            head = i.title || '服務',
            title = head + (brand ? '｜' + brand : ''),
            desc = String(i.sub || i.intro || i.price || '')
              .replace(/\s+/g, ' ')
              .trim()
              .slice(0, 90),
            usable = (u) => u && !String(u).startsWith('data:'),
            rel = (u) => (/^https?:/.test(u) ? u : '../' + u),
            pic = [i.cover, ...((i.sections || []).flatMap((s) => s.imgs || []))].find(usable) || '',
            image = /^https?:/.test(pic) ? pic : base + (pic || 'og-image.jpg'),
            body = (i.sections || [])
              .map((s) => {
                const imgs = (s.imgs || [])
                  .filter(usable)
                  .map((u) => `<img src="${q(rel(u))}" alt="${q(s.h || head)}" loading="lazy">`)
                  .join('\n');
                return `<section><h2>${q(s.h || '')}</h2>${rich(s.body || '')}${imgs}${(s.blocks || []).map((b) => (b.t === 'text' ? rich(b.text) : b.t === 'hr' ? '<hr>' : '')).join('')}</section>`;
              })
              .join('\n'),
            ld = JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Service',
              name: head,
              description: desc,
              provider: { '@type': 'Organization', name: brand },
              url,
              image,
            }).replace(/</g, '\\u003c');
          return `<!doctype html>
<html lang="zh-Hant">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${q(title)}</title>
<meta name="description" content="${q(desc)}">
<link rel="canonical" href="${q(url)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${q(title)}">
<meta property="og:description" content="${q(desc)}">
<meta property="og:url" content="${q(url)}">
<meta property="og:image" content="${q(image)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${q(title)}">
<meta name="twitter:description" content="${q(desc)}">
<meta name="twitter:image" content="${q(image)}">
<script type="application/ld+json">${ld}</script>
<style>
body{margin:0;font:16px/1.7 system-ui,sans-serif;color:#222;background:#f8f4eb}
main{max-width:720px;margin:0 auto;padding:28px 18px 60px}
h1{font-size:1.6rem;margin:0 0 8px}
.sub{color:#5c6a75;margin:0 0 18px}
section{margin:22px 0;padding-top:12px;border-top:1px solid #cbd6dc}
img{max-width:100%;height:auto;border-radius:6px}
footer{margin-top:36px;padding-top:16px;border-top:1px solid #cbd6dc;font-size:14px}
a{color:#3a678e}
</style>
<main>
<p><a href="../">← ${q(brand || '回到網站')}</a></p>
<article>
<h1>${q(head)}</h1>
${i.sub ? `<p class="sub">${q(i.sub)}</p>` : ''}
${i.intro ? rich(i.intro) : ''}
${i.time || i.price ? `<p class="sub">${q([i.time, i.price].filter(Boolean).join(' · '))}</p>` : ''}
${body}
</article>
<footer><a href="../#/s/${q(i.id)}">在網站中查看此服務</a></footer>
</main>
`;
        }
        function sitemapXml(old, articles, services) {
          const base = siteBase(),
            keep = (old.match(/<url>[\s\S]*?<\/url>/g) || []).filter((u) => !u.includes('/share/'));
          if (!keep.length) keep.push(`<url>
    <loc>${base}</loc>
  </url>`);
          const art = (articles || []).map(
              ({ e }) =>
                `<url>
    <loc>${base}share/${e.id}.html</loc>${/^\d{4}-\d\d-\d\d$/.test(e.date) ? `
    <lastmod>${e.date}</lastmod>` : ''}
  </url>`,
            ),
            svc = (services || []).map(
              (i) => `<url>
    <loc>${base}share/s-${i.id}.html</loc>
  </url>`,
            );
          return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${[...keep, ...art, ...svc].join('\n  ')}
</urlset>
`;
        }
        async function gitSha(text) {
          const body = new TextEncoder().encode(text),
            head = new TextEncoder().encode(`blob ${body.length}\0`),
            all = new Uint8Array(head.length + body.length);
          all.set(head);
          all.set(body, head.length);
          return [...new Uint8Array(await crypto.subtle.digest('SHA-1', all))].map((n) => n.toString(16).padStart(2, '0')).join('');
        }
        /* 只提交有變動的分享頁；隱藏或刪除的文章，分享頁一併移除 */
        async function shareSync() {
          const br = GHc.branch.split('/').map(encodeURIComponent).join('/'),
            ref = await gh(`/git/ref/heads/${br}`),
            head = await gh(`/git/commits/${ref.object.sha}`),
            all = await gh(`/git/trees/${head.tree.sha}?recursive=1`),
            old = new Map((all.tree || []).filter((t) => t.type === 'blob' && /^share\/[\w-]+\.html$/.test(t.path)).map((t) => [t.path, t.sha])),
            tree = [];
          const pages = [...shareable().map((x) => ({ path: `share/${x.e.id}.html`, content: shareHtml(x) })), ...serviceShareable().map((i) => ({ path: `share/s-${i.id}.html`, content: serviceShareHtml(i) }))];
          for (const x of pages) {
            if (old.get(x.path) !== (await gitSha(x.content))) tree.push({ path: x.path, mode: '100644', type: 'blob', content: x.content });
            old.delete(x.path);
          }
          old.forEach((_, path) => tree.push({ path, mode: '100644', type: 'blob', sha: null }));
          const map = (all.tree || []).find((t) => t.path === 'sitemap.xml'),
            mapOld = map ? undr64((await gh(`/git/blobs/${map.sha}`)).content) : '',
            mapNew = sitemapXml(mapOld, shareable(), serviceShareable());
          if (!map || map.sha !== (await gitSha(mapNew))) tree.push({ path: 'sitemap.xml', mode: '100644', type: 'blob', content: mapNew });
          if (!tree.length) return;
          const nt = await gh('/git/trees', { method: 'POST', body: JSON.stringify({ base_tree: head.tree.sha, tree }) }),
            nc = await gh('/git/commits', { method: 'POST', body: JSON.stringify({ message: '更新文章頁與 sitemap', tree: nt.sha, parents: [ref.object.sha] }) });
          await gh(`/git/refs/heads/${br}`, { method: 'PATCH', body: JSON.stringify({ sha: nc.sha }) });
        }
        async function push() {
          /* 記下哪些文章有分享頁，訪客的分享按鈕才會用它 */
          S.site.shared = shareable().map((x) => x.e.id);
          const count = await pushData();
          try {
            await shareSync();
          } catch (e) {
            setTimeout(() => toast('網站已上傳，但分享頁更新失敗，請再上傳一次：' + e.message), 2500);
          }
          return count;
        }
        async function pushData() {
          const enc = (x) => x.split('/').map(encodeURIComponent).join('/'),
            br = encodeURIComponent(GHc.branch),
            map = (S.site.imgStore || 'files') === 'files' ? await collectImages(S) : new Map(),
            stamp = new Date().toLocaleString('zh-TW');
          if (!map.size) {
            let sha;
            try {
              sha = (await gh('/contents/data.json?ref=' + br)).sha;
            } catch (e) {
              if (e.status !== 404) throw e;
            }
            const put = (id) =>
              gh('/contents/data.json', {
                method: 'PUT',
                body: JSON.stringify({
                  message: '更新服務內容 ' + stamp,
                  content: b64(JSON.stringify(S)),
                  branch: GHc.branch,
                  ...(id ? { sha: id } : {}),
                }),
              });
            try {
              await put(sha);
            } catch (e) {
              /* GitHub 偶爾拿不到版本碼：改從檔案清單查一次再送。版本衝突不重試，避免蓋掉別處的修改 */
              if (sha || e.status !== 422 || !/sha/.test(e.message)) throw e;
              const list = await gh(`/git/trees/${br}`),
                hit = (list.tree || []).find((t) => t.path === 'data.json');
              if (!hit) throw e;
              await put(hit.sha);
            }
            DIRTY = false;
            try {
              localStorage.removeItem('sv-dirty');
            } catch (e) {}
            return 0;
          }
          /* 圖片與 data.json 合併成同一次提交 */
          toast(`正在上傳 ${map.size} 張圖片…`);
          try {
            const ref = await gh(`/git/ref/heads/${enc(GHc.branch)}`),
              headSha = ref.object.sha,
              head = await gh(`/git/commits/${headSha}`),
              out = clone(S);
            applyImages(out, map);
            const files = [...map.values()],
              tree = [];
            let idx = 0;
            const worker = async () => {
              while (idx < files.length) {
                const f = files[idx++],
                  bl = await gh('/git/blobs', { method: 'POST', body: JSON.stringify({ content: f.b64, encoding: 'base64' }) });
                tree.push({ path: f.path, mode: '100644', type: 'blob', sha: bl.sha });
              }
            };
            await Promise.all([worker(), worker(), worker(), worker()]);
            const jb = await gh('/git/blobs', { method: 'POST', body: JSON.stringify({ content: JSON.stringify(out), encoding: 'utf-8' }) });
            tree.push({ path: 'data.json', mode: '100644', type: 'blob', sha: jb.sha });
            const nt = await gh('/git/trees', { method: 'POST', body: JSON.stringify({ base_tree: head.tree.sha, tree }) }),
              nc = await gh('/git/commits', {
                method: 'POST',
                body: JSON.stringify({ message: `更新服務內容與圖片 ${stamp}`, tree: nt.sha, parents: [headSha] }),
              });
            await gh(`/git/refs/heads/${enc(GHc.branch)}`, { method: 'PATCH', body: JSON.stringify({ sha: nc.sha }) });
          } catch (e) {
            if (e.status === 422) e.message = 'GitHub 上的內容剛被更新過，請先按「重載雲端版」再上傳';
            else if (e.status !== 0) e.message = '圖片上傳失敗：' + e.message + '（可在「網站與按鈕特效設定」把圖片存放方式改成直接存在 data.json）';
            throw e;
          }
          map.forEach((m, dataUrl) => (IMGCACHE[m.path] = dataUrl));
          applyImages(S, map);
          DIRTY = false;
          try {
            localStorage.removeItem('sv-dirty');
            localStorage.setItem('sv-state', JSON.stringify(S));
          } catch (e) {}
          DSIZE = JSON.stringify(S).length;
          return map.size;
        }

        /* ---------- 小工具 ---------- */
        const tagOf = (id) => S.tags.find((t) => t.id === id),
          itemOf = (id) => {
          const i = S.items.find((x) => x.id === id);
          return i && (EDIT || !i.status) ? i : undefined;
        };
        const E = (k, ph) =>
          EDIT ? `contenteditable="true" spellcheck="false" class="ed" data-ed="${k}" data-ph="${ph}"` : '';
        const ICON_PFX = /^(data:|mono:|keep:|duo:)/;

        /* 圖示渲染：單色圖示自動跟隨文字顏色、彩色保持原色、舊版圖片依深淺色自動反相 */
        const duoIc = (v) => {
          try {
            const [l, d] = JSON.parse(v.slice(4));
            return `<img class="ic keep ic-l" src="${esc(l)}" alt=""><img class="ic keep ic-d" src="${esc(d)}" alt="">`;
          } catch (e) {
            return '';
          }
        };
        const ic = (v) =>
          !v
            ? ''
            : v.startsWith('duo:')
              ? duoIc(v)
              : v.startsWith('mono:')
              ? `<span class="ic icm" style="--m:url(${esc(v.slice(5))})"></span>`
              : v.startsWith('keep:')
                ? `<img class="ic keep" src="${esc(v.slice(5))}" alt="">`
                : v.startsWith('data:')
                  ? `<img class="ic" src="${esc(v)}" alt="">`
                  : `<span class="ic">${esc(v)}</span>`;

        const ink = (c) => {
          const n = parseInt(c.slice(1), 16);
          return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 > 140
            ? '#232C33'
            : '#F8F4EB';
        };

        function toMono(img, tone = 0) {
          const nw = img.naturalWidth || 128,
            nh = img.naturalHeight || 128,
            c = document.createElement('canvas'),
            k = Math.min(1, 128 / Math.max(nw, nh));
          c.width = Math.max(1, Math.round(nw * k));
          c.height = Math.max(1, Math.round(nh * k));
          const x = c.getContext('2d');
          x.drawImage(img, 0, 0, c.width, c.height);
          const d = x.getImageData(0, 0, c.width, c.height),
            p = d.data;
          let hasAlpha = false;
          for (let i = 3; i < p.length; i += 4)
            if (p[i] < 250) {
              hasAlpha = true;
              break;
            }
          for (let i = 0; i < p.length; i += 4) {
            const lum = 0.299 * p[i] + 0.587 * p[i + 1] + 0.114 * p[i + 2];
            p[i] = p[i + 1] = p[i + 2] = tone;
            p[i + 3] = Math.max(0, Math.min(255, hasAlpha ? p[i + 3] : 255 - lum));
          }
          x.putImageData(d, 0, 0);
          return c.toDataURL('image/png');
        }

        function pickIcon(cb, mono = true) {
          const i = document.createElement('input');
          i.type = 'file';
          i.accept = 'image/svg+xml,image/png,image/webp,image/jpeg';
          i.onchange = async () => {
            const f = i.files[0];
            if (!f) return;
            try {
              const url = await new Promise((ok, no) => {
                const r = new FileReader();
                r.onload = () => ok(r.result);
                r.onerror = no;
                r.readAsDataURL(f);
              });
              if (f.type === 'image/svg+xml') {
                if (f.size > 60000) return toast('SVG 太大（上限 60KB），請先簡化後再上傳');
                return cb((mono ? 'mono:' : 'keep:') + url);
              }
              const img = await new Promise((ok, no) => {
                const m = new Image();
                m.onload = () => ok(m);
                m.onerror = no;
                m.src = url;
              });
              cb(mono ? 'mono:' + toMono(img) : 'keep:' + (await readImg(f, 96)));
            } catch (e) {
              toast('這張圖片無法讀取');
            }
          };
          i.click();
        }

        /* 取得圖示的「淺色介面版」：duo 取第一張，其餘圖片直接使用 */
        const iconLight = (v) => {
          if (!v) return '';
          if (v.startsWith('duo:')) {
            try {
              return JSON.parse(v.slice(4))[0];
            } catch (e) {
              return '';
            }
          }
          if (v.startsWith('keep:')) return v.slice(5);
          if (v.startsWith('data:')) return v;
          return '';
        };
        function pickRawIcon(cb) {
          const i = document.createElement('input');
          i.type = 'file';
          i.accept = 'image/svg+xml,image/png,image/webp,image/jpeg';
          i.onchange = async () => {
            const f = i.files[0];
            if (!f) return;
            try {
              if (f.type === 'image/svg+xml') {
                if (f.size > 60000) return toast('SVG 太大（上限 60KB），請先簡化後再上傳');
                return cb(
                  await new Promise((ok, no) => {
                    const r = new FileReader();
                    r.onload = () => ok(r.result);
                    r.onerror = no;
                    r.readAsDataURL(f);
                  }),
                );
              }
              cb(await readImg(f, 96));
            } catch (e) {
              toast('這張圖片無法讀取');
            }
          };
          i.click();
        }

        function iconDlg(cur, set) {
          const light = iconLight(cur),
            isMono = cur && cur.startsWith('mono:');
          const d = modal(
            '選擇圖示',
            `<p class="hint">「單色圖示」會自動跟著文字顏色變色（深色模式下自動變淺色），建議使用 SVG 或透明背景 PNG；「彩色圖示」保持原色；也可輸入文字符號。</p><div class="row"><button type="button" class="btn sm pri" id="upm">上傳單色圖示</button><button type="button" class="btn sm" id="upc">上傳彩色圖示</button>${cur ? '<button type="button" class="btn sm dg" id="rm">移除圖示</button>' : ''}</div><div class="row" style="margin-top:12px"><input id="ci" placeholder="輸入文字符號（最多 4 個字）" style="flex:1"><button type="button" class="btn sm" id="cu">使用</button></div><div style="margin-top:16px;padding-top:12px;border-top:1px solid var(--line)"><b>深色介面用的白色版</b><p class="hint" style="margin:6px 0 10px">${isMono ? '目前是單色圖示，深色介面會自動變白，不需要另外做。' : light ? '圖示是黑色或深色時，在深色介面會看不清楚。可以自動產生白色版，或自己上傳一張。訪客切換深／淺色介面時會自動換圖。' : '先上傳「彩色圖示」，才能為它加上深色介面用的白色版。'}</p>${light ? '<div class="row"><button type="button" class="btn sm pri" id="wauto">自動產生白色版</button><button type="button" class="btn sm" id="wup">上傳白色版</button></div>' : ''}</div>`,
          );
          d.addEventListener('click', (e) => {
            const t = e.target,
              ch = (v) => {
                set(v);
                touch();
                d.close();
                R();
              };
            if (t.id === 'cu' && $('#ci', d).value.trim())
              ch([...$('#ci', d).value.trim()].slice(0, 4).join(''));
            if (t.id === 'rm') ch('');
            if (t.id === 'upm') pickIcon(ch, true);
            if (t.id === 'upc') pickIcon(ch, false);
            if (t.id === 'wup') pickRawIcon((u) => ch('duo:' + JSON.stringify([light, u])));
            if (t.id === 'wauto') {
              const m = new Image();
              m.onload = () => ch('duo:' + JSON.stringify([light, toMono(m, 255)]));
              m.onerror = () => toast('這張圖片無法轉換，請改用「上傳白色版」');
              m.src = light;
            }
          });
        }

        function boxDlg(o, done) {
          const f = (n, l, v) =>
            `<label class="row" style="margin-bottom:10px"><input type="checkbox" name="${n}on" ${v ? 'checked' : ''}><span style="flex:1">${l}</span><input type="color" name="${n}" value="${esc(v || '#F8F4EB')}"></label>`;
          modal(
            '外框與底色',
            `<p class="hint">勾選才會套用；取消勾選就是不使用。</p>${f('bg', '底色', o.bg)}${f('bd', '框線顏色', o.bd)}`,
            '套用',
            (d) => {
              o.bg = $('[name=bgon]', d).checked ? $('[name=bg]', d).value : '';
              o.bd = $('[name=bdon]', d).checked ? $('[name=bd]', d).value : '';
              touch();
              done();
            },
          );
        }

        const nh = (t) =>
          t && !/^(https?:|mailto:)/i.test(t)
            ? t.includes('@') && !t.includes('/')
              ? 'mailto:' + t
              : 'https://' + t
            : t;

        const pageStyle = (z) => {
          let st = z.page ? zs(z.page).replace(/^background:[^;]+;/, '--pg:' + z.page + ';') : '';
          const g =
            z.glow ||
            (z.page
              ? `color-mix(in srgb, ${z.page} 55%, ${ink(z.page) === '#F8F4EB' ? '#fff' : 'var(--ac)'})`
              : '');
          return st + (g ? (st ? ';' : '') + '--glow:' + g : '');
        };

        const zs = (c, d = '') => {
          if (!c) return d;
          const k = ink(c);
          return `background:${c};color:${k};--ink:${k};--mut:color-mix(in srgb,${k} 62%,transparent);--line:color-mix(in srgb,${k} 22%,transparent);--soft:color-mix(in srgb,${k} 10%,transparent);--card:${k === '#F8F4EB' ? `color-mix(in srgb,#fff 9%,${c})` : '#FFFFFF'}`;
        };

        function flDlg(arr, k, heading) {
          const l = arr[k];
          let up = l.icon && ICON_PFX.test(l.icon) ? l.icon : '';
          const d = modal(
            heading || '頁尾連結',
            `${fl('圖示（輸入文字符號或上傳圖片；留空則只顯示文字）', inp('icon', up ? '' : l.icon || '', '例如：◆'))}<div class="row" style="margin-bottom:12px"><button type="button" class="btn sm" id="ip">或上傳圖示圖片</button><button type="button" class="btn sm" id="ir">移除圖示</button>${up ? '<span class="hint" style="margin:0">目前使用上傳的圖片</span>' : ''}</div>${fl('名稱（滑鼠移上去顯示；沒有圖示時就當作連結文字）', inp('label', l.label))}${fl('連結網址', inp('href', l.href, 'https://… 或 信箱'))}<button type="button" class="btn sm dg" id="fd">刪除此連結</button>`,
            '儲存',
            (d) => {
              const v = (n) => $(`[name=${n}]`, d).value.trim();
              l.icon = v('icon') || up;
              l.label = v('label');
              l.href = nh(v('href'));
              touch();
              R();
            },
          );
          d.addEventListener('click', (e) => {
            const t = e.target;
            if (t.id === 'ip')
              pickIcon((u) => {
                up = u;
                $('[name=icon]', d).value = '';
                toast('已選擇圖片，按儲存套用');
              });
            if (t.id === 'ir') {
              up = '';
              $('[name=icon]', d).value = '';
            }
            if (t.id === 'fd') {
              arr.splice(k, 1);
              touch();
              d.close();
              R();
            }
          });
        }

        function reviews() {
          const s = S.site,
            rv = s.reviews || (s.reviews = []);
          if (!EDIT && !rv.some((r) => r.text.trim())) return '';
          const cards = rv
            .map((r, k) => ({ r, k }))
            .filter(({ r }) => EDIT || r.text.trim())
            .map(
              ({ r, k }) =>
                `<article class="rc"><div class="rt" ${E('rt', '輸入回饋內容')} data-k="${k}">${esc(r.text)}</div><div class="ra">— ${EDIT ? `<span ${E('ra', '署名')} data-k="${k}">${esc(r.author)}</span>` : r.href ? `<a href="${esc(r.href)}" target="_blank" rel="noopener">${esc(r.author)} ↗</a>` : esc(r.author)}</div>${EDIT ? `<div class="rx"><button class="btn sm" data-act="rhref" data-k="${k}" title="設定署名連結">連結</button><button class="btn sm dg" data-act="rdel" data-k="${k}">刪除</button></div>` : ''}</article>`,
            )
            .join('');
          return `<section class="zone" id="z-rev" style="${zs((s.zones || {}).rev)}"><div class="wrap"><h2 class="rvh"><span ${E('reviewsTitle', '回饋心得標題')}>${esc(s.reviewsTitle || (EDIT ? '' : '回饋心得'))}</span></h2><div class="rvg">${cards}</div>${EDIT ? '<button class="btn" data-act="radd">＋ 新增回饋</button>' : ''}</div></section>`;
        }

        const lst = (l) =>
            l.bg || l.bd
              ? `${l.bg ? `--lb:${esc(l.bg)};--lc:${ink(l.bg)};` : ''}${l.bd ? `--lbd:${esc(l.bd)};` : ''}`
              : '',
          lcls = (l) => (l.bg || l.bd ? ' lk2' : '');

        const navItems = () => {
          const s = S.site,
            it = [
              ['top', '基本資訊'],
          ...(!EDIT && publicPosts().length ? [['latest', '最新文章']] : []),
          ...(!EDIT && featList().length ? [['feat', '精選文章']] : []),
          ...(!EDIT && flowData().on && flowData().steps.length ? [['flow', flowData().title || '合作流程']] : []),
              ['list', s.listTitle || '服務項目'],
            ];
          if (EDIT || (s.games || []).some((x) => x.title.trim()))
            it.push(['games', s.gamesTitle || '合作遊戲']);
          if (EDIT || (s.reviews || []).some((x) => x.text.trim()))
            it.push(['rev', s.reviewsTitle || '回饋心得']);
          if (EDIT || (s.faq || []).some((x) => x.q.trim())) it.push(['faq', s.faqTitle || '常見問題']);
          if (EDIT || hasFormEndpoint()) it.push(['msg', s.msgTitle || '留言']);
            /* 導覽列跟著區塊的顯示與順序 */
            const order = blockList(),
              pos = (k) => order.findIndex((b) => b.k === (k === 'top' ? 'intro' : k === 'feat' ? 'featured' : k));
            return it.filter(([k]) => EDIT || order[pos(k)].show).sort((a, b) => pos(a[0]) - pos(b[0]));
          };

        function nav() {
          /* 快捷視窗只列出有勾選的欄位 */
    const picked = blockList(),
      it = navItems().filter(([k]) => (picked.find((b) => b.k === (k === 'top' ? 'intro' : k === 'feat' ? 'featured' : k)) || {}).nav !== false);
          return `<nav class="fnav" aria-label="頁面導覽">${it.map(([k, l]) => `<button data-act="go" data-t="z-${k}">${esc(l)}</button>`).join('')}<button data-act="go" data-t="">↑ TOP</button></nav>`;
        }

        /* 瀏覽紀錄：從首頁進入服務／分頁後，「返回」等於瀏覽器的上一頁；服務之間切換不增加紀錄 */
        const isSub = (h) => /^#\/(s|p)\//.test(h);
        let lastHash = location.hash,
          fromHome = isSub(location.hash) && !!(history.state && history.state.sv === 'sub');
        const hashUrl = (h) => location.pathname + location.search + h;
        function goHome() {
          if (!isSub(location.hash)) return;
          if (fromHome) history.back();
          else location.replace(hashUrl('#/'));
        }
        function goSub(h) {
          if (isSub(location.hash)) location.replace(hashUrl(h));
          else location.hash = h;
        }
        document.addEventListener('click', (e) => {
          const a = e.target.closest && e.target.closest('a[href^="#/"]');
          if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || !isSub(location.hash)) return;
          const h = a.getAttribute('href');
          if (h === '#/') {
            e.preventDefault();
            goHome();
          } else if (isSub(h)) {
            e.preventDefault();
            goSub(h);
          }
        });
        function jumpToSection(targetId) {
          const run = () => {
            const el = targetId && document.getElementById(targetId);
            el
              ? el.scrollIntoView({ behavior: 'smooth', block: 'start' })
              : scrollTo({ top: 0, behavior: 'smooth' });
          };
          if (route() || routePage()) {
            goHome();
            setTimeout(run, 250);
          } else {
            run();
          }
        }

        function games() {
          const s = S.site,
            g = s.games || (s.games = []);
          if (!EDIT && !g.some((x) => x.title.trim())) return '';
          const cards = g
            .map((x, gi) => ({ x, gi }))
            .filter(({ x }) => EDIT || x.title.trim())
            .map(({ x, gi }) => {
              x.links = x.links || [];
              const k0 = x.bg ? ink(x.bg) : '',
                st =
                  (x.bg
                    ? `background:${esc(x.bg)};color:${k0};--ink:${k0};--gbg:${esc(x.bg)};--mut:color-mix(in srgb,${k0} 62%,transparent);--line:color-mix(in srgb,${k0} 22%,transparent);`
                    : '') + (x.bd ? `border:1px solid ${esc(x.bd)};` : '');
              const ls = x.links
                .map((l, k) => {
                  const inner = l.icon ? ic(l.icon) : esc(l.label || '連結');
                  return EDIT
                    ? `<button class="fi gi${l.icon ? '' : ' tx'}" data-act="gl" data-g="${gi}" data-k="${k}" title="編輯連結">${inner}</button>`
                    : `<a class="fi gi${l.icon ? '' : ' tx'}" href="${esc(l.href)}" target="_blank" rel="noopener" title="${esc(l.label)}" aria-label="${esc(l.label)}">${inner}</a>`;
                })
                .join('');
              return `<article class="gc" style="${st}">${x.cover ? `<img class="gimg" src="${esc(x.cover)}" alt="${esc(x.title)}" loading="lazy" decoding="async">` : ''}<div class="gt" ${E('gt', '遊戲名稱')} data-k="${gi}">${esc(x.title)}</div><div class="gd" ${E('gd', '遊戲簡介')} data-k="${gi}">${esc(x.text)}</div><div class="gl">${ls}${EDIT ? `<button class="fi gi" data-act="gladd" data-g="${gi}" title="新增連結">＋</button>` : ''}</div>
  ${EDIT ? `<div class="gx"><button class="btn sm" data-act="gcover" data-g="${gi}">封面圖片</button>${x.cover ? `<button class="btn sm" data-act="gnocover" data-g="${gi}">移除封面</button>` : ''}<button class="btn sm" data-act="gcolor" data-g="${gi}">底色</button><button class="btn sm dg" data-act="gdel" data-g="${gi}">刪除</button></div>` : ''}</article>`;
            })
            .join('');
          return `<section class="zone" id="z-games" style="${zs((s.zones || {}).games)}"><div class="wrap"><h2 class="rvh"><span ${E('gamesTitle', '合作遊戲區標題')}>${esc(s.gamesTitle || (EDIT ? '' : '合作遊戲'))}</span></h2><div class="gg">${cards}</div>${EDIT ? '<button class="btn" data-act="gadd">＋ 新增合作遊戲</button>' : ''}</div></section>`;
        }

        function msgForm() {
          const s = S.site;
          if (!hasFormEndpoint() && !EDIT) return '';
          const ph = (k, d) => esc(s[k] === undefined || s[k] === null ? d : s[k]),
            mz = zs((s.zones || {}).msg);
          const body = EDIT
            ? `<div class="mf mf-ed"><div class="mf-fake" ${E('msgPhName', '名字欄位的提示文字')}>${ph('msgPhName', '你的名字')}</div><div class="mf-fake" ${E('msgPhEmail', 'E-mail 欄位的提示文字')}>${ph('msgPhEmail', '你的 E-mail（我會用它回覆你）')}</div><div class="mf-fake tall" ${E('msgPhText', '留言內容欄位的提示文字')}>${ph('msgPhText', '想對我說的話…')}</div><div><span class="btn pri" ${E('msgBtn', '按鈕文字')}>${esc(s.msgBtn || '送出留言')}</span></div>${hasFormEndpoint() ? '' : '<p class="hint" style="margin:0">尚未設定接收網址，訪客暫時看不到留言表單。</p>'}</div>`
            : `<form id="mf" class="mf"><input name="name" placeholder="${ph('msgPhName', '你的名字')}" required maxlength="60"><input name="email" type="email" placeholder="${ph('msgPhEmail', '你的 E-mail（我會用它回覆你）')}" required maxlength="120"><textarea name="message" rows="5" placeholder="${ph('msgPhText', '想對我說的話…')}" required maxlength="3000"></textarea><input name="botcheck" tabindex="-1" autocomplete="off" style="display:none"><button class="btn pri" style="justify-self:start">${esc(s.msgBtn || '送出留言')}</button></form>`;
          return `<div class="fm-col ${mz ? 'fm-boxed' : ''}" id="z-msg" style="${mz}"><h2 class="rvh" style="margin-bottom:10px"><span ${E('msgTitle', '留言區標題')}>${esc(s.msgTitle || (EDIT ? '' : '留言給我'))}</span></h2>${s.msgLead || EDIT ? `<p class="lead" ${E('msgLead', '簡短說明（可留空）')}>${esc(s.msgLead)}</p>` : ''}${body}</div>`;
        }

        /* 常見問題（左）＋ 留言板（右）同一區 */
        function faqMsg() {
          const s = S.site,
            f = faq(),
            m = msgForm();
          if (!f && !m) return '';
          return `<section class="zone" id="z-faqmsg" style="${zs((s.zones || {}).faq)}"><div class="wrap"><div class="fm-grid ${f && m ? '' : 'solo'}">${f}${m}</div></div></section>`;
        }

        function faq() {
          const s = S.site,
            q = s.faq || (s.faq = []);
          if (!EDIT && !q.some((x) => x.q.trim())) return '';
          return `<div class="fm-col faqw" id="z-faq"><h2 class="rvh" style="margin-bottom:10px"><span ${E('faqTitle', '常見問題標題')}>${esc(s.faqTitle || (EDIT ? '' : '常見問題'))}</span></h2>${s.faqLead || EDIT ? `<p class="lead" ${E('faqLead', '簡短說明（可留空）')}>${esc(s.faqLead)}</p>` : ''}
 ${q.map((x, k) => (EDIT ? `<div class="fq" data-qk="${k}" style="padding:12px 0"><div class="row" style="margin-bottom:6px"><span class="gh" draggable="true" title="拖曳調整順序">⠿</span></div><div ${E('fq', '問題')} data-k="${k}" style="font-weight:700;margin-bottom:6px">${esc(x.q)}</div><div ${E('fa', '回答')} data-k="${k}" style="color:var(--mut);white-space:pre-line;margin-bottom:8px">${esc(x.a)}</div><button class="btn sm dg" data-act="qdel" data-k="${k}">刪除</button></div>` : x.q.trim() ? `<details class="fq" name="faq"><summary>${esc(x.q)}</summary><div class="fa">${esc(x.a)}</div></details>` : '')).join('')}
 ${EDIT ? '<div style="margin-top:14px"><button class="btn" data-act="qadd">＋ 新增問答</button></div>' : ''}</div>`;
        }

        /* ---------- 主題配色（直接自由選色，選好即儲存） ---------- */
        const hx2rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
        const rgb2hx = (a) =>
          '#' +
          a
            .map((v) =>
              Math.max(0, Math.min(255, Math.round(v)))
                .toString(16)
                .padStart(2, '0'),
            )
            .join('');
        const mixc = (a, b, t) => {
          const x = hx2rgb(a),
            y = hx2rgb(b);
          return rgb2hx(x.map((v, i) => v + (y[i] - v) * t));
        };
        const lumc = (h) => {
          const f = (c) => ((c /= 255) <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4),
            [r, g, b] = hx2rgb(h);
          return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
        };
        const crat = (a, b) => {
          const x = lumc(a),
            y = lumc(b);
          return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
        };
        const fitc = (c, bgs, min, dark) => {
          let t = 0,
            o = c;
          while (!bgs.every((b) => crat(o, b) >= min) && t < 1) {
            t += 0.03;
            o = mixc(c, dark ? '#ffffff' : '#000000', t);
          }
          return o;
        };
        function derive(bg, ac, cta) {
          const dark = lumc(bg) < 0.3,
            card = dark ? mixc(bg, '#ffffff', 0.06) : mixc(bg, '#ffffff', 0.7),
            ink = dark ? mixc(bg, '#ffffff', 0.93) : mixc(bg, '#000000', 0.86),
            acc = fitc(ac, [bg, card], 4.6, dark);
          let tag = mixc(acc, '#000000', 0.5),
            deep = mixc(ac, '#000000', 0.38),
            navy = mixc(ac, '#000000', 0.8);
          while (crat('#ffffff', tag) < 7) tag = mixc(tag, '#000000', 0.1);
          while (crat('#f8f4eb', deep) < 5) deep = mixc(deep, '#000000', 0.1);
          while (lumc(navy) > 0.04) navy = mixc(navy, '#000000', 0.15);
          return {
            bg,
            card,
            ink,
            acc,
            tag,
            deep,
            navy,
            mut: fitc(mixc(ink, bg, 0.4), [bg, card], 4.7, dark),
            line: mixc(bg, ink, 0.17),
            soft: mixc(bg, ink, 0.08),
            cta: fitc(cta, [bg], 2.6, dark),
            danger: fitc('#b35446', [bg, card], 4.5, dark),
            onAc: dark ? '#ffffff' : ['#ffffff', '#141a1f', '#000000'].sort((p, q) => crat(q, acc) - crat(p, acc))[0],
          };
        }

        const THEME_VARS = {
          bg: '--bg',
          card: '--card',
          ink: '--ink',
          mut: '--mut',
          line: '--line',
          soft: '--soft',
          acc: '--ac',
          cta: '--cta',
          tag: '--tag',
          navy: '--navy',
          deep: '--deep',
          danger: '--danger',
          onAc: '--on-ac',
        };
        const defThemes = () => [
          { id: 't-dark', name: '深海岸', mode: 'dark', bg: '#141A1F', ac: '#649ECC', cta: '#D9AC5B' },
          { id: 't-light', name: '淺海岸', mode: 'light', bg: '#F8F4EB', ac: '#3A678E', cta: '#CFA04E' },
          { id: 't-current', name: '台北大洋流', mode: 'dark', bg: '#1A110B', ac: '#EA580C', cta: '#F59E0B' },
          { id: 't-zelda', name: '薩爾達', mode: 'dark', bg: '#0F1C1B', ac: '#4DB6AC', cta: '#E2B84B' },
          { id: 't-eagle', name: '黑鷲學院', mode: 'dark', bg: '#180F0F', ac: '#D8584E', cta: '#D9A441' },
          { id: 't-piltover', name: '皮爾托福', mode: 'light', bg: '#F4EEDD', ac: '#2E6F7E', cta: '#C9953A' },
          { id: 't-ps', name: '經典 PS 灰', mode: 'light', bg: '#E3E3E6', ac: '#2F4F9D', cta: '#C1432E' },
        ];
        function fixTheme(t) {
          let bg = t.bg;
          const dk = lumc(bg) < 0.3;
          if (t.mode === 'dark' && !dk) bg = mixc(t.ac, '#000000', 0.86);
          if (t.mode === 'light' && dk) bg = mixc(t.ac, '#ffffff', 0.92);
          return { ...t, bg, fixed: bg.toLowerCase() !== String(t.bg).toLowerCase() };
        }
        /* 訪客換主題只在這次瀏覽有效；每次重新進站都回到網站設定的「進站預設」主題 */
        try {
          localStorage.removeItem('sv-theme');
        } catch (e) {}
        const vchoice = () => {
          try {
            return sessionStorage.getItem('sv-theme') || '';
          } catch (e) {
            return '';
          }
        };
        let PREVIEW = null;
        function curTheme() {
          if (PREVIEW) return PREVIEW;
          const ts = S.site.themes || [];
          return (
            ts.find((t) => t.id === vchoice() && !t.hidden) ||
            ts.find((t) => t.id === S.site.defaultTheme) ||
            ts[0] ||
            null
          );
        }
        function applyTheme() {
          const root = document.documentElement,
            st = root.style,
            t0 = curTheme();
          [...Object.values(THEME_VARS), '--g1', '--g2', '--g3'].forEach((k) => st.removeProperty(k));
          if (!t0) {
            st.setProperty('color-scheme', 'light dark');
            root.dataset.scheme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
            return;
          }
          const t = fixTheme(t0),
            r = derive(t.bg, t.ac, t.cta),
            dk = t.mode === 'dark',
            vars = {};
          Object.entries(THEME_VARS).forEach(([k, v]) => (vars[v] = r[k]));
          vars['--g1'] = dk ? '26%' : '17%';
          vars['--g2'] = dk ? '14%' : '11%';
          vars['--g3'] = dk ? '16%' : '10%';
          Object.entries(vars).forEach(([k, v]) => st.setProperty(k, v));
          st.setProperty('color-scheme', t.mode);
          root.dataset.scheme = t.mode;
          try {
            const cache = JSON.stringify({ mode: t.mode, vars }),
              picked = !PREVIEW && (S.site.themes || []).some((x) => x.id === vchoice());
            if (!PREVIEW) {
              if (picked) sessionStorage.setItem('sv-tcache', cache);
              else {
                sessionStorage.removeItem('sv-tcache');
                localStorage.setItem('sv-tcache', cache);
              }
            }
          } catch (e) {}
        }
        const thChips = () => {
          const cur = curTheme();
          return (S.site.themes || [])
            .filter((t) => !t.hidden || (cur && cur.id === t.id))
            .map((t) => {
              const f = fixTheme(t);
              return `<button type="button" class="thopt ${cur && cur.id === t.id ? 'on' : ''}" data-act="vtheme" data-id="${esc(t.id)}"><span class="tdots"><i style="background:${f.bg}"></i><i style="background:${f.ac}"></i><i style="background:${f.cta}"></i></span><span>${esc(t.name)}</span></button>`;
            })
            .join('');
        };

        /* 手機版側邊導覽抽屜（含區塊跳轉 + 主題配色） */
        function ensureMobileDrawer() {
          if ($('#mdrawer')) return;
          const dr = document.createElement('div');
          dr.id = 'mdrawer';
          dr.className = 'mdrawer';
          dr.hidden = true;
          dr.innerHTML =
            '<div class="md-bg" data-act="mclose"></div><aside class="md-p" role="dialog" aria-modal="true" aria-label="手機版導覽選單"></aside>';
          document.body.appendChild(dr);
        }
        function renderMobileDrawer() {
          const dr = $('#mdrawer');
          if (!dr || !S) return;
          const jumps = navItems()
            .map(
              ([k, l]) =>
                `<button type="button" data-act="mgo" data-t="z-${k}">${esc(l)}</button>`,
            )
            .join('');
          const ts = S.site.themes || [];
          $('.md-p', dr).innerHTML =
            `<div class="md-h"><b>${esc(S.site.brand || S.site.title || '導覽選單')}</b><button type="button" class="x" data-act="mclose" aria-label="關閉選單">✕</button></div>
            <div><div class="md-sec-t">快速前往區塊</div><div class="md-nav">${jumps}<button type="button" data-act="mgo" data-t="">↑ 回到最上方</button></div></div>
            ${ts.length >= 2 ? `<div><div class="md-sec-t">主題配色</div><div class="md-themes">${thChips()}</div></div>` : ''}`;
        }
        function openMobileDrawer() {
          ensureMobileDrawer();
          renderMobileDrawer();
          $('#mdrawer').hidden = false;
          document.body.classList.add('drawer-open');
          a11yOpen($('#mdrawer .md-p'));
        }
        function closeMobileDrawer() {
          const dr = $('#mdrawer');
          if (dr) dr.hidden = true;
          document.body.classList.remove('drawer-open');
          a11yClose();
        }

        function renderThemeUI() {
          const ts = S.site.themes || [];
          let fx = $('#thfix');
          $$('.thbar').forEach((x) => x.remove());
          if (ts.filter((t) => !t.hidden).length < 2) {
            if (fx) fx.remove();
            renderMobileDrawer();
            return;
          }
          if (!fx) {
            fx = document.createElement('div');
            fx.id = 'thfix';
            document.body.appendChild(fx);
          }
          fx.innerHTML = `<button type="button" class="thbtn" data-act="thtoggle" aria-haspopup="true">主題配色</button><div class="thmenu" role="menu">${thChips()}</div>`;
          renderMobileDrawer();
        }
        document.addEventListener('click', (e) => {
          if (!(e.target.closest && e.target.closest('#thfix'))) {
            const fx = $('#thfix');
            if (fx) fx.classList.remove('open');
          }
        });

        const hexFix = (t) => {
          t = String(t || '').trim();
          if (t[0] !== '#') t = '#' + t;
          if (/^#[0-9a-f]{3}$/i.test(t)) t = '#' + [...t.slice(1)].map((x) => x + x).join('');
          return /^#[0-9a-f]{6}$/i.test(t) ? t.toLowerCase() : null;
        };

        /* 主題配色管理：調整時即時預覽，按「完成並關閉」才儲存（可用「復原」回到修改前）；按「取消」全部放棄 */
        function themesDlg() {
          let w = clone(S.site.themes || []),
            def = S.site.defaultTheme;
          const rep = (t) => {
              const f = fixTheme(t),
                r = derive(f.bg, f.ac, f.cta);
              return `文字對比 ${crat(r.ink, r.bg).toFixed(1)}:1 主色對比 ${crat(r.acc, r.bg).toFixed(1)}:1${f.fixed ? ' （底色與模式不符，已自動調整）' : ''}`;
            },
            row = (t, k) =>
              `<div class="trow2 ${t.hidden ? 'off' : ''}" data-k="${k}"><div class="tr-h"><input data-tf="name" value="${esc(t.name)}" placeholder="主題名稱"><select data-tf="mode"><option value="dark" ${t.mode === 'dark' ? 'selected' : ''}>深色版本</option><option value="light" ${t.mode === 'light' ? 'selected' : ''}>淺色版本</option></select><label class="oq"><input type="radio" name="deft" value="${esc(t.id)}" ${def === t.id ? 'checked' : ''}> 進站預設</label><label class="oq"><input type="checkbox" data-th ${t.hidden ? 'checked' : ''} ${def === t.id ? 'disabled' : ''}> 隱藏</label></div><div class="tr-c"><label>底色<input type="color" data-tf="bg" value="${esc(t.bg)}"></label><label>主色<input type="color" data-tf="ac" value="${esc(t.ac)}"></label><label>強調色<input type="color" data-tf="cta" value="${esc(t.cta)}"></label></div><div class="tr-r">${rep(t)}</div><div class="tr-b"><button type="button" class="btn sm" data-tprev>預覽</button><span class="gh" draggable="true" data-drag="theme" data-k="${k}" title="拖曳調整順序">⠿</span><button type="button" class="btn sm" data-tdup>複製</button><button type="button" class="btn sm dg" data-tdel>刪除</button></div></div>`,
            draw = (d) => {
              $('#tl', d).innerHTML = w.map(row).join('');
            },
            commit = () => {
              S.site.themes = w.map((t) => ({
                ...t,
                name: (t.name || '').trim() || '未命名',
                bg: hexFix(t.bg) || '#141a1f',
                ac: hexFix(t.ac) || '#649ecc',
                cta: hexFix(t.cta) || '#d9ac5b',
              }));
              S.site.defaultTheme = S.site.themes.some((t) => t.id === def) ? def : S.site.themes[0].id;
              applyTheme();
              renderThemeUI();
              touch();
            };
          const d = modal(
            '主題配色管理',
            `<p class="hint">調整顏色時，畫面會即時預覽。按「完成並關閉」才會儲存，儲存後如果不滿意，可以用「復原」回到修改前；按「取消」則全部放棄。</p><div id="tl"></div><button type="button" class="btn sm" data-tadd>＋ 新增主題</button>`,
            '完成並關閉',
            () => {
              PREVIEW = null;
              commit();
              R();
            },
          );
          draw(d);
          const prev = (k) => {
            PREVIEW = w[k];
            applyTheme();
          };
          d.addEventListener('close', () => {
            PREVIEW = null;
            applyTheme();
            renderThemeUI();
          });
          d.addEventListener('input', (e) => {
            const r = e.target.closest('.trow2');
            if (!r) return;
            const k = +r.dataset.k,
              tf = e.target.dataset.tf;
            if (tf) {
              w[k][tf] = e.target.value;
              $('.tr-r', r).textContent = rep(w[k]);
              if (tf !== 'name') {
                prev(k);
              }
            }
          });
          d.addEventListener('change', (e) => {
            const r = e.target.closest('.trow2');
            if (!r) return;
            const k = +r.dataset.k;
            if (e.target.dataset.th !== undefined) {
              w[k].hidden = e.target.checked;
              draw(d);
            } else if (e.target.name === 'deft') {
              def = w[k].id;
              w[k].hidden = false;
              draw(d);
            } else if (e.target.dataset.tf === 'mode') {
              w[k].mode = e.target.value;
              $('.tr-r', r).textContent = rep(w[k]);
              prev(k);
            } else if (e.target.type === 'color' && e.target.dataset.tf) {
              w[k][e.target.dataset.tf] = e.target.value;
              $('.tr-r', r).textContent = rep(w[k]);
              prev(k);
            }
          });
          d.addEventListener('click', (e) => {
            const r = e.target.closest('.trow2'),
              k = r ? +r.dataset.k : -1,
              t = e.target;
            if (t.dataset.tadd !== undefined) {
              w.push({
                id: uid(),
                name: '新主題',
                mode: 'dark',
                bg: '#141a1f',
                ac: '#649ecc',
                cta: '#d9ac5b',
              });
              draw(d);
            } else if (t.dataset.tprev !== undefined) prev(k);
            else if (t.dataset.tdup !== undefined) {
              w.splice(k + 1, 0, { ...clone(w[k]), id: uid(), name: w[k].name + ' 副本' });
              draw(d);
            } else if (t.dataset.tdel !== undefined) {
              if (w.length < 2) return toast('至少要保留一個主題');
              const gone = w.splice(k, 1)[0];
              if (def === gone.id) def = w[0].id;
              draw(d);
            }
          });
          /* 主題列拖曳排序 */
          let thFrom = null;
          d.addEventListener('dragstart', (e) => {
            const h = e.target.closest && e.target.closest('[data-drag=theme]');
            if (!h) return;
            const row = h.closest('.trow2');
            if (!row) return;
            thFrom = +row.dataset.k;
            e.dataTransfer.effectAllowed = 'move';
            e.dataTransfer.setData('text/plain', 'theme');
            row.classList.add('drag');
          });
          d.addEventListener('dragover', (e) => {
            if (thFrom == null) return;
            const row = e.target.closest && e.target.closest('.trow2');
            if (!row) return;
            e.preventDefault();
            $$('.trow2.over', d).forEach((x) => x.classList.remove('over'));
            if (+row.dataset.k !== thFrom) row.classList.add('over');
          });
          d.addEventListener('drop', (e) => {
            if (thFrom == null) return;
            const row = e.target.closest && e.target.closest('.trow2');
            if (!row) return;
            e.preventDefault();
            const f = thFrom, t = +row.dataset.k;
            thFrom = null;
            if (f === t || f < 0 || t < 0) return;
            const [m] = w.splice(f, 1);
            w.splice(t, 0, m);
            draw(d);
          });
          d.addEventListener('dragend', () => {
            thFrom = null;
            $$('.trow2.drag, .trow2.over', d).forEach((x) => x.classList.remove('drag', 'over'));
          });
        }

        function imgAlt(h, m, n) {
          return esc((h || '圖片') + (n > 1 ? `（${m + 1}/${n}）` : ''));
        }
        function footer() {
          const s = S.site,
            f = s.foot || (s.foot = { title: '', desc: '', copy: '', logo: '', links: [] }),
            z = (s.zones || {}).foot,
            login = GHc
              ? EDIT
                ? ''
                : '<div class="foot"><button data-act="mode">進入編輯器</button></div>'
              : '<div class="foot"><button data-act="login">管理此網站</button></div>';
          if (!EDIT && !(f.title || f.desc || f.copy || f.info || f.logo || f.links.length))
            return `<div class="wrap">${login}</div>`;
          const lk = f.links
            .map((l, k) => {
              const lab = esc(l.label),
                cls = 'fi' + (l.icon ? '' : ' tx'),
                inner = l.icon ? ic(l.icon) : lab || '連結';
              return EDIT
                ? `<span class="fl-item" data-flk="${k}" draggable="true" title="拖曳調整順序"><button class="${cls}" data-act="fl" data-k="${k}" title="編輯連結">${inner}</button></span>`
                : isMailLink(l)
                  ? `<button type="button" class="${cls}" data-act="copymail" data-mail="${esc(getMailAddr(l))}" title="點擊複製 E-mail：${esc(getMailAddr(l))}" aria-label="複製 E-mail">${inner}</button>`
                  : `<a class="${cls}" href="${esc(l.href)}" target="_blank" rel="noopener" title="${lab}" aria-label="${lab}">${inner}</a>`;
            })
            .join('');
          return `<footer class="zone ft" style="${zs(z, '')}"><div class="wrap"><div class="top"><div class="id">${f.logo ? `<img class="lg" src="${esc(f.logo)}" alt="${esc(f.title || S.site.brand || '')}">` : ''}<div>${f.title || EDIT ? `<h2 ${E('f_title', '頁尾標題')}>${esc(f.title)}</h2>` : ''}${f.desc || EDIT ? `<p class="ds" ${E('f_desc', '一句簡短說明')}>${esc(f.desc)}</p>` : ''}</div></div>${f.info || EDIT ? `<div class="mid" ${E('f_info', '網站資訊（可填統一編號、地址、營業時間…，可多行）')}>${esc(f.info || '')}</div>` : ''}<div class="ls">${lk}${EDIT ? '<button class="fi" data-act="fladd" title="新增連結">＋</button>' : ''}</div></div>
 ${EDIT ? `<div class="row" style="margin-top:12px"><button class="btn sm" data-act="flogo">上傳標誌圖片</button>${f.logo ? '<button class="btn sm" data-act="nologo">移除標誌</button>' : ''}</div>` : ''}
 ${f.copy || EDIT ? `<hr><div class="cp" ${E('f_copy', '版權或補充文字')}>${esc(f.copy)}</div>` : ''}${login}</div></footer>`;
        }

        const url = (u) => (/^(https?:|mailto:)/i.test(u) ? u : 'https://' + u);
        const tagHTML = (ids) =>
          (ids || [])
            .map(tagOf)
            .filter(Boolean)
            .map((t) => `<span class="tag">${esc(t.name)}</span>`)
            .join('');

        /* 行首語法：「- 」項目符號、「> 」引用、「! 」框線標註 */
      /* ---------- 所有內文文字框共用：樣式語法與欄位（要加功能只改這裡） ---------- */
  /* 一行的開頭依序是：引用或框線、項目符號、標題，三者可以疊加 */
  const LINE_RE = /^(>\s?|!\s)?(\s*[-•]\s+)?(#{1,3}\s+)?(.*)$/;
  /* 超連結寫法：[文字](網址)；網址允許一層成對的括號 */
  const LINK_RE = /\[([^\[\]\n]+)\]\(((?:https?:\/\/|mailto:|#)(?:[^\s()]|\([^\s()]*\))*)\)/g;
  const textBox = (attrs, value, ph) =>
    `<textarea class="tx" ${attrs} rows="5" placeholder="${esc(ph)}" aria-label="${esc(ph)}">\n${esc(value || '')}</textarea>`;

  function rich(t) {
    let h = '',
      wrap = '',
      list = false;
    const endList = () => {
      if (list) h += '</ul>';
      list = false;
    };
    const setWrap = (w) => {
      if (wrap === w) return;
      endList();
      h += wrap === '>' ? '</blockquote>' : wrap === '!' ? '</div>' : '';
      h += w === '>' ? '<blockquote class="tq">' : w === '!' ? '<div class="tbox">' : '';
      wrap = w;
    };
    const strong = (x) => esc(x).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    /* 先把連結換成暫時記號，網址裡的符號才不會被當成粗體 */
    const bold = (x) => {
      const links = [];
      const held = String(x).replace(LINK_RE, (m, label, url) => {
        const out = url[0] === '#' || url.startsWith('mailto:') ? '' : ' target="_blank" rel="noopener noreferrer"';
        links.push(`<a class="tlink" href="${esc(url)}"${out}>${strong(label)}</a>`);
        return `\u0001${links.length - 1}\u0001`;
      });
      return strong(held).replace(/\u0001(\d+)\u0001/g, (m, n) => links[+n]);
    };
    for (const l of String(t || '').split('\n')) {
      if (/^\s*(---|\*\*\*)\s*$/.test(l)) {
        setWrap('');
        endList();
        h += '<hr class="thr">';
        continue;
      }
      const [, q = '', li = '', head = '', body] = LINE_RE.exec(l.replace(/\r$/, ''));
      const level = head.trim().length;
      const cls = level ? ['', ' th', ' th2', ' th3'][level] : '';
      setWrap(q.trim());
      if (li) {
        if (!list) h += '<ul>';
        list = true;
        h += `<li${cls ? ` class="tl${cls}"` : ''}>${bold(body)}</li>`;
        continue;
      }
      endList();
      const tag = level === 2 ? 'h3' : level === 3 ? 'h4' : 'p';
      h += `<${tag} class="tl${cls}">${body.trim() ? bold(body) : '<br>'}</${tag}>`;
    }
    setWrap('');
    endList();
    /* 全部都是空白就當作沒有內容 */
    return String(t || '').trim() ? h : '';
  }

  function readImg(file, max) {
          return new Promise((res, rej) => {
            const fr = new FileReader();
            fr.onerror = rej;
            fr.onload = () => {
              const im = new Image();
              im.onerror = rej;
              im.onload = () => {
                /* 內容圖片保留兩倍解析度（高解析螢幕才清楚） */
                const cap = max >= 1800 ? 2400 : max * 2,
                  k = Math.min(1, cap / Math.max(im.naturalWidth, im.naturalHeight)),
                  cv = document.createElement('canvas');
                cv.width = Math.round(im.naturalWidth * k);
                cv.height = Math.round(im.naturalHeight * k);
                cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
                let u = cv.toDataURL('image/webp', 0.92);
                if (!u.startsWith('data:image/webp')) u = cv.toDataURL('image/jpeg', 0.92);
                res(u);
              };
              im.src = fr.result;
            };
            fr.readAsDataURL(file);
          });
        }

        function pick(max, cb) {
          const i = document.createElement('input');
          i.type = 'file';
          i.accept = 'image/*';
          i.onchange = async () => {
            if (i.files[0]) {
              try {
                cb(await readImg(i.files[0], max));
              } catch (e) {
                toast('這張圖片無法讀取');
              }
            }
          };
          i.click();
        }

        function modal(title, body, ok, onOk) {
          const d = document.createElement('dialog');
          d.innerHTML = `<form method="dialog"><h3>${title}</h3><div>${body}</div><div class="row end"><button class="btn" value="x">取消</button>${ok ? `<button class="btn pri" value="ok">${ok}</button>` : ''}</div></form>`;
          document.body.appendChild(d);
          d.addEventListener('close', () => d.remove());
          d.addEventListener(
            'click',
            (e) => {
              const bt = e.target.closest && e.target.closest('button');
              if (bt && !bt.hasAttribute('type') && !bt.hasAttribute('value')) e.preventDefault();
            },
            true,
          );
          $('form', d).addEventListener('submit', (e) => {
            if (e.submitter && e.submitter.value === 'ok' && onOk && onOk(d) === false) e.preventDefault();
          });
          d.showModal();
          return d;
        }

        const fl = (l, i) => `<label class="fl">${l}${i}</label>`;
        const inp = (n, v, ph = '') => `<input name="${n}" value="${esc(v)}" placeholder="${esc(ph)}">`;

        const I = () => itemOf(route());
        const route = () => {
          const m = /^#\/s\/([\w-]+)/.exec(location.hash);
          return m ? m[1] : null;
        };
        const pageOf = (id) => (S.site.pages || []).find((p) => p.id === id);
        const routePage = () => {
          const m = /^#\/p\/([\w-]+)/.exec(location.hash);
          return m && pageOf(m[1]) ? m[1] : null;
        };
        const PRESET = [
          'Noto Sans TC',
          'Noto Serif TC',
          'LXGW WenKai TC',
          'Huninn',
          'Iansui',
          'Chocolate Classical Sans',
          'Cactus Classical Serif',
          'Chiron GoRound TC',
          'Chiron Hei HK',
          'Zen Maru Gothic',
        ];
        const FX_LIST = [
          ['shine', '雷射掃光'],
          ['glow', '呼吸光暈'],
          ['press', '點擊縮放'],
          ['corner', '角落準星'],
          ['soft', '柔和陰影'],
        ];
        const REVEAL_STYLES = [
          ['fade', '淡入'],
          ['rise', '上浮淡入'],
          ['scale', '縮放淡入'],
          ['blur', '模糊變清晰'],
        ];
        /* [設定鍵, class, 名稱, 預設值] */
        const LOOK_LIST = [
          ['chipBorder', 'chip-border', '分類按鈕：邊框', false],
          ['chipShine', 'chip-shine', '分類按鈕：雷射掃光特效', true],
          ['chipFloat', 'chip-float', '分類按鈕：懸浮上移', true],
          ['chipPress', 'chip-press', '分類按鈕：點擊縮放', true],
          ['cardFloat', 'card-float', '服務卡片：懸浮上移', true],
          ['cardShadow', 'card-shadow', '服務卡片：外框陰影', true],
          ['priBorder', 'pri-border', '主要按鈕：邊框', false],
        ];
        function applyBtnFx(fx = S.site.btnFx) {
          const bd = document.body,
            list = fx || [];
          FX_LIST.forEach(([k]) => bd.classList.toggle('fx-' + k, list.includes(k)));
          ['all', 'pri', 'cta'].forEach((s) => bd.classList.remove('fx-btn-' + s));
          bd.classList.add('fx-btn-' + (S.site.btnFxScope || 'all'));
        }
        let particleRAF = 0,
          particleCanvas = null;
        function stopParticles() {
          if (particleRAF) {
            cancelAnimationFrame(particleRAF);
            particleRAF = 0;
          }
          if (particleCanvas) {
            particleCanvas.remove();
            particleCanvas = null;
          }
        }
        function startParticles(mode) {
          stopParticles();
          if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
          const c = document.createElement('canvas');
          c.id = 'fx-particles';
          c.setAttribute('aria-hidden', 'true');
          c.style.cssText =
            'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:0';
          document.body.prepend(c);
          particleCanvas = c;
          const ctx = c.getContext('2d');
          let w = 0,
            h = 0,
            pts = [];
          const resize = () => {
            w = c.width = window.innerWidth * (devicePixelRatio > 1.5 ? 1.5 : devicePixelRatio || 1);
            h = c.height = window.innerHeight * (devicePixelRatio > 1.5 ? 1.5 : devicePixelRatio || 1);
            c.style.width = window.innerWidth + 'px';
            c.style.height = window.innerHeight + 'px';
            const n = mode === 'stars' ? 70 : mode === 'orbs' ? 18 : 48;
            pts = Array.from({ length: n }, () => ({
              x: Math.random() * w,
              y: Math.random() * h,
              r: mode === 'orbs' ? 40 + Math.random() * 90 : mode === 'stars' ? 0.6 + Math.random() * 1.4 : 1 + Math.random() * 2.2,
              vx: (Math.random() - 0.5) * (mode === 'orbs' ? 0.15 : 0.35),
              vy: (Math.random() - 0.5) * (mode === 'orbs' ? 0.12 : 0.35) - (mode === 'particles' ? 0.12 : 0),
              a: 0.15 + Math.random() * 0.45,
              p: Math.random() * Math.PI * 2,
              s: 0.4 + Math.random() * 0.8,
            }));
          };
          resize();
          addEventListener('resize', resize, { passive: true });
          const ac = getComputedStyle(document.documentElement).getPropertyValue('--ac').trim() || '#649ECC';
          const cta = getComputedStyle(document.documentElement).getPropertyValue('--cta').trim() || '#D9AC5B';
          const parse = (col) => {
            const el = document.createElement('div');
            el.style.color = col;
            document.body.appendChild(el);
            const m = getComputedStyle(el).color.match(/[\d.]+/g);
            el.remove();
            return m ? m.map(Number) : [100, 158, 204];
          };
          let rgb = parse(ac),
            rgb2 = parse(cta);
          const tick = () => {
            ctx.clearRect(0, 0, w, h);
            for (const p of pts) {
              p.x += p.vx * p.s;
              p.y += p.vy * p.s;
              p.p += 0.02 * p.s;
              if (p.x < -20) p.x = w + 20;
              if (p.x > w + 20) p.x = -20;
              if (p.y < -20) p.y = h + 20;
              if (p.y > h + 20) p.y = -20;
              const tw = mode === 'stars' ? 0.35 + 0.65 * Math.abs(Math.sin(p.p)) : 1;
              const alpha = p.a * tw;
              if (mode === 'orbs') {
                const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
                const col = p.s > 0.7 ? rgb : rgb2;
                g.addColorStop(0, `rgba(${col[0]},${col[1]},${col[2]},${alpha * 0.35})`);
                g.addColorStop(1, `rgba(${col[0]},${col[1]},${col[2]},0)`);
                ctx.fillStyle = g;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fill();
              } else {
                const col = mode === 'stars' && p.s > 0.75 ? rgb2 : rgb;
                ctx.fillStyle = `rgba(${col[0]},${col[1]},${col[2]},${alpha})`;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r * (devicePixelRatio || 1), 0, Math.PI * 2);
                ctx.fill();
              }
            }
            particleRAF = requestAnimationFrame(tick);
          };
          particleRAF = requestAnimationFrame(tick);
        }
        function applyAmbientFx() {
          const bd = document.body,
            a = S.site.ambientFx || 'none';
          ['grain', 'softglow', 'particles', 'stars', 'orbs'].forEach((k) => bd.classList.toggle('fx-amb-' + k, a === k));
          if (a === 'particles' || a === 'stars' || a === 'orbs') startParticles(a);
          else stopParticles();
        }
        const STYLE_PACKS = [
          {
            id: 'minimal',
            name: '極簡紙感',
            desc: '關閉動畫與背景，適合閱讀與商務',
            look: { chipBorder: false, chipShine: false, chipFloat: false, chipPress: false, cardFloat: false, cardShadow: false, priBorder: false },
            btnFx: [],
            btnFxScope: 'all',
            ambientFx: 'none',
            introFx: 'none',
            introMs: 800,
            scrollReveal: false,
            revealStyle: 'rise',
            revealScope: 'all',
          },
          {
            id: 'game',
            name: '遊戲 HUD',
            desc: '掃光、點擊回饋、卡片懸浮，偏戰術介面',
            look: { chipBorder: false, chipShine: true, chipFloat: true, chipPress: true, cardFloat: true, cardShadow: true, priBorder: false },
            btnFx: ['shine', 'press', 'corner'],
            btnFxScope: 'all',
            ambientFx: 'none',
            introFx: 'stagger',
            introMs: 800,
            scrollReveal: true,
            revealStyle: 'rise',
            revealScope: 'cards',
          },
          {
            id: 'particles',
            name: '粒子夜空',
            desc: '背景漂浮光點 + 柔和進站，氛圍感強',
            look: { chipBorder: false, chipShine: true, chipFloat: true, chipPress: true, cardFloat: true, cardShadow: true, priBorder: false },
            btnFx: ['shine', 'glow', 'soft'],
            btnFxScope: 'pri',
            ambientFx: 'particles',
            introFx: 'fade',
            introMs: 1000,
            scrollReveal: true,
            revealStyle: 'rise',
            revealScope: 'all',
          },
          {
            id: 'stars',
            name: '星點微光',
            desc: '細密閃爍星點，較克制的夜景感',
            look: { chipBorder: true, chipShine: false, chipFloat: true, chipPress: false, cardFloat: true, cardShadow: true, priBorder: false },
            btnFx: ['soft', 'glow'],
            btnFxScope: 'cta',
            ambientFx: 'stars',
            introFx: 'rise',
            introMs: 800,
            scrollReveal: true,
            revealStyle: 'fade',
            revealScope: 'all',
          },
          {
            id: 'orbs',
            name: '柔光光球',
            desc: '大片漂浮光暈，溫暖工作室感',
            look: { chipBorder: false, chipShine: false, chipFloat: true, chipPress: false, cardFloat: true, cardShadow: true, priBorder: false },
            btnFx: ['soft', 'press'],
            btnFxScope: 'all',
            ambientFx: 'orbs',
            introFx: 'rise',
            introMs: 1200,
            scrollReveal: true,
            revealStyle: 'blur',
            revealScope: 'all',
          },
          {
            id: 'cinema',
            name: '影視字幕',
            desc: '標題打字機 + 顆粒質感，偏敘事',
            look: { chipBorder: false, chipShine: false, chipFloat: false, chipPress: true, cardFloat: false, cardShadow: true, priBorder: false },
            btnFx: ['press'],
            btnFxScope: 'cta',
            ambientFx: 'grain',
            introFx: 'type',
            introMs: 1400,
            scrollReveal: true,
            revealStyle: 'fade',
            revealScope: 'log',
          },
          {
            id: 'full',
            name: '全特效',
            desc: '盡量開啟，適合展示；可再個別關掉',
            look: { chipBorder: true, chipShine: true, chipFloat: true, chipPress: true, cardFloat: true, cardShadow: true, priBorder: true },
            btnFx: ['shine', 'glow', 'press', 'corner', 'soft'],
            btnFxScope: 'all',
            ambientFx: 'particles',
            introFx: 'stagger',
            introMs: 1000,
            scrollReveal: true,
            revealStyle: 'scale',
            revealScope: 'all',
          },
        ];
        function previewFxFromDlg(d) {
          if (!d) return;
          const look = {};
          LOOK_LIST.forEach(([k, , , def]) => {
            const el = d.querySelector(`[data-look="${k}"]`);
            look[k] = el ? el.checked : def;
          });
          const fx = $$('[data-fx]:checked', d).map((x) => x.dataset.fx);
          const v = (n) => {
            const el = $(`[name=${n}]`, d);
            if (!el) return '';
            return el.type === 'checkbox' ? el.checked : el.value;
          };
          const snap = {
            btnFx: S.site.btnFx,
            btnFxScope: S.site.btnFxScope,
            ambientFx: S.site.ambientFx,
            scrollReveal: S.site.scrollReveal,
            revealStyle: S.site.revealStyle,
            revealScope: S.site.revealScope,
          };
          LOOK_LIST.forEach(([k]) => {
            snap[k] = S.site[k];
            S.site[k] = look[k];
          });
          S.site.btnFx = fx;
          S.site.btnFxScope = v('btnFxScope') || 'all';
          S.site.ambientFx = v('ambientFx') || 'none';
          S.site.scrollReveal = !!v('scrollReveal');
          S.site.revealStyle = v('revealStyle') || 'rise';
          S.site.revealScope = v('revealScope') || 'all';
          applyBtnFx();
          applyAmbientFx();
          applyChipStyle();
          applyReveal();
          /* 預覽不寫入 dirty：還原設定物件，畫面 class 已套用 */
          LOOK_LIST.forEach(([k]) => (S.site[k] = snap[k]));
          S.site.btnFx = snap.btnFx;
          S.site.btnFxScope = snap.btnFxScope;
          S.site.ambientFx = snap.ambientFx;
          S.site.scrollReveal = snap.scrollReveal;
          S.site.revealStyle = snap.revealStyle;
          S.site.revealScope = snap.revealScope;
        }
        function applyStylePack(pack, { previewDlg } = {}) {
          if (!pack) return;
          if (previewDlg) {
            const d = previewDlg;
            LOOK_LIST.forEach(([k, , , def]) => {
              const el = d.querySelector(`[data-look="${k}"]`);
              if (el) el.checked = !!(pack.look && pack.look[k] !== undefined ? pack.look[k] : def);
            });
            $$('[data-fx]', d).forEach((x) => (x.checked = (pack.btnFx || []).includes(x.dataset.fx)));
            const set = (n, val) => {
              const el = $(`[name=${n}]`, d);
              if (!el) return;
              if (el.type === 'checkbox') el.checked = !!val;
              else el.value = val;
            };
            set('btnFxScope', pack.btnFxScope || 'all');
            set('ambientFx', pack.ambientFx || 'none');
            set('introFx', pack.introFx || 'none');
            set('introMs', pack.introMs || 800);
            set('scrollReveal', !!pack.scrollReveal);
            set('revealStyle', pack.revealStyle || 'rise');
            set('revealScope', pack.revealScope || 'all');
            previewFxFromDlg(d);
            return;
          }
          const s = S.site;
          LOOK_LIST.forEach(([k, , , def]) => {
            s[k] = pack.look && pack.look[k] !== undefined ? pack.look[k] : def;
          });
          s.btnFx = [...(pack.btnFx || [])];
          s.btnFxScope = pack.btnFxScope || 'all';
          s.ambientFx = pack.ambientFx || 'none';
          s.introFx = pack.introFx || 'none';
          s.introMs = pack.introMs || 800;
          s.scrollReveal = !!pack.scrollReveal;
          s.revealStyle = pack.revealStyle || 'rise';
          s.revealScope = pack.revealScope || 'all';
          applyBtnFx();
          applyAmbientFx();
          applyChipStyle();
          applyReveal();
        }

        function applyChipStyle() {
          const bd = document.body;
          LOOK_LIST.forEach(([k, cl, , def]) => bd.classList.toggle(cl, S.site[k] ?? def));
        }
                let revealObs = null,
          revealRouteKey = null;
        function applyReveal() {
          const st = S.site || {},
            on = !EDIT && !!st.scrollReveal,
            style = st.revealStyle || 'rise',
            scope = st.revealScope || 'all',
            bd = document.body,
            routeKey = location.hash || '#/';
          bd.classList.toggle('has-reveal', on);
          ['fade', 'rise', 'scale', 'blur'].forEach((k) => bd.classList.toggle('reveal-' + k, on && style === k));
          if (revealObs) {
            revealObs.disconnect();
            revealObs = null;
          }
          const sel =
            scope === 'cards'
              ? '#app .card, #app .rc, #app .gc'
              : scope === 'log'
                ? '#app .le, #app .ll-i'
                : scope === 'board'
                  ? '#app .board, #app .link.lk, #app .sec'
                  : '#app .zone, #app .card, #app .sec, #app .le, #app .ll-i, #app .rc, #app .gc, #app .faq details, #app .board';
          const nodes = $$(sel).filter((el) => !el.closest('.dock, .sysbar, .mdrawer, dialog, .preview-bar'));
          /* 同一頁內重繪（展開布告欄、切分類／顯示模式）：不再重播，直接顯示 */
          if (!on || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            nodes.forEach((el) => el.classList.remove('reveal-pending', 'reveal-on'));
            revealRouteKey = null;
            return;
          }
          if (revealRouteKey === routeKey) {
            nodes.forEach((el) => {
              el.classList.remove('reveal-pending');
              el.classList.add('reveal-on');
            });
            return;
          }
          revealRouteKey = routeKey;
          nodes.forEach((el) => {
            el.classList.remove('reveal-on');
            el.classList.add('reveal-pending');
          });
          revealObs = new IntersectionObserver(
            (ents) => {
              ents.forEach((en) => {
                if (!en.isIntersecting) return;
                en.target.classList.add('reveal-on');
                en.target.classList.remove('reveal-pending');
                revealObs.unobserve(en.target);
              });
            },
            { rootMargin: '0px 0px -6% 0px', threshold: 0.1 },
          );
          nodes.forEach((el) => el.classList.contains('reveal-pending') && revealObs.observe(el));
        }
        function applyFonts(b = S.site.fontBody, h = S.site.fontHead) {
          const customs = S.customFonts || [],
            byName = (n) => customs.find((f) => f.name === n),
            isGoogle = (n) => n && (PRESET.includes(n) || (byName(n) && byName(n).source !== 'url')),
            isUrl = (n) => n && byName(n) && byName(n).source === 'url' && byName(n).url,
            needG = [...new Set([b, h].filter(isGoogle))];
          let l = $('#fl2');
          if (!l) {
            l = document.createElement('link');
            l.id = 'fl2';
            l.rel = 'stylesheet';
            document.head.appendChild(l);
          }
          const href = needG.length
            ? 'https://fonts.googleapis.com/css2?' +
              needG.map((f) => 'family=' + encodeURIComponent(f).replace(/%20/g, '+')).join('&') +
              '&display=swap'
            : '';
          if ((l.getAttribute('href') || '') !== href)
            href ? l.setAttribute('href', href) : l.removeAttribute('href');
          /* 自訂檔案／外連 CSS：寫進 #fl-custom */
          let fc = $('#fl-custom');
          if (!fc) {
            fc = document.createElement('style');
            fc.id = 'fl-custom';
            document.head.appendChild(fc);
          }
          const faces = [];
          [b, h].filter(isUrl).forEach((n) => {
            const f = byName(n),
              u = String(f.url || '').trim();
            if (!u) return;
            if (/\.css(\?|$)/i.test(u) || /^https?:\/\/fonts\./i.test(u)) {
              let lk = document.querySelector(`link[data-cf="${CSS.escape(n)}"]`);
              if (!lk) {
                lk = document.createElement('link');
                lk.rel = 'stylesheet';
                lk.dataset.cf = n;
                document.head.appendChild(lk);
              }
              if (lk.getAttribute('href') !== u) lk.setAttribute('href', u);
            } else {
              faces.push(`@font-face{font-family:"${n.replace(/"/g, '')}";src:url("${u.replace(/"/g, '')}") format("woff2");font-display:swap;}`);
            }
          });
          fc.textContent = faces.join('');
          const st = document.documentElement.style;
          st.setProperty(
            '--sans',
            (b ? `"${b}",` : '') + '"Noto Sans TC","PingFang TC","Microsoft JhengHei",system-ui,sans-serif',
          );
          st.setProperty('--serif', (h ? `"${h}",` : '') + '"Noto Serif TC","Songti TC",serif');
        }

        /* ---------- 首頁區塊：顯示／順序／最高高度 ---------- */
        const BLOCKS = [
          ['intro', '基本資訊（標題、說明、行動按鈕）'],
          ['board', '布告欄'],
          ['latest', '最新文章'],
          ['featured', '精選文章'],
          ['flow', '合作流程'],
          ['list', '服務項目'],
          ['games', '合作單位／遊戲'],
          ['rev', '服務回饋'],
          ['faq', '常見問題'],
          ['msg', '留言'],
        ];
        function blockList() {
          const saved = (Array.isArray(S.site.blocks) ? S.site.blocks : []).filter((b) => b && BLOCKS.some(([k]) => k === b.k));
          const all = saved.concat(BLOCKS.filter(([k]) => k !== 'flow' && k !== 'featured' && !saved.some((b) => b.k === k)).map(([k]) => ({ k })));
        /* 舊設定沒有合作流程時，預設排在最新文章後面 */
        if (!all.some((b) => b.k === 'featured')) all.splice(all.findIndex((b) => b.k === 'latest') + 1, 0, { k: 'featured' });
        if (!all.some((b) => b.k === 'flow')) all.splice(all.findIndex((b) => b.k === 'featured') + 1, 0, { k: 'flow' });
        return all.map((b) => ({ k: b.k, show: b.k === 'flow' ? !!(S.site.flow && S.site.flow.on) : b.show !== false, nav: b.nav !== false, max: Math.max(0, parseInt(b.max, 10) || 0) }));
      }
      function arrangeBlocks() {
          const app = $('#app'),
            top = $('#z-top', app);
          if (!top) return;
          const wrap = $('.wrap', top),
            board = [$('#z-board', wrap), $('.board', wrap)],
            latest = [$('#z-latest', wrap), $('.latest:not(.feat)', wrap)],
          featured = [$('#z-feat', wrap), $('.feat', wrap)],
            parts = {
              board,
  latest,
            featured,
              intro: [...wrap.children].filter((el) => !board.includes(el) && !latest.includes(el) && !featured.includes(el)),
              flow: [$('#z-flow', app)],
          list: [$('#z-list', app)],
              games: [$('#z-games', app)],
              rev: [$('#z-rev', app)],
              faq: [$('#z-faq', app)],
              msg: [$('#z-msg', app)],
            };
          const mark = document.createComment('blocks'),
            fm = $('#z-faqmsg', app),
            topStyle = top.getAttribute('style') || '',
            fmStyle = (fm && fm.getAttribute('style')) || '';
          top.before(mark);
          const make = (cls, style) => {
            const sec = document.createElement('section'),
              w = document.createElement('div');
            sec.className = cls;
            sec.setAttribute('style', style);
            w.className = 'wrap';
            sec.append(w);
            return sec;
          };
          const out = [];
          let topSec = null,
            fmSec = null;
          blockList().forEach((b) => {
            const els = parts[b.k].filter(Boolean);
            if (!els.length || (!b.show && !EDIT)) return;
            const box = document.createElement('div');
            box.className = 'blk' + (b.show ? '' : ' blk-off') + (b.max ? ' blk-max' : '');
            if (b.max) box.style.maxHeight = b.max + 'px';
            if (['intro', 'board', 'latest', 'featured'].includes(b.k)) {
              fmSec = null;
              if (!topSec) out.push((topSec = make('zone', topStyle)));
              if (b.k === 'intro') topSec.id = 'z-top';
              box.append(...els);
              $('.wrap', topSec).append(box);
              return;
            }
            topSec = null;
            if (b.k === 'faq' || b.k === 'msg') {
              box.append(...els);
              if (fmSec) {
                $('.fm-grid', fmSec).classList.remove('solo');
                $('.fm-grid', fmSec).append(box);
              } else {
                out.push((fmSec = make('zone', fmStyle)));
                if (!out.some((x) => x.id === 'z-faqmsg')) fmSec.id = 'z-faqmsg';
                const g = document.createElement('div');
                g.className = 'fm-grid solo';
                g.append(box);
                $('.wrap', fmSec).append(g);
              }
              return;
            }
            fmSec = null;
            const sec = els[0],
              w = $('.wrap', sec);
            box.append(...w.childNodes);
            w.append(box);
            out.push(sec);
          });
          [top, ...parts.flow, ...parts.list, ...parts.games, ...parts.rev, fm].forEach((el) => el && el.remove());
          mark.replaceWith(...out);
        }
        function blocksDlg() {
          const rows = blockList()
            .map(
              (b) =>
                `<div class="blk-row" data-blk="${b.k}"><label class="blk-name"><input type="checkbox" ${b.show ? 'checked' : ''}> ${BLOCKS.find(([k]) => k === b.k)[1]}</label>${b.k === 'board' ? '' : `<label class="blk-nav"><input type="checkbox" data-nav ${b.nav ? 'checked' : ''}> 快捷</label>`}<span class="gh" draggable="true" data-drag="blk" data-k="${b.k}" title="拖曳調整順序">⠿</span><label class="blk-h">最高高度 <input type="number" min="0" step="10" value="${b.max || ''}" placeholder="不限"> px</label></div>`,
            )
            .join('');
          const d = modal(
            '區塊顯示與排序',
            `<p class="hint">勾選名稱＝顯示在首頁；勾選「快捷」＝列入右下角快速移動視窗。拖曳 ⠿ 調整順序。高度留空＝不限制，超過時區塊內可捲動。</p><div id="blk-rows">${rows}</div><div class="fl"><b>手機版上下移動按鈕</b><label><input type="checkbox" name="padShow" ${S.site.padShow ? 'checked' : ''}> 顯示按鈕</label>${fl('按一次移動', `<select name="padMode"><option value="block">下一個區塊</option><option value="px" ${S.site.padMode === 'px' ? 'selected' : ''}>固定距離</option></select>`)}${fl('固定距離（px）', `<input type="number" name="padPx" min="50" step="50" value="${S.site.padPx || 500}">`)}</div>`,
            '儲存',
            (d) => {
              S.site.blocks = $$('.blk-row', d).map((row) => ({
                k: row.dataset.blk,
                show: $('[type=checkbox]', row).checked,
              nav: !$('[data-nav]', row) || $('[data-nav]', row).checked,
                max: Math.max(0, parseInt($('[type=number]', row).value, 10) || 0),
              }));
              const flowRow = S.site.blocks.find((b) => b.k === 'flow');
            if (flowRow) flowData().on = flowRow.show;
            S.site.padShow = $('[name=padShow]', d).checked;
              S.site.padMode = $('[name=padMode]', d).value;
              S.site.padPx = Math.max(50, parseInt($('[name=padPx]', d).value, 10) || 500);
              touch();
              R();
            },
          );
          /* 區塊列拖曳排序（僅改 DOM，按儲存才寫入） */
          let blkFrom = null;
          const box = $('#blk-rows', d);
          box.addEventListener('dragstart', (e) => {
            const h = e.target.closest && e.target.closest('[data-drag=blk]');
            if (!h) return;
            const row = h.closest('.blk-row');
            if (!row) return;
            blkFrom = row;
            e.dataTransfer.effectAllowed = 'move';
            e.dataTransfer.setData('text/plain', 'blk');
            row.classList.add('drag');
          });
          box.addEventListener('dragover', (e) => {
            if (!blkFrom) return;
            const row = e.target.closest && e.target.closest('.blk-row');
            if (!row || row === blkFrom) return;
            e.preventDefault();
            $$('.blk-row.over', box).forEach((x) => x.classList.remove('over'));
            row.classList.add('over');
          });
          box.addEventListener('drop', (e) => {
            if (!blkFrom) return;
            const row = e.target.closest && e.target.closest('.blk-row');
            if (!row || row === blkFrom) return;
            e.preventDefault();
            const rows = [...box.querySelectorAll('.blk-row')];
            const fi = rows.indexOf(blkFrom), ti = rows.indexOf(row);
            if (fi < 0 || ti < 0) return;
            if (fi < ti) row.after(blkFrom);
            else row.before(blkFrom);
            blkFrom = null;
            $$('.blk-row.drag, .blk-row.over', box).forEach((x) => x.classList.remove('drag', 'over'));
          });
          box.addEventListener('dragend', () => {
            blkFrom = null;
            $$('.blk-row.drag, .blk-row.over', box).forEach((x) => x.classList.remove('drag', 'over'));
          });
        }
        const phoneMQ = matchMedia('(max-width: 600px)');
        function placeSearch() {
          const s = $('#app .svc-s'),
            bar = $('#app #z-list .bar');
          if (phoneMQ.matches && s && bar) bar.append(s);
        }
        phoneMQ.addEventListener('change', () => S && R());
        function miniDlg(title, html, bind) {
      const d = document.createElement('dialog');
      d.className = 'mini-dlg';
      document.body.appendChild(d);
      const draw = () => {
        d.innerHTML = `<h3>${title}</h3>${html()}<p><button type="button" class="btn pri" data-x>完成</button></p>`;
        d.querySelector('[data-x]').onclick = () => d.close();
        bind(d, draw);
      };
      d.onclose = () => {
        d.remove();
        R();
      };
      draw();
      d.showModal();
    }
    const artTags = () => S.site.artTags || (S.site.artTags = []);
    const allEntries = () => S.site.pages.flatMap((p) => p.entries || []);
    function addArtTag(name) {
      name = name.trim();
      if (name && !artTags().includes(name)) artTags().push(name);
      return name;
    }
    function tagDlg() {
        const logs = () => S.site.pages.filter((p) => p.kind === 'log'),
          del = (attr) => `<button type="button" class="btn sm dg" ${attr}>刪除</button>`;
        miniDlg(
          '分類與標籤管理',
          () =>
            logs()
              .map(
                (p) =>
                  `<h4>分類${logs().length > 1 ? '｜' + esc(p.title || '專欄') : ''}</h4>` +
                  (p.cats || [])
                    .map((c, m) => {
                      const at = `data-pg="${esc(p.id)}" data-m="${m}"`;
                      return `<div class="mini-row"><input data-cname ${at} value="${esc(c.name)}" placeholder="分類名稱" aria-label="分類名稱"><span><button type="button" class="btn sm" data-cmv="-1" ${at} aria-label="往前">‹</button><button type="button" class="btn sm" data-cmv="1" ${at} aria-label="往後">›</button>${del(`data-cdel ${at}`)}</span></div>`;
                    })
                    .join('') +
                  `<div class="mini-row"><button type="button" class="btn sm" data-cadd data-pg="${esc(p.id)}">＋ 新增分類</button></div>`,
              )
              .join('') +
            '<h4>標籤</h4>' +
            artTags().map((t, n) => `<div class="mini-row"><span class="tag">${esc(t)}</span>${del(`data-del="${n}"`)}</div>`).join('') +
            `<div class="mini-row"><input data-newtag aria-label="新標籤名稱" placeholder="新標籤名稱"><button type="button" class="btn sm" data-add>新增</button></div>`,
          (d, draw) => {
            const pg = (el) => {
                const p = pageOf(el.dataset.pg);
                p.cats = p.cats || [];
                return p;
              },
              saved = () => {
                touch();
                draw();
              };
            d.querySelectorAll('[data-cname]').forEach((el) => {
              el.oninput = () => {
                pg(el).cats[+el.dataset.m].name = el.value;
                touch();
              };
            });
            d.querySelectorAll('[data-cadd]').forEach((b) => {
              b.onclick = () => {
                pg(b).cats.push({ id: uid(), name: '' });
                saved();
              };
            });
            d.querySelectorAll('[data-cmv]').forEach((b) => {
              b.onclick = () => {
                if (mvList(pg(b).cats, +b.dataset.m, +b.dataset.cmv)) saved();
              };
            });
            d.querySelectorAll('[data-cdel]').forEach((b) => {
              b.onclick = () => {
                const p = pg(b),
                  c = p.cats[+b.dataset.m];
                if (!confirm(`確定刪除分類「${c.name || '未命名'}」？這個分類的文章會變成「未分類」。`)) return;
                (p.entries || []).forEach((e) => e.cat === c.id && (e.cat = ''));
                p.cats.splice(+b.dataset.m, 1);
                if (LOGS[p.id] && LOGS[p.id].cat === c.id) LOGS[p.id].cat = '';
                saved();
              };
            });
            d.querySelector('[data-add]').onclick = () => {
              if (addArtTag(d.querySelector('[data-newtag]').value)) saved();
            };
            d.querySelectorAll('[data-del]').forEach((b) => {
              b.onclick = () => {
                const [t] = artTags().splice(+b.dataset.del, 1);
                allEntries().forEach((e) => e.atags && (e.atags = e.atags.filter((x) => x !== t)));
                saved();
              };
            });
          },
        );
      }
      function spaceDlg() {
      const row = (k, label, def) => `<label class="mini-row"><span>${label}（<output>${S.site[k] || (k.startsWith('art') ? def : S.site[k] ?? def)}</output> px）</span><input type="range" min="${k === 'artPad' || k === 'artMetaGap' ? 4 : 0}" max="80" data-k="${k}" value="${S.site[k] ?? def}"></label>`;
      miniDlg(
        '間距',
        () => row('pgGap', '一般分頁：標題與內文', 12) + row('pgSec', '一般分頁：區塊之間', 24) + row('artPad', '文字距離底色邊緣', 44) + row('artMetaGap', '作者／日期與正文', 20),
        (d) =>
          d.querySelectorAll('input').forEach((i) => {
            i.oninput = () => {
              S.site[i.dataset.k] = +i.value;
              i.parentNode.querySelector('output').value = i.value;
              touch();
            };
          }),
      );
    }
    const atagChips = (e) => (e.atags || []).map((t) => `<button type="button" class="tag tag-go" data-act="logtag" data-t="${esc(t)}" title="看所有「${esc(t)}」文章">${esc(t)}</button>`).join('');
    const atagEdit = (e, at, k) =>
      `<div class="atag-ed"><span>標籤</span>${artTags().map((t) => `<label><input type="checkbox" data-atag="${esc(t)}" data-pk="${at}" data-k="${k}" ${(e.atags || []).includes(t) ? 'checked' : ''}> ${esc(t)}</label>`).join('')}<input data-atagnew data-pk="${at}" data-k="${k}" placeholder="＋ 新標籤，按 Enter" aria-label="新增標籤" enterkeyhint="done"></div>`;

    function artDlg() {
          const s = S.site,
            names = { leadd: '＋ 新增文章', dradd: '＋ 新增草稿', drsync: '同步草稿', lgs: '搜尋圖示', author: '撰稿者名稱', page: '分頁圖示', pgdel: '刪除此分頁' },
            src = $$('#app .ed-tools button'),
            acts = src
              .map((b, i) => `<button type="button" class="btn sm ${b.dataset.act === 'pgdel' ? 'dg' : ''}" data-run="${i}">${names[b.dataset.t] || names[b.dataset.act]}</button>`)
              .join(''),
            goto = (s.pages || []).map((p) => `<button type="button" class="btn sm" data-artpage="${esc(p.id)}">前往「${esc(p.title || '未命名分頁')}」</button>`).join(''),
            sel = (name, opts, cur) => `<select name="${name}">${opts.map(([v, l]) => `<option value="${v}" ${String(cur) === String(v) ? 'selected' : ''}>${l}</option>`).join('')}</select>`,
            yn = [['1', '顯示'], ['', '不顯示']];
          const d = modal(
            '專欄文章編輯',
            `<div class="fl"><b>目前頁面</b><div class="row" style="flex-wrap:wrap">${acts || goto || '尚未建立分頁'}</div><p class="hint">按這些按鈕會直接執行，下方尚未儲存的設定不會保留。</p></div>
            ${fl('專欄分頁文字框寬度', sel('artWLog', [['', '預設（760 px）'], ...[560, 640, 720, 800, 960, 1100, 1200].map((n) => [n, n + ' px'])], s.artWLog || s.artW || ''))}
            ${fl('一般分頁文字框寬度', sel('artWPage', [['', '預設（760 px）'], ...[560, 640, 720, 800, 960, 1100, 1200].map((n) => [n, n + ' px'])], s.artWPage || s.artW || ''))}
            ${fl('白色底色', sel('artBg', yn, s.artBg === false ? '' : '1'))}
            ${fl('上一篇／下一篇', sel('showPn', yn, s.showPn === false ? '' : '1'))}
            ${fl('延伸閱讀', sel('showRel', yn, s.showRel === false ? '' : '1'))}
            ${fl('延伸閱讀篇數', sel('relCount', [[3, 3], [5, 5], [8, 8]], s.relCount || 5))}`,
            '儲存',
            (d) => {
              const v = (n) => $(`[name=${n}]`, d).value;
              s.artBg = !!v('artBg');
              s.artWLog = +v('artWLog') || 0;
              s.artWPage = +v('artWPage') || 0;
              /* 兩項相同時寫回 artW 以相容舊版；否則清空共用值 */
              s.artW = s.artWLog && s.artWLog === s.artWPage ? s.artWLog : 0;
              s.showPn = !!v('showPn');
              s.showRel = !!v('showRel');
              s.relCount = +v('relCount') || 5;
              touch();
              R();
            },
          );
          d.addEventListener('click', (e) => {
            const run = e.target.closest('[data-run]'),
              go = e.target.closest('[data-artpage]');
            if (!run && !go) return;
            d.close();
            if (go) location.hash = '#/p/' + go.dataset.artpage;
            else setTimeout(() => src[+run.dataset.run].click());
          });
        }
        /* 手機檢視：用 390px 的內嵌頁面顯示，媒體查詢才會照手機版生效 */
        const PHONE = window.parent !== window && /[?&]phone=1\b/.test(location.search);
        function phonePreview() {
          if ($('#phone-pv')) return;
          const box = document.createElement('div'),
            origin = location.origin === 'null' ? '*' : location.origin;
          box.id = 'phone-pv';
          box.innerHTML = `<div class="pv-bar"><span>手機檢視</span><button type="button" class="btn sm pri" aria-label="回電腦檢視" title="回電腦檢視">${DEV_PC}</button></div><iframe title="手機版預覽" src="${esc(location.pathname)}?phone=1${esc(location.hash)}"></iframe>`;
          const frame = $('iframe', box),
            send = (e) => {
              if (e.source === frame.contentWindow && e.data === 'sv-phone-ready') frame.contentWindow.postMessage({ svPhone: S }, origin);
            };
          addEventListener('message', send);
          $('button', box).addEventListener('click', () => {
            removeEventListener('message', send);
            box.remove();
          });
          document.body.append(box);
        }
        function R() {
          document.documentElement.style.setProperty('--fs-title', ((S.site && S.site.titleSize) || 24) + 'px');
          if (!S) return;
          ntab = Math.min(ntab, Math.max(S.site.noticeSecs.length - 1, 0));
          applyFonts();
          applyBtnFx();
          applyAmbientFx();
          applyChipStyle();
          applyTheme();
          requestAnimationFrame(applyReveal);
        requestAnimationFrame(flowWatch);
          document.body.setAttribute('style', pageStyle(S.site.zones || {}));
          const id = route(),
            it = id && itemOf(id),
            pid = !it && routePage(),
            pg = pid && pageOf(pid);
          if (id && !it) history.replaceState(null, '', location.pathname + location.search + '#/');
          document.title =
            it || pg
              ? (it ? it.title : pg.title || '分頁') + ' － ' + S.site.title
              : S.site.seoTitle || S.site.title;
          $('#app').innerHTML =
            (it
              ? dhead(it) + detail(it) + pnav(it) + footer()
              : pg
                ? dhead(pg, 'page') + pageDetail(pg) + footer()
                : home() + (EDIT ? '' : nav())) + `<div class="dock" hidden></div>`;
          document.body.classList.toggle('has-pn', !!it && !EDIT);
          document.body.classList.toggle('is-edit', !!EDIT);
          if (!it && !pg) arrangeBlocks();
          placeSearch();
          document.body.classList.toggle('art-log', !!pg && pg.kind === 'log');
          document.body.classList.toggle('art-nobg', S.site.artBg === false);
          document.body.classList.toggle('art-pages', S.site.artPages !== false && !!pg && pg.kind !== 'log');
          /* 專欄／一般分頁寬度可分開設定；舊的 artW 當兩者的後備值 */
          const root = document.documentElement;
          const wLog = S.site.artWLog || S.site.artW || 0;
          const wPage = S.site.artWPage || S.site.artW || 0;
          if (wLog) root.style.setProperty('--art-w-log', wLog + 'px');
          else root.style.removeProperty('--art-w-log');
          if (wPage) root.style.setProperty('--art-w-page', wPage + 'px');
          else root.style.removeProperty('--art-w-page');
          if (S.site.artW) root.style.setProperty('--art-w', S.site.artW + 'px');
          else root.style.removeProperty('--art-w');
          if (S.site.artPad) root.style.setProperty('--art-pad', S.site.artPad + 'px');
          else root.style.removeProperty('--art-pad');
          if (S.site.artMetaGap)
            root.style.setProperty('--le-meta-gap', S.site.artMetaGap + 'px');
          else root.style.removeProperty('--le-meta-gap');
          if (S.site.artSize) root.style.setProperty('--art-fs', S.site.artSize + 'px');
          else root.style.removeProperty('--art-fs');
          cartTidy();
          renderFab();
          renderThemeUI();
          dock();
          paintPreviewBar();
          renderSysbar();
          if (EDIT)
            $$('[data-ed][data-ph]:not([aria-label])').forEach((el) => {
              el.setAttribute('aria-label', el.dataset.ph);
              if (el.tagName !== 'H1' && el.tagName !== 'H2' && el.tagName !== 'H3') el.setAttribute('role', 'textbox');
            });
          updateMobileChrome();
          const lp = routePage() && pageOf(routePage());
          if (lp && lp.kind === 'log') logMark(lp);
          applySeo();
          playIntro();
          paintChrome($('#app'));
        }
        /* 把「網站與按鈕特效設定」裡的搜尋／分享資訊套用到 <head>（Google 看得到；LINE、Facebook 等只讀 index.html 內的靜態標籤） */
        function applySeo() {
          const st = S.site,
            m = (key, val, prop) => {
              if (!val) return;
              let e = document.head.querySelector(`meta[${prop ? 'property' : 'name'}="${key}"]`);
              if (!e) {
                e = document.createElement('meta');
                e.setAttribute(prop ? 'property' : 'name', key);
                document.head.appendChild(e);
              }
              e.setAttribute('content', val);
            },
            base = location.origin + location.pathname,
            sub = route() || routePage();
          m('og:title', document.title, true);
          m('twitter:title', document.title);
          let desc = st.seoDesc || '',
            image = st.seoImage || '',
            canon = base;
          const sid = route(),
            it = sid && itemOf(sid),
            pid = routePage(),
            pg = pid && pageOf(pid),
            eid = deepId(),
            en = pg && eid && (pg.entries || []).find((x) => x.id === eid);
          if (it) {
            desc = String(it.sub || it.intro || desc)
              .replace(/\s+/g, ' ')
              .trim()
              .slice(0, 120);
            if (it.cover && !String(it.cover).startsWith('data:')) image = /^https?:/.test(it.cover) ? it.cover : base.replace(/\/?$/, '/') + it.cover.replace(/^\//, '');
            canon = base.replace(/\/?$/, '/') + 'share/s-' + it.id + '.html';
          } else if (en) {
            desc = plainTxt(txtOf(en)).replace(/\s+/g, ' ').trim().slice(0, 120) || desc;
            const th = thumbOf(en);
            if (th && !String(th).startsWith('data:')) image = /^https?:/.test(th) ? th : base.replace(/\/?$/, '/') + th.replace(/^\//, '');
            if ((S.site.shared || []).includes(en.id)) canon = base.replace(/\/?$/, '/') + 'share/' + en.id + '.html';
          } else if (!sub) {
            desc = st.seoDesc || desc;
          }
          if (desc) {
            m('description', desc);
            m('og:description', desc, true);
            m('twitter:description', desc);
          }
          if (image) {
            m('og:image', image, true);
            m('twitter:image', image);
          }
          let cn = document.head.querySelector('link[rel="canonical"]');
          if (!cn) {
            cn = document.createElement('link');
            cn.rel = 'canonical';
            document.head.appendChild(cn);
          }
          cn.href = canon;
          m('og:url', canon, true);
          let ld = document.getElementById('ld-org');
          if (!ld) {
            ld = document.createElement('script');
            ld.type = 'application/ld+json';
            ld.id = 'ld-org';
            document.head.appendChild(ld);
          }
          ld.textContent = JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: st.brand || st.title,
            url: base,
            ...(st.seoDesc ? { description: st.seoDesc } : {}),
            ...(st.seoImage ? { logo: st.seoImage } : {}),
          });
        }
        let introDone = false;
                function playIntro() {
          if (EDIT || introDone) return; /* 編輯中不播；切到預覽時才播 */
          introDone = true;
          const st = S.site,
            fx = st.introFx || 'none';
          if (fx === 'none' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
          const ms = Math.max(200, Math.min(4000, +st.introMs || 800)),
            bd = document.body;
          document.documentElement.style.setProperty('--fx-ms', ms + 'ms');
          if (fx === 'type') {
            const brand = $('#app .banner-inner b, #app .banner b, #app .tb-brand'),
              sub = $('#app .banner-inner small');
            const run = (el) => {
              if (!el) return;
              const text = (el.textContent || '').trim();
              if (!text) return;
              el.setAttribute('aria-label', text);
              el.textContent = '';
              el.classList.add('fx-type-caret');
              let i = 0;
              const step = Math.max(24, Math.min(90, ms / Math.max(text.length, 1)));
              const tick = () => {
                i++;
                el.textContent = text.slice(0, i);
                if (i < text.length) setTimeout(tick, step);
                else el.classList.remove('fx-type-caret');
              };
              setTimeout(tick, 80);
            };
            run(brand);
            if (sub) setTimeout(() => run(sub), Math.min(ms * 0.45, 600));
            return;
          }
          const cls = fx === 'rise' ? 'fx-rise' : fx === 'stagger' ? 'fx-stagger' : 'fx-fade';
          bd.classList.add(cls);
          if (fx === 'stagger') {
            $$('#app .hero, #app .board, #app .zone, #app .card, #app .banner').forEach((el, i) => {
              el.style.setProperty('--fx-i', String(Math.min(i, 12)));
              el.classList.add('fx-stagger-item');
            });
          }
          setTimeout(() => {
            bd.classList.remove(cls);
            $$('.fx-stagger-item').forEach((el) => {
              el.classList.remove('fx-stagger-item');
              el.style.removeProperty('--fx-i');
            });
          }, ms + 400);
        }

        const fmtDate = (iso) => {
          const [y, m, d] = String(iso).split('-');
          return `${y}年${+m}月${+d}日`;
        };
        const boardStamp = () => {
          const u = S.site.boardUpdated;
          return u
            ? `<div class="bst">更新時間：${fmtDate(u)}</div>`
            : EDIT
              ? '<div class="bst">更新時間：尚未記錄（編輯布告欄後會自動標記）</div>'
              : '';
        };
        function stampBoard() {
          const t = new Date(),
            iso = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
          S.site.boardUpdated = iso;
          const el = $('.bst');
          if (el) el.textContent = '更新時間：' + fmtDate(iso);
        }
        document.addEventListener('input', (e) => {
          const el = e.target.closest && e.target.closest('[data-ed]');
          if (EDIT && el && ['nt', 'nh', 'nb', 'pgt', 'psh', 'psb'].includes(el.dataset.ed)) stampBoard();
        });

        function linkDlg(k) {
          const l = LK()[k];
          if (!l) return;
          const colorRow = (n, lb, v) =>
            `<label class="row" style="margin-bottom:10px"><input type="checkbox" name="${n}on" ${v ? 'checked' : ''}><span style="flex:1">${lb}</span><input type="color" name="${n}" value="${esc(v || '#3a678e')}"></label>`;
          const d = modal(
            '編輯資訊按鈕',
            `<p class="hint">填了「連結網址」，按鈕會只顯示標題並可點擊；內容若是 E-mail 地址，點擊會自動複製。</p>${fl('標題（例如：E-mail）', inp('label', l.label))}${fl('內容（例如：信箱或網址文字）', inp('text', l.text))}${fl('連結網址（可留空）', inp('href', l.href, 'https://…'))}${fl('或：點擊後開啟內部分頁（例如遊戲履歷；選了就會優先開啟分頁）', `<select name="page" style="width:100%"><option value="">（不開啟分頁）</option>${(S.site.pages || []).map((p) => `<option value="${esc(p.id)}" ${p.id === l.page ? 'selected' : ''}>${esc(p.title || '未命名分頁')}</option>`).join('')}<option value="__new">＋ 建立新分頁</option></select>`)}<div class="row" style="margin-bottom:12px"><button type="button" class="btn sm" id="lic">${l.icon ? '更換圖示' : '選擇圖示'}</button></div>${colorRow('bg', '按鈕底色', l.bg)}${colorRow('bd', '框線顏色', l.bd)}<button type="button" class="btn sm dg" id="ldl">刪除這個按鈕</button>`,
            '儲存',
            () => {
              const v = (n) => $(`[name=${n}]`, d).value.trim();
              l.label = v('label');
              l.text = v('text');
              l.href = nh(v('href'));
              l.bg = $('[name=bgon]', d).checked ? v('bg') : '';
              l.bd = $('[name=bdon]', d).checked ? v('bd') : '';
              const pv = v('page');
              let goId = '';
              if (pv === '__new') {
                const p = {
                  id: uid(),
                  title: String(l.label || '遊戲履歷').replace(/[：:]\s*$/, '').trim() || '遊戲履歷',
                  icon: l.icon || '',
                  sections: [sec0('', '- ')],
                };
                S.site.pages.push(p);
                l.page = goId = p.id;
              } else l.page = pv;
              stampBoard();
              touch();
              if (goId) location.hash = '#/p/' + goId;
              else R();
            },
          );
          d.addEventListener('click', (e) => {
            if (e.target.id === 'lic') iconDlg(l.icon || '', (v) => ((l.icon = v), stampBoard()));
            else if (e.target.id === 'ldl' && confirm('確定刪除這個按鈕？')) {
              LK().splice(k, 1);
              stampBoard();
              touch();
              d.close();
              R();
            }
          });
        }

        function banner() {
          const s = S.site;
  
          return `<div class="banner ${s.banner ? 'img' : ''}" style="${s.banner ? `background-image:url('${esc(IMGCACHE[s.banner] || s.banner)}')` : ''}">${s.banner ? '' : `<div class="banner-inner"><span class="hud-tag">SYSTEM // STATUS: READY</span><b ${E('brand', '工作室名稱')}>${esc(s.brand)}</b><small ${E('brandSub', '副標')}>${esc(s.brandSub)}</small></div>`}${EDIT ? `<div class="bn"><button class="btn sm" data-act="banner">更換橫幅圖片</button>${s.banner ? '<button class="btn sm" data-act="nobanner">移除圖片</button>' : ''}</div>` : ''}</div>`;
        }

        /* 首頁服務卡片：小 ICON 顯示在上方顏色區塊左側 */
        const SEAL_DEF = '#f2c230';
        const sealInk = (h) => {
          const m = /^#?([0-9a-f]{6})$/i.exec(h || '');
          if (!m) return '#1b1b1b';
          const n = parseInt(m[1], 16);
          return 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255) > 150 ? '#1b1b1b' : '#ffffff';
        };
        const sealVars = (i) => {
          const c = i.sealColor || SEAL_DEF;
          return `--sealc:${c};--sealt:${sealInk(c)}`;
        };
        function card(i) {
          const fallback = ['#3A5E7A', '#4E7A68', '#5B768C', '#334E63', '#6B7D8C'];
          const idx =
            Math.abs([...String(i.id || i.title || '')].reduce((a, c) => a + c.charCodeAt(0), 0)) %
            fallback.length;
          const c = i.color || fallback[idx];
          const soon = i.status === 'soon',
            hid = i.status === 'hidden';
          return `<article class="card ${soon ? 'is-soon' : ''} ${hid ? 'is-hidden' : ''}" data-id="${i.id}" ${EDIT ? 'draggable="true"' : ''} ${soon && !EDIT ? 'aria-disabled="true"' : ''}>${EDIT ? `<div class="cl" role="link" tabindex="0" data-go="${i.id}" aria-label="${esc(i.title)}"></div>` : soon ? '' : `<a class="cl" href="#/s/${i.id}" aria-label="${esc(i.title)}"></a>`}${soon ? `<div class="seal ${i.sealStyle === 'solid' || i.sealStyle === 'under' ? 'solid' : ''} ${i.sealStyle === 'under' ? 'under' : ''}" style="${sealVars(i)}"><span>${esc(i.soonText || '尚未開始')}</span></div>` : ''}${EDIT && hid ? '<div class="st-badge">已隱藏・訪客看不到</div>' : ''}
  <div class="cov" style="${i.cover ? `background-image:url('${esc(i.cover)}')` : `background:linear-gradient(145deg,${esc(c)},color-mix(in srgb,${esc(c)} 72%,#1C242B))`}">${i.cover ? '' : `${i.icon ? `<span class="cov-ic">${ic(i.icon)}</span>` : ''}<span>${esc(i.title)}</span>`}</div>
  <div class="cb"><div class="sub">${esc(i.sub)}</div><div>${tagHTML(i.tags)}</div><div class="it">${esc(i.intro)}</div><div class="meta">${i.time ? `<span>${esc(i.time)}</span>` : ''}${priceText(i) ? `<span>${esc(priceText(i))}</span>` : ''}</div></div>
  ${EDIT ? `<div class="mv"><button data-act="icon" data-t="item" data-id="${i.id}" title="更換服務圖示">${i.icon ? '圖示✓' : '圖示'}</button><button data-act="istatus" data-id="${i.id}" title="顯示狀態（正常／尚未開始／隱藏）">狀態</button><button data-act="mv" data-id="${i.id}" data-d="-1" title="往前移">◀</button><button data-act="mv" data-id="${i.id}" data-d="1" title="往後移">▶</button></div>` : ''}</article>`;
        }

        const isMailLink = (l) => {
          const h = String(l.href || '').trim(),
            tx = String(l.text || '').trim();
          if (/^mailto:/i.test(h)) return true;
          if (!h && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(tx)) return true;
          return false;
        };
        const getMailAddr = (l) => {
          const h = String(l.href || '').trim();
          if (/^mailto:/i.test(h)) return h.replace(/^mailto:/i, '').split('?')[0];
          return String(l.text || '').trim();
        };
        const isWebLink = (l) => !isMailLink(l) && Boolean(String(l.href || '').trim());

        /* 獨立分頁（由布告欄按鈕開啟）：標題、文字、圖片、連結區塊 */
        /* ---------- 開發日誌（分頁類型：log） ---------- */
        const LOGN = {};
        const fmtDay = (d) => (d || '').replace(/-/g, '/');
        const LOGS = {};
        const stripMarks = (t) => String(t || '').replace(LINK_RE, '$1').replace(/\*\*(.+?)\*\*/g, '$1').replace(/^#\s/gm, '');
        const plainTxt0 = (b) =>
          String(b || '')
            .replace(/^(?:>\s?|!\s+|\s*[-*•]\s+)+/gm, '')
            .replace(/[#>*_`]/g, '')
            .replace(/\s+/g, ' ')
            .trim();
        const plainTxt = (b) => plainTxt0(stripMarks(b));
        const catName = (p, id) => ((p.cats || []).find((c) => c.id === id) || {}).name || '';
        const logWords = (q) => String(q || '').toLowerCase().split(/\s+/).filter(Boolean);
        /* 延伸閱讀：同分類優先，其次同專欄，再來其他專欄；各自由新到舊 */
        function relatedHtml(p, cur) {
          const rank = (x) => (x.p !== p ? 2 : cur.cat && x.e.cat === cur.cat ? 0 : 1);
          const list = (S.site.pages || [])
            .filter((q) => q.kind === 'log')
            .flatMap((q) => (q.entries || []).filter((e) => e !== cur && !e.hidden && (e.title || plainTxt(txtOf(e)).trim())).map((e) => ({ p: q, e })))
            .sort((a, b) => rank(a) - rank(b) || (b.e.date || '').localeCompare(a.e.date || ''))
            .slice(0, S.site.relCount || 5);
          const day = (d) => (d || '').split('-').map(Number).join('.');
          return list.length
            ? `<section class="rel"><h4>延伸閱讀</h4>${list.map((x) => `<a href="#/p/${esc(x.p.id)}/${esc(x.e.id)}"><span>${esc(x.e.title || '（未命名）')}</span><small>${esc(x.e.date ? day(x.e.date) : '')}</small></a>`).join('')}</section>`
            : '';
        }
        function logParts(p, at) {
          const st = LOGS[p.id] || (LOGS[p.id] = { cat: '', q: '' }),
            words = logWords(st.q),
            cats = p.cats || [],
            known = new Set(cats.map((c) => c.id)),
            base = (p.entries || [])
              .map((e, k) => ({ e, k }))
              .filter(({ e }) => {
                if (EDIT) return true;
                if (e.hidden) return false;
                const body = String(e.body || '').replace(/[-\s]/g, '');
                const imgs = (e.imgs || []).length;
                const vids = (e.vids || []).length;
                const blocks = (e.blocks || []).length;
                return !!(e.title || body || imgs || vids || blocks);
              })
              .sort((a, b) => (b.e.date || '').localeCompare(a.e.date || '') || b.k - a.k),
            hit = ({ e }) =>
              !words.length ||
              words.every((w) => `${e.title} ${plainTxt(txtOf(e))} ${catName(p, e.cat)} ${e.date} ${fmtDay(e.date)}`.toLowerCase().includes(w)),
            byQ = base.filter(hit).filter(({ e }) => !st.tag || (e.atags || []).includes(st.tag)),
            none = (e) => !e.cat || !known.has(e.cat),
            inCat = ({ e }) => !st.cat || (st.cat === '__none' ? none(e) : e.cat === st.cat),
            res = byQ.filter(inCat),
            shown = EDIT ? res.length : LOGN[p.id] || 10,
            tab = (id, label, n) =>
              `<button type="button" role="tab" aria-selected="${st.cat === id}" class="lg-tab ${st.cat === id ? 'on' : ''} ${n ? '' : 'z'}" data-act="logcat" data-id="${esc(p.id)}" data-c="${esc(id)}">${esc(label)} <small>${n}</small></button>`,
            nNone = byQ.filter(({ e }) => none(e)).length,
            tabs =
              cats.length || st.cat
                ? tab('', '全部', byQ.length) +
                  cats.map((c) => tab(c.id, c.name || '未命名', byQ.filter(({ e }) => e.cat === c.id).length)).join('') +
                  (cats.length && (nNone || st.cat === '__none') ? tab('__none', '未分類', nNone) : '')
                : '';
          /* 批次選取只保留目前列得出來的文章，避免動到被篩掉的 */
          const ids = new Set(res.map(({ e }) => e.id));
          st.sel = new Set([...(st.sel || [])].filter((id) => ids.has(id)));
          let last = null,
            out = '';
          if (st.tag)
          out += `<div class="tag-now">標籤<button type="button" class="tag tag-go" data-act="logtag" data-t="" aria-label="取消標籤「${esc(st.tag)}」的篩選">${esc(st.tag)} ✕</button></div>`;
        if (EDIT && res.length) {
            const n = st.sel.size,
              off = n ? '' : 'disabled';
            out += `<div class="bulk ${bulkMode ? 'bulk-on' : ''}" data-id="${esc(p.id)}"><button type="button" class="btn sm ${bulkMode ? 'pri' : ''}" data-act="bulktoggle" aria-pressed="${bulkMode}">${bulkMode ? '結束批次' : '批次選取'}</button>${bulkMode ? `<label><input type="checkbox" data-ball ${n === res.length && n ? 'checked' : ''}> 全選</label><span class="bulk-n">已選 ${n} 篇</span><button type="button" class="btn sm" data-act="bulk" data-op="hide" ${off}>隱藏</button><button type="button" class="btn sm" data-act="bulk" data-op="show" ${off}>公開</button><select class="bulk-cat" aria-label="移到分類" ${off}><option value="">移到分類…</option>${cats.map((c) => `<option value="${esc(c.id)}">${esc(c.name || '未命名')}</option>`).join('')}<option value="__none">未分類</option></select><button type="button" class="btn sm dg" data-act="bulk" data-op="del" ${off}>刪除</button>` : '<span class="hint" style="margin:0">需要一次改多篇時再開啟</span>'}</div>`;
          }
          const lv = [],
            asList = logView() === 'list';
          /* 從清單或連結點進單篇時，只顯示該篇，下方接上一篇／下一篇 */
          const one = EDIT ? -1 : res.findIndex((x) => x.e.id === deepId());
          (one < 0 ? res.slice(0, shown) : [res[one]]).forEach(({ e, k }, n) => {
            if (asList) {
              lv.push(listItem(p, e, at, k, st.sel.has(e.id)));
              return;
            }
            const ym = (e.date || '').slice(0, 7);
            if (ym !== last) {
              last = ym;
              out += `<div class="le-m">${ym ? ym.replace('-', ' 年 ') + ' 月' : '未設定日期'}</div>`;
            }
            if (EDIT && lePrev === e.id) {
              out += `<article class="le open le-previewing" data-pk="${at}" data-k="${k}"><div class="le-prev-bar"><span>訪客預覽中（隱藏編輯控件）</span><button type="button" class="btn sm pri" data-act="leprev" data-id="${esc(e.id)}">結束預覽</button></div><h3>${esc(e.title || '（未命名）')}</h3><div class="le-b">${entryBodyHtml(e)}</div>${artFoot(e, at, k)}</article>`;
              return;
            }
            if (EDIT) {
              const open = leOpen === e.id,
                cn = catName(p, e.cat);
              out += `<article class="le ${e.hidden ? 'is-hidden' : ''} ${open ? 'open' : ''}" data-pk="${at}" data-k="${k}">` +
                `<div class="le-sum">` +
                  (bulkMode ? `<label class="bulk-ck"><input type="checkbox" data-bsel="${esc(e.id)}" data-id="${esc(p.id)}" ${st.sel.has(e.id) ? 'checked' : ''} aria-label="選取文章"></label>` : '') +
                  `<button type="button" class="le-fold" data-act="lefold" data-id="${esc(e.id)}" aria-expanded="${open}"><b>${esc(e.title || '（未命名）')}</b><small>${esc(fmtDay(e.date))}${cn ? ' · ' + esc(cn) : ''}${e.hidden ? ' · 隱藏' : ''}${plainTxt(txtOf(e)) ? '　' + esc(plainTxt(txtOf(e)).slice(0, 48)) + (plainTxt(txtOf(e)).length > 48 ? '…' : '') : ''}</small></button>` +
                `</div>` +
                (open
                  ? `<div class="le-ed">` +
                      `<div class="le-meta-ed"><input type="date" data-led="date" data-pk="${at}" data-k="${k}" value="${esc(e.date)}" aria-label="日期"><select data-led="cat" data-pk="${at}" data-k="${k}" aria-label="分類"><option value="">未分類</option>${cats.map((c) => `<option value="${esc(c.id)}" ${e.cat === c.id ? 'selected' : ''}>${esc(c.name || '未命名')}</option>`).join('')}</select><button type="button" class="btn sm" data-act="levis" data-pk="${at}" data-k="${k}" aria-pressed="${!!e.hidden}">${e.hidden ? '隱藏中' : '公開'}</button><span class="hint le-wc">${wc(plainTxt(txtOf(e)))}</span></div>` +
                      atagEdit(e, at, k) +
          `<h3 ${E('let', '文章標題')} data-pk="${at}" data-k="${k}">${esc(e.title)}</h3>` +
                      `${textBox(`data-ed="leb" data-pk="${at}" data-k="${k}"`, e.body, '文章內容')}` +
                      `${blocksEdit(e, at, k)}` +
                      `<div class="stool"><span class="le-save" title="修改會先存在本機；上傳後訪客才看得到">${DIRTY ? (LAST_TOUCH ? `本機已存 ${fmtClock(LAST_TOUCH)} · 尚未上傳` : '有修改尚未存檔') : '已與雲端一致'}</span><button type="button" class="btn sm" data-act="leprev" data-id="${esc(e.id)}">訪客預覽</button>${articleImgs(e).length ? `<button type="button" class="btn sm" data-act="thpick" data-pk="${at}" data-k="${k}">縮圖</button>` : ''}<button class="btn sm dg" data-act="ledel" data-pk="${at}" data-k="${k}">刪除</button></div>` +
                      `${artFoot(e, at, k)}` +
                    `</div>`
                  : '') +
                `</article>`;
            } else {
              const cn = catName(p, e.cat),
                pl = plainTxt(e.body);
              let ex = pl.slice(0, 70);
              if (words.length) {
                const i = pl.toLowerCase().indexOf(words.find((w) => pl.toLowerCase().includes(w)) || '\u0000');
                if (i > 40) ex = '…' + pl.slice(i - 30, i + 60);
              }
              out += `<article class="le" id="log-${esc(e.id)}"><details ${words.length || e.id === deepId() ? 'open' : ''}><summary><h3>${esc(e.title || '（未命名）')}</h3>${cn ? `<span class="le-t">${esc(cn)}</span>` : ''}<span class="le-meta"><span>文 / <b>${esc(authorName())}</b></span><span>${esc(fmtDay(e.date))}</span><span>${wc(plainTxt(txtOf(e)))}</span></span>${ex ? `<span class="le-x">${esc(ex)}</span>` : ''}</summary><div class="le-c">${entryBodyHtml(e)}</div></details>${artFoot(e, at, 0, `<button type="button" class="le-share" data-act="lecopy" data-p="${esc(p.id)}" data-e="${esc(e.id)}" aria-label="分享文章（複製連結）" title="分享（複製連結）"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="5.5" cy="12" r="2.5"/><circle cx="18" cy="5" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M7.68 10.78L15.82 6.22"/><path d="M7.68 13.22L15.82 17.78"/></svg></button>`)}</article>`;
            }
          });
          if (one >= 0) {
            /* 清單由新到舊：上一篇＝較舊，下一篇＝較新 */
            const nav = (x, label, cls) =>
              x ? `<a class="${cls}" href="#/p/${esc(p.id)}/${esc(x.e.id)}"><small>${label}</small><b>${esc(x.e.title || '（未命名）')}</b></a>` : '<span></span>';
            if (S.site.showPn !== false) out += `<nav class="pn pn-art" aria-label="上一篇與下一篇">${nav(res[one + 1], '‹ 上一篇', 'prev')}${nav(res[one - 1], '下一篇 ›', 'next')}</nav>`;
            if (S.site.showRel !== false) out += relatedHtml(p, res[one].e);
          }
          if (lv.length) out += `<div class="lv">${lv.join('')}</div>`;
          if (!out)
            out = words.length
              ? `<p class="hint">找不到包含「${esc(st.q)}」的文章。${st.cat ? '<button type="button" class="btn sm" data-act="logcat" data-id="' + esc(p.id) + '" data-c="">改在全部分類中搜尋</button>' : ''}</p>`
              : '<p class="hint">這個分類還沒有文章。</p>';
          const more =
            !EDIT && one < 0 && res.length > shown
              ? `<div class="row" style="justify-content:center;margin:18px 0"><button class="btn" data-act="logmore" data-id="${esc(p.id)}">顯示更多（還有 ${res.length - shown} 篇）</button></div>`
              : '';
          return { tabs, list: out + more, cnt: words.length ? `找到 ${res.length} 篇` : `共 ${res.length} 篇` };
        }
        function bulkPaint() {
          const bar = $('.bulk');
          if (!bar) return;
          const st = LOGS[bar.dataset.id],
            boxes = $$('input[data-bsel]'),
            n = st.sel.size;
          $('.bulk-n', bar).textContent = `已選 ${n} 篇`;
          $('[data-ball]', bar).checked = !!n && n === boxes.length;
          $$('button, select', bar).forEach((x) => (x.disabled = !n));
        }
        function bulkRun(op, cat) {
          const bar = $('.bulk'),
            pg = bar && pageOf(bar.dataset.id);
          if (!pg) return;
          const st = LOGS[pg.id],
            picked = pg.entries.filter((e) => st.sel.has(e.id)),
            n = picked.length;
          if (!n) return;
          if (op === 'del') {
            if (!confirm(`確定刪除選取的 ${n} 篇文章？`)) return;
            pg.entries = pg.entries.filter((e) => !st.sel.has(e.id));
            picked.forEach((e) => draftDrop(e.id));
          } else if (op === 'move') {
            picked.forEach((e) => (e.cat = cat === '__none' ? '' : cat));
          } else {
            picked.forEach((e) => (e.hidden = op === 'hide'));
          }
          st.sel = new Set();
          touch();
          softLog(pg);
          toast(`已${{ del: '刪除', move: '移動', hide: '隱藏', show: '公開' }[op]} ${n} 篇，可按「復原」撤銷`);
        }
        document.addEventListener('change', (e) => {
          const t = e.target;
          if (!EDIT || !t.matches) return;
          if (t.matches('input[data-bsel]')) {
            const sel = LOGS[t.dataset.id].sel;
            if (t.checked) sel.add(t.dataset.bsel);
            else sel.delete(t.dataset.bsel);
            bulkPaint();
          } else if (t.matches('input[data-ball]')) {
            const sel = LOGS[t.closest('.bulk').dataset.id].sel;
            $$('input[data-bsel]').forEach((x) => {
              x.checked = t.checked;
              if (t.checked) sel.add(x.dataset.bsel);
              else sel.delete(x.dataset.bsel);
            });
            bulkPaint();
          } else if (t.matches('select.bulk-cat') && t.value) {
            bulkRun('move', t.value);
          }
        });
        function logMark(p) {
          const st = LOGS[p.id],
            words = logWords(st && st.q),
            root = $('#logl');
          if (!root || !words.length) return;
          const re = new RegExp('(' + words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'gi'),
            w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT),
            nodes = [];
          while (w.nextNode()) nodes.push(w.currentNode);
          nodes.forEach((nd) => {
            if (!re.test(nd.nodeValue) || nd.parentElement.closest('.le-d, input, textarea, [contenteditable]')) return;
            re.lastIndex = 0;
            const f = document.createDocumentFragment();
            nd.nodeValue.split(re).forEach((part, i) => {
              if (i % 2) {
                const m = document.createElement('mark');
                m.textContent = part;
                f.appendChild(m);
              } else f.appendChild(document.createTextNode(part));
            });
            nd.parentNode.replaceChild(f, nd);
          });
        }
        function currentLogPage() {
          const pid = routePage(),
            p = pid && pageOf(pid);
          return p && p.kind === 'log' ? p : null;
        }
        /** 只重畫專欄列表／分頁／草稿，保留捲動位置，避免整頁閃爍 */
        function logRefresh(p) {
          if (!p || !$('#logl')) {
            R();
            return;
          }
          const y = scrollY,
            x = scrollX,
            at = S.site.pages.indexOf(p),
            r = logParts(p, at),
            tabs = $('#logtabs'),
            list = $('#logl'),
            cnt = $('#logcnt'),
            drafts = $('#logdrafts');
          if (tabs) tabs.innerHTML = r.tabs;
          if (list) list.innerHTML = r.list;
          if (cnt) cnt.textContent = r.cnt;
          if (drafts) drafts.innerHTML = EDIT ? draftBox(p) : '';
          $$('.lg-view .le-ic').forEach((btn) => {
            btn.classList.toggle('on', btn.dataset.v === logView());
          });
          logMark(p);
          scrollTo(x, y);
        }
        /** 在專欄頁用局部更新；否則整頁重繪 */
        function softLog(p) {
          p = p || currentLogPage();
          if (p && $('#logl')) {
            logRefresh(p);
            /* 若局部更新後列表仍空、但資料有文章，整頁重繪一次避免殘留狀態 */
            const list = $('#logl');
            const hasData = (p.entries || []).some((e) => e && (e.title || e.body || (e.blocks || []).length));
            if (list && hasData && !list.querySelector('article.le, .lv-i, .le-m')) {
              R();
            }
            return true;
          }
          R();
          return false;
          paintChrome($('#logl') || $('#app'));
        }
        /* 草稿／筆記：本機 localStorage + 私人專案 site-drafts 同步（同一套流程） */
        const DRAFT_REPO = 'site-drafts';
        const dr64 = (str) => {
          let bin = '';
          new TextEncoder().encode(str).forEach((n) => (bin += String.fromCharCode(n)));
          return btoa(bin);
        };
        const undr64 = (x) => new TextDecoder().decode(Uint8Array.from(atob(x.replace(/\s/g, '')), (c) => c.charCodeAt(0)));
        /* t = 最後修改時間，s = 上次同步時的 t；刪除留下 del，避免又從雲端跑回來 */
        const gone = (d) => ({ id: d.id, page: d.page, del: true, t: Date.now(), s: d.s });
        function privateMerge(local, remote, fields) {
          const map = new Map(remote.map((r) => [r.id, { ...r, s: r.t }])),
            cmp = fields || ['title', 'body', 'date', 'cat'];
          local.forEach((x) => {
            const l = { ...x, t: x.t || 1 },
              r = map.get(l.id);
            if (!r) return map.set(l.id, l);
            if (l.t === r.t || l.t === l.s) return; /* 本機沒改過：用雲端的 */
            if (r.t === l.s || (r.del && l.del)) return map.set(l.id, l);
            if (l.del) return; /* 另一台改過內容：保留內容，不刪除 */
            if (r.del) return map.set(l.id, l);
            const same = cmp.every((f) => JSON.stringify(l[f] ?? '') === JSON.stringify(r[f] ?? ''));
            if (same) return;
            const id = uid();
            map.set(id, { ...l, id, s: undefined, title: (l.title || '') + '（衝突副本）' });
          });
          return [...map.values()];
        }
        /* 同步期間本機又改過的項目要保留最新內容 */
        function privateApplyRemote(before, out, allFn) {
          const was = new Map(before.map((d) => [d.id, d])),
            done = new Map(out.map((d) => [d.id, { ...d, s: d.t }]));
          allFn().forEach((d) => {
            const old = was.get(d.id);
            if (!old || old.t !== d.t) done.set(d.id, { ...d, s: (done.get(d.id) || {}).t });
          });
          return [...done.values()];
        }
        function privateStore(cfg) {
          /* cfg: key, file, root, label, fields, onSave, afterMerge?, shown? */
          let busy = false;
          const all = () => {
            try {
              return JSON.parse(localStorage.getItem(cfg.key)) || [];
            } catch (e) {
              return [];
            }
          };
          const save = (list) => {
            try {
              localStorage.setItem(cfg.key, JSON.stringify(list));
              if (cfg.onSave) cfg.onSave(list);
              setTimeout(paintSync);
              return true;
            } catch (e) {
              toast(cfg.label + '儲存失敗：瀏覽器暫存空間已滿，請先把內容複製備份');
              return false;
            }
          };
          const drop = (id) => save(all().map((d) => (d.id === id && !d.del ? gone(d) : d)));
          async function sync(quiet) {
            const say = quiet ? () => {} : toast;
            if (!GHc) return say('請先登入 GitHub');
            if (busy) return;
            busy = true;
            say('正在同步' + cfg.label + '…');
            try {
              const info = await gh('', {}, false, DRAFT_REPO);
              if (info.private !== true) throw new Error(DRAFT_REPO + ' 不是私人專案，已停止同步');
              let file = null;
              try {
                file = await gh('/contents/' + cfg.file, {}, false, DRAFT_REPO);
              } catch (e) {
                if (e.status !== 404) throw e;
              }
              if (file && file.encoding !== 'base64') throw new Error(cfg.file + ' 太大，無法讀取');
              const remote = file ? JSON.parse(undr64(file.content))[cfg.root] || [] : [],
                before = all();
              let merged = privateMerge(before, remote, cfg.fields);
              if (cfg.afterMerge) merged = cfg.afterMerge(merged);
              const out = merged.map(({ s, ...d }) => ({ ...d, t: d.t || 1 }));
              if (!file || JSON.stringify(remote) !== JSON.stringify(out))
                await gh(
                  '/contents/' + cfg.file,
                  {
                    method: 'PUT',
                    body: JSON.stringify({
                      message: '同步' + cfg.label,
                      content: dr64(JSON.stringify({ [cfg.root]: out }, null, 1)),
                      ...(file ? { sha: file.sha } : {}),
                    }),
                  },
                  false,
                  DRAFT_REPO,
                );
              const done = privateApplyRemote(before, out, all),
                shown =
                  cfg.shown ||
                  ((l) =>
                    JSON.stringify(
                      l
                        .filter((d) => !d.del)
                        .map((d) => [d.id, d.title, d.body, d.date, d.cat, d.s === d.t, d.blocks && d.blocks.length]),
                    )),
                changed = shown(all()) !== shown(done);
              if (save(done)) {
                if (changed && cfg.onChanged) cfg.onChanged();
                say(cfg.label + '已同步');
                return true;
              }
            } catch (e) {
              say(
                e.status === 404
                  ? '找不到 ' + DRAFT_REPO + '，請確認權杖有勾選這個專案'
                  : e.status === 409 || e.status === 422
                    ? '雲端' + cfg.label + '剛被更新，請再按一次同步'
                    : '同步失敗：' + e.message,
              );
            } finally {
              busy = false;
            }
          }
          return { all, save, drop, sync };
        }
        const draftStore = privateStore({
          key: 'sv-drafts',
          file: 'drafts.json',
          root: 'drafts',
          label: '草稿',
          fields: ['title', 'body', 'date', 'cat', 'blocks'],
          onSave: () => {
            LAST_DRAFT = Date.now();
            dock();
          },
          afterMerge: (merged) => {
            /* 已發布到網站的文章，從草稿專案移除內容（未上傳公開內容時才清） */
            if (DIRTY) return merged;
            const posted = new Set((S.site.pages || []).flatMap((pg) => (pg.entries || []).map((e) => e.id)));
            return merged.map((d) => (!d.del && posted.has(d.id) ? gone(d) : d));
          },
          onChanged: () => R(),
        });
        const noteStore = privateStore({
          key: 'sv-notes',
          file: 'notes.json',
          root: 'notes',
          label: '筆記',
          fields: ['title', 'body', 'cat'],
          onSave: () => {},
        });
        const draftsAll = () => draftStore.all();
        const draftsSave = (list) => draftStore.save(list);
        const draftDrop = (id) => draftStore.drop(id);
        const draftSync = (quiet) => draftStore.sync(quiet);
        const draftMerge = (local, remote) => privateMerge(local, remote, ['title', 'body', 'date', 'cat', 'blocks']);
        const NOTE_STATE = [
          ['todo', '待辦'],
          ['doing', '進行中'],
          ['done', '已完成'],
          ['note', '紀錄'],
        ];
        const notesAll = () => noteStore.all();
        const notesSave = (list) => noteStore.save(list);
        const notesSync = (quiet) => noteStore.sync(quiet);
        /* 匯入備份：補回缺少或已刪除的草稿／筆記，本機較新的內容保留 */
        function privateRestore(local, saved, save) {
          if (!Array.isArray(saved)) return;
          const map = new Map(local.map((x) => [x.id, x]));
          saved.forEach((b) => {
            const l = map.get(b.id);
            if (b.del) return;
            if (!l || l.del || (b.t || 0) > (l.t || 0)) map.set(b.id, { ...b, s: undefined, t: l && l.del ? Date.now() : b.t || Date.now() });
          });
          save([...map.values()]);
        }
        /* 草稿與筆記的同步狀態 */
        const unsynced = () => draftsAll().some((d) => d.t !== d.s) || notesAll().some((n) => n.t !== n.s);
        function paintSync() {
          const b = document.querySelector('[data-act="syncall"]');
          if (!b) return;
          const todo = unsynced();
          b.classList.toggle('pri', todo);
          b.title = todo ? '有草稿或筆記尚未同步' : '草稿與筆記都已同步';
        }
        async function syncAll(quiet) {
          const a = await draftSync(true),
            b = await notesSync(true);
          paintSync();
          if (!quiet) toast(a && b ? '草稿與筆記已同步' : '草稿／筆記同步失敗，請確認網路與權杖有勾選 ' + DRAFT_REPO);
          return a && b;
        }

        function noteDlg() {
          const d = modal(
            '開發筆記',
            '<p class="hint">只有編輯器看得到。打字會自動存在這台瀏覽器，按「同步」才會存到 site-drafts。</p><div class="row"><button type="button" class="btn sm pri" data-nt="add">＋ 新增筆記</button><button type="button" class="btn sm" data-nt="sync">同步筆記</button><span class="hint" data-nt="state"></span></div><div data-nt="list"></div>',
          );
          d.classList.add('full');
          $('button[value=x]', d).textContent = '關閉';
          /* 依內容長高，便條紙裡不出現捲軸 */
          const fit = (t) => {
            t.style.height = 'auto';
            t.style.height = t.scrollHeight + 'px';
          };
          const list = $('[data-nt=list]', d),
            state = () => {
              $('[data-nt=state]', d).textContent = notesAll().some((n) => n.t !== n.s) ? '有修改尚未同步' : '';
            },
            draw = () => {
              const rows = notesAll()
                .filter((n) => !n.del)
                .sort((a, b) => (a.cat === 'done') - (b.cat === 'done'));
              list.innerHTML =
                rows
                  .map(
                    (n) =>
                      `<div class="nt nt-${esc(n.cat)}" data-id="${esc(n.id)}"><input type="text" data-f="title" value="${esc(n.title)}" placeholder="標題" aria-label="標題"><textarea data-f="body" rows="3" placeholder="內容" aria-label="內容">${esc(n.body)}</textarea><div class="nt-foot"><select data-f="cat" aria-label="狀態">${NOTE_STATE.map(([k, l]) => `<option value="${k}" ${n.cat === k ? 'selected' : ''}>${l}</option>`).join('')}</select><button type="button" data-nt="del" aria-label="刪除筆記" title="刪除">×</button></div></div>`,
                  )
                  .join('') || '<p class="hint">還沒有筆記。按「同步筆記」可讀取雲端內容。</p>';
              $$('textarea', list).forEach(fit);
              state();
            };
          const edit = (e) => {
            const row = e.target.closest('[data-id]');
            if (!row || !e.target.dataset.f) return;
            const all = notesAll(),
              n = all.find((x) => x.id === row.dataset.id);
            if (!n) return;
            n[e.target.dataset.f] = e.target.value;
            if (e.target.tagName === 'TEXTAREA') fit(e.target);
            if (e.target.dataset.f === 'cat') row.className = 'nt nt-' + e.target.value;
            n.t = Date.now();
            notesSave(all);
            state();
          };
          d.addEventListener('input', edit);
          d.addEventListener('change', edit);
          d.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && e.target.tagName === 'INPUT') e.preventDefault();
          });
          d.addEventListener('click', async (e) => {
            const b = e.target.closest('button[data-nt]');
            if (!b) return;
            const act = b.dataset.nt;
            if (act === 'add') {
              notesSave([{ id: uid(), title: '', body: '', cat: 'todo', t: Date.now() }, ...notesAll()]);
              draw();
              $('input[data-f=title]', list).focus();
            } else if (act === 'del') {
              const id = b.closest('[data-id]').dataset.id;
              if (!confirm('確定刪除這則筆記？')) return;
              notesSave(notesAll().map((n) => (n.id === id ? gone(n) : n)));
              draw();
            } else if (act === 'sync') {
              b.disabled = true;
              b.textContent = '同步中…';
              const ok = await notesSync();
              b.disabled = false;
              b.textContent = '同步筆記';
              if (ok) {
                draw();
                $('[data-nt=state]', d).textContent = '已同步';
              }
            }
          });
          draw();
        }
        function draftBox(p) {
          /* 已發布的草稿留作備份；若用「復原」撤銷發布，它會重新出現 */
          const posted = new Set((p.entries || []).map((e) => e.id)),
            list = draftsAll().filter((d) => d.page === p.id && !d.del && !posted.has(d.id));
          return list
            .map((d) => {
              const at = `data-dr="${esc(d.id)}"`,
                open = leOpen === d.id || leOpen === 'draft:' + d.id;
              if (!d.blocks) d.blocks = [];
              return `<article class="le le-draft ${open ? 'open' : ''}" data-dr="${esc(d.id)}"><div class="le-sum"><button type="button" class="le-fold" data-act="lefold" data-id="draft:${esc(d.id)}" aria-expanded="${open}"><b>${esc(d.title || '（未命名草稿）')}</b><small>草稿${d.s && d.s === d.t ? ' · 已同步' : ' · 未同步'}</small></button></div>${open ? `<div class="le-ed"><p class="hint">草稿只存在本機與私人同步，發布後才會進公開網站。</p><div class="le-meta-ed"><input type="date" ${at} data-f="date" value="${esc(d.date)}" aria-label="草稿日期"><select ${at} data-f="cat" aria-label="草稿分類"><option value="">未分類</option>${(p.cats || []).map((c) => `<option value="${esc(c.id)}" ${d.cat === c.id ? 'selected' : ''}>${esc(c.name || '未命名')}</option>`).join('')}</select><span class="hint le-wc">${wc(txtOf(d))}</span></div><input type="text" ${at} data-f="title" value="${esc(d.title)}" placeholder="文章標題" aria-label="草稿標題" style="width:100%">${textBox(`${at} data-f="body"`, d.body, '文章開頭（可再加文字框／圖片框）')}${blocksEdit(d, 'd', d.id)}<div class="stool"><button type="button" class="btn sm pri" data-act="drpub" ${at}>發布</button><button type="button" class="btn sm dg" data-act="drdel" ${at}>刪除草稿</button></div></div>` : ''}</article>`;
            })
            .join('');
        }
        ['input', 'change'].forEach((type) =>
          document.addEventListener(type, (e) => {
            const t = e.target;
            if (!EDIT || !t.dataset || t.dataset.dr === undefined) return;
            const list = draftsAll(),
              d = list.find((x) => x.id === t.dataset.dr);
            if (!d) return;
            d[t.dataset.f] = t.value;
            d.t = Date.now();
            const hint = t.closest('.le-draft').querySelector('.hint');
            if (hint) hint.textContent = '草稿（有修改尚未同步）';
            draftsSave(list);
          }),
        );
        /* 文章專屬連結：#/p/分頁/文章 */
        const deepId = () => (/^#\/p\/[\w-]+\/([\w-]+)/.exec(location.hash) || [])[1] || '';
        let deepDone = '',
          leOpen = '', /* 編輯時目前展開的文章 */
          lePrev = '', /* 就地訪客預覽中的文章 id */
          bulkMode = false, /* 專欄批次選取模式 */
          focusMode = false, /* 寫作焦點：隱藏側欄與次要控件 */
          dockMore = false, /* 底部「更多」展開 */
          secOpenKey = ''; /* 服務／分頁區塊：目前展開的區塊鍵（i:0 或 p:分頁索引:區塊索引） */
        addEventListener('hashchange', () => (deepDone = ''));
        function deepShow(p) {
          const id = deepId();
          if (EDIT || !id || deepDone === location.hash) return;
          if (!(p.entries || []).some((e) => e.id === id && !e.hidden)) return;
          deepDone = location.hash;
          setTimeout(() => {
            let el = document.getElementById('log-' + id);
            if (!el && LOGS[p.id]) {
              /* 被目前的分類或搜尋篩掉時，清除條件再找一次 */
              LOGS[p.id].cat = LOGS[p.id].q = '';
              logRefresh(p);
              el = document.getElementById('log-' + id);
            }
            /* 單篇檢視時停在頁面頂端，保留返回按鈕 */
            if (el && !document.querySelector('#logl .pn')) el.scrollIntoView({ block: 'start' });
          }, 80);
        }
        /* 字數：中日韓文字一字算一個，英文與數字一個詞算一個，不含標點與空白 */
        const countWords = (txt) =>
          (String(txt || '').match(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Bopomofo}]|(?:(?![\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}])[\p{L}\p{N}])+(?:['’.-][\p{L}\p{N}]+)*/gu) || []).length;
        const wc = (txt) => `<span class="wc">${countWords(txt)} 字</span>`;
        document.addEventListener('input', (e) => {
          const t = e.target,
            bk = t.matches && t.matches('textarea.tx'),
            ed = t.closest && t.closest('[data-ed="leb"]'),
            box = ((ed || bk) && t.closest('.le')) || (t.matches && t.matches('textarea[data-dr]') && t.closest('.le'));
          const out = box && box.querySelector('.wc');
          if (!out) return;
          /* 等內文寫回資料後，連同段落一起計算 */
          setTimeout(() => {
            const pg = box.dataset.pk !== undefined && S.site.pages[+box.dataset.pk],
              en = pg && (pg.entries || [])[+box.dataset.k];
            out.textContent = `${countWords(en ? plainTxt(txtOf(en)) : ed ? ed.innerText : t.value)} 字`;
          });
        });
        /* 首頁最新文章：所有專欄／日誌中最新的 3 篇公開文章 */
        /* ---------- 首頁：精選文章（手動挑選，或依 GoatCounter 瀏覽數） ---------- */
      const featData = () => S.site.featured || (S.site.featured = { mode: 'manual', ids: [] });
      const viewCounts = new Map();
      let viewsAsked = false;
      const publicPosts = () =>
        (S.site.pages || [])
          .filter((p) => p.kind === 'log')
          .flatMap((p) => (p.entries || []).filter((e) => !e.hidden && (e.title || plainTxt(txtOf(e)).trim() || (e.blocks || []).length)).map((e) => ({ p, e })));
      function featList() {
        const f = featData(),
          all = publicPosts();
        if (f.mode === 'views') {
          const top = all
            .filter(({ e }) => viewCounts.get(e.id) > 0)
            .sort((a, b) => viewCounts.get(b.e.id) - viewCounts.get(a.e.id) || (b.e.date || '').localeCompare(a.e.date || ''))
            .slice(0, 3);
          if (top.length) return top;
        }
        /* 手動清單；瀏覽數還讀不到時也用它當備案 */
        return f.ids.map((id) => all.find(({ e }) => e.id === id)).filter(Boolean);
      }
      const featCards = (list) =>
        list.map(({ p, e }) => `<a href="#/p/${esc(p.id)}/${esc(e.id)}"><small>${esc(fmtDay(e.date))}　${esc(p.title || '')}${catName(p, e.cat) ? `<span class="le-t">${esc(catName(p, e.cat))}</span>` : ''}</small><b>${esc(e.title || '（未命名）')}</b><span>${esc(plainTxt(e.body).slice(0, 80))}</span></a>`).join('');
      function loadViews() {
        const code = gcCode();
        if (viewsAsked || !code || featData().mode !== 'views') return;
        viewsAsked = true;
        Promise.all(
          publicPosts().map(({ p, e }) =>
            fetch(`https://${code}.goatcounter.com/counter/${encodeURIComponent(`/p/${p.id}/${e.id}`)}.json`)
              .then((r) => (r.ok ? r.json() : null))
              .then((d) => d && viewCounts.set(e.id, Number(String(d.count).replace(/\D/g, '')) || 0))
              .catch(() => {}),
          ),
        ).then(() => {
          const box = document.querySelector('.latest.feat'),
            list = featList();
          if (!box || !list.length) return;
          box.innerHTML = featCards(list);
          box.style.display = '';
          const h = document.getElementById('z-feat');
          if (h) h.style.display = '';
        });
      }
      function featView() {
        const f = featData();
        if (!EDIT) {
          const list = featList(),
            off = list.length ? '' : ' style="display:none"';
          if (f.mode === 'views') setTimeout(loadViews);
          else if (!list.length) return '';
          return `<h2 class="rvh" id="z-feat"${off}>精選文章</h2><div class="latest feat"${off}>${featCards(list)}</div>`;
        }
        const all = publicPosts(),
          name = (id) => (all.find(({ e }) => e.id === id) || { e: {} }).e.title || '（未命名或已隱藏的文章）';
        const rows = f.ids
          .map((id, m) => `<div class="row lkrow feat-row"><span class="gh" draggable="true" data-drag="feat" data-sec="0" data-k="${m}" title="拖曳調整順序">⠿</span><span>${esc(name(id))}</span><button type="button" class="btn sm dg" data-act="featdel" data-k="${m}" aria-label="移除">×</button></div>`)
          .join('');
        const opts = all
          .filter(({ e }) => !f.ids.includes(e.id))
          .map(({ e }) => `<option value="${esc(e.id)}">${esc(e.title || '（未命名）')}</option>`)
          .join('');
        const note =
          f.mode === 'views'
            ? `<p class="hint">自動顯示瀏覽數最高的 3 篇${gcCode() ? '；讀不到數據時改用下面的清單。' : '。目前沒有設定 GoatCounter，會使用下面的清單。'}</p>`
            : '';
        return `<h2 class="rvh" id="z-feat">精選文章</h2><div class="feat"><div class="row flow-ctl"><button type="button" class="btn sm" data-act="featmode">排序方式：${f.mode === 'views' ? '瀏覽數' : '自己挑選'}（點擊切換）</button></div>${note}${rows}<select data-feat-add aria-label="加入精選文章"><option value="">＋ 加入文章…</option>${opts}</select></div>`;
      }
      document.addEventListener('change', (e) => {
        if (!EDIT || !e.target.matches || !e.target.matches('[data-feat-add]') || !e.target.value) return;
        featData().ids.push(e.target.value);
        touch();
        R();
      });

      function latestPosts() {
          if (EDIT) return '';
          const list = (S.site.pages || [])
            .filter((p) => p.kind === 'log')
            .flatMap((p) => (p.entries || []).filter((e) => !e.hidden && (e.title || plainTxt(txtOf(e)).trim() || (e.blocks || []).length)).map((e) => ({ p, e })))
            .sort((a, b) => (b.e.date || '').localeCompare(a.e.date || ''))
            .slice(0, 3);
          if (!list.length) return '';
          return `<h2 class="rvh" id="z-latest">最新文章</h2><div class="latest">${list.map(({ p, e }) => `<a href="#/p/${esc(p.id)}/${esc(e.id)}"><small>${esc(fmtDay(e.date))}　${esc(p.title || '')}${catName(p, e.cat) ? `<span class="le-t">${esc(catName(p, e.cat))}</span>` : ''}</small><b>${esc(e.title || '（未命名）')}</b><span>${esc(plainTxt(e.body).slice(0, 80))}</span></a>`).join('')}</div>`;
        }
        /* 後台按鈕圖示化：[原本的文字]: [圖示, 保留的短字] */
        const BI_TRASH = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 6.5L20.5 6.5"/><path d="M6 6.5L6.4501 19.5517A1.5 1.5 0 0 0 7.9492 21L16.0508 21A1.5 1.5 0 0 0 17.5499 19.5517L18 6.5"/><path d="M9 6.5L9 4A1 1 0 0 1 10 3L14 3A1 1 0 0 1 15 4L15 6.5"/><path d="M10 10.5L10 17"/><path d="M14 10.5L14 17"/></svg>',
          BI_IMG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 4H4.5A1.5 1.5 0 0 0 3 5.5v13A1.5 1.5 0 0 0 4.5 20h15a1.5 1.5 0 0 0 1.5-1.5V11"/><path d="M7 20l7.86-8.84a.2.2 0 0 1 .29-.01L21 17"/><circle cx="7.5" cy="8.5" r="1.25" fill="currentColor" stroke="none"/><path d="M16 5h6M19 2v6"/></svg>',
          BI_PEN = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.8223 19.3182L4.9511 15.1793A0.7 0.7 0 0 1 5.1314 14.8686L16.005 3.995A0.7 0.7 0 0 1 16.995 3.995L20.005 7.005A0.7 0.7 0 0 1 20.005 7.995L9.1314 18.8686A0.7 0.7 0 0 1 8.8207 19.0489L4.6818 20.1777A0.7 0.7 0 0 1 3.8223 19.3182Z"/><path d="M13.825 6.175L17.825 10.175"/></svg>',
          BI_PAL = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3C17.5 3 21 6.8 21 11C21 14 19 15 16.5 14.5C14 14 13.5 16 15 17.5C16.5 19 15 21 12 21A9 9 0 0 1 12 3Z"/><circle cx="6.5" cy="12" r="1.125" fill="currentColor" stroke="none"/><circle cx="8" cy="7.5" r="1.125" fill="currentColor" stroke="none"/><circle cx="13" cy="6.5" r="1.125" fill="currentColor" stroke="none"/><circle cx="17.5" cy="10" r="1.125" fill="currentColor" stroke="none"/></svg>',
          BTN_ICONS = {
            底色: [BI_PAL], '看板底色／框線': [BI_PAL, '看板'], 編輯: [BI_PEN], 編輯分頁: [BI_PEN, '分頁'], 撰稿者名稱: [BI_PEN, '撰稿者'],
            刪除: [BI_TRASH], 刪除這篇: [BI_TRASH], 刪除草稿: [BI_TRASH], 刪除此分頁: [BI_TRASH], 刪除分頁: [BI_TRASH],
            刪除區塊: [BI_TRASH], 刪除這個服務: [BI_TRASH], 刪除此連結: [BI_TRASH], 刪除這個按鈕: [BI_TRASH],
            移除圖片: [BI_TRASH, '圖片'], 移除封面: [BI_TRASH, '封面'], 移除圖示: [BI_TRASH, '圖示'], 移除標誌: [BI_TRASH, '標誌'],
            '＋ 圖片（可多選）': [BI_IMG], 上傳圖片: [BI_IMG], '＋ 圖片路徑': [BI_IMG, '路徑'], 封面圖片: [BI_IMG, '封面'],
            更換橫幅圖片: [BI_IMG, '橫幅'], 上傳標誌圖片: [BI_IMG, '標誌'], 或上傳圖示圖片: [BI_IMG, '圖示'],
          };
        const GI = {
          down: '<svg class="gi-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5.5L15.3586 11.8586A0.2 0.2 0 0 1 15.3586 12.1414L9 18.5" transform="rotate(90 12 12)"/></svg>',
          left: '<svg class="gi-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5.5L15.3586 11.8586A0.2 0.2 0 0 1 15.3586 12.1414L9 18.5" transform="rotate(180 12 12)"/></svg>',
          right: '<svg class="gi-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5.5L15.3586 11.8586A0.2 0.2 0 0 1 15.3586 12.1414L9 18.5"/></svg>',
          up: '<svg class="gi-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5.5L15.3586 11.8586A0.2 0.2 0 0 1 15.3586 12.1414L9 18.5" transform="rotate(-90 12 12)"/></svg>',
          set: '<svg class="gi-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.3217 5.6993L10.3424 3.6592A0.5 0.5 0 0 1 10.7895 3.3829L13.2105 3.3829A0.5 0.5 0 0 1 13.6576 3.6592L14.6783 5.6993A0.5 0.5 0 0 0 14.8755 5.9086L15.8376 6.4641A0.5 0.5 0 0 0 16.1174 6.5302L18.3945 6.394A0.5 0.5 0 0 1 18.8574 6.6432L20.0678 8.7398A0.5 0.5 0 0 1 20.0522 9.2652L18.7957 11.1691A0.5 0.5 0 0 0 18.713 11.4445L18.713 12.5555A0.5 0.5 0 0 0 18.7957 12.8309L20.0522 14.7348A0.5 0.5 0 0 1 20.0678 15.2602L18.8574 17.3568A0.5 0.5 0 0 1 18.3945 17.606L16.1174 17.4698A0.5 0.5 0 0 0 15.8376 17.5359L14.8755 18.0914A0.5 0.5 0 0 0 14.6783 18.3007L13.6576 20.3408A0.5 0.5 0 0 1 13.2105 20.6171L10.7895 20.6171A0.5 0.5 0 0 1 10.3424 20.3408L9.3217 18.3007A0.5 0.5 0 0 0 9.1245 18.0914L8.1624 17.5359A0.5 0.5 0 0 0 7.8826 17.4698L5.6055 17.606A0.5 0.5 0 0 1 5.1426 17.3568L3.9322 15.2602A0.5 0.5 0 0 1 3.9478 14.7348L5.2043 12.8309A0.5 0.5 0 0 0 5.287 12.5555L5.287 11.4445A0.5 0.5 0 0 0 5.2043 11.1691L3.9478 9.2652A0.5 0.5 0 0 1 3.9322 8.7398L5.1426 6.6432A0.5 0.5 0 0 1 5.6055 6.394L7.8826 6.5302A0.5 0.5 0 0 0 8.1624 6.4641L9.1245 5.9086A0.5 0.5 0 0 0 9.3217 5.6993Z"/><circle cx="12" cy="12" r="2.75"/></svg>',
          yt: '<svg class="gi-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" fill="currentColor" stroke="none" transform="translate(1 1) scale(0.91666667)"/></svg>',
        };
        const LINK_ICO = '<svg class="gi-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13.5 6.5L15 5C16.5188 3.4812 18.9812 3.4812 20.5 5C22.0188 6.5188 22.0188 8.9812 20.5 10.5L17.5 13.5C15.9812 15.0188 13.5188 15.0188 12 13.5"/><path d="M13.5 6.5L15 5C16.5188 3.4812 18.9812 3.4812 20.5 5C22.0188 6.5188 22.0188 8.9812 20.5 10.5L17.5 13.5C15.9812 15.0188 13.5188 15.0188 12 13.5" transform="rotate(180 12 12)"/></svg>';
        function linkIcons() {
          document.querySelectorAll('button[data-act="gladd"], button[data-act="fladd"], button[data-act="aladd"], button[data-act="pladd"], button[data-act="ladd"], button').forEach((b) => {
            if (b.dataset.linkIco) return;
            const act = b.dataset.act || '',
              text = b.textContent.trim();
            if (!/^(gladd|fladd|aladd|pladd|ladd)$/.test(act) && !/^＋\s*(新增)?連結$/.test(text)) return;
            b.dataset.linkIco = '1';
            b.classList.add('ib');
            b.setAttribute('aria-label', '新增連結');
            b.removeAttribute('title');
            if (!b.closest('#z-games')) b.dataset.tip = '新增連結';
            b.innerHTML = LINK_ICO;
          });
        }
        const GLYPH = { '‹': 'left', '←': 'left', '◀': 'left', '›': 'right', '→': 'right', '▶': 'right', '▴': 'up', '▲': 'up', '↑': 'up', '▾': 'down', '▼': 'down', '↓': 'down', '⚙': 'set' };
        const GLYPH_RE = /[‹←◀›→▶▴▲↑▾▼↓⚙]/;
        function unifyIcons() {
          document.querySelectorAll('button, a.back, a.mb-back, .bd-hint, a .ar').forEach((el) => {
            if (el.closest('[contenteditable="true"]')) return;
            if (el.matches('button') && /^＋\s*(新增)?影片$/.test(el.textContent.trim())) {
              el.dataset.tip = '加入 YouTube 影片';
              el.setAttribute('aria-label', el.dataset.tip);
              el.classList.add('ib');
              el.innerHTML = GI.yt;
              return;
            }
            const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT),
              hits = [];
            while (walker.nextNode()) if (GLYPH_RE.test(walker.currentNode.nodeValue)) hits.push(walker.currentNode);
            hits.forEach((node) => {
              const box = document.createElement('span');
              box.className = 'gi-t';
              node.nodeValue.split(/([‹←◀›→▶▴▲↑▾▼↓⚙])/).forEach((part) => {
                if (!part) return;
                if (GLYPH[part]) box.insertAdjacentHTML('beforeend', GI[GLYPH[part]]);
                else box.append(part);
              });
              if (!el.textContent.replace(GLYPH_RE, '').trim()) el.setAttribute('aria-label', el.getAttribute('aria-label') || el.title || { left: '往左', right: '往右', up: '往上', down: '往下', set: '設定' }[GLYPH[el.textContent.trim()]] || '');
              node.replaceWith(box);
            });
          });
          /* 只有圖示的按鈕：原生 title 改成滑過即時顯示的文字提示 */
          document.querySelectorAll('#z-games .fi[title]').forEach((el) => {
            el.setAttribute('aria-label', el.title);
            el.removeAttribute('title');
          });
          document.querySelectorAll('#app button[title], #app a.fi[title]').forEach((el) => {
            if (!el.matches('.ib, .fi, .le-ic, .lg-btn') && el.textContent.trim().length > 1) return;
            el.dataset.tip = el.title;
            if (!el.getAttribute('aria-label')) el.setAttribute('aria-label', el.title);
            el.removeAttribute('title');
          });
        }
        const tipBox = document.createElement('div');
        tipBox.id = 'tip';
        tipBox.setAttribute('aria-hidden', 'true');
        const tipShow = (e) => {
          const el = e.target.closest && e.target.closest('[data-tip]');
          if (!el) return (tipBox.hidden = true);
          if (!tipBox.isConnected) document.body.appendChild(tipBox);
          tipBox.textContent = el.dataset.tip;
          tipBox.hidden = false;
          const r = el.getBoundingClientRect(),
            w = tipBox.offsetWidth;
          tipBox.style.left = Math.max(4, Math.min(innerWidth - w - 4, r.left + r.width / 2 - w / 2)) + 'px';
          tipBox.style.top = (r.top > 40 ? r.top - tipBox.offsetHeight - 6 : r.bottom + 6) + 'px';
        };
        document.addEventListener('mouseover', tipShow);
        document.addEventListener('focusin', tipShow);
        document.addEventListener('click', () => (tipBox.hidden = true));
        addEventListener('scroll', () => (tipBox.hidden = true), true);
        /* 渲染時直接產出圖示按鈕 HTML（避免事後整頁掃描替換） */
        function btnLabel(text) {
          const hit = Object.prototype.hasOwnProperty.call(BTN_ICONS, text) && BTN_ICONS[text];
          if (!hit) return esc(text);
          return hit[0] + (hit[1] ? `<span>${hit[1]}</span>` : '');
        }
        function btnAttrs(text, extra) {
          const hit = Object.prototype.hasOwnProperty.call(BTN_ICONS, text) && BTN_ICONS[text];
          if (!hit) return extra || '';
          return ` class="ib"${extra || ''} data-tip="${esc(text)}" aria-label="${esc(text)}"`;
        }
        function iconizeButtons(root) {
          const scope = root && root.querySelectorAll ? root : document;
          scope.querySelectorAll('button.btn:not([value]):not(.ib)').forEach((b) => {
            const text = b.textContent.trim(),
              hit = Object.prototype.hasOwnProperty.call(BTN_ICONS, text) && BTN_ICONS[text];
            if (!hit) return;
            b.classList.add('ib');
            b.dataset.tip = b.title || text;
            b.removeAttribute('title');
            b.setAttribute('aria-label', text);
            b.innerHTML = hit[0] + (hit[1] ? `<span>${hit[1]}</span>` : '');
          });
        }
        let iconPaintT = 0;
        function paintChrome(root) {
          clearTimeout(iconPaintT);
          iconPaintT = setTimeout(() => {
            iconizeButtons(root);
            unifyIcons();
            linkIcons();
            paintLikes();
            paintTop();
          }, 16);
        }
        /* 僅在 #app 與 dock 變動時補圖示（對話框動態按鈕仍靠此） */
        new MutationObserver((muts) => {
          let need = false;
          for (const m of muts) {
            if (m.addedNodes && m.addedNodes.length) {
              need = true;
              break;
            }
          }
          if (need) paintChrome();
        }).observe(document.documentElement, { childList: true, subtree: true });
        /* 檢視模式：full＝原本的文章；list＝縮圖清單。訪客的選擇存在自己的瀏覽器 */
        let logViewPref = 'list';
        try {
          logViewPref = localStorage.getItem('sv-logview') || 'list';
        } catch (e) {}
        let edViewPref = 'full';
      try {
        edViewPref = localStorage.getItem('sv-logview-ed') || 'full';
      } catch (e) {}
      const logView = () => {
          /* 編輯與訪客各記各的檢視方式 */
          if (EDIT) return edViewPref;
          return deepId() ? 'full' : logViewPref;
        };
        const authorName = () => S.site.author || S.site.brand || '撰稿者';
        /* 文章底部的連結：越新的排越左邊，分享固定在最右 */
        function artLinks(e, at, k) {
          const list = (e.links || []).map((l, n) => ({ l, n })).reverse();
          return list
            .map(({ l, n }) => {
              const lab = esc(l.label || '連結'),
                inner = l.icon ? ic(l.icon) : lab,
                cls = 'le-ic' + (l.icon ? '' : ' tx');
              if (EDIT) return `<button type="button" class="${cls}" data-act="alink" data-pk="${at}" data-k="${k}" data-l="${n}" title="編輯連結" aria-label="編輯連結 ${lab}">${inner}</button>`;
              if (!l.href) return '';
              return isMailLink(l)
                ? `<button type="button" class="${cls}" data-act="copymail" data-mail="${esc(getMailAddr(l))}" title="複製 E-mail" aria-label="複製 E-mail">${inner}</button>`
                : `<a class="${cls}" href="${esc(l.href)}" target="_blank" rel="noopener" title="${lab}" aria-label="${lab}">${inner}</a>`;
            })
            .join('');
        }
        const artFoot = (e, at, k, share) =>
          `${!EDIT && (e.atags || []).length ? `<div class="atags">${atagChips(e)}</div>` : ''}<div class="le-f">${EDIT ? `<span class="le-d">文 / <b>${esc(authorName())}</b></span><span class="le-d">${esc(fmtDay(e.date))}</span>` : ''}<span class="le-acts">${EDIT ? `<button type="button" class="le-ic tx" data-act="aladd" data-pk="${at}" data-k="${k}">＋ 連結</button>` : ''}${artLinks(e, at, k)}${likeBtn(e.id)}${share || ''}</span></div>`;
        function listItem(p, e, at, k, checked) {
          const u = thumbOf(e),
            cn = catName(p, e.cat),
            title = esc(e.title || '（未命名）'),
            img = u ? `<img src="${esc(IMGCACHE[u] || u)}" alt="" loading="lazy">` : '',
            text = (t) => `<span class="lv-tx">${cn ? `<span class="lv-cat">${esc(cn)}</span>` : ''}${t}<span class="atags">${atagChips(e)}</span><small>${esc(fmtDay(e.date))}${gcCode() ? `<span class="lv-lk">${HEART}<span data-likes="${esc(e.id)}"></span></span>` : ''}</small></span>`;
          if (!EDIT) return `<a class="lv-i" href="#/p/${esc(p.id)}/${esc(e.id)}"><span class="lv-th">${img}</span>${text(`<b>${title}</b>`)}</a>`;
          const th = u
            ? `<button type="button" class="lv-th" data-act="thpick" data-pk="${at}" data-k="${k}" aria-label="選擇縮圖" title="選擇縮圖">${img}</button>`
            : `<button type="button" class="lv-th add" data-act="lethumb" data-pk="${at}" data-k="${k}" aria-label="上傳圖片" title="上傳圖片">＋</button>`;
          return `<div class="lv-i ${e.hidden ? 'dim' : ''}"><input type="checkbox" data-bsel="${esc(e.id)}" data-id="${esc(p.id)}" ${checked ? 'checked' : ''} aria-label="選取 ${title}">${th}${text(`<button type="button" class="lv-open" data-act="leopen" data-pk="${at}" data-k="${k}">${title}</button>`)}</div>`;
        }
        /* ---------- 文章段落：文字與圖片可穿插、排序 ---------- */
        const txtOf = (e) => [e.body || '', ...(e.blocks || []).filter((b) => b.t === 'text').map((b) => b.text)].join('\n');
        const blocksView = (e) =>
          (e.blocks || [])
            .map((b) =>
              b.t === 'hr'
                ? '<hr class="thr">'
                : b.t === 'media'
                  ? mediaView(b, e.title)
                  : b.t === 'img'
                    ? mediaView({ imgs: [b.src], cap: b.cap }, e.title)
                    : (b.text || '').trim()
                      ? rich(b.text)
                      : '',
            )
            .join('');
        /* 站內與分享頁共用的文章正文（開頭 + 舊圖 + blocks） */
        const entryBodyHtml = (e) => `${rich(e.body || '')}${mediaView(e, e.title || '')}${blocksView(e)}`;
        /* 分享頁：路徑改相對、結構與站內一致 */
        function entryBodyShare(e, q, rel, usable) {
          const img = (u, alt) => (usable(u) ? `<img src="${q(rel(u))}" alt="${q(alt || e.title || '')}" loading="lazy">` : ''),
            vidLinks = (list) =>
              (list || [])
                .filter((v) => typeof v === 'string' && /^https?:/.test(v))
                .map((v) => `<p><a href="${q(v)}" rel="noopener">觀看影片</a></p>`)
                .join(''),
            mediaShare = (o, alt) => {
              const imgs = o.imgs || [],
                cap = (o.cap || '').trim(),
                capHtml = cap ? `<figcaption class="img-cap">${q(cap)}</figcaption>` : '';
              return (
                vidLinks(o.vids) +
                (imgs.length
                  ? `<figure class="media-fig">${imgs.map((u, m) => img(u, alt || cap)).join('\n')}${capHtml}</figure>`
                  : '')
              );
            },
            blocks = (e.blocks || [])
              .map((x) =>
                x.t === 'hr'
                  ? '<hr class="thr">'
                  : x.t === 'img'
                    ? mediaShare({ imgs: [x.src], cap: x.cap }, e.title)
                    : x.t === 'media'
                      ? mediaShare(x, e.title)
                      : rich(x.text),
              )
              .join('\n');
          return `${rich(e.body || '')}${mediaShare(e, e.title)}${blocks}`;
        }
        /* 舊文章轉換：原本的圖片、影片放進第一個圖片框，順序和原本顯示的一樣 */
        function toBoxes(e) {
          const loose = (e.imgs || []).length || (e.vids || []).length;
          if (!loose && !(e.blocks || []).some((b) => b.t === 'img')) return;
          const old = (e.blocks || []).map((b) => (b.t === 'img' ? { t: 'media', imgs: [b.src], vids: [] } : b));
          e.blocks = loose ? [{ t: 'media', imgs: e.imgs || [], vids: e.vids || [] }, ...old] : old;
          e.imgs = [];
          e.vids = [];
        }
        const firstBox = (e) => {
          toBoxes(e);
          let box = (e.blocks = e.blocks || []).find((b) => b.t === 'media');
          if (!box) e.blocks.unshift((box = { t: 'media', imgs: [], vids: [] }));
          return box;
        };
        const secColor = (x) => (x.color === 'cta' ? 'var(--cta-text)' : esc(x.color));
        const colorCtl = (x, key) =>
          `<span class="sc-ctl"><span class="hint">文字顏色</span><input type="color" data-sccolor="${key}" value="${esc(x.color && x.color !== 'cta' ? x.color : '#232C33')}" aria-label="區塊文字顏色"><button type="button" class="btn sm sc-cta" data-act="sccta" data-key="${key}" aria-pressed="${x.color === 'cta'}">對比色</button><button type="button" class="btn sm" data-act="scdef" data-key="${key}">預設</button></span>`;
        document.addEventListener('change', (ev) => {
          const t = ev.target;
          if (!EDIT || !t.dataset || !t.dataset.sccolor) return;
          secAt(t.dataset.sccolor).color = t.value;
          touch();
          R();
        });
        const titleIcon = (p, at) =>
          EDIT
            ? `<button type="button" class="h1-ic ${p.icon ? '' : 'none'}" data-act="icon" data-t="page" data-k="${at}" title="更換標題圖示" aria-label="更換標題圖示">${p.icon ? ic(p.icon) : '＋'}</button>`
            : ic(p.icon);
        function blocksEdit(e, at, k) {
          /* at === 'd' 時 k 為草稿 id，其餘為分頁索引 + 文章索引 */
          const isDr = at === 'd',
            isSec = at === 's',
            at2 = isSec ? `data-sect="${esc(k)}"` : isDr ? `data-dr="${esc(k)}"` : `data-pk="${at}" data-k="${k}"`,
            mown = isSec ? `x${k}` : isDr ? `bd${k}` : `b${at}.${k}`,
            lab = (b) => (b.t === 'media' ? '圖片框' : b.t === 'hr' ? '分隔線' : '文字框'),
            ph = '輸入段落文字…',
            rows = (e.blocks || [])
              .map((b, n) => {
                let body = '';
                if (b.t === 'media') {
                  body =
                    mediaEdit(b, mown, n, e.title || '') +
                    `<input type="text" data-cap="${n}" ${at2} value="${esc(b.cap || '')}" placeholder="圖片說明" aria-label="圖片說明" class="bk-cap">`;
                } else if (b.t === 'hr') {
                  body = '<hr class="thr" aria-hidden="true">';
                } else {
                  body =
                    textBox(`data-bk="${n}" ${at2}`, b.text, ph);
                }
                return `<div class="bk" data-n="${n}" ${at2} ${b.t === 'media' ? `data-mown="${mown}" data-mk="${n}"` : ''}><div class="bk-bar"><span class="bk-grab" draggable="true" title="拖曳排序">⠿</span><small>${lab(b)}</small><button type="button" class="btn sm" data-act="bkup" ${at2} data-n="${n}" aria-label="往上移" ${n ? '' : 'disabled'}>▲</button><button type="button" class="btn sm" data-act="bkdown" ${at2} data-n="${n}" aria-label="往下移" ${n < (e.blocks || []).length - 1 ? '' : 'disabled'}>▼</button><button type="button" class="btn sm dg" data-act="bkdel" ${at2} data-n="${n}">刪除</button></div>${body}</div>`;
              })
              .join('');
          return `<div class="bks">${rows}<div class="row" style="flex-wrap:wrap;gap:6px"><button type="button" class="btn sm" data-act="bktext" ${at2}>＋ 文字框</button><button type="button" class="btn sm" data-act="bkimg" ${at2}>＋ 圖片框</button><button type="button" class="btn sm" data-act="bkhr" ${at2}>＋ 分隔線</button></div></div>`;
        }
        let DRAFT_CTX = null; /* entryAt 若指向草稿，afterEntryEdit 用來存回同一份列表 */
        /* 區塊代號：p.分頁.區塊、i.區塊（目前服務）、n.布告欄分頁 */
        const secAt = (key) => {
          const [t, a, b] = String(key).split('.');
          if (t === 'p') return S.site.pages[+a] && S.site.pages[+a].sections[+b];
          if (t === 'i') return I() && I().sections[+a];
          return S.site.noticeSecs[+a];
        };
        const entryAt = (el) => {
          if (!el || !el.dataset) return null;
          DRAFT_CTX = null;
          if (el.dataset.sect) return secAt(el.dataset.sect) || null;
          if (el.dataset.dr) {
            const list = draftsAll(),
              d = list.find((x) => x.id === el.dataset.dr);
            if (d) DRAFT_CTX = { list, d };
            return d || null;
          }
          const pg = S.site.pages[+el.dataset.pk];
          return pg && pg.entries[+el.dataset.k];
        };
        function afterEntryEdit(pg, opts) {
          const rerender = !opts || opts.rerender !== false;
          if (DRAFT_CTX) {
            DRAFT_CTX.d.t = Date.now();
            draftsSave(DRAFT_CTX.list);
            if (rerender) softLog(pg || pageOf(DRAFT_CTX.d.page));
            else dock();
            return;
          }
          if (rerender) {
            touch();
            softLog(pg);
          } else {
            /* 打字中只寫入本機、不重畫 DOM，保留 Ctrl+Z */
            DIRTY = true;
            LAST_TOUCH = Date.now();
            try {
              const j = JSON.stringify(S);
              localStorage.setItem('sv-state', j);
              localStorage.setItem('sv-dirty', '1');
              DSIZE = j.length;
            } catch (e) {}
            dock();
          }
        }
        /* 第 n 個框和它上面都是文字時接成一框，順序不變 */
        function mergeText(en, n) {
          const cur = (en.blocks || [])[n],
            prev = n > 0 ? en.blocks[n - 1] : null;
          if (!cur || cur.t !== 'text' || (prev && prev.t !== 'text')) return false;
          const text = [prev ? prev.text : en.body, cur.text]
            .map((t) => String(t || '').replace(/^\n+|\s+$/g, ''))
            .filter(Boolean)
            .join('\n\n');
          if (prev) prev.text = text;
          else en.body = text;
          en.blocks.splice(n, 1);
          return true;
        }
        function blockShift(en, from, to) {
          if (!en || from === to || to < 0 || to >= en.blocks.length) return;
          en.blocks.splice(to, 0, ...en.blocks.splice(from, 1));
          afterEntryEdit();
        }
        document.addEventListener('input', (ev) => {
          const t = ev.target;
          if (!EDIT || !t.matches) return;
          if (t.matches('textarea[data-bk]')) {
            const en = entryAt(t);
            if (!en) return;
            en.blocks[+t.dataset.bk].text = t.value;
            afterEntryEdit(null, { rerender: false });
            return;
          }
          if (t.matches('input[data-cap]')) {
            const en = entryAt(t);
            if (!en || !en.blocks) return;
            const b = en.blocks[+t.dataset.cap];
            if (!b) return;
            b.cap = t.value;
            afterEntryEdit(null, { rerender: false });
          }
        });
        document.addEventListener('focusout', (ev) => {
          const t = ev.target;
          if (!EDIT || !t.matches) return;
          if (t.matches('textarea[data-bk], input[data-cap]')) {
            /* 離開欄位時再推一次歷史並刷新，方便工具列狀態正確 */
            entryAt(t);
            if (DRAFT_CTX) afterEntryEdit(null, { rerender: true });
            else if (DIRTY) {
              try {
                hpush(JSON.stringify(S));
              } catch (e) {}
            }
          }
        });
        /* 段落拖曳：用自己的資料類型，避免和圖片上傳的拖放混在一起 */
        let bkFrom = null;
        document.addEventListener('dragstart', (ev) => {
          const g = ev.target.closest && ev.target.closest('.bk-grab');
          if (!g) return;
          bkFrom = g.closest('.bk');
          ev.dataTransfer.setData('text/x-block', '1');
          ev.dataTransfer.effectAllowed = 'move';
          ev.dataTransfer.setDragImage(bkFrom, 10, 10);
        });
        const bkTarget = (ev) => {
          const to = bkFrom && ev.target.closest && ev.target.closest('.bk');
          if (!to || !bkFrom) return null;
          if (bkFrom.dataset.dr || to.dataset.dr)
            return to.dataset.dr && to.dataset.dr === bkFrom.dataset.dr ? to : null;
          return to.dataset.sect === bkFrom.dataset.sect && to.dataset.pk === bkFrom.dataset.pk && to.dataset.k === bkFrom.dataset.k ? to : null;
        };
        ['dragover', 'drop'].forEach((type) =>
          document.addEventListener(
            type,
            (ev) => {
              if (!bkFrom) return;
              ev.preventDefault();
              ev.stopPropagation();
              const to = bkTarget(ev);
              if (type === 'drop' && to) {
                const from = bkFrom;
                bkFrom = null;
                blockShift(entryAt(from), +from.dataset.n, +to.dataset.n);
              }
            },
            true,
          ),
        );
        document.addEventListener('dragend', () => (bkFrom = null));
        /* 縮圖：可從文章內任一張圖挑選；沒選或該圖已移除時用第一張 */
        const boxImgs = (e) => (e.blocks || []).flatMap((b) => (b.t === 'img' ? [b.src] : b.t === 'media' ? b.imgs || [] : []));
        const articleImgs = (e) => [...new Set([...(e.imgs || []), ...boxImgs(e)])];
        const thumbOf = (e) => {
          const all = articleImgs(e);
          return all.includes(e.thumb) ? e.thumb : all[0];
        };
        function thumbDlg(en) {
          const cur = thumbOf(en),
            d = modal(
              '選擇縮圖',
              `<p class="hint">用於文章清單和分享預覽。</p><div class="thpick">${articleImgs(en)
                .map((u, n) => `<button type="button" data-th="${n}" class="${u === cur ? 'on' : ''}" aria-pressed="${u === cur}" aria-label="第 ${n + 1} 張"><img src="${esc(IMGCACHE[u] || u)}" alt=""></button>`)
                .join('')}</div>`,
            );
          d.addEventListener('click', (ev) => {
            const b = ev.target.closest('button[data-th]');
            if (!b) return;
            en.thumb = articleImgs(en)[+b.dataset.th];
            touch();
            d.close();
            R();
            toast('已設定縮圖，上傳變更後生效');
          });
        }
        /* ---------- 文字框的行工具列：項目符號／引用／標註 ---------- */
        (() => {
          const bar = document.createElement('div');
          bar.id = 'linebar';
          bar.hidden = true;
          const ico = (d) => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" aria-hidden="true">${d}</svg>`;
          bar.innerHTML = [
            ['- ', '項目符號', '<path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01"/>'],
            ['> ', '引用', '<path d="M5 4v16M10 8h10M10 12h10M10 16h7"/>'],
            ['! ', '標註框線', '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 12h10"/>'],
          ]
            .concat([
            ['split', '從游標處拆成兩個框（中間加圖片框）', '<path d="M4 4v3h16V4M4 20v-3h16v3M3 12h4M10 12h4M17 12h4"/>'],
        ['merge', '併入上一個文字框', '<path d="M4 4h16M4 20h16M12 8v8M8 12l4-4 4 4"/>'],
        ['link', '超連結', '<path d="M10 14a4 4 0 0 0 6 .5l3-3a4 4 0 0 0-5.700-5.700l-1.500 1.500M14 10a4 4 0 0 0-6-.5l-3 3a4 4 0 0 0 5.700 5.700l1.500-1.500"/>'],
        ['**', '字體變粗', '<path d="M7 5h6a3.5 3.5 0 0 1 0 7H7zM7 12h7a3.5 3.5 0 0 1 0 7H7z"/>'],
            ['## ', '大標題', '<path d="M4 4v16M14 4v16M4 12h10M19 11v9"/>'],
              ['### ', '小標題', '<path d="M5 8v10M12 8v10M5 13h7M17 14h4M17 18h4"/>'],
          ])
          .map(([m, label, d]) => `<button type="button" data-mark="${m}" aria-label="${label}" data-tip="${label}">${ico(d)}</button>`)
          .join('');
        /* 目前反白範圍（以純文字的字元位置表示） */
        const selRange = (el) => [el.selectionStart, el.selectionEnd];
    /* 反白文字後加連結；游標在既有連結上則修改，網址清空就移除連結 */
    function canSplit(el) {
      return el.dataset.bk !== undefined || el.dataset.sect !== undefined || el.dataset.ed === 'leb' || el.dataset.f === 'body';
    }
    /* 前半留在原框，後面插入空圖片框和放後半段的新文字框 */
    function splitBox(el) {
      const full = el.value,
        pos = el.selectionStart,
        start = full.lastIndexOf('\n', pos - 1) + 1,
        head = full.slice(start, pos),
        [, q = '', li = '', h = ''] = LINE_RE.exec(full.slice(start).split('\n')[0]),
        prefix = q + li + h,
        midLine = head.length > prefix.length && pos < full.length && full[pos] !== '\n';
      /* 游標在行首符號裡時，整行移到後半段 */
      const at = head.length <= prefix.length ? start : pos;
      const before = full.slice(0, at).replace(/\s+$/, ''),
        rest = full.slice(at).replace(/^\n+/, '');
      if (!before.trim() || !rest.trim()) return toast('請把游標點在要拆開的位置（前後都要有文字）');
      const inLink = [...full.matchAll(LINK_RE)].some((m) => at > m.index && at < m.index + m[0].length);
      if (inLink || (midLine && (head.split('**').length - 1) % 2)) return toast('這裡在連結或粗體中間，請把游標移到它外面');
      const en = entryAt(el);
      if (!en) return;
      const n = el.dataset.bk !== undefined ? +el.dataset.bk : -1,
        after = midLine ? prefix + rest : rest;
      en.blocks = en.blocks || [];
      if (n < 0) en.body = before;
      else en.blocks[n].text = before;
      en.blocks.splice(n + 1, 0, { t: 'media', imgs: [], vids: [], cap: '' }, { t: 'text', text: after });
      el.blur();
      bar.hidden = true;
      afterEntryEdit();
      toast('已拆成兩個文字框，中間加了圖片框');
    }
    /* 上面緊鄰的是文字框時才能合併（最上面那格也算） */
    function canMerge(el) {
      return el.dataset.bk !== undefined;
    }
    /* 中間只隔著空的圖片框時，順手拿掉再合併 */
    function mergeUp(el) {
      const en = entryAt(el);
      if (!en) return;
      let n = +el.dataset.bk,
        j = n - 1;
      const empty = (b) => b.t === 'media' && !(b.imgs || []).length && !(b.vids || []).length && !b.cap;
      while (j >= 0 && empty(en.blocks[j])) j--;
      if (j >= 0 && en.blocks[j].t !== 'text') return toast('中間還有內容，請先刪掉圖片框或分隔線');
      en.blocks.splice(j + 1, n - j - 1);
      if (!mergeText(en, j + 1)) return;
      el.blur();
      bar.hidden = true;
      afterEntryEdit();
      toast('已併入上一個文字框');
    }
    function addLink(el) {
      const full = el.value;
      let [from, to] = selRange(el);
      const old = [...full.matchAll(LINK_RE)].find((m) => from >= m.index && to <= m.index + m[0].length);
      let label = full.slice(from, to);
      if (old) {
        from = old.index;
        to = from + old[0].length;
        label = old[1];
      } else if (!label.trim() || /[\[\]\n]/.test(label)) return toast('請先反白同一行裡要加連結的文字');
      let url = prompt(old ? '修改網址（清空可移除連結）' : '貼上連結網址', old ? old[2] : 'https://');
      if (url === null) return;
      url = url.trim().replace(/\s/g, '%20');
      if (url === 'https://') url = '';
      if (!url && !old) return;
      if (url && !/^(https?:\/\/|mailto:|#)/i.test(url)) url = (url.includes('@') && !url.includes('/') ? 'mailto:' : 'https://') + url;
      url = url.replace(/^(https?|mailto):/i, (m) => m.toLowerCase());
      const next = url ? `[${label}](${url})` : label;
      el.focus();
      el.setRangeText(next, from, to, 'end');
      el.dispatchEvent(new Event('input', { bubbles: true }));
    }
    let box = null,
            line = 0;
          const isBox = (el) =>
            EDIT &&
            el &&
            el.matches &&
            el.matches('textarea.tx');
          const textOf = (el) => el.value;
          /* 工具列固定在文字框上方（欄位內），不再用懸浮面板 */
          function place(el, n) {
      box = el;
      line = n;
      if (bar.parentNode !== document.body) document.body.appendChild(bar);
      const cut = bar.querySelector('[data-mark="split"]');
      if (cut) cut.hidden = !canSplit(el);
      const join = bar.querySelector('[data-mark="merge"]');
      if (join) join.hidden = !canMerge(el);
      bar.hidden = false;
      const r = el.getBoundingClientRect(),
        h = bar.offsetHeight,
        view = window.visualViewport,
        vTop = view ? view.offsetTop : 0;
      /* 找出固定在畫面最上方的其他列，工具列排在它下面 */
      let top = vTop + 6;
      for (const hit of document.elementsFromPoint(Math.max(0, r.left + 20), vTop + 2)) {
        let p = hit;
        while (p && p !== document.body && !/fixed|sticky/.test(getComputedStyle(p).position)) p = p.parentElement;
        if (p && p !== document.body && p !== bar && !p.contains(el)) {
          const b = p.getBoundingClientRect();
          if (b.height < innerHeight / 3) top = Math.max(top, b.bottom + 6);
        }
      }
      /* 看得到文字框開頭時貼在框的上緣；往下捲就停在畫面上方 */
      const y = Math.max(top, r.top - h - 6);
      bar.style.top = y + 'px';
      bar.style.left = Math.max(8, Math.min(r.left, innerWidth - bar.offsetWidth - 8)) + 'px';
      /* 整個文字框捲出畫面時收起來 */
      bar.style.visibility = r.bottom < y + h || r.top > innerHeight ? 'hidden' : '';
    }
    const caretLine = (el) => el.value.slice(0, el.selectionStart).split('\n').length - 1;
    const follow = () => {
            const el = document.activeElement;
            if (isBox(el)) place(el, caretLine(el));
            else bar.hidden = true;
          };
          ['keyup', 'click', 'focusin', 'input'].forEach((type) =>
            document.addEventListener(type, (e) => {
              if (!bar.contains(e.target)) setTimeout(follow, 30);
            }),
          );
          document.addEventListener('focusout', () => setTimeout(() => !isBox(document.activeElement) && (bar.hidden = true), 50));
          addEventListener('scroll', follow, true);
          addEventListener('resize', follow);
          bar.addEventListener('mousedown', (e) => e.preventDefault()); /* 不讓文字框失去焦點 */
          bar.addEventListener('click', (e) => {
            const b = e.target.closest('button[data-mark]');
            if (!b || !box || !box.isConnected) return;
            if (b.dataset.mark === 'link') return addLink(box);
      if (b.dataset.mark === 'split') return splitBox(box);
      if (b.dataset.mark === 'merge') return mergeUp(box);
      const rows = box.value.split('\n'),
        old = rows[line] || '',
        mark = b.dataset.mark;
      let [, q = '', li = '', head = '', bare] = LINE_RE.exec(old);
      let text, pos;
      const full = box.value,
        lineAt = rows.slice(0, line).join('\n').length + (line ? 1 : 0);
      let [from, to] = selRange(box);
      /* 反白到行首符號時，只加粗文字本身 */
      if (from >= lineAt && from < lineAt + q.length + li.length + head.length) from = lineAt + q.length + li.length + head.length;
      const picked = full.slice(from, to);
      if (mark === '**' && picked.trim() && !picked.includes('\n')) {
        /* 有反白：只加粗選取的字；已加粗就取消 */
        const has = full.slice(from - 2, from) === '**' && full.slice(to, to + 2) === '**';
        text = has ? full.slice(0, from - 2) + picked + full.slice(to + 2) : full.slice(0, from) + '**' + picked + '**' + full.slice(to);
        pos = has ? to - 2 : to + 4;
      } else {
        if (mark === '**') {
          /* 沒有反白：整行加粗／取消 */
          const m = /^\*\*(.*)\*\*$/.exec(bare);
          if (!bare.trim()) return toast('這一行還沒有文字');
          bare = m ? m[1] : `**${bare.replace(/\*\*/g, '')}**`;
        } else if (mark === '- ') li = li ? '' : mark;
        else if (mark === '> ' || mark === '! ') q = q.trim() === mark.trim() ? '' : mark;
        else head = head === mark ? '' : mark;
        rows[line] = q + li + head + bare;
        text = rows.join('\n');
        pos = rows.slice(0, line + 1).join('\n').length;
      }
      box.focus();
      box.value = text;
      box.setSelectionRange(pos, pos);
      box.dispatchEvent(new Event('input', { bubbles: true }));
            place(box, line);
          });
        })();
        /* ---------- 愛心：用 GoatCounter 的事件計數，事件名稱 like-文章代號 ---------- */
        const HEART = '<svg class="lk-ico" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 20S3.5 14.8 3.5 8.8A4.6 4.6 0 0 1 12 6.3a4.6 4.6 0 0 1 8.5 2.5C20.5 14.8 12 20 12 20Z"/></svg>';
        const gcCode = () => {
          const a = (S && S.site && S.site.analytics) || {};
          return a.type === 'goatcounter' && /^[A-Za-z0-9-]+$/.test(a.id || '') ? a.id : '';
        };
        const likedMap = () => {
          try {
            return JSON.parse(localStorage.getItem('sv-liked')) || {};
          } catch (e) {
            return {};
          }
        };
        const likeCounts = new Map();
        const likeNum = (id) => {
          const mine = likedMap()[id],
            n = likeCounts.get(id) || 0;
          /* 公開計數有快取，剛按過的人先看到自己那一下 */
          return mine === undefined ? n : Math.max(n, mine);
        };
        const likeBtn = (id) =>
          gcCode() ? `<button type="button" class="le-ic tx lk ${likedMap()[id] !== undefined ? 'liked' : ''}" data-act="like" data-e="${esc(id)}" aria-label="愛心" aria-pressed="${likedMap()[id] !== undefined}">${HEART}<span data-likes="${esc(id)}"></span></button>` : '';
        function paintLikes() {
          const code = gcCode();
          if (!code) return;
          document.querySelectorAll('[data-likes]').forEach((el) => {
            const id = el.dataset.likes;
            if (!likeCounts.has(id)) {
              likeCounts.set(id, 0);
              fetch(`https://${code}.goatcounter.com/counter/${encodeURIComponent('like-' + id)}.json`)
                .then((r) => (r.ok ? r.json() : null))
                .then((d) => {
                  if (!d) return;
                  likeCounts.set(id, Number(String(d.count).replace(/\D/g, '')) || 0);
                  paintLikes();
                })
                .catch(() => {});
            }
            const text = String(likeNum(id));
            if (el.textContent !== text) el.textContent = text;
          });
        }
        /* ---------- 電腦版共用功能列：行動按鈕、文章列表、主題配色（訪客與預覽畫面） ---------- */
        function paintTop() {
          if (!document.body || !S || !S.site) return;
          const fx = document.getElementById('thfix');
          let bar = document.getElementById('topbar');
          const on = !EDIT;
          if (document.body.classList.contains('has-top') !== on) document.body.classList.toggle('has-top', on);
          if (!on) {
            if (bar) {
              if (fx) document.body.appendChild(fx);
              bar.remove();
            }
            return;
          }
          if (!bar) {
            bar = document.createElement('div');
            bar.id = 'topbar';
            bar.innerHTML = '<div class="tb-in"><a class="tb-brand" href="#/"></a><nav class="tb-links" aria-label="主要功能"></nav><div class="tb-theme"></div><div class="tb-first"></div></div>';
            document.body.appendChild(bar);
          }
          const s = S.site,
            here = (href) => (href === '#/' ? /^(#\/?)?$/.test(location.hash) : location.hash === href || location.hash.startsWith(href + '/')),
            link = (href, text, extra = '', cls = 'tb-a') => `<a class="${cls} ${here(href) ? 'on' : ''}" href="${esc(href)}" ${extra}>${text}</a>`,
            acts = heroVis(),
            /* 行動按鈕沒連到的文章頁，自動補上 */
            lists = (s.pages || []).filter((p) => p.kind === 'log' && !acts.some(({ x }) => !x.inq && x.href === '#/p/' + p.id)),
            /* 只有清單中的第一個按鈕加醒目效果，並固定在最右邊 */
            act = ({ x, i }, k) => {
              const cls = k ? 'tb-a' : 'btn pri tb-cta',
                ev = `data-ev="hero-${k + 1}"`;
              if (x.inq && hasFormEndpoint()) return `<a class="${cls}" href="#" data-act="heroinq" data-k="${i}" ${ev}>${esc(x.text)}</a>`;
              if (/^#\//.test(x.href)) return link(x.href, esc(x.text), ev, cls);
              return `<a class="${cls}" href="${esc(x.href)}" ${/^#/.test(x.href) ? '' : 'target="_blank" rel="noopener"'} ${ev}>${esc(x.text)}</a>`;
            },
            html = link('#/', '首頁') + lists.map((p) => link('#/p/' + p.id, esc(p.title || '文章列表'))).join('') + acts.map((h, k) => (k ? act(h, k) : '')).join(''),
            first = acts.length ? act(acts[0], 0) : '',
            brand = s.brand || s.title || '';
          const nav = bar.querySelector('.tb-links'),
            logo = bar.querySelector('.tb-brand');
          if (nav.dataset.html !== html) {
            nav.dataset.html = html;
            nav.innerHTML = html;
          }
          const end = bar.querySelector('.tb-first');
          if (end.dataset.html !== first) {
            end.dataset.html = first;
            end.innerHTML = first;
          }
          if (logo.textContent !== brand) logo.textContent = brand;
          const slot = bar.querySelector('.tb-theme');
          if (fx && fx.parentElement !== slot) slot.appendChild(fx);
        }
        addEventListener('hashchange', () => setTimeout(paintTop));
        /* 送出表單：Google Apps Script 需要一般表單編碼，並回傳 {ok:true} */
        async function postToEndpoint(url, fd) {
          if (!url) return { ok: false, skip: true };
          if (/^https:\/\/script\.google\.com\//.test(url)) {
            const r = await fetch(url, { method: 'POST', body: new URLSearchParams(fd), redirect: 'follow' });
            const d = await r.json().catch(() => null);
            /* Apps Script 成功時回 {ok:true}；若被轉成 opaque 仍視為已送出 */
            if (d && d.ok === true) return { ok: true };
            if (r.type === 'opaque' || r.status === 0) return { ok: true };
            return { ok: r.ok && (!d || d.ok !== false) };
          }
          const r = await fetch(url, { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
          return { ok: r.ok };
        }
        /* Email（Formspree／Web3Forms）與 Google 試算表可同時送 */
        async function postForm(fd) {
          const mail = (S.site.formUrl || '').trim(),
            sheet = (S.site.sheetUrl || '').trim();
          if (!mail && !sheet) return { ok: false };
          const tasks = [];
          if (mail) tasks.push(postToEndpoint(mail, fd));
          if (sheet) tasks.push(postToEndpoint(sheet, fd));
          const results = await Promise.all(tasks.map((p) => p.catch(() => ({ ok: false }))));
          /* 至少一條通路成功即算成功；若只有試算表也算 */
          return { ok: results.some((r) => r && r.ok) };
        }
        function hasFormEndpoint() { return !!(S.site && (S.site.formUrl || S.site.sheetUrl)); }
        function sheetScriptTpl() {
          return `/**
 * 遊人工作室｜表單 → Google 試算表
 * 對應欄位（請與第一列標題一致，可自行微調名稱但順序請保持）：
 * A 收到時間 | B 狀態 | C 姓名 | D E-mail | E 主旨 | F 遊戲／專案 | G 預估金額 | H 內容 | I 我的備註
 *
 * 設定步驟：
 * 1. 試算表第一列請使用上述標題（你目前的「客戶紀錄表」已符合）
 * 2. 擴充功能 → Apps Script，貼上本程式（覆蓋舊的）
 * 3. 把 SPREADSHEET_ID 改成網址 /d/ 與 /edit 之間的 ID
 * 4. 部署 → 新增部署 → 網頁應用程式
 *    執行身分：我／存取權：任何人
 * 5. 每次改過程式都要「管理部署 → 編輯 → 新版本」再部署
 * 6. 把網頁應用程式網址貼回網站「Google 試算表接收網址」
 */
var SPREADSHEET_ID = '請填試算表ID';
var SHEET_NAME = ''; // 留空＝第一個工作表

function parseParams_(e) {
  var p = {};
  if (e && e.parameter) {
    Object.keys(e.parameter).forEach(function (k) {
      p[k] = e.parameter[k];
    });
  }
  if (e && e.postData && e.postData.contents) {
    try {
      var raw = e.postData.contents;
      if ((e.postData.type || '').indexOf('json') >= 0) {
        var j = JSON.parse(raw);
        Object.keys(j).forEach(function (k) { p[k] = j[k]; });
      } else if (raw && raw.charAt(0) === '{') {
        var j2 = JSON.parse(raw);
        Object.keys(j2).forEach(function (k) { p[k] = j2[k]; });
      }
    } catch (err) {}
  }
  return p;
}

function doPost(e) {
  try {
    var p = parseParams_(e);
    var ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    var sh = SHEET_NAME ? ss.getSheetByName(SHEET_NAME) : ss.getSheets()[0];
    if (!sh) throw new Error('找不到工作表');

    // 若完全空白才寫表頭（不覆蓋你已有的標題列）
    if (sh.getLastRow() === 0) {
      sh.appendRow(['收到時間','狀態','姓名','E-mail','主旨','遊戲／專案','預估金額','內容','我的備註']);
    }

    var kind = p.kind || '';
    var status = kind === 'inquiry' ? '新洽詢' : (kind === 'message' ? '新留言' : '新訊息');
    var subject = p._subject || p.subject || (kind === 'message' ? '網站留言' : '網站洽詢');
    var game = p.game || '';
    var total = p.total || '';
    // 內容：優先完整 message，並附上結構化欄位方便閱讀
    var parts = [];
    if (p.message) parts.push(String(p.message));
    else {
      if (p.need) parts.push('需求：' + p.need);
      if (p.when) parts.push('時程：' + p.when);
      if (p.extra) parts.push('補充：' + p.extra);
      if (p.items) parts.push('報價明細：' + p.items);
      if (p.gtype) parts.push('遊戲類型：' + p.gtype);
      if (p.stage) parts.push('開發階段：' + p.stage);
      if (p.company) parts.push('公司／團隊：' + p.company);
    }
    if (p.page) parts.push('來源：' + p.page);
    var body = parts.join('\\n');

    sh.appendRow([
      new Date(),
      status,
      p.name || '',
      p.email || '',
      subject,
      game,
      total,
      body,
      '' // 我的備註：留給你手動填
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, service: 'gamerslab-form-sheet' }))
    .setMimeType(ContentService.MimeType.JSON);
}
`;
        }

        function logPage(p, at) {
          (p.entries || []).forEach(toBoxes);
          deepShow(p);
          const st = LOGS[p.id] || (LOGS[p.id] = { cat: '', q: '' }),
            r = logParts(p, at),
            tools = EDIT
              ? `<div class="row ed-tools"><button class="btn sm pri" data-act="leadd" data-pk="${at}">＋ 新增文章</button><button class="btn sm" data-act="dradd" data-pk="${at}">＋ 新增草稿</button><button class="btn sm" data-act="drsync">同步草稿</button><button class="btn sm" data-act="icon" data-t="lgs" data-k="${at}">搜尋圖示</button><button class="btn sm" data-act="author">撰稿者名稱</button><button class="btn sm dg" data-act="pgdel" data-k="${at}">刪除此分頁</button></div>`
              : '';
          return `<div class="detail"><a class="back" href="#/">← 返回首頁</a>${!EDIT && deepId() ? `<a class="back back-list" href="#/p/${esc(p.id)}">← 返回文章列表</a>` : ''}<div class="lg-head ${st.so || st.q ? 'open' : ''}"><h1>${titleIcon(p, at)}<span ${E('pgt', '分頁標題')} data-k="${at}">${esc(p.title || (EDIT ? '' : '專欄'))}</span></h1>${`<span class="lg-view"><button type="button" class="le-ic ${logView() === 'list' ? 'on' : ''}" data-act="logview" data-v="list" data-id="${esc(p.id)}" aria-label="縮圖清單" title="縮圖清單"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="4" width="6" height="6" rx="1"/><rect x="3" y="14" width="6" height="6" rx="1"/><path d="M13 7h8M13 17h8"/></svg></button><button type="button" class="le-ic ${logView() === 'full' ? 'on' : ''}" data-act="logview" data-v="full" data-id="${esc(p.id)}" aria-label="完整文章" title="完整文章"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg></button></span>`}<button type="button" class="lg-btn" data-act="logqopen" aria-label="搜尋文章" title="搜尋文章">${p.sicon ? ic(p.sicon) : '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>'}</button><div class="lg-s"><input id="logq" type="search" enterkeyhint="search" autocomplete="off" placeholder="搜尋文章" aria-label="搜尋文章" value="${esc(st.q)}"><button type="button" class="lg-x" data-act="logqclr" aria-label="清除或收起搜尋">×</button></div></div>${tools}${EDIT ? `<div id="logdrafts">${draftBox(p)}</div>` : ''}<div class="lg-bar"><span id="logcnt" class="lg-cnt" aria-live="polite">${r.cnt}</span></div><div id="logtabs" class="lg-tabs" role="tablist">${r.tabs}</div><div id="logl">${r.list}</div></div>`;
        }
        function pageDetail(p) {
          const at = S.site.pages.indexOf(p);
          if (p.kind === 'log') return logPage(p, at);
          const secs = p.sections || (p.sections = []);
          const visSecs = EDIT
            ? secs
            : secs.filter(
                (x) => x.h || x.body.replace(/[-\s]/g, '') || (x.blocks || []).length || (x.imgs && x.imgs.length) || (x.vids && x.vids.length) || (x.links && x.links.length),
              );
          const secHtml = EDIT
            ? secs
                .map((x, k) => {
                  const key = 'p:' + at + ':' + k,
                    open = secOpenKey === key || (secOpenKey === '' && secs.length === 1),
                    snip = plainTxt(txtOf(x)).replace(/\s+/g, ' ').slice(0, 48);
                  return `<section class="sec sec-ed ${x.color ? 'c' : ''} ${open ? 'open' : ''}" style="${x.color ? '--sc:' + secColor(x) : ''}" data-mown="p${at}" data-mk="${k}">` +
                    `<span class="gh sec-gh" draggable="true" data-drag="psec" data-pk="${at}" data-k="${k}" title="拖曳調整順序">⠿</span><button type="button" class="sec-fold" data-act="secfold" data-key="${key}" aria-expanded="${open}"><b>${esc(x.h || '（未命名區塊）')}</b><small>${snip ? esc(snip) + (plainTxt(txtOf(x)).length > 48 ? '…' : '') : '尚無內文'}</small></button>` +
                    (open
                      ? `<div class="sec-body"><h3 ${E('psh', '區塊標題')} data-pk="${at}" data-k="${k}">${esc(x.h)}</h3>${textBox(`data-sect="p.${at}.${k}" data-ed="psb" data-pk="${at}" data-k="${k}"`, x.body, '區塊內文')}
  ${mediaEdit(x, 'p' + at, k, x.h)}${blocksEdit(x, 's', `p.${at}.${k}`)}
  ${(x.links || []).map((l, m) => `<div class="row lkrow" style="margin-top:6px"><span class="gh" draggable="true" data-drag="plink" data-pk="${at}" data-sec="${k}" data-k="${m}" title="拖曳調整順序">⠿</span><input data-ps="${at}" data-sk="${k}" data-pl="${m}" data-plk="t" value="${esc(l.t)}" placeholder="連結文字" style="flex:1"><input data-ps="${at}" data-sk="${k}" data-pl="${m}" data-plk="u" value="${esc(l.u)}" placeholder="https://…" style="flex:1"><button class="btn sm dg" data-act="pldel" data-pk="${at}" data-k="${k}" data-m="${m}">×</button></div>`).join('')}
  <div class="stool"><span class="gh" draggable="true" data-drag="psec" data-pk="${at}" data-k="${k}" title="拖曳調整順序">⠿</span>${mediaBtns('p' + at, k)}<button class="btn sm" data-act="pladd" data-pk="${at}" data-k="${k}">＋ 連結</button>${colorCtl(x, `p.${at}.${k}`)}<button class="btn sm dg" data-act="psdel" data-pk="${at}" data-k="${k}">刪除</button></div></div>`
                      : '') +
                    `</section>`;
                })
                .join('')
            : visSecs
                .map(
                  (x) =>
                    `<section class="sec ${x.color ? 'c' : ''}" style="${x.color ? '--sc:' + secColor(x) : ''}"><h3>${esc(x.h)}</h3>${rich(x.body)}${mediaView(x, x.h)}${blocksView({ blocks: x.blocks, title: x.h })}${
                      (x.links || []).some((l) => l.u)
                        ? `<ul class="slk">${x.links
                            .filter((l) => l.u)
                            .map(
                              (l) =>
                                `<li><a href="${esc(url(l.u))}" target="_blank" rel="noopener">${esc(l.t || l.u)}</a></li>`,
                            )
                            .join('')}</ul>`
                        : ''
                    }</section>`,
                )
                .join('');
          const tools = EDIT
            ? `<div class="row ed-tools"><button class="btn sm dg" data-act="pgdel" data-k="${at}">刪除此分頁</button><span class="hint" style="margin:0">頁面最下方可以新增區塊；每個區塊可放標題、文字、圖片與連結</span></div>`
            : '';
          return `<div class="detail pg-detail" style="${S.site.pgGap >= 0 ? `--pg-gap:${+S.site.pgGap}px;` : ''}${S.site.pgSec >= 0 ? `--pg-sec:${+S.site.pgSec}px` : ''}"><a class="back" href="#/">← 返回首頁</a><h1>${titleIcon(p, at)}<span ${E('pgt', '分頁標題')} data-k="${at}">${esc(p.title || (EDIT ? '' : '分頁'))}</span></h1>${tools}
            ${
              secHtml || EDIT
                ? `<div class="boxes" style="${zs(S.site.bodyBg)}">${secHtml}${EDIT ? `<div style="padding:14px 0"><button class="btn" data-act="psadd" data-pk="${at}">＋ 新增內容區塊</button></div>` : ''}</div>`
                : '<p class="hint">這個分頁還沒有內容。</p>'
            }
          </div>`;
        }

        /* ---------- 首頁：合作流程 ---------- */
      let flowSeen = false,
        flowObs = null;
      const flowData = () =>
        S.site.flow ||
        (S.site.flow = {
          on: false,
          anim: true,
          title: '合作流程',
          steps: [
            { h: '提出需求', t: '告訴我們遊戲類型、需要的服務與時程。' },
            { h: '確認內容', t: '討論細節，確認報價與交付方式。' },
            { h: '開始執行', t: '依約定進行，過程中回報進度。' },
            { h: '交付回饋', t: '交付成果，並依回饋做最後調整。' },
          ],
        });
      function flowView() {
        const f = flowData();
        if (!EDIT && (!f.on || !f.steps.length)) return '';
        const title = f.title || '合作流程';
        const head = EDIT
          ? `<input class="flow-in flow-title" data-flow="title" value="${esc(f.title)}" placeholder="合作流程" aria-label="區塊標題"><div class="row flow-ctl"><button type="button" class="btn sm" data-act="flowon" aria-pressed="${!!f.on}">訪客顯示：${f.on ? '開' : '關'}</button><button type="button" class="btn sm" data-act="flowanim" aria-pressed="${!!f.anim}">捲動動畫：${f.anim ? '開' : '關'}</button></div>`
          : `<h2 class="rvh">${esc(title)}</h2>`;
        const steps = f.steps
          .map((x, i) =>
            EDIT
              ? `<li style="--i:${i}"><input class="flow-in" data-flow="h" data-i="${i}" value="${esc(x.h)}" placeholder="步驟標題" aria-label="步驟標題">${textBox(`data-flow="t" data-i="${i}"`, x.t, '步驟內文')}<button type="button" class="btn sm dg" data-act="flowdel" data-i="${i}">刪除步驟</button></li>`
              : `<li style="--i:${i}"><h3>${esc(x.h)}</h3>${rich(x.t)}</li>`,
          )
          .join('');
        const play = !EDIT && f.anim && !flowSeen ? 'wait' : '';
        return `<section class="zone" id="z-flow"><div class="wrap">${head}<ol class="flow ${EDIT ? 'editing' : play}" style="--n:${f.steps.length}">${steps}</ol>${EDIT ? '<button type="button" class="btn sm" data-act="flowadd">＋ 新增步驟</button>' : ''}</div></section>`;
      }
      function flowWatch() {
        if (flowObs) flowObs.disconnect();
        const el = document.querySelector('.flow.wait');
        if (!el) return;
        if (!window.IntersectionObserver) return el.classList.remove('wait');
        flowObs = new IntersectionObserver(
          ([en]) => {
            if (!en.isIntersecting) return;
            flowSeen = true;
            el.classList.replace('wait', 'play');
            flowObs.disconnect();
          },
          { threshold: 0.25 },
        );
        flowObs.observe(el);
      }
      document.addEventListener('input', (e) => {
        const t = e.target;
        if (!EDIT || !t.dataset || !t.dataset.flow) return;
        const f = flowData(),
          k = t.dataset.flow;
        if (k === 'title') f.title = t.value;
        else f.steps[+t.dataset.i][k] = t.value;
        touch();
      });

      function home() {
          const s = S.site,
            z = s.zones || {},
            ns = s.noticeSecs || (s.noticeSecs = []),
            at = Math.min(ntab, Math.max(ns.length - 1, 0)),
            cur = ns[at],
            nb = s.noticeBox || {},
            list = S.items.filter((i) => {
              if (!EDIT && i.status === 'hidden') return false;
              if (flt && !(i.tags || []).includes(flt)) return false;
              const q = (svcQ || '').trim().toLowerCase();
              if (!q) return true;
              const words = q.split(/\s+/).filter(Boolean),
                tagNames = (i.tags || [])
                  .map((id) => ((S.tags || []).find((t) => t.id === id) || {}).name || '')
                  .join(' '),
                hay = `${i.title || ''} ${i.sub || ''} ${i.intro || ''} ${i.price || ''} ${i.time || ''} ${tagNames}`.toLowerCase();
              return words.every((w) => hay.includes(w));
            });
          const cl = (cur && cur.links) || [],
            hb = s.heroBtns || (s.heroBtns = []),
            boardOn = EDIT || ns.some((x) => x.tab || x.h || x.body || (x.sections && x.sections.length) || x.links.length),
            hero = EDIT
              ? ''
              : heroVis().length
                ? `<div class="hero">${heroVis()
                    .map(
                      ({ x, i }, k) =>
                        x.inq && hasFormEndpoint()
                          ? `<a class="btn hero-btn ${k ? '' : 'pri'}" href="#" data-act="heroinq" data-k="${i}" data-ev="hero-${k + 1}">${esc(x.text)}${isInq(x) ? ' <span class="ar">→</span>' : ''}</a>`
                          : `<a class="btn hero-btn ${k ? '' : 'pri'}" href="${esc(x.href)}" ${/^#/.test(x.href) ? '' : 'target="_blank" rel="noopener"'} data-ev="hero-${k + 1}">${esc(x.text)}${isInq(x) ? ' <span class="ar">→</span>' : ''}</a>`,
                    )
                    .join('')}</div>`
                : '',
            qbar =
              S.items.length || EDIT
                ? `<div class="qbar"><button class="btn pri" data-act="quote" data-ev="quote-download">下載報價單（PDF）</button><p class="hint qnote" ${E('quoteNote', '報價備註（會印在報價單上，例如有效期限、未稅說明）')}>${esc(s.quoteNote)}</p></div>`
                : '';
          const links = EDIT
            ? cl
                .map(
                  (l, k) =>
                    `<div class="link row lrow${lcls(l)}" data-lk="${k}" style="${lst(l)}"><span class="gh" draggable="true" title="拖曳調整順序">⠿</span><span class="lp">${ic(l.icon)}<span>${esc(l.label || '（未命名）')}</span><span class="lt">${esc(l.page && pageOf(l.page) ? '→ 分頁：' + (pageOf(l.page).title || '未命名') : l.text || l.href || '')}</span></span>${l.page && pageOf(l.page) ? `<button class="btn sm" data-act="lpage" data-k="${k}">編輯分頁</button>` : ''}<button class="btn sm pri" data-act="ledit" data-k="${k}">編輯</button></div>`,
                )
                .join('') +
              (cur
                ? `<button class="add" style="min-height:0;padding:12px" data-act="ladd2">＋ 新增資訊方塊</button>`
                : '')
            : cl
                .filter((l) => l.label || l.text || l.href)
                .map((l) => {
                  if (l.page && pageOf(l.page)) {
                    const pt = String(l.label || pageOf(l.page).title || '前往分頁')
                      .replace(/[：:]\s*$/, '')
                      .trim();
                    return `<a class="link lk${lcls(l)}" href="#/p/${esc(l.page)}" style="${lst(l)}">${ic(l.icon)}<span class="lt">${esc(pt)}</span></a>`;
                  }
                  if (isMailLink(l)) {
                    const mail = getMailAddr(l);
                    const lbl = String(l.label || 'E-mail：').trim();
                    const inner = `${ic(l.icon)}${lbl ? `<span>${esc(lbl)}</span>` : ''}<span class="lt">${esc(mail)}</span>`;
                    return `<button type="button" class="link lk${lcls(l)}" data-act="copymail" data-mail="${esc(mail)}" title="點擊複製 E-mail" style="${lst(l)}">${inner}</button>`;
                  }
                  if (isWebLink(l)) {
                    const cleanTitle = String(l.label || l.text || '前往連結')
                      .replace(/[：:]\s*$/, '')
                      .trim();
                    const inner = `${ic(l.icon)}<span class="lt">${esc(cleanTitle)}</span>`;
                    return `<a class="link lk${lcls(l)}" href="${esc(l.href)}" target="_blank" rel="noopener" style="${lst(l)}">${inner}</a>`;
                  }
                  const inner = `${ic(l.icon)}${l.label ? `<span>${esc(l.label)}</span>` : ''}<span class="lt">${esc(l.text)}</span>`;
                  return `<div class="link lk${lcls(l)}" style="${lst(l)}">${inner}</div>`;
                })
                .join('');

          const boardContent = !cur
            ? ''
            : EDIT
                ? `<div class="ns" data-mown="n${at}" data-mk="0"><div class="row" style="margin-bottom:10px;flex-wrap:wrap"><button class="btn sm" data-act="icon" data-t="ntab" data-k="${at}" title="分頁圖示">${cur.icon ? ic(cur.icon) : '圖示'}</button><div contenteditable="true" spellcheck="false" class="ed" data-ed="nt" data-k="${at}" data-ph="分頁名稱" style="flex:1;min-width:140px;font-size:14px;border:1px solid var(--line);border-radius:4px;padding:4px 10px">${esc(cur.tab)}</div><button class="btn sm" data-act="ntmv" data-k="${at}" data-d="-1" title="往左移">◀</button><button class="btn sm" data-act="ntmv" data-k="${at}" data-d="1" title="往右移">▶</button><button class="btn sm dg" data-act="ndel" data-k="${at}">刪除分頁</button></div><div contenteditable="true" spellcheck="false" class="ed nh" data-ed="nh" data-k="${at}" data-ph="內文標題">${esc(cur.h)}</div>${textBox(`data-sect="n.${at}" data-ed="nb" data-k="${at}"`, cur.body, '內文')}${mediaEdit(cur, 'n' + at, 0, cur.h || cur.tab)}${blocksEdit(cur, 's', `n.${at}`)}<div class="stool">${mediaBtns('n' + at, 0)}</div></div>`
                : `<div class="ns">${cur.h ? `<h4>${esc(cur.h)}</h4>` : ''}${rich(cur.body)}${mediaView(cur, cur.h || cur.tab)}${blocksView({ blocks: cur.blocks, title: cur.h })}</div>`;

          const body =
            view === 'card'
              ? `<div class="grid">${list.map(card).join('')}${EDIT ? `<button class="add" data-act="new">＋ 新增服務</button>` : ''}${!list.length && !EDIT ? '<div class="empty">目前沒有符合的服務項目</div>' : ''}</div>`
              : `<div style="overflow-x:auto"><table class="svc-table"><thead><tr><th>名稱</th><th>標籤</th><th>預計工時</th><th>價格範圍</th></tr></thead><tbody>${list.map((i) => `<tr class="${i.status === 'soon' ? 'is-soon' : ''}"><td>${i.status === 'soon' && !EDIT ? `<span class="dim">${esc(i.title)}</span> <span class="seal-chip" style="${sealVars(i)}">${esc(i.soonText || '尚未開始')}</span>` : `<a href="#/s/${i.id}">${esc(i.title)}</a>${i.status === 'soon' ? ` <span class="seal-chip" style="${sealVars(i)}">${esc(i.soonText || '尚未開始')}</span>` : ''}${EDIT && i.status === 'hidden' ? ' <span class="seal-chip" style="background:#888;color:#fff">已隱藏</span>' : ''}`}<span class="tb-tags">${tagHTML(i.tags)}</span></td><td>${tagHTML(i.tags)}</td><td>${esc(i.time)}</td><td>${esc(priceText(i))}</td></tr>`).join('')}</tbody></table>${EDIT ? '<button class="btn" data-act="new">＋ 新增服務</button>' : ''}</div>`;

          return `${banner()}<section class="zone" id="z-top" style="${zs(z.top)}"><div class="wrap"><h1 ${E('title', '網站標題')}>${esc(s.title)}</h1>${s.lead || EDIT ? `<p class="lead" ${E('lead', '點這裡新增說明文字')}>${esc(s.lead)}</p>` : ''}
 ${hero}
 ${boardOn ? `<h2 class="rvh" id="z-board"><span ${E('boardTitle', '布告欄標題')}>${esc(s.boardTitle || (EDIT ? '' : '布告欄'))}</span></h2>` : ''}
 ${boardOn ? `${EDIT ? `<div class="row flow-ctl"><button type="button" class="btn sm" data-act="bdstyle">布告欄樣式：${s.boardStyle === 'stack' ? '色塊疊頁' : '原本樣式'}（點擊切換）</button></div>` : ''}<div class="board ${s.boardStyle === 'stack' ? 'stk stk' + (at % 5) : ''} ${EDIT ? '' : bdOpen ? 'bd-open' : 'bd-col'}" style="${nb.bg ? zs(nb.bg) + ';' : ''}${nb.bd ? 'border:1px solid ' + esc(nb.bd) : ''}"><div class="ntabs" role="tablist">${ns.map((x, k) => `<button role="tab" aria-selected="${k === at}" class="c${k % 5} ${k === at ? 'on' : ''}" data-act="ntab" data-k="${k}" ${EDIT ? 'draggable="true"' : ''}>${ic(x.icon)}<span>${esc(x.tab || '分頁')}</span></button>`).join('')}${EDIT ? '<button data-act="nadd">＋ 新增分頁</button>' : ''}</div><div class="bp" ${EDIT ? '' : 'data-act="bdopen" aria-expanded="false" aria-label="展開布告欄"'}>${boardContent}</div>${EDIT ? '' : '<div class="bd-hint" data-act="bdopen" aria-expanded="false" aria-label="展開布告欄">點擊展開全文 ▾</div><button type="button" class="bd-fold" data-act="bdfold" aria-expanded="true" aria-label="收合布告欄">收合 ▴</button>'}${links ? `<div class="bl ${EDIT ? 'ed' : ''}"><div class="links ${EDIT ? 'ed' : ''}">${links}</div></div>` : ''}${boardStamp()}</div>` : ''}
 ${latestPosts()}
              ${featView()}

 </div></section>${flowView()}<section class="zone" id="z-list" style="${zs(z.list)}"><div class="wrap">
 <h2 class="rvh"><span ${E('listTitle', '服務區標題')}>${esc(s.listTitle || (EDIT ? '' : '服務項目'))}</span></h2>
<div class="bar"><div class="vsw"><button type="button" class="le-ic ${view === 'card' ? 'on' : ''}" data-act="view" data-v="card" aria-label="卡片" title="卡片"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="8" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/></svg></button><button type="button" class="le-ic ${view === 'table' ? 'on' : ''}" data-act="view" data-v="table" aria-label="表格" title="表格"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="1"/><path d="M3 10h18M3 15h18M9 10v10"/></svg></button></div><span class="sp"></span>
 </div>
 <div class="svc-tools">
 ${S.tags.length ? `<div class="fchips" role="group" aria-label="服務分類"><button type="button" data-act="flt" data-id="" class="${!flt ? 'on' : ''}" aria-pressed="${!flt}">全部</button>${S.tags.map((t) => `<button type="button" data-act="flt" data-id="${t.id}" class="${flt === t.id ? 'on' : ''}" aria-pressed="${flt === t.id}">${esc(t.name)}</button>`).join('')}</div>` : '<span class="svc-tools-sp"></span>'}
 <div class="lg-s svc-s"><input id="svcq" type="search" enterkeyhint="search" autocomplete="off" placeholder="搜尋服務" aria-label="搜尋服務" value="${esc(svcQ)}">${svcQ ? '<button type="button" class="lg-x" data-act="svcqclr" aria-label="清除搜尋">×</button>' : ''}</div>
 </div>
 ${!list.length && (svcQ || flt) ? `<p class="empty" role="status">沒有符合「${esc(svcQ || ((S.tags.find((t) => t.id === flt) || {}).name || ''))}」的服務</p>` : ''}
 ${body}
 ${qbar}
 </div></section>${games()}${reviews()}${faqMsg()}${footer()}`;
        }

        /* ---------- 影片（YouTube）與圖片輪播 ---------- */
        function ytParse(u) {
          u = String(u || '').trim();
          if (!u) return null;
          if (/^[\w-]{11}$/.test(u)) return { id: u, start: 0 };
          try {
            const x = new URL(/^[a-z]+:\/\//i.test(u) ? u : 'https://' + u),
              h = x.hostname.replace(/^(www|m)\./, '');
            let id = '';
            if (h === 'youtu.be') id = x.pathname.slice(1).split('/')[0];
            else if (h === 'youtube.com' || h === 'youtube-nocookie.com' || h === 'music.youtube.com') {
              if (x.pathname === '/watch') id = x.searchParams.get('v') || '';
              else {
                const m = /^\/(embed|shorts|live|v)\/([\w-]{11})/.exec(x.pathname);
                if (m) id = m[2];
              }
            }
            if (!/^[\w-]{11}$/.test(id)) return null;
            const t = x.searchParams.get('t') || x.searchParams.get('start') || '',
              m = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/.exec(t);
            return { id, start: m ? (+m[1] || 0) * 3600 + (+m[2] || 0) * 60 + (+m[3] || 0) : 0 };
          } catch (e) {
            return null;
          }
        }
        const ytFacade = (id) =>
          `<button type="button" class="yt-play" data-act="ytplay" aria-label="播放影片"><img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy"><span class="yt-ico" aria-hidden="true"></span></button>`;
        function carHtml(slides, label) {
          const n = slides.length;
          return `<div class="car" data-i="0" tabindex="0" role="region" aria-roledescription="輪播" aria-label="${esc(label)}"><div class="car-st">${slides.join('')}</div>${n > 1 ? `<div class="car-bar"><button type="button" class="car-b" data-act="carprev" aria-label="上一個">‹</button><div class="car-d">${slides.map((_, k) => `<button type="button" class="car-dot ${k ? '' : 'on'}" data-act="cardot" data-i="${k}" aria-label="第 ${k + 1} 個"></button>`).join('')}</div><span class="car-c">1 / ${n}</span><button type="button" class="car-b" data-act="carnext" aria-label="下一個">›</button></div>` : ''}</div>`;
        }
        function vidCar(x) {
          const v = (x.vids || []).map(ytParse).filter(Boolean);
          return v.length
            ? carHtml(
                v.map((y, k) => `<div class="car-s vid ${k ? '' : 'on'}" data-yt="${y.id}" data-st="${y.start}">${ytFacade(y.id)}</div>`),
                (x.h || '影片') + '影片輪播',
              )
            : '';
        }
        function carGo(car, i) {
          const ss = $$('.car-s', car),
            n = ss.length;
          if (!n) return;
          i = (i + n) % n;
          ss.forEach((el, k) => {
            el.classList.toggle('on', k === i);
            if (el.dataset.yt && k !== i) el.innerHTML = ytFacade(el.dataset.yt);
          });
          $$('.car-dot', car).forEach((d, k) => d.classList.toggle('on', k === i));
          const c = $('.car-c', car);
          if (c) c.textContent = `${i + 1} / ${n}`;
          car.dataset.i = i;
        }
        document.addEventListener('keydown', (e) => {
          const car = e.target.closest && e.target.closest('.car');
          if (car && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) carGo(car, +car.dataset.i + (e.key === 'ArrowRight' ? 1 : -1));
        });
        let carX = 0;
        document.addEventListener('touchstart', (e) => (carX = e.target.closest && e.target.closest('.car-st') ? e.touches[0].clientX : 0), { passive: true });
        document.addEventListener(
          'touchend',
          (e) => {
            const st = e.target.closest && e.target.closest('.car-st');
            if (!st || !carX) return;
            const dx = e.changedTouches[0].clientX - carX;
            carX = 0;
            if (Math.abs(dx) > 50) carGo(st.parentElement, +st.parentElement.dataset.i + (dx < 0 ? 1 : -1));
          },
          { passive: true },
        );
        function pickMany(max, cb) {
          const inp = document.createElement('input');
          inp.type = 'file';
          inp.accept = 'image/*';
          inp.multiple = true;
          inp.onchange = async () => {
            const out = [];
            for (const f of [...inp.files].slice(0, 12)) {
              try {
                out.push(await readImg(f, max));
              } catch (e) {
                toast(`「${f.name}」無法讀取`);
              }
            }
            if (out.length) cb(out);
          };
          inp.click();
        }
        /* ---------- 統一的「影片＋圖片」區塊：服務區塊、分頁區塊、布告欄、日誌共用 ---------- */
        function mediaObj(own, k) {
          if (!own || own === 'i') {
            const it = I();
            return it && it.sections[k];
          }
          if (own[0] === 'x') {
            const sc = secAt(own.slice(1));
            return sc && (sc.blocks || [])[k];
          }
          if (own[0] === 'b') {
            if (own[1] === 'd') {
              /* bd{draftId}：草稿的圖片框（沿用 DRAFT_CTX，避免 async 選圖後改到過期物件） */
              const id = own.slice(2);
              if (!DRAFT_CTX || !DRAFT_CTX.list || !DRAFT_CTX.list.some((x) => x.id === id)) {
                const list = draftsAll(),
                  d0 = list.find((x) => x.id === id);
                if (d0) DRAFT_CTX = { list, d: d0 };
              }
              const d = DRAFT_CTX && DRAFT_CTX.list.find((x) => x.id === id);
              if (d) DRAFT_CTX.d = d;
              return d && (d.blocks || [])[k];
            }
            const [pi, ei] = own.slice(1).split('.').map(Number),
              en = S.site.pages[pi] && S.site.pages[pi].entries[ei];
            return en && (en.blocks || [])[k];
          }
          const t = own[0],
            n = +own.slice(1);
          if (t === 'p') return S.site.pages[n] && S.site.pages[n].sections[k];
          if (t === 'n') return S.site.noticeSecs[n];
          if (t === 'l') return S.site.pages[n] && S.site.pages[n].entries[k];
          return null;
        }
        function mediaView(o, h) {
          const imgs = o.imgs || [],
            cap = (o.cap || '').trim(),
            capHtml = cap ? `<figcaption class="img-cap">${esc(cap)}</figcaption>` : '';
          return (
            vidCar({ vids: o.vids, h }) +
            (imgs.length > 1
              ? `<figure class="media-fig">${carHtml(
                  imgs.map(
                    (u, m) =>
                      `<div class="car-s ${m ? '' : 'on'}"><img src="${esc(u)}" alt="${imgAlt(cap || h, m, imgs.length)}" loading="lazy" decoding="async"></div>`,
                  ),
                  (h || '圖片') + '圖片輪播',
                )}${capHtml}</figure>`
              : imgs.length
                ? `<figure class="media-fig"><div class="simg"><img src="${esc(imgs[0])}" alt="${imgAlt(cap || h, 0, 1)}" loading="lazy"></div>${capHtml}</figure>`
                : '')
          );
        }
        function mediaEdit(o, own, k, h) {
          const at = `data-own="${own}" data-k="${k}"`,
            imgs = o.imgs || [],
            vids = (o.vids || [])
              .map((v, m) => {
                const p = ytParse(v);
                return `<div class="row vrow"><span class="vth">${p ? `<img src="https://i.ytimg.com/vi/${p.id}/default.jpg" alt="">` : ''}</span><input data-vid="${m}" ${at} value="${esc(v)}" placeholder="貼上 YouTube 連結（youtube.com／youtu.be）" style="flex:1"><span class="vst ${p ? 'ok' : 'bad'}">${v ? (p ? '✓' : '無法辨識') : ''}</span><button class="btn sm" data-act="vidmv" ${at} data-m="${m}" data-d="-1" title="往前">‹</button><button class="btn sm" data-act="vidmv" ${at} data-m="${m}" data-d="1" title="往後">›</button><button class="btn sm dg" data-act="viddel" ${at} data-m="${m}" title="移除影片">×</button></div>`;
              })
              .join('');
          return `${vids}${imgs.length ? `<div class="simg">${imgs.map((u, m) => `<span class="im"><img src="${esc(u)}" alt="${imgAlt(h, m, imgs.length)}"><button data-act="imgdel" ${at} data-m="${m}" title="移除圖片">×</button><button class="mvb l" data-act="imgmv" ${at} data-m="${m}" data-d="-1" title="往前">‹</button><button class="mvb r" data-act="imgmv" ${at} data-m="${m}" data-d="1" title="往後">›</button></span>`).join('')}</div>` : ''}<div class="dz">拖入圖片或 YouTube 連結</div>`;
        }
        const mediaBtns = (own, k) =>
          `<button class="btn sm" data-act="imgadd" data-own="${own}" data-k="${k}">＋ 圖片（可多選）</button><button class="btn sm" data-act="imgurl" data-own="${own}" data-k="${k}">＋ 圖片路徑</button><button class="btn sm" data-act="vidadd" data-own="${own}" data-k="${k}">＋ 影片</button>`;
        function detail(i) {
          if (!EDIT) {
            const secs = i.sections.filter(
              (x) => x.h || x.body.replace(/[-\s]/g, '') || (x.blocks || []).length || x.imgs.length || (x.vids || []).length || x.links.length,
            );
            return `<div class="detail"><a class="back" href="#/">← 返回全部服務</a><h1>${ic(i.icon)}<span>${esc(i.title)}</span></h1>
  <div class="props">${i.tags.length ? `<div><span>標籤</span><span>${tagHTML(i.tags)}</span></div>` : ''}${i.sub ? `<div><span>服務類型</span><span>${esc(i.sub)}</span></div>` : ''}${i.intro ? `<div><span>方案介紹</span><div>${rich(i.intro)}</div></div>` : ''}${i.time ? `<div><span>預計工時</span><span>${esc(i.time)}</span></div>` : ''}${priceText(i) ? `<div><span>價格</span><span>${esc(priceText(i))}</span></div>` : ''}</div>
  ${i.cover ? `<img src="${esc(i.cover)}" alt="${esc(i.title)}" loading="lazy" decoding="async" style="width:100%;border-radius:var(--r);margin-bottom:20px">` : ''}
  ${
    secs.length
      ? `<div class="boxes" style="${zs(S.site.bodyBg)}">${secs
          .map(
            (x) =>
              `<section class="sec ${x.color ? 'c' : ''}" style="${x.color ? '--sc:' + secColor(x) : ''}"><h3>${esc(x.h)}</h3>${rich(x.body)}${mediaView(x, x.h)}${blocksView({ blocks: x.blocks, title: x.h })}${
                x.links.some((l) => l.u)
                  ? `<ul class="slk">${x.links
                      .filter((l) => l.u)
                      .map(
                        (l) =>
                          `<li><a href="${esc(url(l.u))}" target="_blank" rel="noopener">${esc(l.t || l.u)}</a></li>`,
                      )
                      .join('')}</ul>`
                  : ''
              }</section>`,
          )
          .join('')}</div>`
      : ''
  }${selBlock(i)}
 </div>`;
          }
          const secEdit = (x, k) => {
            const key = 'i:' + k,
              open = secOpenKey === key || (secOpenKey === '' && i.sections.length === 1),
              snip = plainTxt(txtOf(x)).replace(/\s+/g, ' ').slice(0, 48);
            return `<section class="sec sec-ed ${x.color ? 'c' : ''} ${open ? 'open' : ''}" style="${x.color ? '--sc:' + secColor(x) : ''}" data-sk="${k}" data-mown="i" data-mk="${k}">` +
              `<span class="gh sec-gh" draggable="true" data-drag="sec" data-k="${k}" title="拖曳調整順序">⠿</span><button type="button" class="sec-fold" data-act="secfold" data-key="${key}" aria-expanded="${open}"><b>${esc(x.h || '（未命名區塊）')}</b><small>${snip ? esc(snip) + (plainTxt(txtOf(x)).length > 48 ? '…' : '') : '尚無內文'}${x.imgs && x.imgs.length ? ' · ' + x.imgs.length + ' 圖' : ''}${(x.vids || []).length ? ' · ' + x.vids.length + ' 影' : ''}</small></button>` +
              (open
                ? `<div class="sec-body"><h3 ${E('sh', '區塊標題')} data-k="${k}">${esc(x.h)}</h3>${textBox(`data-sect="i.${k}" data-ed="sb" data-k="${k}"`, x.body, '區塊內文')}
  ${mediaEdit(x, 'i', k, x.h)}${blocksEdit(x, 's', `i.${k}`)}
  ${x.links.map((l, m) => `<div class="row lkrow" style="margin-top:6px"><span class="gh" draggable="true" data-drag="slink" data-sec="${k}" data-k="${m}" title="拖曳調整順序">⠿</span><input data-s="${k}" data-l="${m}" data-lk="t" value="${esc(l.t)}" placeholder="連結文字" style="flex:1"><input data-s="${k}" data-l="${m}" data-lk="u" value="${esc(l.u)}" placeholder="https://…" style="flex:1"><button class="btn sm dg" data-act="ldel" data-k="${k}" data-m="${m}">×</button></div>`).join('')}
  <div class="stool"><span class="gh" draggable="true" data-drag="sec" data-k="${k}" title="拖曳調整順序">⠿</span>${mediaBtns('i', k)}<button class="btn sm" data-act="ladd" data-k="${k}">＋ 連結</button>${colorCtl(x, `i.${k}`)}<button class="btn sm dg" data-act="sdel" data-k="${k}">刪除</button></div></div>`
                : '') +
              `</section>`;
          };
          return `<div class="detail"><a class="back" href="#/">← 返回全部服務</a><h1>${ic(i.icon)}<span ${E('it', '服務名稱')}>${esc(i.title)}</span></h1>
 <details class="eds dset"><summary>服務設定：圖示、封面、內文底色、區塊範本</summary><div style="margin-top:12px">
 <div class="fl">圖示（顯示在卡片上方色塊左側與服務頁標題前）<div class="row"><button class="btn sm" data-act="icon" data-t="item">${i.icon ? ic(i.icon) + ' 更換圖示' : '＋ 選擇圖示'}</button></div></div>
 <div class="fl">封面圖片（不上傳則顯示色塊與標題）<div class="row"><button class="btn sm" data-act="cover">上傳圖片</button>${i.cover ? `<button class="btn sm" data-act="nocover">移除圖片</button>` : ''}<span>色塊顏色</span><input type="color" data-f="color" value="${esc(i.color || '#40739E')}"></div></div>
 
 <div class="fl">內文框底色（所有服務共用）<div class="row"><input type="color" data-sb="1" value="${esc(S.site.bodyBg || '#FFFFFF')}"><button class="btn sm" data-act="bbclr">恢復預設</button></div></div>
 <div class="fl">區塊範本<div class="row"><select id="tplsel" style="flex:1;min-width:140px"><option value="">選擇範本…</option>${S.templates.map((t) => `<option value="${t.id}">${esc(t.name)}${S.defTpl === t.id ? '（新服務預設）' : ''}</option>`).join('')}</select><button class="btn sm" data-act="tplapply">套用範本</button><button class="btn sm" data-act="tplsave">存成範本</button><button class="btn sm" data-act="tplmgr">修改範本</button></div></div></div></details>
 <p class="hint">直接點文字就能修改；點內文會顯示原始文字（「- 」開頭為項目符號），點到外面就會看到排版結果。</p>
 <div class="props"><div><span>標籤</span><div>${S.tags.length ? `<div class="pick" style="margin-bottom:6px">${S.tags.map((t) => `<label><input type="checkbox" data-tag="${t.id}" ${i.tags.includes(t.id) ? 'checked' : ''}><span class="tag" style="margin:0">${esc(t.name)}</span></label>`).join('')}</div>` : ''}<button class="btn sm" data-act="tags">服務項目設定</button></div></div>
 <div><span>服務類型</span><span ${E('is', '例如：語音諮詢')}>${esc(i.sub)}</span></div>
 <div><span>方案介紹</span>${EDIT ? textBox('data-ed="ii"', i.intro, '點這裡輸入方案介紹') : `<div>${rich(i.intro)}</div>`}</div>
 <div><span>預計工時</span><span ${E('ie', '例如：1-2 週')}>${esc(i.time)}</span></div>
 <div><span>價格</span><span ${E('ip', '留空＝自動顯示方案最低價')}>${esc(i.price)}</span></div></div>
 ${i.cover ? `<img src="${esc(i.cover)}" alt="${esc(i.title)}" loading="lazy" decoding="async" style="width:100%;border-radius:var(--r);margin-bottom:20px">` : ''}
 <div class="boxes" style="${zs(S.site.bodyBg)}">${i.sections.map(secEdit).join('')}<div style="padding:14px 0"><button class="btn" data-act="sadd">＋ 新增內容區塊</button></div></div>
 ${planEditor(i)}${selBlock(i)}
 
 <div class="svc-foot"><a class="btn pri" href="#/">完成並返回</a><button class="btn" data-act="istatus" data-id="${i.id}" title="切換：正常 → 尚未開始 → 隱藏">狀態：${i.status === 'hidden' ? '隱藏中' : i.status === 'soon' ? '尚未開始' : '正常'}</button><button class="btn dg" data-act="del">刪除服務</button></div></div>`;
        }

        async function histDlg() {
          const d = modal(
            '版本紀錄',
            '<p class="hint">列出網站內容（data.json）在 GitHub 上的歷史版本。按「載入」會把該版本放進編輯器，確認沒問題後再按「上傳到 GitHub」才會正式套用；現有版本仍保留在歷史中，隨時可以再回來。</p><div id="hl" class="hl">讀取中…</div>',
          );
          try {
            const r = await gh(
              '/commits?path=data.json&sha=' + encodeURIComponent(GHc.branch) + '&per_page=30',
            );
            $('#hl', d).innerHTML = r.length
              ? r
                  .map(
                    (c) =>
                      `<div class="hrow"><div><b>${esc(new Date(c.commit.author.date).toLocaleString('zh-TW'))}</b><div class="hint" style="margin:0">${esc((c.commit.message || '').split('\n')[0])}</div></div><button type="button" class="btn sm" data-sha="${c.sha}">載入</button></div>`,
                  )
                  .join('')
              : '沒有找到歷史紀錄';
          } catch (x) {
            $('#hl', d).textContent = x.message;
          }
          d.addEventListener('click', async (e) => {
            const b = e.target.closest('[data-sha]');
            if (!b) return;
            b.disabled = true;
            try {
              const j = JSON.parse(await gh('/contents/data.json?ref=' + b.dataset.sha, {}, true));
              if (!j || !Array.isArray(j.items)) throw new Error('檔案格式不正確');
              if (
                DIRTY &&
                !confirm('目前有尚未上傳的修改，載入歷史版本會取代它們（可用 Ctrl+Z 復原）。確定？')
              )
                return;
              S = norm(j);
              touch();
              d.close();
              R();
              toast('已載入該版本，確認後請按「上傳到 GitHub」');
            } catch (x) {
              toast(x.message);
            } finally {
              b.disabled = false;
            }
          });
        }

        /* ---------- 報價試算（含 − / ＋ 數量調整） ---------- */
        const money = (n) => (S.site.currency || 'NT$') + Number(n || 0).toLocaleString('zh-TW');
        const num = (v) => {
          const n = Number(String(v).replace(/[^\d.]/g, ''));
          return isFinite(n) ? n : 0;
        };
        let CART = { items: {}, discounts: [] };
        try {
          CART = JSON.parse(localStorage.getItem('sv-cart')) || CART;
        } catch (e) {}
        const saveCart = () => {
          try {
            localStorage.setItem('sv-cart', JSON.stringify(CART));
          } catch (e) {}
        };
        const cartSvc = (sid) => {
          const c = CART.items[sid] || (CART.items[sid] = { plans: {}, addons: {} });
          c.plans = c.plans || {};
          c.addons = c.addons || {};
          return c;
        };
        function cartTidy() {
          Object.keys(CART.items).forEach((sid) => {
            const c = CART.items[sid],
              it = itemOf(sid);
            if (!it) return delete CART.items[sid];
            c.plans = c.plans || {};
            c.addons = c.addons || {};
            if (c.plan) {
              c.plans[c.plan] = c.plans[c.plan] || 1;
              delete c.plan;
            }
            [
              ['plans', it.plans],
              ['addons', it.addons],
            ].forEach(([g, list]) =>
              Object.keys(c[g]).forEach((k) => {
                if (!(list || []).some((o) => o.id === k) || !(c[g][k] > 0)) delete c[g][k];
              }),
            );
            if (!Object.keys(c.plans).length && !Object.keys(c.addons).length) delete CART.items[sid];
          });
          CART.discounts = (CART.discounts || []).filter((id) =>
            (S.site.discounts || []).some((d) => d.id === id),
          );
        }
        function priceText(i) {
          if (i.price) return i.price;
          const ps = i.plans || [];
          if (!ps.length) return '';
          const lo = Math.min(...ps.map((p) => num(p.price)));
          return (
            (lo === 0 && ps.every((p) => num(p.price) === 0) ? '免費' : money(lo)) +
            (ps.length > 1 ? ' 起' : '')
          );
        }
        function calc() {
          const lines = [],
            subBy = {};
          S.items.forEach((i) => {
            const c = CART.items[i.id];
            if (!c || i.status) return;
            [
              ['plans', 'plan'],
              ['addons', 'addon'],
            ].forEach(([g, kind]) =>
              (i[g] || []).forEach((o) => {
                const q = (c[g] || {})[o.id];
                if (q > 0) {
                  const qq = o.qty ? Math.min(99, q) : 1;
                  lines.push({
                    sid: i.id,
                    title: i.title,
                    g,
                    kind,
                    id: o.id,
                    name: o.name || (kind === 'plan' ? '方案' : '加購'),
                    unit: o.unit,
                    price: num(o.price),
                    qty: qq,
                    sub: num(o.price) * qq,
                    canQty: !!o.qty,
                  });
                }
              }),
            );
          });
          lines.forEach((l) => (subBy[l.sid] = (subBy[l.sid] || 0) + l.sub));
          const subtotal = lines.reduce((t, l) => t + l.sub, 0),
            discs = (S.site.discounts || []).map((d) => {
              const base = d.scope === 'all' ? subtotal : subBy[d.scope] || 0,
                picked = d.auto || CART.discounts.includes(d.id),
                met = base > 0 && base >= num(d.min),
                amount =
                  picked && met
                    ? d.type === 'percent'
                      ? Math.round((base * num(d.value)) / 100)
                      : Math.min(num(d.value), base)
                    : 0;
              return { d, base, picked, met, amount };
            }),
            off = Math.min(
              subtotal,
              discs.reduce((t, x) => t + x.amount, 0),
            );
          return { lines, subtotal, discs, off, total: Math.max(0, subtotal - off) };
        }
        const optPrice = (o) =>
          `<span class="op">${o.orig !== '' && num(o.orig) > num(o.price) ? `<s>${money(num(o.orig))}</s> ` : ''}<b>${num(o.price) === 0 ? '免費' : money(num(o.price))}</b>${o.unit ? `<small>/${esc(o.unit)}</small>` : ''}</span>`;
        const qtyBtns = (sid, g, id, q) =>
          `<span class="qty"><button type="button" data-act="cqty" data-s="${sid}" data-g="${g}" data-o="${id}" data-d="-1" aria-label="減少">−</button>${q != null ? `<b>${q}</b>` : ''}<button type="button" data-act="cqty" data-s="${sid}" data-g="${g}" data-o="${id}" data-d="1" aria-label="增加">＋</button></span>`;

        /* 勾選「可選數量」時，直接顯示 − / 數量 / ＋，方便閱覽者重複增加數量 */
        const optBtn = (i, g, o, q) => {
          const on = q > 0;
          return `<div class="opt ${on ? 'on' : ''}"><button type="button" class="ock" role="checkbox" aria-checked="${on}" data-act="cop" data-s="${i.id}" data-g="${g}" data-o="${o.id}"><span class="ob">${on ? '■' : '□'}</span><span class="on2"><b>${esc(o.name || (g === 'plans' ? '方案' : '加購'))}</b>${o.note ? `<small>${esc(o.note)}</small>` : ''}</span></button>${o.qty ? qtyBtns(i.id, g, o.id, q || 0) : ''}${optPrice(o)}</div>`;
        };
        const discLabel = (d) =>
          d.type === 'percent' ? `折 ${num(d.value)}%` : `折抵 ${money(num(d.value))}`;
        function discOpt(x) {
          const d = x.d,
            on = x.picked && x.met,
            hint = d.auto
              ? x.met
                ? '已自動套用'
                : d.min
                  ? `未達條件（滿 ${money(num(d.min))}）`
                  : '請先選擇項目'
              : x.met
                ? ''
                : x.base === 0
                  ? '請先選擇項目'
                  : `再 ${money(Math.max(0, num(d.min) - x.base))} 即可使用`,
            sub = [d.min ? `滿 ${money(num(d.min))} 可用` : '', hint, d.note]
              .filter(Boolean)
              .map(esc)
              .join(' ');
          return `<button type="button" class="opt dopt ${on ? 'on' : ''} ${x.met || d.auto ? '' : 'off'}" role="checkbox" aria-checked="${on}" data-act="cdisc" data-id="${d.id}" ${d.auto ? 'disabled' : ''}><span class="ob">${on ? '■' : '□'}</span><span class="on2"><b>${esc(d.name)}</b>${sub ? `<small>${sub}</small>` : ''}</span><span class="op"><b>${x.amount ? '−' + money(x.amount) : discLabel(d)}</b></span></button>`;
        }
        function selBlock(i) {
          const pl = i.plans || [],
            ad = i.addons || [];
          if (!pl.length && !ad.length) return '';
          const c = CART.items[i.id] || { plans: {}, addons: {} },
            all = calc(),
            dsc = all.discs
              .filter((x) => x.d.scope === i.id)
              .map(discOpt)
              .join(''),
            sub = all.lines.filter((l) => l.sid === i.id).reduce((t, l) => t + l.sub, 0);
          return `<section class="calc" id="calc-sel"><h3>報價試算：選擇方案與加購</h3>${pl.length ? `<div class="og"><div class="ol">方案（可複選）</div>${pl.map((p) => optBtn(i, 'plans', p, (c.plans || {})[p.id] || 0)).join('')}</div>` : ''}${ad.length ? `<div class="og"><div class="ol">加購（可複選）</div>${ad.map((a) => optBtn(i, 'addons', a, (c.addons || {})[a.id] || 0)).join('')}</div>` : ''}${dsc ? `<div class="og"><div class="ol">折扣（符合條件才能使用）</div>${dsc}</div>` : ''}<div class="csub"><span>這項服務已選：<b>${money(sub)}</b></span><button type="button" class="btn sm pri" data-act="cartopen" data-ev="cart-open">查看試算單</button></div></section>`;
        }
        const optRow = (o, k, l) =>
          `<div class="orow"><div class="orow-main"><input data-ol="${l}" data-ok="${k}" data-of="name" value="${esc(o.name)}" placeholder="${l === 'plans' ? '方案名稱' : '加購名稱'}" aria-label="名稱"><input data-ol="${l}" data-ok="${k}" data-of="price" inputmode="numeric" value="${esc(o.price)}" placeholder="價格" aria-label="價格"><input data-ol="${l}" data-ok="${k}" data-of="unit" value="${esc(o.unit)}" placeholder="單位" aria-label="單位"><input data-ol="${l}" data-ok="${k}" data-of="orig" inputmode="numeric" value="${esc(o.orig)}" placeholder="原價" aria-label="原價（可空）"></div><div class="orow-extra"><input data-ol="${l}" data-ok="${k}" data-of="note" value="${esc(o.note)}" placeholder="備註（可空）" aria-label="備註"><label class="oq"><input type="checkbox" data-ol="${l}" data-ok="${k}" data-of="qty" ${o.qty ? 'checked' : ''}> 可選數量</label><span class="gh" draggable="true" data-drag="opt" data-l="${l}" data-k="${k}" title="拖曳調整順序">⠿</span><button class="btn sm dg" data-act="oldel" data-l="${l}" data-k="${k}" title="刪除">✕</button></div></div>`;
        const planEditor = (i) =>
          `<details class="eds dset"><summary>方案與加購（報價試算）${(i.plans || []).length + (i.addons || []).length ? ' · ' + ((i.plans || []).length + (i.addons || []).length) + ' 項' : ''}</summary><div class="plan-ed"><p class="hint">勾選「可選數量」後，訪客可用 −/＋ 調整數量。方案可複選。</p><div class="ol">方案</div>${(i.plans || []).map((o, k) => optRow(o, k, 'plans')).join('')}<button class="btn sm" data-act="oladd" data-l="plans">＋ 新增方案</button><div class="ol" style="margin-top:12px">加購</div>${(i.addons || []).map((o, k) => optRow(o, k, 'addons')).join('')}<button class="btn sm" data-act="oladd" data-l="addons">＋ 新增加購</button></div></details>`;

        function liveSel() {
          const it = I(),
            el = $('#calc-sel');
          if (it && el) el.outerHTML = selBlock(it);
          renderFab();
        }
        function cartChanged() {
          cartTidy();
          saveCart();
          const it = I(),
            el = $('#calc-sel');
          if (it && el) el.outerHTML = selBlock(it);
          renderFab();
          const sh = $('#cartsheet');
          if (sh && !sh.hidden) renderSheet();
        }
        function renderFab() {
          let f = $('#cartfab');
          const c = calc(),
            has = c.lines.length > 0; /* 沒有選任何項目就不顯示 */
          document.body.classList.toggle('has-cart', has);
          if (!has) return f && f.remove();
          if (!f) {
            f = document.createElement('button');
            f.id = 'cartfab';
            f.type = 'button';
            f.dataset.act = 'cartopen';
            document.body.appendChild(f);
          }
          f.innerHTML = `<span>試算單</span><span class="cf-n">${c.lines.length}</span><b>${money(c.total)}</b>`;
          f.setAttribute('aria-label', `開啟報價試算單，目前 ${c.lines.length} 項，合計 ${money(c.total)}`);
        }
        function ensureSheet() {
          if ($('#cartsheet')) return;
          const sh = document.createElement('div');
          sh.id = 'cartsheet';
          sh.className = 'sheet';
          sh.hidden = true;
          sh.innerHTML =
            '<div class="sh-bg" data-act="cartclose"></div><aside class="sh-p" role="dialog" aria-modal="true" aria-label="報價試算單"></aside>';
          document.body.appendChild(sh);
        }
        function renderSheet() {
          const c = calc(),
            grp = {};
          c.lines.forEach((l) => (grp[l.sid] = grp[l.sid] || []).push(l));
          const body = c.lines.length
              ? Object.keys(grp)
                  .map((sid) => {
                    const it = itemOf(sid);
                    return `<div class="sg"><a class="sg-t" href="#/s/${sid}" data-act="cartclose">${esc(it.title)}</a>${grp[
                      sid
                    ]
                      .map(
                        (l) =>
                          `<div class="sl"><span>${esc(l.name)}${l.canQty ? ` ×${l.qty}` : ''}</span>${l.canQty ? qtyBtns(sid, l.g, l.id, null) : ''}<b>${money(l.sub)}</b><button type="button" class="x" data-act="crm" data-s="${sid}" data-g="${l.g}" data-o="${l.id}" aria-label="移除">✕</button></div>`,
                      )
                      .join(
                        '',
                      )}</div>`;
                  })
                  .join('')
              : '<p class="hint">尚未選擇項目。到各服務頁勾選方案與加購，這裡會自動計算。</p>',
            dl = c.discs
              .filter((x) => (x.d.scope === 'all' ? c.subtotal > 0 : x.base > 0))
              .map(discOpt)
              .join(''),
            off = c.lines.length ? '' : 'disabled';
          $('#cartsheet .sh-p').innerHTML =
            `<div class="sh-h"><h3>報價試算單</h3><button type="button" class="x" data-act="cartclose" aria-label="關閉">✕</button></div><div class="sh-b">${body}${dl ? `<div class="sg"><div class="sg-t">折扣（符合條件才能使用）</div>${dl}</div>` : ''}</div><div class="sh-f"><div class="sl"><span>小計</span><b>${money(c.subtotal)}</b></div>${c.off ? `<div class="sl"><span>折扣</span><b>−${money(c.off)}</b></div>` : ''}<div class="sl tot"><span>預估總額</span><b>${money(c.total)}</b></div>${S.site.quoteNote ? `<p class="hint" style="margin:6px 0 10px">${esc(S.site.quoteNote)}</p>` : ''}<div class="row">${hasFormEndpoint() ? `<button type="button" class="btn pri" style="flex:1 1 100%" data-act="inquire" data-ev="cart-inquire" ${off}>洽詢合作</button>` : ''}</div><div class="sh-acts"><button type="button" class="btn ${hasFormEndpoint() ? '' : 'pri'}" data-act="cpdf" data-ev="cart-pdf" ${off}>下載報價單</button><button type="button" class="btn" data-act="ccopy" data-ev="cart-copy" ${off}>複製內容</button><button type="button" class="btn dg" data-act="cclear" ${off}>清空</button></div></div>`;
        }
        /* 面板開啟時：背景設為 inert（鍵盤與讀屏軟體進不去）、焦點移進面板；關閉後還給原本的按鈕 */
        let lastFocus = null;
        const INERT_SEL = ['#app', '#mbar', '#mdock', '#cartfab'];
        let a11yPanel = null,
          a11yTrap = null;
        function a11yFocusables(panel) {
          return $$('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', panel).filter(
            (el) => el.offsetParent !== null || el === panel,
          );
        }
        function a11yOpen(panel) {
          if (!lastFocus) lastFocus = document.activeElement;
          INERT_SEL.forEach((q) => $$(q).forEach((e) => e.setAttribute('inert', '')));
          a11yPanel = panel || null;
          if (a11yTrap) {
            document.removeEventListener('keydown', a11yTrap, true);
            a11yTrap = null;
          }
          if (panel) {
            panel.setAttribute('tabindex', '-1');
            panel.focus({ preventScroll: true });
            a11yTrap = (e) => {
              if (e.key !== 'Tab' || !a11yPanel) return;
              const list = a11yFocusables(a11yPanel);
              if (!list.length) {
                e.preventDefault();
                a11yPanel.focus({ preventScroll: true });
                return;
              }
              const first = list[0],
                last = list[list.length - 1];
              if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
              } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
              }
            };
            document.addEventListener('keydown', a11yTrap, true);
          }
        }
        function a11yClose() {
          if (a11yTrap) {
            document.removeEventListener('keydown', a11yTrap, true);
            a11yTrap = null;
          }
          a11yPanel = null;
          INERT_SEL.forEach((q) => $$(q).forEach((e) => e.removeAttribute('inert')));
          const f = lastFocus;
          lastFocus = null;
          if (f && f.isConnected && f !== document.body) f.focus({ preventScroll: true });
        }
        /* 常見問題：展開一題時，其他題自動收起（舊瀏覽器不支援 name 手風琴時的備援） */
        document.addEventListener(
          'toggle',
          (e) => {
            const d = e.target;
            if (!d.matches || !d.matches('details.fq') || !d.open) return;
            $$('details.fq[open]').forEach((o) => o !== d && (o.open = false));
            requestAnimationFrame(() => {
              const top = d.getBoundingClientRect().top;
              if (top < 70 || top > innerHeight * 0.8) d.scrollIntoView({ block: 'center', behavior: 'smooth' });
            });
          },
          true,
        );
        /* 圖片放大（只在瀏覽模式；同一區塊的圖片可左右切換） */
        const LB = { list: [], i: 0 };
        function ensureLb() {
          let lb = $('#lb');
          if (lb) return lb;
          lb = document.createElement('div');
          lb.id = 'lb';
          lb.hidden = true;
          lb.innerHTML =
            '<div class="lb-box" role="dialog" aria-modal="true" aria-label="圖片放大檢視"><img alt=""><button type="button" class="lb-b lb-x" aria-label="關閉">✕</button><button type="button" class="lb-b lb-p" aria-label="上一張">‹</button><button type="button" class="lb-b lb-n" aria-label="下一張">›</button><div class="lb-c"></div></div>';
          document.body.appendChild(lb);
          lb.addEventListener('click', (e) => {
            if (e.target.closest('.lb-p')) lbStep(-1);
            else if (e.target.closest('.lb-n')) lbStep(1);
            else closeLb();
          });
          let sx = 0;
          lb.addEventListener('touchstart', (e) => (sx = e.touches[0].clientX), { passive: true });
          lb.addEventListener(
            'touchend',
            (e) => {
              const dx = e.changedTouches[0].clientX - sx;
              if (Math.abs(dx) > 50) lbStep(dx < 0 ? 1 : -1);
            },
            { passive: true },
          );
          return lb;
        }
        function lbShow() {
          const lb = $('#lb'),
            it = LB.list[LB.i];
          $('img', lb).src = it.src;
          $('img', lb).alt = it.alt;
          $('.lb-c', lb).textContent = (it.alt || '') + (LB.list.length > 1 ? `　${LB.i + 1} / ${LB.list.length}` : '');
          $('.lb-p', lb).style.display = $('.lb-n', lb).style.display = LB.list.length > 1 ? '' : 'none';
        }
        function lbStep(d) {
          if (LB.list.length < 2) return;
          LB.i = (LB.i + d + LB.list.length) % LB.list.length;
          lbShow();
        }
        function openLb() {
          const lb = ensureLb();
          lbShow();
          lb.hidden = false;
          document.body.classList.add('lb-open');
          a11yOpen($('.lb-box', lb));
        }
        function closeLb() {
          const lb = $('#lb');
          if (!lb || lb.hidden) return;
          lb.hidden = true;
          document.body.classList.remove('lb-open');
          a11yClose();
        }
        document.addEventListener('click', (e) => {
          const im = e.target.closest && e.target.closest('.simg > img, .car-s:not(.vid) img, .le-c > img.bk-img');
          if (!im || EDIT) return;
          const car = im.closest('.car'),
            imgs = car ? $$('.car-s:not(.vid) img', car) : [...im.parentElement.children].filter((x) => x.tagName === 'IMG' && x.classList.contains('bk-img') === im.classList.contains('bk-img'));
          LB.list = imgs.map((x) => ({ src: x.currentSrc || x.src, alt: x.alt }));
          LB.i = imgs.indexOf(im);
          openLb();
        });
        document.addEventListener('keydown', (e) => {
          const lb = $('#lb');
          if (!lb || lb.hidden) return;
          if (e.key === 'ArrowLeft') lbStep(-1);
          else if (e.key === 'ArrowRight') lbStep(1);
          else if (e.key === 'Escape') closeLb();
        });
        /* 把圖片（或 YouTube 連結）拖進服務頁的內容區塊，就會自動加入 */
        const hasFiles = (e) => e.dataTransfer && [...e.dataTransfer.types].includes('Files');
        document.addEventListener('dragover', (e) => {
          if (!EDIT || !hasFiles(e)) return;
          e.preventDefault();
          const sec = e.target.closest && e.target.closest('[data-mown]');
          $$('.drop-on').forEach((x) => x !== sec && x.classList.remove('drop-on'));
          if (sec) sec.classList.add('drop-on');
        });
        document.addEventListener('dragleave', (e) => {
          if (!e.relatedTarget) $$('.drop-on').forEach((x) => x.classList.remove('drop-on'));
        });
        document.addEventListener('drop', async (e) => {
          if (!EDIT || !e.dataTransfer) return;
          $$('.drop-on').forEach((x) => x.classList.remove('drop-on'));
          const host = e.target.closest && e.target.closest('[data-mown]'),
            files = [...e.dataTransfer.files].filter((f) => f.type.startsWith('image/')),
            txt = (e.dataTransfer.getData('text/uri-list') || e.dataTransfer.getData('text/plain') || '').trim();
          if (hasFiles(e)) e.preventDefault();
          const sc = host ? mediaObj(host.dataset.mown, +host.dataset.mk) : null;
          if (!sc) return;
          sc.imgs = sc.imgs || [];
          sc.vids = sc.vids || [];
          const done = () => {
            if (/^x?[pn]/.test(host.dataset.mown)) stampBoard();
            touch();
            R();
          };
          if (files.length) {
            e.preventDefault();
            toast('圖片處理中…');
            const out = [];
            for (const f of files.slice(0, 12)) {
              try {
                out.push(await readImg(f, 900));
              } catch (x) {
                toast(`「${f.name}」無法讀取`);
              }
            }
            if (out.length) {
              sc.imgs.push(...out);
              done();
              toast(`已加入 ${out.length} 張圖片`);
            }
          } else if (ytParse(txt)) {
            e.preventDefault();
            sc.vids.push(txt);
            done();
            toast('已加入影片');
          }
        });
        document.addEventListener('change', (e) => {
          if (EDIT && e.target.dataset && e.target.dataset.cat !== undefined) {
            /* 只更新分類頁籤與文章清單；整頁重畫會讓「＋ 新增分類」的點擊失效 */
            const lp = S.site.pages[+e.target.dataset.pk];
            if (lp) logRefresh(lp);
          } else if (EDIT && e.target.dataset && (e.target.dataset.vid !== undefined || e.target.dataset.led === 'date')) softLog();
        });
        let logQT = 0,
          svcQT = 0;
        document.addEventListener('input', (e) => {
          if (e.target.id === 'svcq') {
            clearTimeout(svcQT);
            svcQT = setTimeout(() => {
              svcQ = e.target.value;
              const keep = e.target.selectionStart;
              R();
              const el = $('#svcq');
              if (el) {
                el.focus();
                try {
                  el.setSelectionRange(keep, keep);
                } catch (x) {}
              }
            }, 180);
            return;
          }
          if (e.target.id !== 'logq') return;
          const p = pageOf(routePage());
          if (!p) return;
          clearTimeout(logQT);
          logQT = setTimeout(() => {
            LOGS[p.id] = { ...(LOGS[p.id] || { cat: '' }), q: e.target.value, so: true };
            LOGN[p.id] = 10;
            logRefresh(p);
          }, 140);
        });
        document.addEventListener('keydown', (e) => {
          if (e.target.id === 'svcq' && e.key === 'Escape' && e.target.value) {
            svcQ = '';
            R();
            const el = $('#svcq');
            if (el) el.focus();
            return;
          }
          if (e.target.id === 'logq' && e.key === 'Escape' && e.target.value) {
            e.target.value = '';
            e.target.dispatchEvent(new Event('input', { bubbles: true }));
          }
        });
        function openSheet() {
          ensureSheet();
          renderSheet();
          $('#cartsheet').hidden = false;
          document.body.classList.add('sheet-open');
          a11yOpen($('#cartsheet .sh-p'));
        }
        function closeSheet() {
          const sh = $('#cartsheet');
          if (sh) sh.hidden = true;
          document.body.classList.remove('sheet-open');
          a11yClose();
        }
        document.addEventListener('keydown', (e) => {
          if (e.key === 'Escape') {
            closeSheet();
            closeInq();
            closeMobileDrawer();
            closeLb();
          }
        });
        addEventListener('hashchange', () => {
          closeLb();
          closeInq();
          closeSheet();
          closeMobileDrawer();
        });
        function copyQuote() {
          const c = calc(),
            s = S.site,
            lines = [`${s.brand || s.title} 報價試算`, ''];
          let last = '';
          c.lines.forEach((l) => {
            if (l.sid !== last) lines.push(`【${l.title}】`);
            last = l.sid;
            lines.push(`  ${l.name}${l.canQty ? ` ×${l.qty}` : ''} ${money(l.sub)}`);
          });
          c.discs
            .filter((x) => x.amount)
            .forEach((x) => lines.push(`折扣：${x.d.name} −${money(x.amount)}`));
          lines.push('', `預估總額：${money(c.total)}`);
          if (s.quoteNote) lines.push(s.quoteNote);
          const text = lines.join('\n'),
            done = () => toast('已複製，可以貼到委託表單或訊息裡');
          if (navigator.clipboard && navigator.clipboard.writeText)
            navigator.clipboard.writeText(text).then(done, () => toast('複製失敗，請改用下載 PDF'));
          else {
            const t = document.createElement('textarea');
            t.value = text;
            document.body.appendChild(t);
            t.select();
            try {
              document.execCommand('copy');
              done();
            } catch (x) {
              toast('複製失敗，請改用下載 PDF');
            }
            t.remove();
          }
        }
        /* 行動按鈕：可見清單（連結或洽詢表單） */
        /* 洽詢類按鈕：保留箭頭，手機固定在底部 */
        const isInq = (x) => !!x.inq || /洽詢/.test(x.text || '');
        function heroVis() {
          const s = S.site;
          return (s.heroBtns || [])
            .map((x, i) => ({ x, i }))
            .filter(({ x }) => {
              const m = !x.inq && /^#\/p\/([\w-]+)$/.exec(x.href || '');
              return x.text && ((x.inq && hasFormEndpoint()) || x.href) && !(m && !pageOf(m[1]));
            });
        }
        function heroDlg(k) {
          const h = S.site.heroBtns[k],
            cur = h.inq && h.inq.sid ? `${h.inq.sid}|${h.inq.g}|${h.inq.id}` : '',
            grp = S.items
              .map((i) => {
                const o = (g, tag) =>
                  (i[g] || [])
                    .map((x) => {
                      const val = `${i.id}|${g}|${x.id}`;
                      return `<option value="${esc(val)}" ${val === cur ? 'selected' : ''}>${tag}${esc(x.name || '未命名')}（${num(x.price) ? money(num(x.price)) : '免費'}）</option>`;
                    })
                    .join('');
                const body = o('plans', '') + o('addons', '加購：');
                return body ? `<optgroup label="${esc(i.title)}${i.status === 'hidden' ? '（隱藏）' : i.status === 'soon' ? '（尚未開始）' : ''}">${body}</optgroup>` : '';
              })
              .join('');
          const pgs = S.site.pages || [],
            pid = !h.inq && /^#\/p\/([\w-]+)$/.exec(h.href || ''),
            onPage = !!(pid && pageOf(pid[1]));
          const d = modal(
            '行動按鈕設定',
            `${fl('點擊後的動作', `<select name="hmode" style="width:100%"><option value="link" ${h.inq || onPage ? '' : 'selected'}>開啟網址／站內連結</option>${pgs.length ? `<option value="page" ${onPage ? 'selected' : ''}>開啟我的分頁</option>` : ''}<option value="inq" ${h.inq ? 'selected' : ''}>開啟「洽詢合作」表單</option></select>`)}
<div data-sec="link">${fl('連結網址（可填 https://… 或站內連結，例如 #/s/服務代碼）', inp('href', h.href, 'https://…'))}</div>
<div data-sec="page">${fl('選擇分頁', `<select name="hpage" style="width:100%">${pgs.map((p) => `<option value="${esc(p.id)}" ${onPage && pid[1] === p.id ? 'selected' : ''}>${esc(p.title || '未命名分頁')}</option>`).join('')}</select>`)}</div>
          <div data-sec="inq">${fl('自動帶入表單的項目（例如：免費語音諮詢）', `<select name="hinq" style="width:100%"><option value="">（不指定，改帶入訪客試算單的項目）</option>${grp}</select>`)}<p class="hint">訪客點按鈕後，會直接開啟洽詢表單，並自動帶入上面選的項目與價格。需要先在「網站與按鈕特效設定」填入留言接收網址（Formspree）。</p></div>`,
            '儲存',
            (d) => {
              const mode = $('[name=hmode]', d).value;
              if (mode === 'inq') {
                const v = $('[name=hinq]', d).value;
                if (v) {
                  const [sid, g, id] = v.split('|');
                  h.inq = { sid, g, id };
                } else h.inq = { cart: true };
              } else if (mode === 'page') {
                delete h.inq;
                h.href = '#/p/' + $('[name=hpage]', d).value;
              } else {
                delete h.inq;
                const t = $('[name=href]', d).value.trim();
                h.href = t && !/^(https?:|mailto:|#|\/)/i.test(t) ? nh(t) : t;
              }
              touch();
              R();
            },
          );
          const sync = () => {
            const m = $('[name=hmode]', d).value;
            $('[data-sec=link]', d).style.display = m === 'link' ? '' : 'none';
            $('[data-sec=page]', d).style.display = m === 'page' ? '' : 'none';
            $('[data-sec=inq]', d).style.display = m === 'inq' ? '' : 'none';
          };
          $('[name=hmode]', d).addEventListener('change', sync);
          sync();
        }
        function statusDlg(i) {
          const st = i.status || '',
            sst = ['solid', 'under'].includes(i.sealStyle) ? i.sealStyle : 'stripe',
            col = i.sealColor || SEAL_DEF,
            seg = (v, t) =>
              `<label class="seg"><input type="radio" name="ist" value="${v}" ${st === v ? 'checked' : ''}><span>${t}</span></label>`,
            sty = (v, t, cls) =>
              `<label class="sty"><input type="radio" name="sst" value="${v}" ${sst === v ? 'checked' : ''}><span class="sty-b"><b>${t}</b><span class="seal-pv"><span class="seal ${cls}"><span>暫停服務</span></span></span></span></label>`,
            presets = ['尚未開始', '暫停服務', '售完', '尚未開賣', '即將推出'],
            swatches = ['#f2c230', '#f97316', '#e11d48', '#f5f5f5', '#9ca3af', '#1b1b1b'];
          const d = modal(
            '顯示狀態：' + (i.title || '服務'),
            `<div class="stdlg sealvars" style="${sealVars(i)}">
<div class="seg-row">${seg('', '正常顯示')}${seg('soon', '尚未開始')}${seg('hidden', '隱藏')}</div>
<p class="st-desc" id="stdesc"></p>
<div class="st-soon" id="stsoon">
<div class="fl">封條文字<input name="soonText" maxlength="12" value="${esc(i.soonText || '')}" placeholder="尚未開始"></div>
<div class="chips" id="stchips">${presets.map((p) => `<button type="button" class="chip" data-t="${p}">${p}</button>`).join('')}</div>
<div class="fl" style="margin:16px 0 6px">封條款式</div>
<div class="sty-grid">${sty('stripe', '款式一：黃黑斜紋＋文字牌', '')}${sty('solid', '款式二：純色封條＋文字', 'solid')}${sty('under', '款式三：純色封條＋底部斜紋', 'solid under')}</div>
<div class="fl" style="margin:16px 0 6px">封條顏色</div>
<div class="row" id="stsw">${swatches.map((c) => `<button type="button" class="sw" data-c="${c}" style="background:${c}" aria-label="${c}"></button>`).join('')}<input type="color" name="sealColor" value="${esc(col)}" aria-label="自訂顏色"><button type="button" class="btn sm" id="sealreset">恢復預設</button></div>
</div></div>`,
            '儲存',
            (dd) => {
              i.status = $('[name=ist]:checked', dd).value;
              i.soonText = $('[name=soonText]', dd).value.trim();
              i.sealStyle = $('[name=sst]:checked', dd).value;
              const c = $('[name=sealColor]', dd).value;
              i.sealColor = c.toLowerCase() === SEAL_DEF ? '' : c;
              touch();
              R();
            },
          );
          const box = $('.sealvars', d),
            ci = $('[name=sealColor]', d),
            desc = {
              '': '卡片與頁面對訪客正常開放。',
              soon: '卡片變暗灰並蓋上封條，訪客看得到但無法點開。',
              hidden: '訪客完全看不到這張卡片和頁面，只有後台看得到。',
            },
            sync = () => {
              const v = $('[name=ist]:checked', d).value;
              $('#stdesc', d).textContent = desc[v];
              $('#stsoon', d).style.display = v === 'soon' ? '' : 'none';
            },
            paint = (c) => {
              ci.value = c;
              box.style.setProperty('--sealc', c);
              box.style.setProperty('--sealt', sealInk(c));
            };
          d.addEventListener('change', (e) => e.target.name === 'ist' && sync());
          ci.addEventListener('input', () => paint(ci.value));
          $('#stchips', d).addEventListener('click', (e) => {
            const c = e.target.closest('.chip');
            if (c) $('[name=soonText]', d).value = c.dataset.t;
          });
          $('#stsw', d).addEventListener('click', (e) => {
            const c = e.target.closest('.sw');
            if (c) paint(c.dataset.c);
          });
          $('#sealreset', d).addEventListener('click', () => paint(SEAL_DEF));
          sync();
        }
        /* 快速洽詢：行動按鈕直接帶入指定項目（不動訪客的試算單） */
        let INQ_PRE = null;
        function quickCalc(p) {
          const i = S.items.find((x) => x.id === p.sid),
            o = i && (i[p.g] || []).find((x) => x.id === p.id);
          if (!o) return null;
          const price = num(o.price);
          return {
            lines: [
              {
                sid: i.id,
                title: i.title,
                g: p.g,
                kind: p.g === 'plans' ? 'plan' : 'addon',
                id: o.id,
                name: o.name || (p.g === 'plans' ? '方案' : '加購'),
                unit: o.unit,
                price,
                qty: 1,
                sub: price,
                canQty: false,
              },
            ],
            subtotal: price,
            discs: [],
            off: 0,
            total: price,
          };
        }
        /* 只有指定項目、試算單是空的 → 單純洽詢；試算單有內容 → 指定項目 + 試算單一起帶入 */
        const inqQuick = () => (INQ_PRE && INQ_PRE.sid && !calc().lines.length ? quickCalc(INQ_PRE) : null);
        const inqC = () => {
          const base = calc(),
            q = INQ_PRE && INQ_PRE.sid ? quickCalc(INQ_PRE) : null;
          if (!q || base.lines.some((l) => l.sid === q.lines[0].sid && l.kind === q.lines[0].kind && l.id === q.lines[0].id)) return base;
          const lines = [...q.lines, ...base.lines],
            order = [];
          lines.forEach((l) => order.includes(l.sid) || order.push(l.sid));
          lines.sort((a, b) => order.indexOf(a.sid) - order.indexOf(b.sid));
          return { lines, subtotal: base.subtotal + q.subtotal, discs: base.discs, off: base.off, total: base.total + q.total };
        };
        async function copyText(t) {
          try {
            await navigator.clipboard.writeText(t);
          } catch (err) {
            const ta = document.createElement('textarea');
            ta.value = t;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            ta.remove();
          }
        }
        /* 防濫用：送出太快（機器人）或短時間重複送出都會擋下 */
        function spamBlock(t0) {
          if (t0 && Date.now() - t0 < 2500) return '請稍候幾秒再送出';
          let a = [];
          try {
            a = JSON.parse(localStorage.getItem('sv-sent') || '[]');
          } catch (e) {}
          const now = Date.now();
          return a.filter((x) => now - x < 600000).length >= 3 ? '送出次數過多，請 10 分鐘後再試' : '';
        }
        function spamMark() {
          try {
            const now = Date.now(),
              a = JSON.parse(localStorage.getItem('sv-sent') || '[]').filter((x) => now - x < 600000);
            a.push(now);
            localStorage.setItem('sv-sent', JSON.stringify(a));
          } catch (e) {}
        }
        let INQ_T0 = 0,
          LAST_INQ = '';
        const m0 = (n) => (n ? money(n) : '免費');

        /* ---------- 洽詢合作表單（帶入報價單，送出後整理成 E-mail） ---------- */
        const INQ = { name: '', email: '', company: '', game: '', gtype: '', stage: '', need: '', when: '', extra: '', agree: false };
        try {
          const dr = JSON.parse(localStorage.getItem('sv-inq') || '{}');
          ['name', 'email', 'company', 'game', 'gtype', 'stage', 'need', 'when', 'extra'].forEach((k) => {
            if (typeof dr[k] === 'string') INQ[k] = dr[k];
          });
        } catch (e) {}
        let inqSaveT = 0;
        function saveInq() {
          clearTimeout(inqSaveT);
          inqSaveT = setTimeout(() => {
            try {
              const o = { ...INQ };
              delete o.agree;
              localStorage.setItem('sv-inq', JSON.stringify(o));
            } catch (e) {}
          }, 400);
        }
        function ensureInq() {
          if ($('#inqsheet')) return;
          const sh = document.createElement('div');
          sh.id = 'inqsheet';
          sh.className = 'sheet';
          sh.hidden = true;
          sh.innerHTML =
            '<div class="sh-bg" data-act="inqclose"></div><aside class="sh-p inq-p" role="dialog" aria-modal="true" aria-label="洽詢合作"></aside>';
          document.body.appendChild(sh);
        }
        function inqQuoteHtml() {
          const c = inqC(),
            grp = {};
          c.lines.forEach((l) => (grp[l.sid] = grp[l.sid] || []).push(l));
          const rows = Object.keys(grp)
            .map(
              (sid) =>
                `<div class="iq-g"><b>${esc(grp[sid][0].title)}</b>${grp[sid]
                  .map(
                    (l) =>
                      `<div class="iq-l"><span>${esc(l.name)}${l.canQty ? ` ×${l.qty}` : ''}</span><b>${m0(l.sub)}</b></div>`,
                  )
                  .join('')}</div>`,
            )
            .join('');
          const dsc = c.discs
            .filter((x) => x.amount)
            .map((x) => `<div class="iq-l"><span>折扣：${esc(x.d.name)}</span><b>−${money(x.amount)}</b></div>`)
            .join('');
          return `<div class="iq-q"><div class="iq-qh"><span>${inqQuick() ? '你要洽詢的項目' : '你選擇的方案與報價'}</span>${inqQuick() ? '' : '<button type="button" class="iq-edit" data-act="inqback">修改項目</button>'}</div>${rows}${dsc}<div class="iq-l iq-t"><span>${inqQuick() ? '費用' : '預估總額'}</span><b>${m0(c.total)}</b></div></div>`;
        }
        function renderInq() {
          const s = S.site,
            opts = (arr, cur) =>
              `<option value="">請選擇（可不填）</option>${(arr || [])
                .map((o) => `<option value="${esc(o)}" ${o === cur ? 'selected' : ''}>${esc(o)}</option>`)
                .join('')}`,
            brand = esc(s.brand || s.title || '本工作室');
          $('#inqsheet .sh-p').innerHTML = `<div class="sh-h"><h3>洽詢合作</h3><button type="button" class="x" data-act="inqclose" aria-label="關閉">✕</button></div>
<form id="inqf" class="inq-f" autocomplete="on">
<div class="sh-b inq">
${inqQuoteHtml()}
<div class="iq-s"><h4><i>1</i>聯絡方式</h4>
<label><span>姓名／稱呼 <em>*</em></span><input name="name" required maxlength="60" autocomplete="name" value="${esc(INQ.name)}"></label>
<label><span>Email <em>*</em></span><input name="email" type="email" required maxlength="120" autocomplete="email" inputmode="email" value="${esc(INQ.email)}"></label>
<label>公司／團隊名稱<input name="company" maxlength="80" autocomplete="organization" value="${esc(INQ.company)}"></label></div>
<div class="iq-s"><h4><i>2</i>遊戲專案資訊</h4>
<label>遊戲名稱<input name="game" maxlength="80" value="${esc(INQ.game)}"></label>
<label>遊戲類型<select name="gtype">${opts(s.inqTypes, INQ.gtype)}</select></label>
<label>目前開發階段<select name="stage">${opts(s.inqStages, INQ.stage)}</select></label></div>
<div class="iq-s"><h4><i>3</i>委託需求</h4>
<label>希望協助的內容<textarea name="need" rows="5" maxlength="3000" placeholder="請描述想委託的內容、風格或目標…">${esc(INQ.need)}</textarea></label>
<label>預計希望完成的時間<input name="when" maxlength="120" placeholder="例如：2027 年 3 月前" value="${esc(INQ.when)}"></label>
<label>補充資訊／參考網址<textarea name="extra" rows="3" maxlength="2000">${esc(INQ.extra)}</textarea></label></div>
<input name="botcheck" tabindex="-1" autocomplete="off" style="display:none">
<label class="iq-ck"><input type="checkbox" name="agree" required ${INQ.agree ? 'checked' : ''}><span>我確認以上資訊可供${brand}聯繫及評估本次委託。</span></label>
<p class="hint" style="margin:0">填寫內容會暫存在這個瀏覽器，送出後會自動清除。</p>
</div>
<div class="sh-f"><button type="submit" class="btn pri" style="width:100%">送出洽詢</button></div>
</form>`;
        }
        function openInq() {
          ensureInq();
          renderInq();
          $('#inqsheet').hidden = false;
          INQ_T0 = Date.now();
          document.body.classList.add('sheet-open');
          a11yOpen($('#inqsheet .sh-p'));
        }
        function closeInq() {
          const sh = $('#inqsheet');
          if (sh) sh.hidden = true;
          document.body.classList.remove('sheet-open');
          a11yClose();
        }
        function inqMessage(v) {
          const s = S.site,
            c = inqC(),
            brand = s.brand || s.title || '',
            ln = [],
            F = (k, x) => {
              x = (x || '').trim();
              if (x.includes('\n')) ln.push(`${k}：`, x);
              else ln.push(`${k}：${x || '（未填）'}`);
            };
          ln.push(`【報價洽詢】${brand}`, '', '■ 聯絡方式');
          F('姓名／稱呼', v.name);
          F('Email', v.email);
          F('公司／團隊名稱', v.company);
          ln.push('', '■ 遊戲專案資訊');
          F('遊戲名稱', v.game);
          F('遊戲類型', v.gtype);
          F('目前開發階段', v.stage);
          ln.push('', '■ 委託需求');
          F('希望協助的內容', v.need);
          F('預計希望完成的時間', v.when);
          F('補充資訊／參考網址', v.extra);
          ln.push('', '■ 選擇的方案與報價');
          let last = '';
          c.lines.forEach((l) => {
            if (l.sid !== last) ln.push(`【${l.title}】`);
            last = l.sid;
            ln.push(`  ${l.name}${l.canQty ? ` ×${l.qty}` : ''}　${m0(l.sub)}`);
          });
          c.discs.filter((x) => x.amount).forEach((x) => ln.push(`折扣：${x.d.name}　−${money(x.amount)}`));
          ln.push(`${inqQuick() ? '費用' : '預估總額'}：${m0(c.total)}`);
          if (s.quoteNote && !inqQuick()) ln.push(s.quoteNote);
          ln.push('', `☑ 我確認以上資訊可供${brand}聯繫及評估本次委託。`, '');
          ln.push(`送出時間：${new Date().toLocaleString('zh-TW', { hour12: false })}`);
          ln.push(`來源頁面：${location.href}`);
          return ln.join('\n');
        }
        document.addEventListener('input', (e) => {
          const t = e.target;
          if (!t.form || t.form.id !== 'inqf' || !t.name || !(t.name in INQ)) return;
          INQ[t.name] = t.type === 'checkbox' ? t.checked : t.value;
          saveInq();
        });
        document.addEventListener('change', (e) => {
          const t = e.target;
          if (t.form && t.form.id === 'inqf' && t.name in INQ) {
            INQ[t.name] = t.type === 'checkbox' ? t.checked : t.value;
            saveInq();
          }
        });
        document.addEventListener('submit', async (e) => {
          if (e.target.id !== 'inqf') return;
          e.preventDefault();
          const f = e.target,
            fd = new FormData(f);
          if (fd.get('botcheck')) return;
          if (!inqC().lines.length) return toast('試算單是空的，請先選擇項目');
          const blk = spamBlock(INQ_T0);
          if (blk) return toast(blk);
          const v = Object.fromEntries([...fd.entries()].map(([k, x]) => [k, typeof x === 'string' ? x.trim() : x])),
            btn = $('button[type=submit]', f),
            out = new FormData();
          if (!v.name || !v.email) return toast('請填寫姓名與 Email');
          const total = inqC().total,
            subject = `【${inqQuick() ? '洽詢' : '報價洽詢'}】${v.game || v.name}｜${inqQuick() ? inqC().lines[0].name + '｜' : '預估 '}${m0(total)}`;
          out.append('kind', 'inquiry');
          out.append('name', v.name);
          out.append('email', v.email);
          out.append('company', v.company || '');
          out.append('game', v.game || '');
          out.append('gtype', v.gtype || '');
          out.append('stage', v.stage || '');
          out.append('need', v.need || '');
          out.append('when', v.when || '');
          out.append('extra', v.extra || '');
          out.append('total', m0(total));
          out.append(
            'items',
            inqC()
              .lines.map((l) => l.name + (l.qty > 1 ? ' ×' + l.qty : '') + ' ' + m0(l.price * (l.qty || 1)))
              .join('；'),
          );
          out.append('_subject', subject);
          out.append('message', inqMessage(v));
          out.append('page', location.href);
          if (S.site.formKey) {
            out.append('access_key', S.site.formKey);
            out.append('subject', subject);
            out.append('from_name', v.name);
          }
          btn.disabled = true;
          btn.textContent = '送出中…';
          try {
              const r = await postForm(out);
            if (!r.ok) throw new Error();
            ev('inquiry-sent');
            spamMark();
            LAST_INQ = out.get('message');
            try {
              localStorage.removeItem('sv-inq');
            } catch (e) {}
            Object.keys(INQ).forEach((k) => (INQ[k] = k === 'agree' ? false : ''));
            $('#inqsheet .sh-p').innerHTML = `<div class="sh-h"><h3>洽詢合作</h3><button type="button" class="x" data-act="inqclose" aria-label="關閉">✕</button></div><div class="sh-b inq iq-ok"><div class="iq-okm">✓</div><h3>已送出，謝謝你！</h3><p>我們收到你的洽詢與報價內容了，會盡快用 Email（${esc(v.email)}）與你聯繫。</p><div class="row" style="justify-content:center"><button type="button" class="btn" data-act="inqcopy">複製洽詢內容</button><button type="button" class="btn pri" data-act="inqclose">關閉</button></div></div>`;
          } catch (x) {
            toast('送出失敗，請稍後再試，或直接用 E-mail 聯絡');
            btn.disabled = false;
            btn.textContent = '送出洽詢';
          }
        });
        function discDlg() {
          let w = clone(S.site.discounts || []);
          const sel = (cur, opts) =>
              opts
                .map(
                  ([v, t]) =>
                    `<option value="${v}" ${String(cur) === String(v) ? 'selected' : ''}>${esc(t)}</option>`,
                )
                .join(''),
            row = (x, k) =>
              `<div class="drow" data-k="${k}"><input data-df="name" value="${esc(x.name)}" placeholder="折扣名稱，例如：新客首購 9 折"><select data-df="type">${sel(
                x.type,
                [
                  ['percent', '折 %（減少百分比）'],
                  ['amount', '折抵固定金額'],
                ],
              )}</select><input data-df="value" inputmode="numeric" value="${esc(x.value)}" placeholder="數值" style="max-width:80px"><select data-df="scope">${sel(x.scope, [['all', '整張試算單'], ...S.items.map((it) => [it.id, '只限：' + it.title])])}</select><input data-df="min" inputmode="numeric" value="${esc(x.min || '')}" placeholder="滿額門檻（可空）" style="max-width:120px"><select data-df="auto">${sel(
                x.auto ? '1' : '0',
                [
                  ['0', '客人點選後套用'],
                  ['1', '自動套用'],
                ],
              )}</select><input data-df="note" value="${esc(x.note || '')}" placeholder="備註（可空）"><button type="button" class="btn sm dg" data-drm="${k}">✕</button></div>`,
            draw = (d) => {
              $('#dl', d).innerHTML = w.length ? w.map(row).join('') : '<p class="hint">還沒有折扣方案。</p>';
            };
          const d = modal(
            '折扣方案',
            `<p class="hint">折扣會以「選項」的形式出現在客人的選擇區。客人達到滿額門檻後點一下，就會自動扣掉固定 % 或固定金額。</p><label class="fl">幣別符號<input id="cur" value="${esc(S.site.currency || 'NT$')}" style="max-width:100px"></label><div id="dl"></div><button type="button" class="btn sm" data-dadd>＋ 新增折扣</button>`,
            '儲存',
            () => {
              S.site.currency = ($('#cur', d).value || 'NT$').trim().slice(0, 6);
              S.site.discounts = w
                .filter((x) => String(x.name).trim())
                .map((x) => ({
                  ...x,
                  name: String(x.name).trim(),
                  value: num(x.value),
                  min: num(x.min),
                  auto: x.auto === true || x.auto === '1' || x.auto === 1,
                }));
              touch();
              cartTidy();
              R();
            },
          );
          draw(d);
          d.addEventListener('input', (e) => {
            const r = e.target.closest('.drow');
            if (r && e.target.dataset.df) w[+r.dataset.k][e.target.dataset.df] = e.target.value;
          });
          d.addEventListener('change', (e) => {
            const r = e.target.closest('.drow');
            if (r && e.target.dataset.df === 'auto') w[+r.dataset.k].auto = e.target.value === '1';
            else if (r && e.target.dataset.df) w[+r.dataset.k][e.target.dataset.df] = e.target.value;
          });
          d.addEventListener('click', (e) => {
            if (e.target.dataset.drm !== undefined) {
              w.splice(+e.target.dataset.drm, 1);
              draw(d);
            } else if (e.target.dataset.dadd !== undefined) {
              w.push({
                id: uid(),
                name: '',
                type: 'percent',
                value: 5,
                scope: 'all',
                min: 0,
                auto: false,
                note: '',
              });
              draw(d);
            }
          });
        }

        function printQuote(mode = 'list') {
          const s = S.site,
            f = s.foot || {},
            contacts = [...(f.links || []), ...(s.noticeSecs || []).flatMap((x) => x.links || [])]
              .map(
                (l) =>
                  (l.label ? l.label.replace(/[：:]\s*$/, '：') : '') +
                  (l.text || String(l.href || '').replace(/^mailto:/, '')),
              )
              .filter((t) => t.replace(/[：:]/g, '').trim()),
            u = (o) => (o.unit ? '/' + esc(o.unit) : '');
          let table;
          if (mode === 'cart') {
            const c = calc();
            table = `<table><thead><tr><th>服務</th><th>項目</th><th>單價</th><th>數量</th><th>小計</th></tr></thead><tbody>${c.lines.map((l) => `<tr><td>${esc(l.title)}</td><td>${esc(l.name)}${l.kind === 'addon' ? '（加購）' : ''}</td><td class="r">${money(l.price)}${u(l)}</td><td class="r">${l.qty}</td><td class="r">${money(l.sub)}</td></tr>`).join('')}</tbody><tfoot><tr><td colspan="4" class="r">小計</td><td class="r">${money(c.subtotal)}</td></tr>${c.discs
              .filter((x) => x.amount)
              .map(
                (x) =>
                  `<tr><td colspan="4" class="r">折扣：${esc(x.d.name)}</td><td class="r">−${money(x.amount)}</td></tr>`,
              )
              .join(
                '',
              )}<tr class="tot"><td colspan="4" class="r">預估總額</td><td class="r">${money(c.total)}</td></tr></tfoot></table>`;
          } else {
            const rows = S.items
              .map((i) => {
                const pr = [
                  ...(i.plans || []).map((p) => `${esc(p.name || '方案')} ${money(num(p.price))}${u(p)}`),
                  ...(i.addons || []).map((a) => `加購：${esc(a.name || '')} ${money(num(a.price))}${u(a)}`),
                ];
                return `<tr><td><b>${esc(i.title)}</b><div class="qs">${esc(i.sub)}</div></td><td>${esc(i.intro).replace(/\n/g, '<br>')}</td><td>${esc(i.time)}</td><td>${pr.length ? pr.join('<br>') : esc(priceText(i))}</td></tr>`;
              })
              .join('');
            table = `<table><thead><tr><th>服務項目</th><th>內容</th><th>預計工時</th><th>價格</th></tr></thead><tbody>${rows}</tbody></table>`;
          }
          const dsc = (s.discounts || []).map(
              (d) =>
                `${esc(d.name)}（${d.type === 'percent' ? '折 ' + num(d.value) + '%' : '折抵 ' + money(num(d.value))}${num(d.min) ? '，滿 ' + money(num(d.min)) : ''}）`,
            ),
            el = document.createElement('div'),
            oldTitle = document.title;
          el.id = 'quote';
          el.innerHTML = `<h1>${esc(s.brand || s.title)} 服務報價單</h1><p class="qd">${esc(s.title)} 製表日期：${new Date().toLocaleDateString('zh-TW')}</p>${table}${mode === 'list' && dsc.length ? `<p class="qn">折扣方案：${dsc.join('；')}</p>` : ''}${s.quoteNote ? `<p class="qn">${esc(s.quoteNote)}</p>` : ''}${contacts.length ? `<p class="qc">聯絡方式：${contacts.map(esc).join(' ／ ')}</p>` : ''}`;
          document.body.appendChild(el);
          document.body.classList.add('printing');
          document.title = (s.brand || s.title) + ' 報價單';
          const done = () => {
            el.remove();
            document.body.classList.remove('printing');
            document.title = oldTitle;
            removeEventListener('afterprint', done);
          };
          addEventListener('afterprint', done);
          setTimeout(() => print(), 60);
        }

        let anLoaded = false;
        function loadAnalytics() {
          const a = S.site.analytics || {};
          if (GHc || anLoaded || !a.type || !/^[A-Za-z0-9-]+$/.test(a.id || '')) return;
          anLoaded = true;
          const sc = document.createElement('script');
          if (a.type === 'goatcounter') {
            sc.async = true;
            sc.src = 'https://gc.zgo.at/count.js';
            sc.dataset.goatcounter = 'https://' + a.id + '.goatcounter.com/count';
            sc.dataset.goatcounterSettings = '{"no_onload":true}';
            sc.onload = () => track();
          } else if (a.type === 'cloudflare') {
            sc.defer = true;
            sc.src = 'https://static.cloudflareinsights.com/beacon.min.js';
            sc.dataset.cfBeacon = JSON.stringify({ token: a.id });
          }
          document.head.appendChild(sc);
        }
        const gcOK = () =>
          !GHc &&
          (S.site.analytics || {}).type === 'goatcounter' &&
          window.goatcounter &&
          window.goatcounter.count;
        /* GoatCounter 頁面清單顯示的名稱 */
        function trackTitle() {
          const [, type, id, sub] = location.hash.split('/');
          if (type === 'p') {
            const pg = pageOf(id);
            if (pg) {
              const en = sub && (pg.entries || []).find((e) => e.id === sub);
              return (en ? (en.title || '未命名文章') + '｜' : '') + (pg.title || '分頁');
            }
          }
          if (type === 's') {
            const it = S.items.find((i) => i.id === id);
            if (it) return (it.title || it.name || '服務') + '｜服務項目';
          }
          return type ? document.title : '首頁';
        }
        function track() {
          if (gcOK())
            window.goatcounter.count({
              path: '/' + location.hash.replace(/^#\/?/, ''),
              title: trackTitle(),
            });
        }
        function ev(name) {
          if (gcOK()) window.goatcounter.count({ path: 'event/' + name, title: name, event: true });
        }

        const dhead = (i, kind) =>
          `<header class="dhead"><div class="dh-in"><a class="dh-brand" href="#/">${esc(S.site.brand || S.site.title)}</a><nav class="dh-nav" aria-label="目前位置"><a href="#/">首頁</a><span>›</span><a href="#/">${esc(kind === 'page' ? S.site.boardTitle || '布告欄' : S.site.listTitle || '服務項目')}</a><span>›</span><b>${esc(i.title || '分頁')}</b></nav></div></header>`;
        const pnav = (i) => {
          const a = S.items.filter((x) => EDIT || !x.status),
            k = a.findIndex((x) => x.id === i.id),
            mk = (x, dir) => {
              const lb = dir === 'p' ? '← 上一個' : '下一個 →';
              return x
                ? `<a class="pn-${dir}" href="#/s/${x.id}"><small>${lb}</small><span>${esc(x.title)}</span></a>`
                : `<div class="off pn-${dir}"><small>${lb}</small><span>沒有了</span></div>`;
            };
          return `<nav class="pn ${EDIT ? '' : 'fix'}" aria-label="上一個與下一個服務">${mk(a[k - 1], 'p')}${mk(a[k + 1], 'n')}</nav>`;
        };
        function paintPreviewBar() {
          let bar = $('#preview-bar');
          /* 預覽狀態只顯示在底部 dock，不再佔用頂部提示列 */
          if (bar) bar.remove();
          document.body.classList.remove('has-preview-bar');
        }
        document.addEventListener('click', (e) => {
          if (!dockMore) return;
          if (e.target.closest && e.target.closest('.dock-more-wrap, [data-act="dockmore"]')) return;
          dockMore = false;
          dock();
        });
        document.addEventListener('keydown', (e) => {
          if (e.key === 'Escape' && dockMore) {
            dockMore = false;
            dock();
          }
        });
        function dock() {
          const d = $('.dock');
          if (!d) return;
          document.body.classList.toggle('has-dock', !!GHc);
          if (!GHc) {
            d.hidden = true;
            return;
          }
          d.hidden = false;
          const mb = DSIZE / 1048576,
            cls = mb > 3 ? 'bad' : mb > 1.5 ? 'warn' : '';
          const status = !EDIT
            ? '訪客預覽中'
            : DIRTY
              ? '有尚未上傳的修改' + (LAST_TOUCH ? ` · 本機已存 ${fmtClock(LAST_TOUCH)}` : '')
              : '內容已是最新' + (LAST_TOUCH ? ` · 上次本機存檔 ${fmtClock(LAST_TOUCH)}` : '');
          const draftHint = LAST_DRAFT
            ? `<span class="dsz" title="草稿只存在這台瀏覽器與私人同步，不會進公開的 data.json">草稿 ${fmtClock(LAST_DRAFT)}</span>`
            : '';
          d.innerHTML = `<span class="dock-st" title="${EDIT ? '修改會先存在這台瀏覽器；按「上傳到 GitHub」後訪客才看得到' : '這是訪客看到的樣子；按「繼續編輯」才能改內容'}">${status}</span><span class="dsz ${cls}" title="資料量越大，訪客載入越慢">資料 ${DSIZE < 1048576 ? Math.round(DSIZE / 1024) + ' KB' : mb.toFixed(2) + ' MB'}</span>${draftHint}` +
            (EDIT
              ? `<button class="btn sm ${DIRTY ? 'pri' : ''}" data-act="push">上傳</button><button class="btn sm ${unsynced() ? 'pri' : ''}" data-act="syncall" title="同步草稿與開發筆記">同步</button><button class="btn sm" data-act="mode" title="訪客視圖">訪客預覽</button><button class="btn sm ${focusMode ? 'pri' : ''}" data-act="focusmode" title="隱藏側欄與次要控件，專心寫作">${focusMode ? '結束焦點' : '焦點模式'}</button><span class="dock-more-wrap"><button class="btn sm" data-act="dockmore" aria-expanded="${dockMore}">${dockMore ? '收起' : '更多'}</button>${dockMore ? `<div class="dock-panel" role="menu"><button class="btn sm" data-act="undo" role="menuitem">復原</button><button class="btn sm" data-act="redo" role="menuitem">重做</button><button class="btn sm" data-act="hist" role="menuitem">版本</button><button class="btn sm" data-act="bkcloud" role="menuitem">重載雲端</button><button class="btn sm" data-act="bkdl" role="menuitem">下載備份</button><button class="btn sm" data-act="bkin" role="menuitem">匯入備份</button><button class="btn sm" data-act="logout" role="menuitem">登出</button></div>` : ''}</span>`
              : `<button class="btn sm pri" data-act="mode">繼續編輯</button><button class="btn sm" data-act="logout">登出</button>`);
          d.classList.toggle('dock-open', !!(EDIT && dockMore));
          paintPreviewBar();
        }

        /* ---------- 互動 ---------- */
        const mvList = (arr, k, d) => {
          const n = k + d;
          if (n < 0 || n >= arr.length) return false;
          [arr[k], arr[n]] = [arr[n], arr[k]];
          return true;
        };

        /** data-act 對照表：單一 action 名稱 → 處理函式 (b, e, i) */
        const ACTIONS = {
          mopen: (b, e, i) => {
            openMobileDrawer();
          },
          mclose: (b, e, i) => {
            closeMobileDrawer();
          },
          mgo: (b, e, i) => {
            closeMobileDrawer();
            jumpToSection(b.dataset.t);
          },
          view: (b, e, i) => {
            view = b.dataset.v;
            R();
          },
          flt: (b, e, i) => {
            flt = b.dataset.id;
            R();
          },
          svcqclr: () => {
            svcQ = '';
            R();
            const el = $('#svcq');
            if (el) el.focus();
          },
          seocopy: async (b, e, i) => {
            const dlg = b.closest('dialog'),
              g = (n) => $(`[name=${n}]`, dlg).value.trim(),
              q = (t) => String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'),
              ti = g('seoTitle') || S.site.title || '',
              ds = g('seoDesc'),
              im = g('seoImage'),
              out = [
                `<title>${q(ti)}</title>`,
                ds && `<meta name="description" content="${q(ds)}" />`,
                `<meta property="og:title" content="${q(ti)}" />`,
                ds && `<meta property="og:description" content="${q(ds)}" />`,
                im && `<meta property="og:image" content="${q(im)}" />`,
                im && `<meta name="twitter:image" content="${q(im)}" />`,
              ]
                .filter(Boolean)
                .join('\n');
            try {
              await navigator.clipboard.writeText(out);
            } catch (err) {
              const ta = document.createElement('textarea');
              ta.value = out;
              document.body.appendChild(ta);
              ta.select();
              document.execCommand('copy');
              ta.remove();
            }
            toast('已複製 SEO 標籤，請貼進 index.html 的 <head>，取代原本同名的標籤');
          },
          copymail: async (b, e, i) => {
            const mail = b.dataset.mail || '';
            try {
              await navigator.clipboard.writeText(mail);
              toast('已複製 E-mail：' + mail);
            } catch (err) {
              const ta = document.createElement('textarea');
              ta.value = mail;
              document.body.appendChild(ta);
              ta.select();
              document.execCommand('copy');
              ta.remove();
              toast('已複製 E-mail：' + mail);
            }
          },
          new: (b, e, i) => {
            const dt = S.templates.find((t) => t.id === S.defTpl),
              n = {
                id: uid(),
                title: '新的服務',
                sub: '',
                tags: flt ? [flt] : [],
                intro: '',
                time: '',
                price: '',
                cover: '',
                color: '',
                sections: dt ? clone(dt.sections) : [sec0('適合對象'), sec0('詳細內容')],
              };
            S.items.push(n);
            touch();
            location.hash = '#/s/' + n.id;
          },
          istatus: (b, e, i) => {
            const it = S.items.find((x) => x.id === b.dataset.id);
            if (it) statusDlg(it);
          },
          mv: (b, e, i) => {
            const k = S.items.findIndex((x) => x.id === b.dataset.id);
            if (mvList(S.items, k, +b.dataset.d)) {
              touch();
              R();
            }
          },
          del: (b, e, i) => {
            if (!i) return;
            if (confirm('確定刪除「' + i.title + '」？')) {
              S.items = S.items.filter((x) => x !== i);
              touch();
              location.hash = '#/';
            }
          },
          sadd: (b, e, i) => {
            if (!i) return;
            i.sections.push(sec0());
            secOpenKey = 'i:' + (i.sections.length - 1);
            touch();
            R();
          },
          sdel: (b, e, i) => {
            if (!i) return;
            const k = +b.dataset.k;
            i.sections.splice(k, 1);
            if (secOpenKey === 'i:' + k) secOpenKey = '';
            else if (secOpenKey.startsWith('i:')) {
              const n = +secOpenKey.slice(2);
              if (n > k) secOpenKey = 'i:' + (n - 1);
            }
            touch();
            R();
          },
          secfold: (b, e, i) => {
            const key = b.dataset.key || '';
            secOpenKey = secOpenKey === key ? '' : key;
            R();
            if (secOpenKey) {
              const el = document.querySelector(`.sec-fold[data-key="${CSS.escape(secOpenKey)}"]`);
              if (el) el.scrollIntoView({ block: 'nearest' });
            }
          },
          smv: (b, e, i) => {
            if (!i) return;
            const k = +b.dataset.k,
              d = +b.dataset.d;
            if (mvList(i.sections, k, d)) {
              if (secOpenKey === 'i:' + k) secOpenKey = 'i:' + (k + d);
              else if (secOpenKey === 'i:' + (k + d)) secOpenKey = 'i:' + k;
              touch();
              R();
            }
          },
          cover: (b, e, i) => {
            if (!i) return;
            pick(900, (u) => {
                          i.cover = u;
                          touch();
                          R();
                        });
          },
          nocover: (b, e, i) => {
            if (!i) return;
            i.cover = '';
            touch();
            R();
          },
          ytplay: (b, e, i) => {
            const sl = b.closest('.car-s');
            if (sl)
              sl.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${sl.dataset.yt}?autoplay=1&rel=0${+sl.dataset.st ? '&start=' + sl.dataset.st : ''}" title="YouTube 影片" allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
          },
          ladd: (b, e, i) => {
            if (!i) return;
            i.sections[+b.dataset.k].links.push({ t: '', u: '' });
            touch();
            R();
          },
          ldel: (b, e, i) => {
            if (!i) return;
            i.sections[+b.dataset.k].links.splice(+b.dataset.m, 1);
            touch();
            R();
          },
          cclr: (b, e, i) => {
            if (!i) return;
            i.sections[+b.dataset.k].color = '';
            touch();
            R();
          },
          tplapply: (b, e, i) => {
            if (!i) return;
            const t = S.templates.find((x) => x.id === $('#tplsel').value);
            if (!t) {
              toast('請先選擇一個範本');
              return;
            }
            if (i.sections.length && !confirm('套用範本會取代這個服務目前的內容區塊，確定？')) return;
            i.sections = clone(t.sections).map(normSec);
            touch();
            R();
          },
          tplsave: (b, e, i) => {
            if (!i) return;
            const cur = S.templates.find((x) => x.id === $('#tplsel').value),
              name = (prompt('範本名稱', cur ? cur.name : '') || '').trim();
            if (!name) return;
            const ex = S.templates.find((t) => t.name === name);
            if (ex && !confirm('已有同名範本，要覆蓋嗎？')) return;
            if (ex) ex.sections = clone(i.sections);
            else S.templates.push({ id: uid(), name, sections: clone(i.sections) });
            touch();
            R();
            toast('已儲存範本「' + name + '」');
          },
          tplmgr: (b, e, i) => {
            tagsDlg();
          },
          banner: (b, e, i) => {
            pick(1800, (u) => {
                          S.site.banner = u;
                          touch();
                          R();
                        });
          },
          nobanner: (b, e, i) => {
            S.site.banner = '';
            touch();
            R();
          },
          lmv: (b, e, i) => {
            stampBoard();
            if (mvList(LK(), +b.dataset.k, +b.dataset.d)) {
              touch();
              R();
            }
          },
          ladd2: (b, e, i) => {
            stampBoard();
            LK().push({ icon: '', label: '新標籤', text: '', href: '' });
            touch();
            R();
          },
          icon: (b, e, i) => {
            const t = b.dataset.t,
              k = +b.dataset.k,
              st = S.site,
              o = t === 'ntab' ? st.noticeSecs[k] : t === 'page' ? st.pages[k] : t === 'link' ? LK()[k] : t === 'item' ? (b.dataset.id ? S.items.find((x) => x.id === b.dataset.id) : i) : null;
            if (t === 'lgs') {
              const pg = st.pages[k];
              iconDlg(pg.sicon || '', (v) => (pg.sicon = v));
            } else if (o) iconDlg(o.icon || '', (v) => (o.icon = v));
          },
          nbox: (b, e, i) => {
            boxDlg(S.site.noticeBox || (S.site.noticeBox = { bg: '', bd: '' }), R);
          },
          theme: (b, e, i) => {
            themesDlg();
          },
          vtheme: (b, e, i) => {
            try {
              sessionStorage.setItem('sv-theme', b.dataset.id);
            } catch (x) {}
            applyTheme();
            renderThemeUI();
            const fx = $('#thfix');
            if (fx) fx.classList.remove('open');
          },
          thtoggle: (b, e, i) => {
            $('#thfix').classList.toggle('open');
          },
          fl: (b, e, i) => {
            flDlg(S.site.foot.links, +b.dataset.k);
          },
          fladd: (b, e, i) => {
            S.site.foot.links.push({ icon: '', label: '', href: '' });
            touch();
            R();
            flDlg(S.site.foot.links, S.site.foot.links.length - 1);
          },
          flogo: (b, e, i) => {
            pick(300, (u) => {
                          S.site.foot.logo = u;
                          touch();
                          R();
                        });
          },
          nologo: (b, e, i) => {
            S.site.foot.logo = '';
            touch();
            R();
          },
          radd: (b, e, i) => {
            S.site.reviews.push({ text: '', author: '', href: '' });
            touch();
            R();
          },
          rdel: (b, e, i) => {
            if (confirm('確定刪除這則回饋？')) {
              S.site.reviews.splice(+b.dataset.k, 1);
              touch();
              R();
            }
          },
          rhref: (b, e, i) => {
            const r = S.site.reviews[+b.dataset.k],
              v = prompt('署名的連結網址（留空則不加連結）', r.href || '');
            if (v === null) return;
            r.href = nh(v.trim());
            touch();
            toast(r.href ? '已設定連結' : '已移除連結');
          },
          go: (b, e, i) => {
            jumpToSection(b.dataset.t);
          },
          nadd: (b, e, i) => {
            stampBoard();
            S.site.noticeSecs.push({ tab: '新分頁', type: 'board', icon: '', h: '', body: '', sections: [], links: [] });
            ntab = S.site.noticeSecs.length - 1;
            touch();
            R();
          },
          lpage: (b, e, i) => {
            const l = LK()[+b.dataset.k];
            if (l && l.page) goSub('#/p/' + l.page);
          },
          pgdel: (b, e, i) => {
            const p = S.site.pages[+b.dataset.k];
            if (p && confirm('確定刪除這個分頁？布告欄上指向它的按鈕會變回一般按鈕。')) {
              S.site.noticeSecs.forEach((n) => (n.links || []).forEach((l) => l.page === p.id && (l.page = '')));
              S.site.pages.splice(+b.dataset.k, 1);
              touch();
              goHome();
            }
          },
          psadd: (b, e, i) => {
            const pk = +b.dataset.pk,
              tabObj = S.site.pages[pk];
            if (tabObj) {
              tabObj.sections = tabObj.sections || [];
              tabObj.sections.push(sec0());
              secOpenKey = 'p:' + pk + ':' + (tabObj.sections.length - 1);
              stampBoard();
              touch();
              R();
            }
          },
          psdel: (b, e, i) => {
            const pk = +b.dataset.pk,
              tabObj = S.site.pages[pk],
              k = +b.dataset.k;
            if (tabObj && tabObj.sections) {
              tabObj.sections.splice(k, 1);
              const prefix = 'p:' + pk + ':';
              if (secOpenKey === prefix + k) secOpenKey = '';
              else if (secOpenKey.startsWith(prefix)) {
                const n = +secOpenKey.slice(prefix.length);
                if (n > k) secOpenKey = prefix + (n - 1);
              }
              stampBoard();
              touch();
              R();
            }
          },
          psmv: (b, e, i) => {
            const pk = +b.dataset.pk,
              tabObj = S.site.pages[pk],
              k = +b.dataset.k,
              d = +b.dataset.d;
            if (tabObj && tabObj.sections && mvList(tabObj.sections, k, d)) {
              const prefix = 'p:' + pk + ':';
              if (secOpenKey === prefix + k) secOpenKey = prefix + (k + d);
              else if (secOpenKey === prefix + (k + d)) secOpenKey = prefix + k;
              stampBoard();
              touch();
              R();
            }
          },
          leadd: (b, e, i) => {
            const pg = S.site.pages[+b.dataset.pk];
            if (pg) {
              const cur = LOGS[pg.id] && LOGS[pg.id].cat;
              const id = uid();
              leOpen = id; /* 新增的文章直接展開 */
              pg.entries.push({ id, date: todayISO(), title: '', body: '', tag: '', cat: cur && cur !== '__none' ? cur : '', imgs: [], vids: [] });
              touch();
              softLog(pg);
              const fold = document.querySelector('.le-fold[data-id="' + id + '"]');
              if (fold) fold.scrollIntoView({ block: 'start' });
            }
          },
          thpick: (b, e, i) => {
            const en = entryAt(b);
            if (en) thumbDlg(en);
          },
          like: (b, e, i) => {
            const id = b.dataset.e,
              liked = likedMap();
            if (GHc) return toast('登入管理中，愛心不列入計算');
            if (liked[id] !== undefined) return toast('已經按過愛心了，謝謝你');
            liked[id] = likeNum(id) + 1;
            try {
              localStorage.setItem('sv-liked', JSON.stringify(liked));
            } catch (e) {}
            new Image().src = `https://${gcCode()}.goatcounter.com/count?p=${encodeURIComponent('like-' + id)}&t=${encodeURIComponent('愛心')}&e=true&rnd=${Date.now()}`;
            b.classList.add('liked');
            b.setAttribute('aria-pressed', 'true');
            paintLikes();
          },
                    leprev: (b, e, i) => {
            const id = b.dataset.id;
            lePrev = lePrev === id ? '' : id;
            if (lePrev) leOpen = lePrev.replace(/^draft:/, '');
            softLog();
          },
          lefold: (b, e, i) => {
            /* 編輯模式：一次只展開一篇；內容在 softLog 時才掛上 */
            leOpen = leOpen === b.dataset.id ? '' : b.dataset.id;
            if (leOpen !== lePrev) lePrev = '';
            softLog();
            if (leOpen) {
              const el = document.querySelector(`article.le .le-fold[data-id="${CSS.escape(leOpen)}"]`);
              if (el) el.scrollIntoView({ block: 'start' });
            }
          },
          levis: (b, e, i) => {
            const pg = S.site.pages[+b.dataset.pk],
              en = pg && pg.entries[+b.dataset.k];
            if (en) {
              en.hidden = !en.hidden;
              touch();
              softLog(pg);
              toast(en.hidden ? '已隱藏這篇，上傳變更後訪客就看不到' : '已改為公開，上傳變更後訪客就看得到');
            }
          },
          notes: (b, e, i) => {
            noteDlg();
          },
          devnote: (b, e, i) => {
            noteDlg();
          },
          lecopy: (b, e, i) => {
            const url = (S.site.shared || []).includes(b.dataset.e)
                ? `${siteBase()}share/${b.dataset.e}.html`
                : `${location.origin}${location.pathname}#/p/${b.dataset.p}/${b.dataset.e}`,
              fail = () => window.prompt('請複製這個連結', url);
            if (navigator.clipboard && navigator.clipboard.writeText)
              navigator.clipboard.writeText(url).then(() => toast('已複製文章連結'), fail);
            else fail();
          },
          logview: (b, e, i) => {
            if (EDIT) edViewPref = b.dataset.v;
          else logViewPref = b.dataset.v;
          try {
            localStorage.setItem(EDIT ? 'sv-logview-ed' : 'sv-logview', b.dataset.v);
            } catch (e) {}
            if (deepId()) history.replaceState(null, '', '#/p/' + b.dataset.id);
            softLog(pageOf(b.dataset.id));
          },
          author: (b, e, i) => {
            const n = prompt('撰稿者名稱（顯示在每篇文章下方）', authorName());
            if (n !== null) {
              S.site.author = n.trim();
              touch();
              R();
            }
          },
          bulk: (b, e, i) => {
            bulkRun(b.dataset.op);
          },
          bulktoggle: (b, e, i) => {
            bulkMode = !bulkMode;
            if (!bulkMode) {
              Object.keys(LOGS).forEach((id) => {
                if (LOGS[id]) LOGS[id].sel = new Set();
              });
            }
            softLog();
          },
          focusmode: (b, e, i) => {
            focusMode = !focusMode;
            document.body.classList.toggle('focus-mode', focusMode);
            if (focusMode) {
              document.body.classList.remove('sb-open');
              dockMore = false;
            }
            dock();
            toast(focusMode ? '焦點模式：側欄已收合，可專心編輯' : '已結束焦點模式');
          },
          dockmore: (b, e, i) => {
            dockMore = !dockMore;
            dock();
          },
          drsync: (b, e, i) => {
            draftSync();
          },
          dradd: (b, e, i) => {
            const pg = S.site.pages[+b.dataset.pk];
            const id = uid();
            if (pg && draftsSave([{ id, page: pg.id, date: todayISO(), title: '', body: '', cat: '', blocks: [], t: Date.now() }, ...draftsAll()])) {
              leOpen = 'draft:' + id;
              softLog(pg);
              const el = document.querySelector(`input[data-dr="${id}"][data-f="title"]`);
              if (el) el.focus();
            }
          },
          ledel: (b, e, i) => {
            const pg = S.site.pages[+b.dataset.pk];
            if (pg && confirm('確定刪除這篇日誌？')) {
              const [removed] = pg.entries.splice(+b.dataset.k, 1);
              if (removed) draftDrop(removed.id);
              touch();
              softLog(pg);
            }
          },
          logtag: (b, e, i) => {
          if (e && e.preventDefault) e.preventDefault(); /* 標籤在文章連結裡時，不要打開文章 */
          const p = pageOf(routePage());
          if (!p) return;
          LOGS[p.id] = { q: '', cat: '', tag: b.dataset.t };
          LOGN[p.id] = 10;
          if (deepId()) location.hash = '#/p/' + p.id;
          else logRefresh(p);
        },
        logcat: (b, e, i) => {
            const p = pageOf(b.dataset.id);
            if (p) {
              LOGS[p.id] = { ...(LOGS[p.id] || { q: '' }), cat: b.dataset.c };
              LOGN[p.id] = 10;
              logRefresh(p);
            }
          },
          logmore: (b, e, i) => {
            const y = scrollY,
              lp = pageOf(b.dataset.id);
            LOGN[b.dataset.id] = (LOGN[b.dataset.id] || 10) + 10;
            if (lp) logRefresh(lp);
            scrollTo(0, y);
          },
          pladd: (b, e, i) => {
            const tabObj = S.site.pages[+b.dataset.pk];
            if (tabObj) {
              tabObj.sections[+b.dataset.k].links = tabObj.sections[+b.dataset.k].links || [];
              tabObj.sections[+b.dataset.k].links.push({ t: '', u: '' });
              stampBoard();
              touch();
              R();
            }
          },
          pldel: (b, e, i) => {
            const tabObj = S.site.pages[+b.dataset.pk];
            if (tabObj) {
              tabObj.sections[+b.dataset.k].links.splice(+b.dataset.m, 1);
              stampBoard();
              touch();
              R();
            }
          },
          bdopen: (b, e, i) => {
            if (e.target.closest('a')) return;
            bdOpen = true;
            R();
          },
          bdfold: (b, e, i) => {
            bdOpen = false;
            R();
            const bd = $('.board');
            if (bd) scrollTo({ top: Math.max(0, bd.getBoundingClientRect().top + scrollY - 70), behavior: 'instant' });
          },
          ntab: (b, e, i) => {
          ntab = +b.dataset.k;
          R();
        },
        featmode: () => {
          featData().mode = featData().mode === 'views' ? 'manual' : 'views';
          viewsAsked = false;
          touch();
          R();
        },
        featdel: (b) => {
          featData().ids.splice(+b.dataset.k, 1);
          touch();
          R();
        },
        sccta: (b) => {
          secAt(b.dataset.key).color = 'cta';
          touch();
          R();
        },
        scdef: (b) => {
          secAt(b.dataset.key).color = '';
          touch();
          R();
        },
        bdstyle: () => {
          S.site.boardStyle = S.site.boardStyle === 'stack' ? '' : 'stack';
          touch();
          R();
        },
        flowon: () => {
          flowData().on = !flowData().on;
          touch();
          R();
        },
        flowanim: () => {
          flowData().anim = !flowData().anim;
          flowSeen = false;
          touch();
          R();
        },
        flowadd: () => {
          flowData().steps.push({ h: '', t: '' });
          touch();
          R();
        },
        flowdel: (b) => {
          if (!confirm('確定刪除這個步驟？')) return;
          flowData().steps.splice(+b.dataset.i, 1);
          touch();
          R();
        },
          ndel: (b, e, i) => {
            stampBoard();
            if (confirm('確定刪除這個分頁？')) {
              S.site.noticeSecs.splice(+b.dataset.k, 1);
              ntab = Math.max(0, Math.min(ntab, S.site.noticeSecs.length - 1));
              touch();
              R();
            }
          },
          gadd: (b, e, i) => {
            S.site.games.push({ title: '', text: '', cover: '', bg: '', bd: '', links: [] });
            touch();
            R();
          },
          gdel: (b, e, i) => {
            if (confirm('確定刪除這張遊戲卡片？')) {
              S.site.games.splice(+b.dataset.g, 1);
              touch();
              R();
            }
          },
          gcover: (b, e, i) => {
            pick(900, (u) => {
                          S.site.games[+b.dataset.g].cover = u;
                          touch();
                          R();
                        });
          },
          gnocover: (b, e, i) => {
            S.site.games[+b.dataset.g].cover = '';
            touch();
            R();
          },
          gcolor: (b, e, i) => {
            boxDlg(S.site.games[+b.dataset.g], R);
          },
          gl: (b, e, i) => {
            flDlg(S.site.games[+b.dataset.g].links, +b.dataset.k);
          },
          gladd: (b, e, i) => {
            const g = S.site.games[+b.dataset.g];
            g.links.push({ icon: '', label: '', href: '' });
            touch();
            R();
            flDlg(g.links, g.links.length - 1);
          },
          ntmv: (b, e, i) => {
            stampBoard();
            const k = +b.dataset.k,
              n = k + +b.dataset.d,
              a2 = S.site.noticeSecs;
            if (n >= 0 && n < a2.length) {
              [a2[k], a2[n]] = [a2[n], a2[k]];
              ntab = n;
              touch();
              R();
            }
          },
          bbclr: (b, e, i) => {
            S.site.bodyBg = '';
            touch();
            R();
          },
          qadd: (b, e, i) => {
            S.site.faq.push({ q: '', a: '' });
            touch();
            R();
          },
          qdel: (b, e, i) => {
            S.site.faq.splice(+b.dataset.k, 1);
            touch();
            R();
          },
          undo: (b, e, i) => {
            hgo(-1);
          },
          redo: (b, e, i) => {
            hgo(1);
          },
          hist: (b, e, i) => {
            histDlg();
          },
          bkcloud: async (b, e, i) => {
            if (!confirm('這會放棄這台瀏覽器裡所有尚未上傳的修改，改載入 GitHub 上目前的版本。確定？')) return;
            try {
              const g = await ghGet();
              if (!g || !Array.isArray(g.items)) return toast('GitHub 上找不到 data.json');
              S = norm(g);
              DIRTY = false;
              try {
                localStorage.removeItem('sv-dirty');
                localStorage.setItem('sv-state', JSON.stringify(S));
              } catch (x) {}
              hpush(JSON.stringify(S));
              R();
              toast('已載入 GitHub 上的版本');
            } catch (x) {
              toast(x.message);
            }
          },
          bkdl: (b, e, i) => {
            const t = new Date(),
              p2 = (n) => String(n).padStart(2, '0'),
              name = `網站備份-${t.getFullYear()}${p2(t.getMonth() + 1)}${p2(t.getDate())}-${p2(t.getHours())}${p2(t.getMinutes())}.json`,
              u = URL.createObjectURL(new Blob([JSON.stringify({ ...S, _private: { drafts: draftsAll(), notes: notesAll() } }, null, 2)], { type: 'application/json' })),
              l = document.createElement('a');
            l.href = u;
            l.download = name;
            document.body.appendChild(l);
            l.click();
            l.remove();
            setTimeout(() => URL.revokeObjectURL(u), 4000);
            toast('已下載備份（含草稿與筆記，請勿放到公開專案）：' + name);
          },
          bkin: async (b, e, i) => {
            const inp = document.createElement('input');
            inp.type = 'file';
            inp.accept = '.json,application/json';
            inp.onchange = async () => {
              const f = inp.files[0];
              if (!f) return;
              let o;
              try {
                o = JSON.parse(await f.text());
              } catch (x) {
                return toast('這不是有效的備份檔（無法讀取 JSON）');
              }
              if (!o || typeof o !== 'object' || !(o.site || o.items))
                return toast('這個檔案不像是本網站的備份檔');
              if (
                !confirm(
                  `匯入「${f.name}」會取代目前編輯器裡的全部內容（可用「復原」回到匯入前）。匯入後需再按「上傳到 GitHub」才會公開。確定匯入？`,
                )
              )
                return;
              /* 私人內容一定要先拿掉，避免跟著上傳到公開的 data.json */
              const pv = o._private || {};
              delete o._private;
              try {
                S = norm(o);
              } catch (x) {
                return toast('備份檔內容有問題，無法匯入：' + x.message);
              }
              touch();
              R();
              privateRestore(draftsAll(), pv.drafts, draftsSave);
              privateRestore(notesAll(), pv.notes, notesSave);
              R();
              toast('已匯入備份，確認內容後請按「上傳到 GitHub」');
            };
            inp.click();
          },
          ledit: (b, e, i) => {
            linkDlg(+b.dataset.k);
          },
          disc: (b, e, i) => {
            discDlg();
          },
          cop: (b, e, i) => {
            const m = cartSvc(b.dataset.s)[b.dataset.g];
            if (m[b.dataset.o] > 0) delete m[b.dataset.o];
            else m[b.dataset.o] = 1;
            cartChanged();
          },
          cqty: (b, e, i) => {
            const m = cartSvc(b.dataset.s)[b.dataset.g],
              curQ = m[b.dataset.o] || 0,
              delta = +b.dataset.d,
              n = curQ === 0 && delta > 0 ? 1 : curQ + delta;
            if (n < 1) delete m[b.dataset.o];
            else m[b.dataset.o] = Math.min(99, n);
            cartChanged();
          },
          crm: (b, e, i) => {
            const c = CART.items[b.dataset.s];
            if (c) delete c[b.dataset.g][b.dataset.o];
            cartChanged();
          },
          cdisc: (b, e, i) => {
            const x = calc().discs.find((y) => y.d.id === b.dataset.id);
            if (!x || x.d.auto) return;
            const k = CART.discounts.indexOf(x.d.id);
            if (k >= 0) CART.discounts.splice(k, 1);
            else if (x.met) CART.discounts.push(x.d.id);
            else
              return toast(
                x.base === 0
                  ? '請先選擇要購買的項目'
                  : `還差 ${money(Math.max(0, num(x.d.min) - x.base))} 才能使用這個折扣`,
              );
            cartChanged();
          },
          cclear: (b, e, i) => {
            if (confirm('確定清空試算單？')) {
              CART = { items: {}, discounts: [] };
              cartChanged();
            }
          },
          heroinq: (b, e, i) => {
            e.preventDefault();
            const h = S.site.heroBtns[+b.dataset.k];
            if (!h || !hasFormEndpoint()) return;
            if (h.inq && h.inq.sid && quickCalc(h.inq)) {
              INQ_PRE = h.inq;
              openInq();
            } else {
              INQ_PRE = null;
              if (!calc().lines.length) {
                openSheet();
                return toast('請先選擇要報價的項目');
              }
              openInq();
            }
          },
          inquire: (b, e, i) => {
            if (!calc().lines.length) return toast('請先選擇要報價的項目');
            INQ_PRE = null;
            closeSheet();
            openInq();
          },
          imgclean: (b, e, i) => {
            imgCleanDlg();
          },
          gohome: (b, e, i) => {
            goHome();
          },
          gopage: (b, e, i) => {
            goSub('#/p/' + b.dataset.id);
          },
          pgnew: (b, e, i) => {
            const lg = b.dataset.kind === 'log',
              p = lg
                ? { id: uid(), kind: 'log', title: '專欄', icon: '', sections: [], cats: [], entries: [{ id: uid(), date: todayISO(), title: '', body: '', tag: '', cat: '', imgs: [], vids: [] }] }
                : { id: uid(), title: '新分頁', icon: '', sections: [sec0('', '- ')] };
            S.site.pages.push(p);
            touch();
            toast('已建立分頁；到布告欄的資訊按鈕選「開啟內部分頁」，訪客才連得到它');
            goSub('#/p/' + p.id);
          },
          sbtoggle: (b, e, i) => {
            const on = document.body.classList.toggle('sb-open');
            if (matchMedia('(min-width: 1000px)').matches) {
              try {
                localStorage.setItem('sv-sb', on ? '1' : '0');
              } catch (x) {}
            }
            if (on) {
              renderSysbar();
              const panel = $('#sysbar .sb-p');
              const onEl = panel && panel.querySelector('.sb-ctx, .sb-grp.on, .sb-sec-on');
              if (onEl) {
                try {
                  onEl.scrollIntoView({ block: 'nearest' });
                } catch (x) {}
              }
            }
          },
          inqcopy: async (b, e, i) => {
            await copyText(LAST_INQ);
            toast('已複製洽詢內容，可以貼到 Email 或訊息補充');
          },
          inqclose: (b, e, i) => {
            closeInq();
          },
          inqback: (b, e, i) => {
            closeInq();
            openSheet();
          },
          cartopen: (b, e, i) => {
            openSheet();
          },
          cartclose: (b, e, i) => {
            closeSheet();
          },
          cpdf: (b, e, i) => {
            printQuote('cart');
          },
          ccopy: (b, e, i) => {
            copyQuote();
          },
          oladd: (b, e, i) => {
            I()[b.dataset.l].push(normOpt({}));
            touch();
            R();
          },
          oldel: (b, e, i) => {
            I()[b.dataset.l].splice(+b.dataset.k, 1);
            touch();
            R();
          },
          olmv: (b, e, i) => {
            if (mvList(I()[b.dataset.l], +b.dataset.k, +b.dataset.d)) {
              touch();
              R();
            }
          },
          qmv: (b, e, i) => {
            if (mvList(S.site.faq, +b.dataset.k, +b.dataset.d)) {
              touch();
              R();
            }
          },
          quote: (b, e, i) => {
            printQuote();
          },
          hadd: (b, e, i) => {
            S.site.heroBtns.push({ text: '新按鈕', href: '' });
            touch();
            R();
          },
          hdel: (b, e, i) => {
            S.site.heroBtns.splice(+b.dataset.k, 1);
            touch();
            R();
          },
          hmv: (b, e, i) => {
            if (mvList(S.site.heroBtns, +b.dataset.k, +b.dataset.d)) {
              touch();
              R();
            }
          },
          hhref: (b, e, i) => {
            heroDlg(+b.dataset.k);
          },
          tags: (b, e, i) => {
            tagsDlg();
          },
          hero: (b, e, i) => {
            heroManageDlg();
          },
          sheetcopy: (b, e, i) => {
            const t = sheetScriptTpl();
            navigator.clipboard.writeText(t).then(
              () => toast('已複製 Apps Script 範本，請到 Google 試算表 → 擴充功能 → Apps Script 貼上'),
              () => {
                prompt('請手動複製以下程式碼', t);
              },
            );
          },
          sheethelp: (b, e, i) => {
            modal(
              'Google 試算表串接步驟',
              `<ol style="margin:0;padding-left:1.2em;line-height:1.7">
<li>新建一個 Google 試算表（可命名「客戶洽詢」）。</li>
<li>選單「擴充功能」→「Apps Script」，刪掉預設內容後按「複製 Apps Script 範本」貼上。</li>
<li>把程式裡的 <code>SPREADSHEET_ID</code> 改成試算表網址中 <code>/d/</code> 與 <code>/edit</code> 之間的 ID。</li>
<li>右上角「部署」→「新增部署」→ 類型選「網頁應用程式」；執行身分「我」、存取權「任何人」。</li>
<li>部署後複製網頁應用程式網址（通常含 <code>/macros/s/…/exec</code>）。</li>
<li>回到本站「網站與按鈕特效設定」，貼到「Google 試算表接收網址」並儲存、上傳。</li>
<li>可與 Formspree／Web3Forms 同時使用：Email 通知 + 試算表存檔。</li>
</ol>
<p class="hint">試算表欄位會自動寫入：時間、類型（inquiry／message）、姓名、Email、公司、遊戲、需求、報價等。</p>`,
              '知道了',
              () => {},
            );
          },
          blocks: () => blocksDlg(),
          fonts: () => siteDlg('font'),
          phone: () => phonePreview(),
          artdlg: () => artDlg(),
      atags: () => tagDlg(),
      pgspace: () => spaceDlg(),
          fx: (b, e, i) => {
            fxDlg();
          },
          site: (b, e, i) => {
            siteDlg();
          },
          login: (b, e, i) => {
            loginDlg();
          },
          mode: (b, e, i) => {
            EDIT = !EDIT;
            if (!EDIT) {
              focusMode = false;
              dockMore = false;
              bulkMode = false;
            }
            document.body.classList.toggle('focus-mode', focusMode);
            R();
            toast(EDIT ? '已回到編輯模式' : '訪客預覽：畫面與訪客相同，按「繼續編輯」可再改');
          },
          logout: (b, e, i) => {
            if (!DIRTY || confirm('還有尚未上傳的修改，登出後這些修改會留在這台瀏覽器。確定登出？')) {
              GHc = null;
              EDIT = false;
              try {
                localStorage.removeItem('sv-gh');
              } catch (x) {}
              R();
            }
          },
          syncall: async (b, e, i) => {
            b.disabled = true;
            await syncAll(false);
            b.disabled = false;
          },
          push: async (b, e, i) => {
            b.disabled = true;
            b.textContent = '上傳中…';
            try {
              const n = await push();
              if (n) R();
              toast(n ? `已上傳，${n} 張圖片存進 images/ 資料夾；約一分鐘後網站會更新` : '已上傳，約一分鐘後網站會更新');
              if (!(await syncAll(true))) setTimeout(() => toast('網站已上傳，但草稿／筆記沒有同步成功，請按下方「同步草稿筆記」'), 2600);
            } catch (x) {
              toast(x.message);
            }
            dock();
          },
        };

        document.addEventListener('click', async (e) => {
          const go = e.target.closest('[data-go]');
          if (go) {
            location.hash = '#/s/' + go.dataset.go;
            return;
          }
          const b = e.target.closest('[data-act]');
          if (!b) return;
          const a = b.dataset.act;
          const i = itemOf(route());
          const fn = ACTIONS[a];
          if (fn) {
            await fn(b, e, i);
            return;
          }
          /* 多鍵 / 條件式 act */
          if (['imgadd', 'imgurl', 'imgmv', 'imgdel', 'vidadd', 'viddel', 'vidmv'].includes(a)) {
            const o = mediaObj(b.dataset.own, +b.dataset.k);
            if (!o) return;
            o.imgs = o.imgs || [];
            o.vids = o.vids || [];
            const m = +b.dataset.m,
              own = b.dataset.own || '',
              done = () => {
                if (/^x?[pn]/.test(own)) stampBoard();
                if (own.slice(0, 2) === 'bd') {
                  if (DRAFT_CTX && DRAFT_CTX.list) {
                    DRAFT_CTX.d.t = Date.now();
                    draftsSave(DRAFT_CTX.list);
                    softLog(pageOf(DRAFT_CTX.d.page));
                  } else softLog();
                  return;
                }
                touch();
                softLog();
              };
            if (a === 'imgadd')
              pickMany(900, (us) => {
                o.imgs.push(...us);
                done();
              });
            else if (a === 'imgurl') {
              const u = (prompt('輸入圖片路徑或網址（例如：images/works/a.webp 或 https://…）') || '').trim();
              if (u) {
                o.imgs.push(u);
                done();
              }
            } else if (a === 'imgmv') {
              if (mvList(o.imgs, m, +b.dataset.d)) done();
            } else if (a === 'imgdel') {
              o.imgs.splice(m, 1);
              done();
            } else if (a === 'vidadd') {
              o.vids.push('');
              done();
            } else if (a === 'viddel') {
              o.vids.splice(m, 1);
              done();
            } else if (a === 'vidmv') {
              if (mvList(o.vids, m, +b.dataset.d)) done();
            }
          }
          else if (a === 'carprev' || a === 'carnext' || a === 'cardot') {
            const car = b.closest('.car');
            if (car) carGo(car, a === 'cardot' ? +b.dataset.i : +car.dataset.i + (a === 'carnext' ? 1 : -1));
          }
          else if (a === 'aladd' || a === 'alink' || a === 'lethumb' || a === 'leopen') {
            const pg = S.site.pages[+b.dataset.pk],
              en = pg && pg.entries[+b.dataset.k];
            if (!en) return;
            if (a === 'aladd') {
              (en.links = en.links || []).push({ icon: '', label: '', href: '' });
              touch();
              softLog(pg);
              flDlg(en.links, en.links.length - 1, '文章連結');
            } else if (a === 'alink') flDlg(en.links, +b.dataset.l, '文章連結');
            else if (a === 'lethumb')
              pickMany(900, (us) => {
                firstBox(en).imgs.unshift(...us);
                touch();
                softLog(pg);
              });
            else {
              leOpen = en.id;
              edViewPref = 'full';
              softLog(pg);
              const el = document.querySelector(`article[data-k="${b.dataset.k}"][data-pk="${b.dataset.pk}"]`);
              if (el) el.scrollIntoView({ block: 'start' });
            }
          }
          else if (/^bk(up|down|del|text|img|hr)$/.test(a)) {
            const en = entryAt(b),
              n = +b.dataset.n;
            if (!en) return;
            const list = (en.blocks = en.blocks || []),
              done = () => afterEntryEdit();
            if (a === 'bkup' || a === 'bkdown') blockShift(en, n, n + (a === 'bkup' ? -1 : 1));
            else if (a === 'bkdel') {
              if (confirm('確定刪除這個段落？')) {
                const gone = list.splice(n, 1)[0];
                if (gone && gone.t !== 'text') mergeText(en, n);
                done();
              }
            } else if (a === 'bktext') {
              list.push({ t: 'text', text: '' });
              done();
            } else if (a === 'bkimg') {
              list.push({ t: 'media', imgs: [], vids: [], cap: '' });
              done();
            } else if (a === 'bkhr') {
              list.push({ t: 'hr' });
              done();
            }
      }
      else if (a === 'drpub' || a === 'drdel') {
            const list = draftsAll(),
              d = list.find((x) => x.id === b.dataset.dr),
              pg = d && pageOf(d.page);
            if (!pg) return;
            if (a === 'drdel') {
              if (confirm('確定刪除這篇草稿？刪除後無法復原。')) {
                draftDrop(d.id);
                softLog(pg);
              }
            } else if (!d.title.trim() && !d.body.trim() && !(d.blocks || []).some((b) => (b.text || '').trim() || (b.imgs || []).length || (b.vids || []).length)) {
              toast('草稿還是空的，先寫一點內容再發布');
            } else if (confirm('發布這篇草稿？下次上傳變更後訪客就看得到。')) {
              const { page, t, s, ...en } = d;
              pg.entries.push({ ...en, date: en.date || todayISO(), tag: '', imgs: [], vids: [], blocks: en.blocks || [] });
              touch();
              softLog(pg);
              toast('已移到文章列表，上傳變更後訪客就看得到');
            }
          }
          else if (a === 'logqopen' || a === 'logqclr') {
            const p = pageOf(routePage()),
              head = $('.lg-head'),
              qi = $('#logq');
            if (p && head && qi) {
              const st = LOGS[p.id],
                open = a === 'logqopen' || !!qi.value;
              clearTimeout(logQT);
              st.so = open;
              head.classList.toggle('open', open);
              if (a === 'logqclr') {
                st.q = qi.value = '';
                LOGN[p.id] = 10;
                logRefresh(p);
              }
              if (open) qi.focus();
            }
          }
        });

        document.addEventListener('input', (e) => {
          const t = e.target;
          if (!EDIT) return;
          if (t.dataset.plk !== undefined) {
            const tabObj = S.site.pages[+t.dataset.ps];
            if (tabObj && tabObj.sections && tabObj.sections[+t.dataset.sk]) {
              tabObj.sections[+t.dataset.sk].links[+t.dataset.pl][t.dataset.plk] = t.value;
              stampBoard();
              touch();
            }
            return;
          }
          if (t.dataset.cat !== undefined) {
            const cp = S.site.pages[+t.dataset.pk];
            if (cp && cp.cats[+t.dataset.cat]) {
              cp.cats[+t.dataset.cat].name = t.value;
              touch();
            }
            return;
          }
          if (t.dataset.vid !== undefined) {
            const mo = mediaObj(t.dataset.own, +t.dataset.k);
            if (mo) {
              mo.vids[+t.dataset.vid] = t.value;
              touch();
            }
            return;
          }
          if (t.dataset.atag !== undefined || t.dataset.atagnew !== undefined) {
          const en = S.site.pages[+t.dataset.pk]?.entries[+t.dataset.k];
          if (!en) return;
          const isNew = t.dataset.atagnew !== undefined,
            name = isNew ? addArtTag(t.value) : t.dataset.atag;
          if (!name) return;
          const set = new Set(en.atags || []);
          isNew || t.checked ? set.add(name) : set.delete(name);
          en.atags = [...set];
          touch();
          if (isNew) R();
          return;
        }
        if (t.dataset.led !== undefined) {
            const en = S.site.pages[+t.dataset.pk] && S.site.pages[+t.dataset.pk].entries[+t.dataset.k];
            if (en) {
              en[t.dataset.led] = t.value;
              touch();
            }
            return;
          }
          const i = itemOf(route());
          if (!i) return;
          if (t.dataset.ol !== undefined) {
            const o = i[t.dataset.ol][+t.dataset.ok],
              f = t.dataset.of;
            o[f] =
              f === 'qty'
                ? t.checked
                : f === 'price' || f === 'orig'
                  ? t.value.trim() === ''
                    ? ''
                    : num(t.value)
                  : t.value;
            touch();
            liveSel();
          } else if (t.dataset.sb) {
            S.site.bodyBg = t.value;
            touch();
          } else if (t.dataset.f) {
            i[t.dataset.f] = t.value;
            touch();
          } else if (t.dataset.l !== undefined) {
            i.sections[+t.dataset.s].links[+t.dataset.l][t.dataset.lk] = t.value;
            touch();
          } else if (t.dataset.s !== undefined) {
            i.sections[+t.dataset.s][t.dataset.k] = t.type === 'checkbox' ? t.checked : t.value;
            touch();
          } else if (t.dataset.tag) {
            i.tags = t.checked ? [...i.tags, t.dataset.tag] : i.tags.filter((x) => x !== t.dataset.tag);
            touch();
          }
        });

        let tm;
        const tdeb = () => {
          DIRTY = true;
          dock();
          clearTimeout(tm);
          tm = setTimeout(touch, 500);
        };
        const edEl = (e) => (EDIT && e.target.closest ? e.target.closest('[data-ed]') : null);
        document.addEventListener('input', (e) => {
          const el = edEl(e);
          if (!el) return;
          const k = el.dataset.ed,
            v = ['nb', 'psb', 'leb', 'rt', 'gd', 'lead', 'fa', 'faqLead', 'f_info', 'msgLead', 'ii', 'sb'].includes(k)
              ? (el.value ?? el.innerText).replace(/\n+$/, '')
              : el.textContent,
            st = S.site;
          if (k === 'll') LK()[+el.dataset.k].label = v;
          else if (k === 'lt') LK()[+el.dataset.k].text = v;
          else if (k === 'fq') st.faq[+el.dataset.k].q = v;
          else if (k === 'fa') st.faq[+el.dataset.k].a = v;
          else if (k === 'nt') st.noticeSecs[+el.dataset.k].tab = v;
          else if (k === 'pgt') st.pages[+el.dataset.k].title = v;
          else if (k === 'nh') st.noticeSecs[+el.dataset.k].h = v;
          else if (k === 'nb') st.noticeSecs[+el.dataset.k].body = v;
          else if (k === 'psh') st.pages[+el.dataset.pk].sections[+el.dataset.k].h = v;
          else if (k === 'psb') st.pages[+el.dataset.pk].sections[+el.dataset.k].body = v;
          else if (k === 'let') st.pages[+el.dataset.pk].entries[+el.dataset.k].title = v;
          else if (k === 'leb') st.pages[+el.dataset.pk].entries[+el.dataset.k].body = v;
          else if (k === 'gt') st.games[+el.dataset.k].title = v;
          else if (k === 'gd') st.games[+el.dataset.k].text = v;
          else if (k === 'rt') st.reviews[+el.dataset.k].text = v;
          else if (k === 'ra') st.reviews[+el.dataset.k].author = v;
          else if (k === 'ht') st.heroBtns[+el.dataset.k].text = v;
          else if (k === 'it') I().title = v;
          else if (k === 'is') I().sub = v;
          else if (k === 'ii') I().intro = v;
          else if (k === 'ie') I().time = v;
          else if (k === 'ip') I().price = v;
          else if (k === 'sh') I().sections[+el.dataset.k].h = v;
          else if (k === 'sb') I().sections[+el.dataset.k].body = v;
          else if (k.startsWith('f_')) st.foot[k.slice(2)] = v;
          else st[k] = v;
          tdeb();
        });
        document.addEventListener('keydown', (e) => {
          const el = edEl(e);
          if (
            el &&
            e.key === 'Enter' &&
            !['nb', 'psb', 'leb', 'rt', 'gd', 'lead', 'fa', 'faqLead', 'f_info', 'msgLead', 'ii', 'sb'].includes(el.dataset.ed)
          ) {
            e.preventDefault();
            el.blur();
          }
          const go = e.target.closest?.('[data-go]');
          if (go && e.key === 'Enter') location.hash = '#/s/' + go.dataset.go;
        });
        document.addEventListener('paste', (e) => {
          const el = edEl(e);
          if (el && el.tagName !== 'TEXTAREA') {
            e.preventDefault();
            document.execCommand(
              'insertText',
              false,
              (e.clipboardData || window.clipboardData).getData('text/plain'),
            );
          }
        });

        let dragId = null;
        const cardOf = (e) => (e.target.closest ? e.target.closest('.card[data-id]') : null);
        document.addEventListener('dragstart', (e) => {
          const c = cardOf(e);
          if (!c || !EDIT) return;
          dragId = c.dataset.id;
          e.dataTransfer.effectAllowed = 'move';
          e.dataTransfer.setData('text/plain', dragId);
          c.classList.add('drag');
        });
        document.addEventListener('dragover', (e) => {
          if (!dragId) return;
          const c = cardOf(e);
          if (!c) return;
          e.preventDefault();
          $$('.over').forEach((x) => x.classList.remove('over'));
          if (c.dataset.id !== dragId) c.classList.add('over');
        });
        document.addEventListener('drop', (e) => {
          if (!dragId) return;
          const c = cardOf(e);
          if (!c) return;
          e.preventDefault();
          const f = S.items.findIndex((x) => x.id === dragId),
            t = S.items.findIndex((x) => x.id === c.dataset.id);
          dragId = null;
          if (f < 0 || t < 0 || f === t) {
            R();
            return;
          }
          const [m] = S.items.splice(f, 1);
          S.items.splice(t, 0, m);
          touch();
          R();
        });
        document.addEventListener('dragend', () => {
          dragId = null;
          $$('.drag,.over').forEach((x) => x.classList.remove('drag', 'over'));
        });

        /* 頁尾連結拖曳排序 */
        let flDrag = null;
        const flItem = (e) => (EDIT && e.target.closest ? e.target.closest('.fl-item[data-flk]') : null);
        document.addEventListener('dragstart', (e) => {
          const el = flItem(e);
          if (!el) return;
          flDrag = +el.dataset.flk;
          e.dataTransfer.effectAllowed = 'move';
          e.dataTransfer.setData('text/plain', 'fl:' + flDrag);
          el.classList.add('drag');
        });
        document.addEventListener('dragover', (e) => {
          if (flDrag == null) return;
          const el = flItem(e);
          if (!el) return;
          e.preventDefault();
          $$('.fl-item.over').forEach((x) => x.classList.remove('over'));
          if (+el.dataset.flk !== flDrag) el.classList.add('over');
        });
        document.addEventListener('drop', (e) => {
          if (flDrag == null) return;
          const el = flItem(e);
          if (!el) return;
          e.preventDefault();
          const f = flDrag,
            t = +el.dataset.flk,
            a = S.site.foot.links || (S.site.foot.links = []);
          flDrag = null;
          if (f === t || f < 0 || t < 0) {
            R();
            return;
          }
          const [m] = a.splice(f, 1);
          a.splice(t, 0, m);
          touch();
          R();
        });
        document.addEventListener('dragend', () => {
          flDrag = null;
          $$('.fl-item.drag, .fl-item.over').forEach((x) => x.classList.remove('drag', 'over'));
        });

        let gDrag = null;
        const gRow = (e) => {
          if (!EDIT || !e.target.closest) return null;
          const h = e.target.closest('.gh');
          if (!h) return null;
          const r = h.closest('[data-lk],.fq[data-qk]');
          return r && { r, k: r.dataset.lk ? 'lk' : 'qk', i: +(r.dataset.lk ?? r.dataset.qk) };
        };
        document.addEventListener('dragstart', (e) => {
          const g = gRow(e);
          if (!g) return;
          gDrag = g;
          e.dataTransfer.effectAllowed = 'move';
          e.dataTransfer.setData('text/plain', 'g:' + g.k + ':' + g.i);
          g.r.classList.add('drag');
        });
        document.addEventListener('dragover', (e) => {
          if (!gDrag || !e.target.closest) return;
          const r = e.target.closest(gDrag.k === 'lk' ? '[data-lk]' : '.fq[data-qk]');
          if (!r) return;
          e.preventDefault();
          $$('.over').forEach((x) => x.classList.remove('over'));
          if (+(r.dataset.lk ?? r.dataset.qk) !== gDrag.i) r.classList.add('over');
        });
        document.addEventListener('drop', (e) => {
          if (!gDrag || !e.target.closest) return;
          const r = e.target.closest(gDrag.k === 'lk' ? '[data-lk]' : '.fq[data-qk]');
          if (!r) return;
          e.preventDefault();
          const t = +(r.dataset.lk ?? r.dataset.qk),
            a = gDrag.k === 'lk' ? LK() : S.site.faq,
            f = gDrag.i;
          gDrag = null;
          if (f === t) {
            R();
            return;
          }
          const [m] = a.splice(f, 1);
          a.splice(t, 0, m);
          if (a === LK()) stampBoard();
          touch();
          R();
        });
        document.addEventListener('dragend', () => {
          gDrag = null;
          $$('.drag,.over').forEach((x) => x.classList.remove('drag', 'over'));
        });

        let tDrag = null;
        const tTab = (e) => {
          if (!EDIT || !e.target.closest) return null;
          const b = e.target.closest('.ntabs button[data-k]');
          return b && { b, i: +b.dataset.k };
        };
        document.addEventListener('dragstart', (e) => {
          const x = tTab(e);
          if (!x) return;
          tDrag = x.i;
          e.dataTransfer.effectAllowed = 'move';
          e.dataTransfer.setData('text/plain', 't:' + x.i);
          x.b.classList.add('drag');
        });
        document.addEventListener('dragover', (e) => {
          if (tDrag == null) return;
          const x = tTab(e);
          if (!x) return;
          e.preventDefault();
          $$('.ntabs .over').forEach((z) => z.classList.remove('over'));
          if (x.i !== tDrag) x.b.classList.add('over');
        });
        document.addEventListener('drop', (e) => {
          if (tDrag == null) return;
          const x = tTab(e);
          if (!x) return;
          e.preventDefault();
          const f = tDrag,
            t = x.i,
            a = S.site.noticeSecs;
          tDrag = null;
          if (f === t) {
            R();
            return;
          }
          const [m] = a.splice(f, 1);
          a.splice(t, 0, m);
          ntab = t;
          stampBoard();
          touch();
          R();
        });
        document.addEventListener('dragend', () => {
          tDrag = null;
          $$('.ntabs .drag,.ntabs .over').forEach((z) => z.classList.remove('drag', 'over'));
        });

        /* 通用：區塊／方案／主視覺按鈕等（data-drag） */
        let xDrag = null;
        function dragTarget(e) {
          if (!e.target.closest) return null;
          const link = xDrag.sec !== null,
            row = link && e.target.closest('.lkrow'),
            sec = /^p?sec$/.test(xDrag.kind) && e.target.closest('.sec'),
            h = row ? row.querySelector('[data-drag]') : sec ? sec.querySelector('[data-drag="' + xDrag.kind + '"]') : e.target.closest('[data-drag="' + xDrag.kind + '"]');
          if (!h || h.dataset.drag !== xDrag.kind) return null;
          if (link && (+h.dataset.sec !== xDrag.sec || (h.dataset.pk !== undefined && +h.dataset.pk !== xDrag.pk))) return null;
          return h;
        }
        document.addEventListener('dragstart', (e) => {
          if (!EDIT || !e.target.closest) return;
          const h = e.target.closest('[data-drag]');
          if (!h) return;
          const kind = h.dataset.drag;
          if (!['sec', 'psec', 'opt', 'hero', 'slink', 'plink', 'feat'].includes(kind)) return;
          xDrag = {
            kind,
            k: +h.dataset.k,
            pk: h.dataset.pk !== undefined ? +h.dataset.pk : null,
            l: h.dataset.l || null,
            sec: h.dataset.sec !== undefined ? +h.dataset.sec : null,
          };
          e.dataTransfer.effectAllowed = 'move';
          e.dataTransfer.setData('text/plain', kind + ':' + xDrag.k);
          const row = h.closest('.lkrow, .sec, .orow, .trow, [data-drag-row]') || h.parentElement;
          if (row) row.classList.add('drag');
        });
        document.addEventListener('dragover', (e) => {
          if (!xDrag) return;
          const h = dragTarget(e);
          if (!h) return;
          e.preventDefault();
          $$('.drag-over').forEach((x) => x.classList.remove('drag-over'));
          const row = h.closest('.lkrow, .sec, .orow, .trow') || h.parentElement;
          if (row) row.classList.add('drag-over');
        });
        document.addEventListener('drop', (e) => {
          if (!xDrag) return;
          const h = dragTarget(e);
          if (!h) return;
          e.preventDefault();
          const t = +h.dataset.k;
          const f = xDrag.k;
          const kind = xDrag.kind;
          const pk = xDrag.pk;
          const l = xDrag.l;
          const sec = xDrag.sec;
          xDrag = null;
          $$('.drag, .drag-over').forEach((x) => x.classList.remove('drag', 'drag-over'));
          if (f === t) return;
          let arr = null;
          if (kind === 'feat') {
            arr = featData().ids;
          } else if (kind === 'slink') {
            const it = I();
            arr = it && it.sections[sec] && it.sections[sec].links;
          } else if (kind === 'plink') {
            const p = S.site.pages[pk];
            arr = p && p.sections[sec] && p.sections[sec].links;
            if (arr) stampBoard();
          } else if (kind === 'sec') {
            const it = I();
            if (!it) return;
            arr = it.sections;
          } else if (kind === 'psec') {
            const p = S.site.pages[pk];
            if (!p) return;
            arr = p.sections;
          } else if (kind === 'opt') {
            const it = I();
            if (!it || !l) return;
            arr = it[l];
          } else if (kind === 'hero') {
            arr = S.site.heroBtns;
          }
          if (!arr || f < 0 || t < 0 || f >= arr.length || t >= arr.length) return;
          const [m] = arr.splice(f, 1);
          arr.splice(t, 0, m);
          touch();
          if (kind === 'hero') {
            const dlg = document.querySelector('dialog[open]');
            if (dlg && typeof dlg._heroRefresh === 'function') dlg._heroRefresh();
            else R();
            return;
          }
          R();
        });
        document.addEventListener('dragend', () => {
          xDrag = null;
          $$('.drag, .drag-over').forEach((x) => x.classList.remove('drag', 'drag-over'));
        });

        document.addEventListener('submit', async (e) => {
          if (e.target.id !== 'mf') return;
          e.preventDefault();
          const f = e.target,
            btn = $('button', f),
            d = new FormData(f);
          if (d.get('botcheck')) return;
          const blk = spamBlock(performance.timeOrigin || 0);
          if (blk) return toast(blk);
          if (S.site.formKey) d.append('access_key', S.site.formKey);
          btn.disabled = true;
          btn.textContent = '寄出中…';
          try {
            d.append('kind', 'message');
            d.append('page', location.href);
            if (!d.get('message') && d.get('text')) d.append('message', d.get('text'));
            if (!d.get('_subject')) d.append('_subject', '網站留言');
            const r = await postForm(d);
            if (!r.ok) throw new Error();
            f.reset();
            spamMark();
            toast(S.site.msgOk || '留言已送出，謝謝你！');
            ev('message-sent');
          } catch (x) {
            toast('送出失敗，請稍後再試或直接寄信');
          }
          btn.disabled = false;
          btn.textContent = S.site.msgBtn || '送出留言';
        });
        document.addEventListener('click', (e) => {
          const el = e.target.closest?.('[data-ev]');
          if (el) ev(el.dataset.ev);
        });
        addEventListener('hashchange', () => {
          const cur = location.hash;
          if (isSub(cur)) {
            if (!isSub(lastHash)) fromHome = true;
            try {
              history.replaceState(fromHome ? { sv: 'sub' } : null, '');
            } catch (x) {}
          } else fromHome = false;
          lastHash = cur;
          R();
          scrollTo(0, 0);
          track();
        });

        /* 手機版：置頂頁首（主題色底 + 標題 + 選單）與底部操作列（上下捲動 + 行動按鈕） */
        /* 系統功能編輯區：電腦＝左側可收合面板；手機＝上方「⚙ 功能」開啟的底部面板 */
        const svgI = (d) =>
          `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
        const DEV_PC = svgI('<rect x="3" y="4" width="18" height="12" rx="1"/><path d="M8 20h8M12 16v4"/>'),
          DEV_PHONE = svgI('<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>');
        const SYS_GROUPS = [
          { id: 'log', title: '專欄編輯', tools: [['artdlg', '文章版面與草稿'], ['atags', '分類與標籤']] },
          {
            id: 'look',
            title: '網站主題',
            tools: [['site', '網站設定'], ['theme', '主題配色'], ['nbox', '布告欄底色'], ['fx', '按鈕與特效'], ['hero', '行動按鈕'], ['blocks', '區塊顯示與排序']],
          },
          { id: 'text', title: '文字編輯', tools: [['fonts', '字型'], ['pgspace', '間距']] },
          { id: 'svc', title: '服務項目', tools: [['tags', '服務項目設定'], ['disc', '折扣方案']] },
        ];
        const SYS_TOOLS = SYS_GROUPS.flatMap((g) => g.tools);
        function activeSysGroup() {
          if (route()) return 'svc';
          const pid = routePage();
          if (pid) {
            const p = (S.site.pages || []).find((x) => x.id === pid);
            return p && p.kind === 'log' ? 'log' : 'page';
          }
          return 'home';
        }
        function renderSysbar() {
          let sb = $('#sysbar');
          if (!EDIT) {
            if (sb) sb.remove();
            document.body.classList.remove('sb-open');
            return;
          }
          if (!sb) {
            sb = document.createElement('aside');
            sb.id = 'sysbar';
            sb.className = 'sysbar';
            sb.setAttribute('aria-label', '系統功能編輯區');
            document.body.appendChild(sb);
            let on = true;
            try {
              on = localStorage.getItem('sv-sb') !== '0';
            } catch (e) {}
            document.body.classList.toggle('sb-open', on && matchMedia('(min-width: 1000px)').matches);
          }
          const pgs = S.site.pages || [],
            curP = routePage(),
            actG = activeSysGroup(),
            linked = (id) =>
              (S.site.noticeSecs || []).some((n) => (n.links || []).some((l) => l.page === id)) ||
              (S.site.heroBtns || []).some((h) => !h.inq && h.href === '#/p/' + id),
            it = I(),
            stLabel =
              it && it.status === 'hidden' ? '隱藏中' : it && it.status === 'soon' ? '尚未開始' : '正常',
            ctxHtml = it
              ? `<div class="sb-sec sb-ctx" style="margin-top:0">目前服務</div><div class="sb-list sb-ctx-list">` +
                `<button type="button" class="sb-i" data-act="gohome"><b>← 返回服務列表</b></button>` +
                `<button type="button" class="sb-i" data-act="istatus" data-id="${esc(it.id)}"><b>顯示狀態：${stLabel}</b></button>` +
                `<button type="button" class="sb-i" data-act="cover"><b>${it.cover ? '更換封面' : '上傳封面'}</b></button>` +
                (it.cover
                  ? `<button type="button" class="sb-i" data-act="nocover"><b>移除封面</b></button>`
                  : '') +
                `<button type="button" class="sb-i" data-act="icon" data-t="item"><b>${it.icon ? '更換圖示' : '選擇圖示'}</b></button>` +
                `</div>`
              : '',
            pgHtml =
              `<div class="sb-sec${actG === 'page' || actG === 'log' ? ' sb-sec-on' : ''}" style="margin-top:0">分頁${actG === 'page' || actG === 'log' ? ' · 目前相關' : ''}</div><div class="sb-list">` +
              
              pgs
                .map(
                  (p) =>
                    `<button type="button" class="sb-i ${curP === p.id ? 'on' : ''}" data-act="gopage" data-id="${esc(p.id)}"><b>${p.kind === 'log' ? '📓 ' : '📄 '}${esc(p.title || '未命名分頁')}</b>${linked(p.id) ? '' : '<small>尚未連到按鈕</small>'}</button>`,
                )
                .join('') +
              `<details class="sb-add"><summary class="sb-i"><b>＋ 新增分頁</b></summary><div class="sb-list"><button type="button" class="sb-i" data-act="pgnew" data-kind="log"><b>📓 專欄／日誌頁</b></button><button type="button" class="sb-i" data-act="pgnew"><b>📄 一般分頁</b></button></div></details></div>` +
          `<div class="sb-list" style="margin-top:12px"><button type="button" class="sb-i" data-act="notes"><b>開發筆記</b></button></div>`,
            top = $('.sb-p', sb) ? $('.sb-p', sb).scrollTop : 0,
            toolHtml = SYS_GROUPS.map((g, gi) => {
              const on = g.id === actG;
              return (
                `<div class="sb-grp${on ? ' on' : ''}" data-grp="${g.id}">` +
                `<div class="sb-sec">${g.title}${on ? ' · 目前相關' : ''}</div>` +
                `<div class="sb-list">${g.tools
                  .map(
                    ([a, t]) =>
                      `<button type="button" class="sb-i" data-act="${a}" data-grp="${g.id}"><b>${t}</b></button>`,
                  )
                  .join('')}</div></div>`
              );
            }).join('');
          sb.innerHTML =
            `<button type="button" class="sb-tab" data-act="sbtoggle" aria-label="展開系統功能編輯區">⚙ 系統功能</button>` +
            `<div class="sb-bg" data-act="sbtoggle"></div>` +
            `<div class="sb-p"><div class="sb-h"><b>系統功能</b><span class="sb-dev"><button type="button" class="sb-di on" aria-pressed="true" aria-label="電腦檢視" title="電腦檢視">${DEV_PC}</button><button type="button" class="sb-di" data-act="phone" aria-label="手機檢視" title="手機檢視">${DEV_PHONE}</button></span><button type="button" class="sb-x" data-act="sbtoggle" aria-label="收合"><span class="sb-xd">收合 ‹</span><span class="sb-xm">關閉 ✕</span></button></div>` +
            `${ctxHtml}${pgHtml}` +
              '' +
              `${toolHtml}</div>`;
          const panel = $('.sb-p', sb);
          if (panel) {
            panel.scrollTop = top;
            const onEl = panel.querySelector('.sb-grp.on, .sb-ctx');
            if (onEl && matchMedia('(max-width: 999px)').matches) {
              try {
                onEl.scrollIntoView({ block: 'nearest' });
              } catch (e) {}
            }
          }
        }
        document.addEventListener('input', (e) => {
          const k = e.target.dataset && e.target.dataset.hbt;
          if (k === undefined) return;
          S.site.heroBtns[+k].text = e.target.value;
          tdeb();
        });
        document.addEventListener('click', (e) => {
          const i = e.target.closest('.sb-i');
          if (i && matchMedia('(max-width: 999px)').matches) document.body.classList.remove('sb-open');
        });
        function updateMobileChrome() {
          if (!S) return;
          let bar = $('#mbar'),
            dock = $('#mdock');
          if (!bar) {
            bar = document.createElement('div');
            bar.id = 'mbar';
            bar.className = 'mbar';
            document.body.appendChild(bar);
          }
          if (!dock) {
            dock = document.createElement('div');
            dock.id = 'mdock';
            dock.className = 'mdock';
            dock.innerHTML = `<div class="md-scroll" role="group" aria-label="切換區塊"><button type="button" data-d="-1" aria-label="上一區"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 15l7-7 7 7"/></svg></button><button type="button" data-d="1" aria-label="下一區"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 9l7 7 7-7"/></svg></button></div><div class="md-acts"></div>`;
            document.body.appendChild(dock);
            bindScrollPad($('.md-scroll', dock));
          }
          const inSub = !!(route() || routePage());
          bar.innerHTML = `<button type="button" class="mb-burger" data-act="mopen" aria-label="開啟導覽選單" title="導覽選單"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button><button type="button" class="mb-title" data-act="go" data-t="" title="回到最上方">${esc(S.site.brand || S.site.title || '')}</button>${EDIT ? '<button type="button" class="mb-gear" data-act="sbtoggle" aria-label="系統功能編輯區">⚙ 功能</button>' : ''}`;
          const all = EDIT ? [] : heroVis().map((h, k) => ({ ...h, k })),
              acts = S.site.dockShow === false ? [] : all.slice(0, 1),
              rest = all.slice(1);
            const actHtml = (cls) => ({ x, i, k }) =>
              x.inq && S.site.formUrl
                ? `<a class="${cls}" href="#" data-act="heroinq" data-k="${i}" data-ev="hero-${k + 1}">${esc(x.text)}</a>`
                : `<a class="${cls}" href="${esc(x.href)}" ${/^#/.test(x.href) ? '' : 'target="_blank" rel="noopener"'} data-ev="hero-${k + 1}">${esc(x.text)}</a>`;
            $('.md-scroll', dock).style.display = S.site.padShow ? '' : 'none';
          $('.md-acts', dock).innerHTML = acts.map(actHtml('md-act')).join('');
            if (rest.length) bar.insertAdjacentHTML('beforeend', `<nav class="mb-links" aria-label="快速連結">${rest.map(actHtml('mb-link')).join('')}</nav>`);
          dock.classList.toggle('has-acts', acts.length > 0);
          document.body.classList.toggle('no-mdock', !acts.length && !S.site.padShow);
        }
        function bindScrollPad(pad) {
          let target = null,
            at = 0;
          /* 依畫面上的順序列出各區塊的捲動位置 */
          const stops = () => {
            const off = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0,
              max = document.documentElement.scrollHeight - innerHeight,
              q =
                route() || routePage()
                  ? '#app .detail h1, #app .detail h3, #app .detail .le'
                  : '#z-top, #z-board, #z-latest, #z-feat, #z-flow, #z-list, #z-games, #z-rev, #z-faq, #z-msg';
            const ys = $$(q)
              .filter((el) => el.offsetParent !== null)
              .map((el) => (el.id === 'z-top' ? 0 : Math.round(Math.min(max, el.getBoundingClientRect().top + scrollY - off))));
            return [...new Set([0, ...ys, Math.round(max)])].sort((a, b) => a - b);
          };
          pad.addEventListener('click', (e) => {
            const b = e.target.closest('button');
            if (!b) return;
            const d = +b.dataset.d,
              /* 連續快按時，從上一次的目的地往下算 */
              from = target !== null && Date.now() - at < 700 ? target : scrollY,
              list = stops(),
              jump = S.site.padMode === 'px' ? S.site.padPx || 500 : 0,
              end = list[list.length - 1],
              to = Math.max(0, Math.min(end, from + d * jump)),
              next = jump ? (Math.abs(to - from) > 1 ? to : undefined) : d > 0 ? list.find((y) => y > from + 8) : list.reverse().find((y) => y < from - 8);
            if (next === undefined) return;
            target = next;
            at = Date.now();
            scrollTo({ top: next, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
          });
          pad.addEventListener('contextmenu', (e) => e.preventDefault());
          addEventListener('touchstart', (e) => !pad.contains(e.target) && (target = null), { passive: true });
          /* 保險：頁面若被橫向拖動，立刻拉回原位 */
          addEventListener(
            'scroll',
            () => {
              if (scrollX) scrollTo(0, scrollY);
            },
            { passive: true },
          );
        }
        addEventListener('beforeunload', (e) => {
          if (DIRTY) {
            e.preventDefault();
            e.returnValue = '';
          }
        });
        addEventListener('keydown', (e) => {
          if (!GHc || !EDIT) return;
          const t = e.target;
          if (t && (t.isContentEditable || /INPUT|TEXTAREA|SELECT/.test(t.tagName))) return;
          const k = e.key.toLowerCase();
          if ((e.metaKey || e.ctrlKey) && k === 'z') {
            e.preventDefault();
            hgo(e.shiftKey ? 1 : -1);
          } else if ((e.metaKey || e.ctrlKey) && k === 'y') {
            e.preventDefault();
            hgo(1);
          }
        });

        /* ---------- 對話框 ---------- */
        function tagsDlg() {
          let w = clone(S.tags);
          const draw = (d) => {
              $('#tl', d).innerHTML = w
                .map(
                  (t, k) =>
                    `<div class="trow"><input data-k="${k}" value="${esc(t.name)}" placeholder="標籤名稱"><button type="button" class="btn sm dg" data-rm="${k}">刪除</button></div>`,
                )
                .join('');
            },
            d = modal(
              '服務項目設定',
              '<h4>服務標籤</h4><p class="hint">改名或刪除會同步套用到所有服務。</p><div id="tl"></div><button type="button" class="btn sm" data-add>＋ 新增標籤</button><h4>內文範本</h4><div id="tpll"></div>',
              '儲存',
              () => {
                S.tags = w.filter((t) => t.name.trim());
                const ok = new Set(S.tags.map((t) => t.id));
                S.items.forEach((i) => (i.tags = i.tags.filter((id) => ok.has(id))));
                if (flt && !ok.has(flt)) flt = '';
                touch();
                R();
              },
            );
          draw(d);
          tplPanel(d);
          d.addEventListener('input', (e) => {
            if (e.target.dataset.k !== undefined) w[+e.target.dataset.k].name = e.target.value;
          });
          d.addEventListener('click', (e) => {
            if (e.target.dataset.rm !== undefined) {
              w.splice(+e.target.dataset.rm, 1);
              draw(d);
            } else if (e.target.dataset.add !== undefined) {
              w.push({ id: 't' + uid(), name: '', color: '#2E4C66' });
              draw(d);
              const ins = $$('#tl input', d);
              if (ins.length) ins[ins.length - 1].focus();
            }
          });
        }
        /* 範本：在服務頁裡打開時，可以新增或用目前內容更新 */
        function tplPanel(d) {
          const box = $('#tpll', d),
            draw = () => {
              const it = I();
              box.innerHTML =
                (S.templates
                  .map(
                    (t) =>
                      `<div class="row tpl-row"><input data-tn="${t.id}" value="${esc(t.name)}" aria-label="範本名稱"><span class="hint">${t.sections.length} 區塊</span><button type="button" class="btn sm ${S.defTpl === t.id ? 'pri' : ''}" data-def="${t.id}">${S.defTpl === t.id ? '新服務預設' : '設為預設'}</button>${it ? `<button type="button" class="btn sm" data-tup="${t.id}">用目前服務更新</button>` : ''}<button type="button" class="btn sm dg" data-trm="${t.id}">刪除</button></div>`,
                  )
                  .join('') || '<p class="hint">還沒有範本。</p>') +
                (it ? '<button type="button" class="btn sm" data-tnew>＋ 把目前服務存成範本</button>' : '<p class="hint">要新增或修改範本內容，請先打開一個服務頁。</p>');
            };
          draw();
          box.addEventListener('input', (e) => {
            const t = S.templates.find((x) => x.id === e.target.dataset.tn);
            if (t) {
              t.name = e.target.value;
              touch();
            }
          });
          box.addEventListener('click', (e) => {
            const k = e.target.dataset,
              find = (id) => S.templates.find((x) => x.id === id);
            if (k.def) S.defTpl = S.defTpl === k.def ? '' : k.def;
            else if (k.tup) {
              if (!confirm(`用目前服務的內容覆蓋範本「${find(k.tup).name}」？`)) return;
              find(k.tup).sections = clone(I().sections);
            } else if (k.trm) {
              if (!confirm(`刪除範本「${find(k.trm).name}」？`)) return;
              S.templates = S.templates.filter((t) => t.id !== k.trm);
              if (S.defTpl === k.trm) S.defTpl = '';
            } else if (k.tnew !== undefined) S.templates.push({ id: uid(), name: I().title || '新範本', sections: clone(I().sections) });
            else return;
            touch();
            draw();
          });
        }
        function heroManageDlg() {
          const draw = (d) => {
            const hb = S.site.heroBtns || (S.site.heroBtns = []);
            $('#hb-list', d).innerHTML =
              hb
                .map(
                  (x, k) =>
                    `<div class="trow" style="flex-wrap:wrap;align-items:flex-start;gap:8px"><input data-hbt="${k}" value="${esc(x.text)}" placeholder="按鈕文字" aria-label="按鈕文字" style="flex:1;min-width:120px"><div class="row" style="flex-wrap:wrap;gap:4px"><span class="gh" draggable="true" data-drag="hero" data-k="${k}" title="拖曳調整順序">⠿</span><button type="button" class="btn sm" data-act="hhref" data-k="${k}">${x.inq ? '洽詢表單' : '連結設定'}</button><button type="button" class="btn sm dg" data-act="hdel" data-k="${k}">刪除</button></div></div>`,
                )
                .join('') || '<p class="hint">尚未新增行動按鈕。</p>';
          };
          const d = modal(
            '行動按鈕',
            `<p class="hint">第 1 個按鈕會醒目顯示；電腦版可固定在畫面側邊。可連到網址、內部分頁，或直接開啟洽詢表單。</p><label style="display:block;margin-bottom:10px"><input type="checkbox" name="dockShow" ${S.site.dockShow !== false ? 'checked' : ''}> 手機版顯示最下面的行動按鈕列</label><div id="hb-list"></div><div class="row" style="margin-top:10px"><button type="button" class="btn sm" data-act="hadd">＋ 新增行動按鈕</button></div>`,
            '完成',
            (d) => {
              S.site.dockShow = $('[name=dockShow]', d).checked;
              touch();
              R();
            },
          );
          draw(d);
          const refresh = () => {
            draw(d);
            renderSysbar();
          };
          d._heroRefresh = refresh;
          /* hadd/hdel/hmv/hhref 會 R()，對話框需手動重繪 */
          const obs = new MutationObserver(() => {});
          d.addEventListener(
            'click',
            (e) => {
              const b = e.target.closest('[data-act]');
              if (!b) return;
              const a = b.dataset.act;
              if (a === 'hadd' || a === 'hdel' || a === 'hmv') {
                setTimeout(() => {
                  if (d.isConnected) draw(d);
                }, 0);
              } else if (a === 'hhref') {
                /* hhref opens another modal; after it closes redraw */
                setTimeout(() => {
                  if (d.isConnected) draw(d);
                }, 300);
              }
            },
            true,
          );
        }

        function fxDlg() {
          const s = S.site,
            fx = s.btnFx || [];
          const d = modal(
            '按鈕與特效',
            `<div class="fl"><b>統一風格組</b><p class="hint" style="margin:4px 0 8px">一次套用背景氛圍、進站、按鈕與卡片風格；套用後仍可再微調下方選項，按「儲存」才寫入網站。</p><div class="style-packs">${STYLE_PACKS.map((p) => `<button type="button" class="style-pack" data-fx-preset="${p.id}"><b>${p.name}</b><small>${p.desc}</small></button>`).join('')}</div></div>
<div class="fl"><b>分類按鈕</b>${((keys) => `<div class="pick">${LOOK_LIST.filter(([k]) => keys.includes(k)).map(([k, , l, def]) => `<label><input type="checkbox" data-look="${k}" ${(s[k] ?? def) ? 'checked' : ''}> ${l.split('：')[1]}</label>`).join('')}</div>`)(['chipBorder', 'chipShine', 'chipFloat', 'chipPress'])}</div>
<div class="fl"><b>主要按鈕與一般按鈕</b>${((keys) => `<div class="pick">${LOOK_LIST.filter(([k]) => keys.includes(k)).map(([k, , l, def]) => `<label><input type="checkbox" data-look="${k}" ${(s[k] ?? def) ? 'checked' : ''}> ${l.split('：')[1]}</label>`).join('')}</div>`)(['priBorder'])}
<div class="pick">${FX_LIST.map(([k, l]) => `<label><input type="checkbox" data-fx="${k}" ${fx.includes(k) ? 'checked' : ''}>${l}</label>`).join('')}</div>
${fl('按鈕特效套用範圍', `<select name="btnFxScope"><option value="all" ${(s.btnFxScope || 'all') === 'all' ? 'selected' : ''}>全部按鈕（分類按鈕除外）</option><option value="pri" ${s.btnFxScope === 'pri' ? 'selected' : ''}>僅主色／醒目按鈕</option><option value="cta" ${s.btnFxScope === 'cta' ? 'selected' : ''}>僅行動按鈕與 CTA</option></select>`)}</div>
<div class="fl"><b>服務卡片</b>${((keys) => `<div class="pick">${LOOK_LIST.filter(([k]) => keys.includes(k)).map(([k, , l, def]) => `<label><input type="checkbox" data-look="${k}" ${(s[k] ?? def) ? 'checked' : ''}> ${l.split('：')[1]}</label>`).join('')}</div>`)(['cardFloat', 'cardShadow'])}</div>
 <div class="fl">捲動浮現<label style="display:flex;align-items:center;gap:8px;margin-top:6px"><input type="checkbox" name="scrollReveal" ${s.scrollReveal ? 'checked' : ''}> 開啟區塊隨捲動浮現</label>
${fl('浮現樣式', `<select name="revealStyle">${REVEAL_STYLES.map(([k, l]) => `<option value="${k}" ${(s.revealStyle || 'rise') === k ? 'selected' : ''}>${l}</option>`).join('')}</select>`)}
${fl('浮現套用範圍', `<select name="revealScope"><option value="all" ${(s.revealScope || 'all') === 'all' ? 'selected' : ''}>全部區塊</option><option value="cards" ${s.revealScope === 'cards' ? 'selected' : ''}>僅服務卡片</option><option value="log" ${s.revealScope === 'log' ? 'selected' : ''}>僅專欄文章</option><option value="board" ${s.revealScope === 'board' ? 'selected' : ''}>僅布告欄與連結</option></select>`)}
<p class="hint" style="margin:6px 0 0">同一頁重繪（切分類、展開布告欄）不會重播；換路徑才再播。系統「減少動態」時不播放。</p></div>
 <div class="fl">氛圍特效${fl('背景氛圍', `<select name="ambientFx"><option value="none" ${!s.ambientFx || s.ambientFx === 'none' ? 'selected' : ''}>無</option><option value="grain" ${s.ambientFx === 'grain' ? 'selected' : ''}>輕微顆粒質感</option><option value="softglow" ${s.ambientFx === 'softglow' ? 'selected' : ''}>柔和光暈</option><option value="particles" ${s.ambientFx === 'particles' ? 'selected' : ''}>漂浮粒子光點</option><option value="stars" ${s.ambientFx === 'stars' ? 'selected' : ''}>星點微光</option><option value="orbs" ${s.ambientFx === 'orbs' ? 'selected' : ''}>柔光光球</option></select>`)}<p class="hint" style="margin:6px 0 0">全站背景層，不影響點擊。粒子／星點／光球為輕量動畫；系統「減少動態」時不播放。</p></div>
${fl('進入網站特效', `<div class="row"><select name="introFx" style="flex:1"><option value="none" ${!s.introFx || s.introFx === 'none' ? 'selected' : ''}>無</option><option value="fade" ${s.introFx === 'fade' ? 'selected' : ''}>淡入</option><option value="rise" ${s.introFx === 'rise' ? 'selected' : ''}>上浮淡入</option><option value="stagger" ${s.introFx === 'stagger' ? 'selected' : ''}>區塊依序浮現</option><option value="type" ${s.introFx === 'type' ? 'selected' : ''}>標題打字機</option></select><select name="introMs" style="flex:1">${[[400, '快（0.4 秒）'], [800, '標準（0.8 秒）'], [1400, '慢（1.4 秒）'], [2000, '很慢（2 秒）']].map(([n, l]) => `<option value="${n}" ${(+s.introMs || 800) === n ? 'selected' : ''}>${l}</option>`).join('')}</select></div><p class="hint" style="margin:6px 0 0">僅進站播放一次。打字機作用於橫幅標題與副標。</p>`)}`,
            '儲存',
            (d) => {
              const v = (n) => {
                const el = $('[name=' + n + ']', d);
                return el ? el.value.trim() : '';
              };
              $$('[data-look]', d).forEach((x) => (s[x.dataset.look] = x.checked));
              s.btnFx = $$('[data-fx]:checked', d).map((x) => x.dataset.fx);
              s.btnFxScope = v('btnFxScope') || 'all';
              s.scrollReveal = !!$('[name=scrollReveal]', d)?.checked;
              s.revealStyle = v('revealStyle') || 'rise';
              s.revealScope = v('revealScope') || 'all';
              s.ambientFx = v('ambientFx') || 'none';
              s.introFx = ['fade', 'rise', 'stagger', 'type'].includes(v('introFx')) ? v('introFx') : 'none';
              s.introMs = +v('introMs') || 800;
              touch();
              R();
            },
          );

          d.addEventListener('click', (e) => {
            const btn = e.target.closest && e.target.closest('[data-fx-preset]');
            if (!btn) return;
            const pack = STYLE_PACKS.find((x) => x.id === btn.dataset.fxPreset);
            if (!pack) return;
            applyStylePack(pack, { previewDlg: d });
            $$('.style-pack', d).forEach((x) => x.classList.toggle('on', x === btn));
            toast('已套用「' + pack.name + '」（預覽中，按儲存才寫入）');
          });
          d.addEventListener('change', () => previewFxFromDlg(d));
          d.addEventListener('close', () => {
            applyBtnFx();
            applyAmbientFx();
            applyChipStyle();
            applyReveal();
          });
        }
function siteDlg(part = 'rest') {
          const s = S.site,
            fx = s.btnFx || [],
            an = s.analytics || {};
          const fopt = (cur) =>
            [
              '<option value="">預設（思源黑體）</option>',
              ...PRESET.map((f) => `<option value="${esc(f)}" ${cur === f ? 'selected' : ''}>${esc(f)}</option>`),
              ...(S.customFonts || []).map(
                (f) => `<option value="${esc(f.name)}" ${cur === f.name ? 'selected' : ''}>${esc(f.name)}（自訂）</option>`,
              ),
            ].join('');
          const d = modal(
            part === 'font' ? '字型' : '網站設定',
            `<div data-part="font">${fl('內文字體', `<select name="fontBody">${fopt(s.fontBody)}</select>`)}${fl('標題字體', `<select name="fontHead">${fopt(s.fontHead)}</select>`)}${fl('文章與區塊標題大小', `<select name="titleSize">${[20, 24, 28, 32, 36].map((n) => `<option value="${n}" ${(s.titleSize || 24) === n ? 'selected' : ''}>${n} px</option>`).join('')}</select>`)}<div class="fl">自訂字型<p class="hint" style="margin:4px 0 8px">可加 Google Fonts 名稱，或字型檔／CSS 網址（.woff2 或 stylesheet）。加入後會出現在上方的字體選單。</p><div id="cf-list"></div><div class="row" style="margin-top:8px;flex-wrap:wrap;gap:8px"><input name="cfName" placeholder="字型名稱（例如：MyFont）" style="flex:1;min-width:120px"><select name="cfSource"><option value="google">Google Fonts 名稱</option><option value="url">字型檔或 CSS 網址</option></select><input name="cfUrl" placeholder="網址（僅「字型檔／CSS」需要）" style="flex:1;min-width:160px"><button type="button" class="btn sm" data-cf-add>＋ 加入</button></div></div>
<p class="hint" style="margin:-4px 0 8px">選擇字體時，頁面會立刻預覽；按「儲存」才會正式套用，按「取消」則恢復原本的字體。</p>${fl('內文字級', `<select name="artSize">${[['', '預設'], ...[14, 15, 16, 17, 18, 20, 22].map((n) => [n, n + ' px'])].map(([v, l]) => `<option value="${v}" ${String(s.artSize || '') === String(v) ? 'selected' : ''}>${l}</option>`).join('')}</select>`)}<label><input type="checkbox" name="artPages" ${s.artPages !== false ? 'checked' : ''}> 字級、底色與邊距也套用到一般分頁</label></div><div data-part="rest">
${fl('Email 接收網址（Formspree 或 Web3Forms；可與試算表並用）', inp('formUrl', s.formUrl, 'https://formspree.io/f/…'))}${fl('Web3Forms Access Key（用 Formspree 可留空）', inp('formKey', s.formKey))}
${fl('Google 試算表接收網址（Apps Script 網頁應用程式網址）', inp('sheetUrl', s.sheetUrl, 'https://script.google.com/macros/s/…/exec'))}
<p class="hint" style="margin:-4px 0 8px">客戶送出的洽詢／留言會寫入你的試算表（可與 Email 同時啟用）。請先依下方步驟部署腳本，再把網址貼在這裡。</p>
<div class="row" style="margin-bottom:12px;flex-wrap:wrap;gap:8px"><button type="button" class="btn sm" data-act="sheetcopy">複製 Apps Script 範本</button><button type="button" class="btn sm" data-act="sheethelp">設定步驟</button></div>
${fl('留言送出成功的訊息', inp('msgOk', s.msgOk || '', '留言已送出，謝謝你！'))}${fl('洽詢表單：遊戲類型選項（一行一個）', `<textarea name="inqTypes" rows="5">${esc((s.inqTypes || []).join('\n'))}</textarea>`)}${fl('洽詢表單：目前開發階段選項（一行一個）', `<textarea name="inqStages" rows="5">${esc((s.inqStages || []).join('\n'))}</textarea>`)}
 ${fl('流量統計服務', `<select name="antype"><option value="">不使用</option><option value="goatcounter" ${an.type === 'goatcounter' ? 'selected' : ''}>GoatCounter（免費、免 cookie、有後台圖表）</option><option value="cloudflare" ${an.type === 'cloudflare' ? 'selected' : ''}>Cloudflare Web Analytics</option></select>`)}${fl('統計代號（GoatCounter 填你的網址前綴；Cloudflare 填 Beacon Token）', inp('anid', an.id || '', '例如：my-studio'))}</div>`,
            '儲存',
            (d) => {
              const v = (n) => $(`[name=${n}]`, d).value.trim();
              s.fontBody = v('fontBody');
              s.fontHead = v('fontHead');
              s.artSize = +v('artSize') || 0;
              s.artPages = $('[name=artPages]', d).checked;
              S.customFonts = (S.customFonts || []).slice();
            s.titleSize = +v('titleSize') || 24;
              s.seoTitle = v('seoTitle');
              s.seoDesc = v('seoDesc');
              s.seoImage = v('seoImage');
              s.imgStore = v('imgStore') === 'inline' ? 'inline' : 'files';
              s.formUrl = v('formUrl');
              s.formKey = v('formKey');
              s.sheetUrl = v('sheetUrl');
              s.msgOk = v('msgOk') || '留言已送出，謝謝你！';
              const lines = (n) =>
                $(`[name=${n}]`, d)
                  .value.split('\n')
                  .map((x) => x.trim())
                  .filter(Boolean);
              s.inqTypes = lines('inqTypes');
              s.inqStages = lines('inqStages');
              s.analytics = { type: v('antype'), id: v('anid') };
              touch();
              R();
            },
          );
          d.querySelectorAll('[data-part]').forEach((el) => (el.hidden = el.dataset.part !== part));
          const fb = $('[name=fontBody]', d),
            fh = $('[name=fontHead]', d),
            pv = () => applyFonts(fb.value || '', fh.value || ''),
            cfList = () => {
              const box = $('#cf-list', d);
              if (!box) return;
              const list = S.customFonts || [];
              box.innerHTML = list.length
                ? list
                    .map(
                      (f, i) =>
                        `<div class="trow"><span style="flex:1"><b>${esc(f.name)}</b> <small class="hint">${f.source === 'url' ? '網址' : 'Google'} ${f.url ? '· ' + esc(f.url) : ''}</small></span><button type="button" class="btn sm dg" data-cf-rm="${i}">移除</button></div>`,
                    )
                    .join('')
                : '<p class="hint" style="margin:0">尚未加入自訂字型。</p>';
              /* 重建選單選項以含自訂字型 */
              const body = fb.value,
                head = fh.value;
              fb.innerHTML = fopt(body);
              fh.innerHTML = fopt(head);
            };
          cfList();
          fb.addEventListener('change', pv);
          fh.addEventListener('change', pv);
          d.addEventListener('close', () => applyFonts());
          d.addEventListener('click', (e) => {
            if (e.target.dataset.cfAdd !== undefined || e.target.closest('[data-cf-add]')) {
              const name = $('[name=cfName]', d).value.trim(),
                source = $('[name=cfSource]', d).value,
                url = $('[name=cfUrl]', d).value.trim();
              if (!name) return toast('請填字型名稱');
              if (PRESET.includes(name)) return toast('這個名稱已在預設清單中');
              if ((S.customFonts || []).some((f) => f.name === name)) return toast('已有同名自訂字型');
              if (source === 'url' && !url) return toast('請填字型檔或 CSS 網址');
              S.customFonts = [...(S.customFonts || []), { name, source, url: source === 'url' ? url : '' }];
              $('[name=cfName]', d).value = '';
              $('[name=cfUrl]', d).value = '';
              cfList();
              toast('已加入，可在上方選單選用');
            } else if (e.target.dataset.cfRm !== undefined) {
              const i = +e.target.dataset.cfRm;
              S.customFonts = (S.customFonts || []).filter((_, n) => n !== i);
              cfList();
            }
          });
        }
        function loginDlg() {
          let sv = {};
          try {
            sv = JSON.parse(localStorage.getItem('sv-gh')) || {};
          } catch (e) {}
          const d = modal(
            '登入管理',
            `<p class="hint">填入你的 GitHub 資訊。權杖只會存在這台瀏覽器裡（Fine-grained token 只需勾選這個專案的 Contents：Read and write）。</p>${fl('GitHub 帳號', inp('owner', sv.owner || 'donndai'))}${fl('專案名稱', inp('repo', sv.repo || 'GamersLab'))}${fl('分支', inp('branch', sv.branch || 'main'))}${fl('Personal Access Token', `<input name="token" type="password" value="${esc(sv.token || '')}" placeholder="github_pat_…">`)}`,
            '登入',
            (d) => {
              const c = {
                owner: $('[name=owner]', d).value.trim(),
                repo: $('[name=repo]', d).value.trim(),
                branch: $('[name=branch]', d).value.trim() || 'main',
                token: $('[name=token]', d).value.trim(),
              };
              if (!c.owner || !c.repo || !c.token) {
                toast('請把三項資料填齊');
                return false;
              }
              const btn = $('button[value=ok]', d);
              btn.disabled = true;
              btn.textContent = '驗證中…';
              (async () => {
                GHc = c;
                try {
                  const g = await ghGet();
                  if (g && Array.isArray(g.items) && !DIRTY) {
                    S = norm(g);
                    try {
                      localStorage.setItem('sv-state', JSON.stringify(S));
                    } catch (x) {}
                  }
                  try {
                    localStorage.setItem('sv-gh', JSON.stringify(c));
                  } catch (x) {}
                  EDIT = true;
                  d.close();
                  R();
                  toast('已登入，現在可以直接點文字編輯');
                } catch (x) {
                  GHc = null;
                  btn.disabled = false;
                  btn.textContent = '登入';
                  toast(x.message);
                }
              })();
              return false;
            },
          );
        }

        /* ---------- 啟動 ---------- */
        (async () => {
          try {
            GHc = JSON.parse(localStorage.getItem('sv-gh'));
          } catch (e) {}
          if (PHONE) GHc = null; /* 預覽框一律以訪客身分顯示，不寫入草稿 */
          let cached = null;
          try {
            cached = localStorage.getItem('sv-state');
            DIRTY = !!localStorage.getItem('sv-dirty');
          } catch (e) {}
          /* 沒登入的人（包含登出後的自己）一律看 data.json，不使用這台瀏覽器留下的舊草稿 */
          if (!GHc) {
            cached = null;
            DIRTY = false;
          }
          if (cached) {
            try {
              S = norm(JSON.parse(cached));
            } catch (e) {}
          }
          let loadFail = false,
            guestCache = null,
            usedGuestCache = false;
          try {
            guestCache = JSON.parse(localStorage.getItem('sv-guest-ok') || 'null');
          } catch (e) {
            guestCache = null;
          }
          for (let n = 0; !S && n < 2; n++) {
            try {
              const r = await fetch('data.json', { cache: 'no-store' });
              if (r.ok) {
                S = norm(await r.json());
                try {
                  localStorage.setItem('sv-guest-ok', JSON.stringify({ t: Date.now(), data: S }));
                } catch (e) {}
              } else if (r.status === 404) break;
              else loadFail = true;
            } catch (e) {
              loadFail = true;
            }
            if (!S && loadFail && n < 1) await new Promise((ok) => setTimeout(ok, 1200));
          }
          /* 訪客載入失敗：優先用本機上次成功快取，並顯示時間；沒有快取才只顯示錯誤 */
          if (!S && loadFail && !GHc && location.protocol !== 'file:') {
            if (guestCache && guestCache.data && Array.isArray(guestCache.data.items)) {
              try {
                S = norm(guestCache.data);
                usedGuestCache = true;
              } catch (e) {
                S = null;
              }
            }
            if (!S) {
              const when = guestCache && guestCache.t
                ? `<br>本機上次成功載入：${new Date(guestCache.t).toLocaleString('zh-TW', { hour12: false })}`
                : '';
              $('#app').innerHTML =
                `<div class="wrap" style="padding:96px 0;text-align:center"><h2 style="margin:0 0 12px">暫時無法載入內容</h2><p style="color:var(--mut);margin:0 0 24px;line-height:1.8">網站資料沒有成功載入，可能是網路不穩或服務暫時異常。${when}<br>請稍後再試一次。</p><button type="button" class="btn pri" onclick="location.reload()">重新載入</button></div>`;
              addEventListener('online', () => location.reload(), { once: true });
              return;
            }
          }
          if (!S) S = norm(sample());
          if (usedGuestCache) {
            setTimeout(() => {
              const t = guestCache && guestCache.t ? new Date(guestCache.t).toLocaleString('zh-TW', { hour12: false }) : '';
              toast(t ? `目前顯示離線快取（上次成功：${t}）` : '目前顯示離線快取，內容可能不是最新');
            }, 400);
          }
          const initJson = JSON.stringify(S);
          DSIZE = initJson.length;
          hpush(initJson);
          if (GHc && !DIRTY) {
            try {
              const g = await ghGet();
              if (g && Array.isArray(g.items)) {
                S = norm(g);
                const gj = JSON.stringify(S);
                DSIZE = gj.length;
                hpush(gj);
                try {
                  localStorage.setItem('sv-state', gj);
                } catch (e) {}
              }
            } catch (e) {}
          }
          ensureMobileDrawer();
          R();
          if (PHONE) {
            addEventListener('message', (e) => {
              if (e.source !== parent || !e.data || !e.data.svPhone) return;
              S = e.data.svPhone;
              R();
            });
            parent.postMessage('sv-phone-ready', location.origin === 'null' ? '*' : location.origin);
          } else {
            loadAnalytics();
            track();
          }
          /* 已登入：重新整理就自動抓下最新的草稿與筆記 */
          if (GHc) syncAll(true);
        })();
      })();

/* ---------- 短布告欄直接顯示全文；一般分頁右側目錄 ---------- */
(() => {
  const app = document.getElementById('app');
  const FIT = 320; // 內容高度在這個數值（px）以內就不收合
  let nav, heads = [], raf = 0;

  function fitBoard() {
    const board = app.querySelector('.board.bd-col, .board.bd-open');
    const bp = board && board.querySelector('.bp:not(.stk-old)');
    if (!bp || !bp.scrollHeight) return;
    const fit = bp.scrollHeight <= FIT;
    board.classList.toggle('bd-fit', fit);
    if (fit) bp.removeAttribute('data-act');
    else if (board.classList.contains('bd-col')) bp.setAttribute('data-act', 'bdopen');
  }

  function spy() {
    if (!nav) return;
    let at = 0;
    heads.forEach((h, i) => { if (h.getBoundingClientRect().top < 160) at = i; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) at = heads.length - 1;
    [...nav.querySelectorAll('button')].forEach((b, i) => b.classList.toggle('on', i === at));
  }

  function toc() {
    if (nav) nav.remove();
    nav = null;
    if (document.body.classList.contains('is-edit')) return;
    let boxes = app.querySelector('.pg-detail .boxes');
    heads = boxes ? [...boxes.querySelectorAll('.sec > h3')] : [];
    if (!boxes) {
      const open = app.querySelectorAll('article.le details[open]');
      if (open.length !== 1) return;
      boxes = open[0];
      // 標題語法，或整行粗體的短句
      heads = [...boxes.querySelectorAll('.th, .th2, .th3, p.tl')].filter((h) => {
        if (h.matches('.th, .th2, .th3')) return true;
        const bold = h.querySelector('b, strong'), t = h.textContent.trim();
        return bold && t.length <= 30 && bold.textContent.trim() === t;
      });
    }
    heads = heads.filter((h) => h.textContent.trim());
    const left = boxes.getBoundingClientRect().right + 32;
    const room = document.documentElement.clientWidth - left - 16;
    if (heads.length < 2 || room < 160) return;
    nav = document.createElement('nav');
    nav.className = 'pgtoc';
    nav.setAttribute('aria-label', '本篇目錄');
    nav.style.left = left + 'px';
    nav.style.width = Math.min(room, 240) + 'px';
    nav.innerHTML = '<b>本篇目錄</b>';
    heads.forEach((h) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = h.textContent.trim();
      if (h.matches('.th3')) b.className = 'sub';
      b.onclick = () => h.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      nav.appendChild(b);
    });
    document.body.appendChild(nav);
    spy();
  }

  const update = () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => { fitBoard(); toc(); });
  };
  new MutationObserver(update).observe(app, { childList: true, subtree: true });
  addEventListener('resize', update);
  addEventListener('toggle', update, true);
  addEventListener('load', update, true);
  addEventListener('scroll', spy, { passive: true });
  if (document.fonts) document.fonts.ready.then(update);
  update();
})();
