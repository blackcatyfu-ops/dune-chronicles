/* Dune Chronicles enhancement layer. Loaded after the original inline script. */
(function () {
  'use strict';

  const ready = (fn) => {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn, { once: true });
    else fn();
  };

  ready(function () {
    const $ = (selector, root = document) => root.querySelector(selector);
    const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

    // 1) Canon clarity: do not present the expanded-universe sequels as Frank Herbert novels.
    const statBoxes = $$('.stats-grid .stat-box');
    if (statBoxes[0]) {
      const value = $('.stat-val', statBoxes[0]);
      const label = $('.stat-lbl', statBoxes[0]);
      if (value) value.textContent = '6';
      if (label) label.textContent = 'Tiểu thuyết nguyên tác · Frank Herbert';
    }
    // Preserve the existing '2 ending paths' metric.

    const heroActions = $('.hero-actions');
    if (heroActions && !$('#dune-canon-note')) {
      const canonNote = document.createElement('div');
      canonNote.id = 'dune-canon-note';
      canonNote.className = 'dune-canon-note';
      canonNote.innerHTML = '<strong>Phân tầng tác phẩm:</strong> 6 tiểu thuyết nguyên tác của Frank Herbert; 2 hậu truyện mở rộng <em>Hunters of Dune</em> và <em>Sandworms of Dune</em> do Brian Herbert &amp; Kevin J. Anderson viết. Hai nhóm được trình bày riêng, không đồng cấp tác giả.';
      heroActions.insertAdjacentElement('afterend', canonNote);
    }

    const canonLegend = document.createElement('div');
    canonLegend.className = 'dune-canon-legend';
    canonLegend.setAttribute('aria-label', 'Chú giải nguồn nội dung');
    canonLegend.innerHTML = [
      '<span class="dune-canon-chip original">Frank Herbert · Nguyên tác</span>',
      '<span class="dune-canon-chip expanded">Expanded Universe</span>',
      '<span class="dune-canon-chip film">Film adaptation</span>',
      '<span class="dune-canon-chip interpretation">Interpretation</span>'
    ].join('');
    const bridge = $('#bridge');
    if (bridge && !$('.dune-canon-legend')) bridge.insertAdjacentElement('beforebegin', canonLegend);

    // 2) Non-blocking spoiler warning. The reader deliberately dismisses it.
    const container = $('.main .container');
    if (container && !$('#dune-spoiler-notice')) {
      const notice = document.createElement('aside');
      notice.id = 'dune-spoiler-notice';
      notice.className = 'dune-spoiler-notice';
      notice.setAttribute('role', 'note');
      notice.innerHTML = '<p><strong>Cảnh báo spoiler toàn trang.</strong> Nội dung đi qua <em>Dune Messiah</em>, <em>Children of Dune</em>, <em>God Emperor of Dune</em>, <em>Heretics</em>, <em>Chapterhouse</em> và cả hậu truyện mở rộng. Phần giải thích dưới đây có thể tiết lộ các bước ngoặt lớn.</p><button type="button" id="dune-spoiler-dismiss">Đã hiểu · Tiếp tục</button>';
      container.insertBefore(notice, container.firstChild);
      $('#dune-spoiler-dismiss', notice).addEventListener('click', () => notice.remove());
    }

    // 3) Add three explicit reading routes without changing the existing chapter order.
    if (bridge && !$('#dune-journey')) {
      const section = document.createElement('section');
      section.id = 'dune-journey';
      section.className = 'block dune-enhancement';
      section.innerHTML = `
        <div class="section-kicker">Bắt đầu từ nhu cầu của bạn</div>
        <h2 class="sec-title">Chọn Hành Trình Khám Phá</h2>
        <p class="sec-lead dune-intro">Không cần đọc toàn bộ 15.000 năm lịch sử theo thứ tự. Chọn lối vào phù hợp, rồi đi sâu khi cần.</p>
        <div class="dune-journey-grid">
          <article class="dune-journey-card">
            <span class="dune-card-kicker">01 · Vừa xem phim</span>
            <h3>Film → Book</h3>
            <p>Hiểu những thay đổi quan trọng giữa <em>Dune: Part Three</em> và <em>Dune Messiah</em>, rồi nối các chi tiết với nguyên tác.</p>
            <a href="#film-vs-book" data-target="film-vs-book">Đối chiếu phim &amp; sách →</a>
          </article>
          <article class="dune-journey-card">
            <span class="dune-card-kicker">02 · Muốn hiểu thế giới</span>
            <h3>Explore the lore</h3>
            <p>Theo dõi các mốc lịch sử, Golden Path, những nhánh hậu duệ Atreides và các thế lực sau Cuộc Phân Tán.</p>
            <a href="#timeline" data-target="timeline">Mở dòng thời gian →</a>
          </article>
          <article class="dune-journey-card">
            <span class="dune-card-kicker">03 · Muốn đọc tiếp</span>
            <h3>Reading roadmap</h3>
            <p>Phân biệt sáu tiểu thuyết nguyên tác với phần mở rộng, sau đó chọn điểm dừng phù hợp với mức độ muốn đi sâu.</p>
            <a href="#roadmap" data-target="roadmap">Chọn lộ trình đọc →</a>
          </article>
        </div>`;
      bridge.insertAdjacentElement('beforebegin', section);
    }

    // 4) Correct unsupported exact-count language in the existing Duncan entry.
    $$('td').forEach((cell) => {
      if (cell.textContent.includes('tái tạo hàng nghìn bản sao Duncan')) {
        cell.innerHTML = cell.innerHTML.replace(
          'tái tạo hàng nghìn bản sao Duncan',
          'liên tục tái tạo các thế hệ ghola Duncan'
        );
        const note = document.createElement('small');
        note.className = 'dune-lineage-footnote';
        note.textContent = 'Không nêu tổng số cụ thể khi chưa có đối chiếu trực tiếp với văn bản và ấn bản.';
        cell.appendChild(note);
      }
    });

    // 5) Replace the misleading single-file lineage flow with two sourced branches.
    const oldLineage = $('.lineage-flow');
    if (oldLineage && !$('.dune-lineage-v2')) {
      const diagram = document.createElement('div');
      diagram.className = 'dune-lineage-v2';
      diagram.setAttribute('role', 'group');
      diagram.setAttribute('aria-label', 'Sơ đồ các nhánh hậu duệ Atreides');
      diagram.innerHTML = `
        <div class="dune-lineage-root">
          <strong>Paul Atreides + Chani</strong>
          <small>Cha mẹ của cặp song sinh Leto II và Ghanima</small>
          <span class="dune-down-arrow" aria-hidden="true">↓</span>
          <strong>Leto II &amp; Ghanima</strong>
        </div>
        <div class="dune-lineage-branches">
          <section class="dune-lineage-branch">
            <h4>Nhánh Atreides · Hậu duệ Ghanima</h4>
            <div class="dune-lineage-node"><strong>Moneo Atreides</strong><small>Hậu duệ Atreides · cha của Siona</small></div>
            <div class="dune-lineage-connector" aria-hidden="true">↓ Quan hệ cha – con</div>
            <div class="dune-lineage-node"><strong>Siona Atreides</strong><small>Người mang gene ẩn trước năng lực tiên tri</small></div>
            <div class="dune-lineage-connector" aria-hidden="true">↓ Các thế hệ hậu duệ · một nhánh</div>
            <div class="dune-lineage-node"><strong>Miles Teg</strong><small>Hậu duệ Atreides · Supreme Bashar</small></div>
            <div class="dune-lineage-connector" aria-hidden="true">↓ Cha – con</div>
            <div class="dune-lineage-node"><strong>Darwi Odrade</strong><small>Con gái Miles Teg · Mẹ Bề Trên Bene Gesserit</small></div>
          </section>
          <section class="dune-lineage-branch">
            <h4>Nhánh Siona – Duncan · Hậu duệ riêng</h4>
            <div class="dune-lineage-node"><strong>Siona Atreides + Duncan Idaho</strong><small>Dòng gen tiếp tục sau triều đại Leto II</small></div>
            <div class="dune-lineage-connector" aria-hidden="true">↓ Các thế hệ hậu duệ · nhánh khác</div>
            <div class="dune-lineage-node"><strong>Sheeana Brugh</strong><small>Hậu duệ Siona và Duncan · có khả năng điều khiển Sâu Cát</small></div>
            <p class="dune-lineage-footnote">Sheeana không phải hậu duệ trực tiếp của Darwi Odrade. Odrade và Sheeana thuộc các nhánh riêng có liên hệ với dòng Siona.</p>
          </section>
        </div>
        <p class="dune-lineage-footnote">Sơ đồ phân biệt quan hệ được xác định trong truyện với quan hệ hậu duệ qua nhiều thế hệ; không hàm ý các node nối tiếp đều là cha/mẹ trực tiếp.</p>`;
      oldLineage.replaceWith(diagram);
    }

    // 6) Add the film-specific Hayt delta only where the existing FAQ discusses Hayt.
    const haytFaq = $$('.faq-item').find((item) => /Hayt|Duncan/i.test($('.faq-item summary', item)?.textContent || ''));
    if (haytFaq && !$('.dune-film-delta', haytFaq)) {
      const body = $('.faq-body', haytFaq) || haytFaq;
      const delta = document.createElement('div');
      delta.className = 'dune-film-delta';
      delta.innerHTML = '<h4>KHÁC BIỆT VỚI PHIM · DUNE: PART THREE (2026)</h4><p>Trong phim, Hayt không khôi phục ký ức Duncan; anh vẫn là ghola được đưa trở lại để phục vụ phe Atreides. Trong tiểu thuyết <em>Dune Messiah</em>, mệnh lệnh ám sát Paul và sự thức tỉnh ký ức Duncan là mắt xích quan trọng chứng minh ghola có thể khôi phục bản ngã cũ. Đây là khác biệt cốt truyện, không chỉ là thay đổi tên gọi. <a href="https://ew.com/dune-part-three-biggest-changes-from-book-to-movie-12390327" target="_blank" rel="noopener noreferrer">Đối chiếu phân tích EW</a>.</p>';
      body.appendChild(delta);
    }

    // 7) Mark chapter-level source classes. The source panel gives work-level references only;
    // page numbers are intentionally omitted because they vary by edition.
    const chapterSources = {
      ch0: { label: 'NGUYÊN TÁC + EXPANDED UNIVERSE', kind: 'expanded', works: 'Frank Herbert references the Butlerian Jihad across the original novels. The detailed prequel account is Brian Herbert & Kevin J. Anderson, The Butlerian Jihad (2002), The Machine Crusade (2003), and The Battle of Corrin (2004).' },
      ch1: { label: 'FRANK HERBERT · NGUYÊN TÁC', kind: 'original', works: 'Frank Herbert, Dune Messiah (1969).' },
      ch2: { label: 'FRANK HERBERT · NGUYÊN TÁC', kind: 'original', works: 'Frank Herbert, Children of Dune (1976).' },
      ch3: { label: 'FRANK HERBERT · NGUYÊN TÁC', kind: 'original', works: 'Frank Herbert, God Emperor of Dune (1981).' },
      ch4: { label: 'FRANK HERBERT · NGUYÊN TÁC', kind: 'original', works: 'Frank Herbert, Heretics of Dune (1984).' },
      ch5: { label: 'FRANK HERBERT · NGUYÊN TÁC', kind: 'original', works: 'Frank Herbert, Chapterhouse: Dune (1985).' },
      ch6: { label: 'EXPANDED UNIVERSE', kind: 'expanded', works: 'Brian Herbert & Kevin J. Anderson, Hunters of Dune (2006) and Sandworms of Dune (2007).' }
    };
    Object.entries(chapterSources).forEach(([id, source]) => {
      const section = document.getElementById(id);
      if (!section) return;
      if (!$('.dune-canon-badge', section)) {
        const badge = document.createElement('span');
        badge.className = 'dune-canon-badge ' + source.kind;
        badge.textContent = source.label;
        const kicker = $('.section-kicker', section);
        if (kicker) kicker.insertAdjacentElement('afterend', badge);
      }
      if (!$('.dune-source-note', section)) {
        const details = document.createElement('details');
        details.className = 'dune-source-note';
        details.innerHTML = '<summary>Nguồn chính &amp; phạm vi canon</summary><div class="dune-source-body"><p>' + source.works + '</p><p>Đây là tham chiếu cấp tác phẩm, không phải số trang. Cần đối chiếu ấn bản cụ thể trước khi thêm trích dẫn theo trang hoặc chương.</p></div>';
        const nav = $('.chapter-nav', section);
        if (nav) nav.insertAdjacentElement('beforebegin', details);
        else section.appendChild(details);
      }
    });

    const timelineSection = $('#timeline');
    if (timelineSection && !$('.dune-canon-note', timelineSection)) {
      const timelineNote = document.createElement('div');
      timelineNote.className = 'dune-canon-note';
      timelineNote.innerHTML = '<strong>Phạm vi timeline:</strong> Dòng thời gian tổng hợp sự kiện từ nguyên tác Frank Herbert và phần Expanded Universe. Các mốc AG là chronology của sách; không gán trực tiếp cho phim. Các đối chiếu sau phát hành đặt <em>Dune: Part Three</em> khoảng 17 năm sau <em>Dune: Part Two</em>; mốc 10.203 AG trong <em>Dune Messiah</em> vẫn là chronology của nguyên tác, không phải phép quy đổi thời gian phim. <a href="https://ew.com/dune-part-three-biggest-changes-from-book-to-movie-12390327" target="_blank" rel="noopener noreferrer">Đối chiếu EW sau phát hành</a>.';
      const lead = $('.sec-lead', timelineSection);
      if (lead) lead.insertAdjacentElement('afterend', timelineNote);
    }
    const firstTimelineDate = $('.tl-item .tl-era', timelineSection || document);
    if (firstTimelineDate && firstTimelineDate.textContent.includes('Tương ứng Dune 3')) {
      firstTimelineDate.textContent = firstTimelineDate.textContent.replace(' (Tương ứng Dune 3)', ' (mốc nguyên tác Dune Messiah)');
    }

    const filmSection = $('#film-vs-book');
    if (filmSection && !$('.dune-canon-badge', filmSection)) {
      const badge = document.createElement('span');
      badge.className = 'dune-canon-badge film';
      badge.textContent = 'FILM ADAPTATION · ĐỐI CHIẾU DUNE: PART THREE';
      const kicker = $('.section-kicker', filmSection);
      if (kicker) kicker.insertAdjacentElement('afterend', badge);
    }

    // 8) Expand the Codex with high-confidence foundational terms and searchable aliases.
    const codexGrid = $('#codex-grid');
    if (codexGrid) {
      const extraTerms = [
        ['Spice / Melange', 'Hương dược quý hiếm chỉ có trên Arrakis. Nó kéo dài tuổi thọ, mở rộng nhận thức và là điều kiện thiết yếu cho hoạt động tiên tri của Hoa tiêu.', 'melange|spice|hương dược|gia vị', 'ECOLOGY'],
        ['Bene Gesserit', 'Tu hội nữ giới huấn luyện tâm trí và cơ thể qua nhiều thế hệ, can thiệp vào chính trị và theo đuổi chương trình lai tạo dài hạn.', 'chị em|sisterhood|bene gesserit|tu hội', 'FACTION'],
        ['Mentat', 'Con người được huấn luyện năng lực logic, ghi nhớ và suy luận ở mức cao; phát triển trong bối cảnh máy tính tư duy bị cấm sau Butlerian Jihad.', 'mentat|human computer|máy tính người', 'PEOPLE'],
        ['Sardaukar', 'Đội quân tinh nhuệ của Hoàng đế Corrino, được rèn luyện trong môi trường khắc nghiệt trên Salusa Secundus.', 'sardaukar|corrino|đội quân hoàng đế', 'FACTION'],
        ['Landsraad', 'Hội đồng các Đại Gia tộc, một trung tâm quyền lực chính trị đối trọng với Hoàng đế trong Imperium.', 'landsraad|great houses|đại gia tộc|hội đồng', 'POLITICS'],
        ['CHOAM', 'Tập đoàn thương mại liên hành tinh, nơi Hoàng đế và các Gia tộc chia sẻ lợi ích kinh tế và quyền kiểm soát thương mại.', 'choam|combine honnete|thương mại', 'POLITICS'],
        ['Gom Jabbar', 'Mũi kim độc được dùng trong phép thử nhân tính của Bene Gesserit; nỗi đau buộc người bị thử phải kiểm soát phản xạ sinh tồn.', 'gom jabbar|phép thử nhân tính|needle', 'TECHNOLOGY'],
        ['Stillsuit', 'Bộ đồ Fremen thu hồi và lọc hơi ẩm từ cơ thể để giảm tối đa lượng nước thất thoát trong sa mạc Arrakis.', 'stillsuit|đồ giữ nước|bộ đồ sa mạc', 'TECHNOLOGY'],
        ['Water of Life', 'Chất độc có nguồn gốc từ Sâu Cát non bị làm chết đuối; một Reverend Mother có thể chuyển hóa nó qua quá trình biến đổi sinh hóa nguy hiểm.', 'water of life|nước sự sống|nước sinh mệnh', 'ECOLOGY'],
        ['Prescience', 'Năng lực nhìn thấy các khả năng tương lai. Trong Dune, tiên tri không phải quyền năng tuyệt đối và có thể bị giới hạn hoặc che khuất.', 'prescience|tiên tri|nhìn thấy tương lai|thị kiến', 'CONCEPT']
      ];
      const existing = new Set($$('.codex-item .codex-term', codexGrid).map((el) => el.textContent.trim().toLowerCase()));
      extraTerms.forEach(([term, definition, aliases, category]) => {
        if (existing.has(term.toLowerCase())) return;
        const item = document.createElement('article');
        item.className = 'codex-item';
        item.dataset.aliases = aliases;
        item.innerHTML = '<div class="codex-term"></div><p class="codex-def"></p><div class="dune-codex-meta"><span class="dune-codex-category"></span><span class="dune-canon-chip original">FRANK HERBERT</span></div>';
        $('.codex-term', item).textContent = term;
        $('.codex-def', item).textContent = definition;
        $('.dune-codex-category', item).textContent = category;
        codexGrid.appendChild(item);
      });

      const aliases = {
        'kwisatz haderach': 'đấng tối cao|shortening of the way|kwisatz|đường tắt',
        'ghola': 'bản sao|clone|tái tạo|gholas',
        'pre-born & abomination (quái thai)': 'pre-born|abomination|tiền sinh|quái thai|alia',
        'con đường vàng (golden path)': 'golden path|con đường vàng|leto ii',
        'sandtrout (ấu trùng sâu cát)': 'sandtrout|ấu trùng|sâu cát non',
        'cuộc phân tán (the scattering)': 'scattering|phân tán|di cư',
        'no-ship (tàu tàng hình)': 'no-ship|no ship|tàu tàng hình|tàu vô hình',
        'face dancers (kẻ đổi mặt)': 'face dancer|face dancers|kẻ đổi mặt|scytale',
        'fish speakers (ngư ngôn sư)': 'fish speaker|fish speakers|ngư ngôn sư|đội quân leto',
        'honored matres': 'honoured matres|matres|mẫu tôn kính',
        'stone burner (lò đốt đá)': 'stone burner|lò đốt đá|j-rays',
        'kralizec': 'trận chiến tận thế|kralizec',
        'bene tleilax (tleilaxu)': 'bene tleilax|tleilaxu|tleilax|ghola',
        'hoa tiêu (guild navigator)': 'guild navigator|navigator|hoa tiêu|spacing guild',
        'sandwalk (bước đi sa mạc)': 'sandwalk|bước đi sa mạc|fremen walk'
      };
      $$('.codex-item', codexGrid).forEach((item) => {
        const term = $('.codex-term', item)?.textContent.trim().toLowerCase() || '';
        const aliasText = [item.dataset.aliases || '', aliases[term] || ''].filter(Boolean).join('|');
        if (aliasText && !$('.dune-codex-aliases', item)) {
          const hidden = document.createElement('span');
          hidden.className = 'dune-sr-only dune-codex-aliases';
          hidden.setAttribute('aria-hidden', 'true');
          hidden.textContent = aliasText.replace(/\|/g, ' ');
          item.appendChild(hidden);
        }
        if (!$('.dune-codex-meta', item)) {
          const meta = document.createElement('div');
          meta.className = 'dune-codex-meta';
          const category = document.createElement('span');
          category.className = 'dune-codex-category';
          category.textContent = /bene|fish speaker|matres|landsraad|choam|sardaukar/i.test(term) ? 'FACTION' : /sand|water|spice/i.test(term) ? 'ECOLOGY' : /ghola|no-ship|stone burner|gom jabbar|stillsuit/i.test(term) ? 'TECHNOLOGY' : 'CONCEPT';
          meta.appendChild(category);
          item.appendChild(meta);
        }
      });

      // The original listener captured a static list before the 10 extra terms were appended.
      // Re-filter the live grid so every term and alias remains searchable.
      const search = $('#codex-search');
      const clear = $('#codex-clear-btn');
      const count = $('#codex-count');
      if (search) search.setAttribute('aria-label', 'Tìm thuật ngữ Codex bằng tiếng Việt hoặc tiếng Anh');
      if (count) count.setAttribute('aria-live', 'polite');
      const filterAllCodex = () => {
        const query = (search?.value || '').trim().toLowerCase();
        const items = $$('.codex-item', codexGrid);
        let visible = 0;
        items.forEach((item) => {
          const matches = item.textContent.toLowerCase().includes(query);
          item.style.display = matches ? '' : 'none';
          if (matches) visible += 1;
        });
        if (count) count.textContent = 'Hiển thị ' + visible + ' / ' + items.length + ' thuật ngữ';
      };
      if (search) search.addEventListener('input', filterAllCodex);
      if (clear) clear.addEventListener('click', filterAllCodex);
      filterAllCodex();
    }

    // 9) Accessible mobile navigation state.
    const menuOpen = $('#menu-open-btn');
    const menuClose = $('#menu-close-btn');
    const sidebar = $('#sidebar');
    const backdrop = $('#sidebar-backdrop');
    if (menuOpen) {
      menuOpen.setAttribute('aria-controls', 'sidebar');
      menuOpen.setAttribute('aria-expanded', 'false');
      menuOpen.setAttribute('aria-label', 'Mở mục lục');
    }
    if (menuClose) menuClose.setAttribute('aria-label', 'Đóng mục lục');
    if (backdrop) backdrop.setAttribute('aria-hidden', 'true');

    let previousFocus = null;
    if (menuOpen && sidebar) {
      menuOpen.addEventListener('click', () => { previousFocus = menuOpen; });
      const syncSidebarState = () => {
        const isOpen = sidebar.classList.contains('open');
        menuOpen.setAttribute('aria-expanded', String(isOpen));
        if (isOpen) {
          const target = $('#menu-close-btn', sidebar) || $('.toc-link', sidebar);
          if (target && !sidebar.contains(document.activeElement)) target.focus();
        } else if (previousFocus) {
          const returnTarget = previousFocus;
          previousFocus = null;
          returnTarget.focus();
        }
      };
      new MutationObserver(syncSidebarState).observe(sidebar, { attributes: true, attributeFilter: ['class'] });
    }

    // 10) Make artwork containers keyboard-operable.
    $$('.book-cover-frame, .chapter-banner[data-lightbox-title]').forEach((frame) => {
      if (!frame.hasAttribute('tabindex')) frame.setAttribute('tabindex', '0');
      if (!frame.hasAttribute('role')) frame.setAttribute('role', 'button');
      if (!frame.hasAttribute('aria-label')) {
        const image = $('img', frame);
        frame.setAttribute('aria-label', image?.alt ? 'Mở ảnh: ' + image.alt : 'Mở ảnh minh họa');
      }
      frame.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          frame.click();
        }
      });
    });

    // 11) Lightbox focus restoration, Escape close, and basic Tab loop.
    const lightbox = $('#lightbox');
    const lightboxClose = $('#lightbox-close');
    let lightboxReturnFocus = null;
    if (lightbox && lightboxClose) {
      const syncLightbox = () => {
        const open = lightbox.classList.contains('open');
        if (open && !lightbox.dataset.duneFocusManaged) {
          lightboxReturnFocus = document.activeElement;
          lightbox.dataset.duneFocusManaged = 'true';
          lightboxClose.focus();
        } else if (!open && lightbox.dataset.duneFocusManaged) {
          delete lightbox.dataset.duneFocusManaged;
          if (lightboxReturnFocus && typeof lightboxReturnFocus.focus === 'function') lightboxReturnFocus.focus();
          lightboxReturnFocus = null;
        }
      };
      new MutationObserver(syncLightbox).observe(lightbox, { attributes: true, attributeFilter: ['class'] });
      document.addEventListener('keydown', (event) => {
        if (!lightbox.classList.contains('open')) return;
        if (event.key === 'Escape') {
          event.preventDefault();
          lightboxClose.click();
        } else if (event.key === 'Tab') {
          event.preventDefault();
          lightboxClose.focus();
        }
      });
    }

    // 12) Performance: preserve eager loading for the cover, lazy-load secondary art.
    const cover = $('.book-cover-frame img');
    if (cover) {
      cover.loading = 'eager';
      cover.fetchPriority = 'high';
      cover.decoding = 'async';
    }
    $$('img').forEach((img) => {
      if (img === cover) return;
      img.loading = 'lazy';
      img.decoding = 'async';
    });

    // 13) Make content freshness explicit without pretending the whole text has been re-audited.
    const footer = $('footer') || $('.site-footer');
    if (footer && !$('#dune-version-note')) {
      const note = document.createElement('p');
      note.id = 'dune-version-note';
      note.className = 'dune-lineage-footnote';
      note.textContent = 'Enhancement layer v1.1 · Canon labels and targeted corrections added 20/12/2026. Chưa thay thế việc fact-check toàn bộ nội dung theo từng ấn bản.';
      footer.appendChild(note);
    }
  });
})();