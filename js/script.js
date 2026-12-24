(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(hover: none)').matches;

  const snowLayer = document.querySelector('.snow-layer');
  if (snowLayer && !reduceMotion) {
    const flakes = ['✦', '·', '❄'];
    const count = window.innerWidth < 650 ? 20 : 36;
    for (let i = 0; i < count; i += 1) {
      const flake = document.createElement('span');
      flake.className = 'snowflake';
      flake.textContent = flakes[Math.floor(Math.random() * flakes.length)];
      flake.style.left = `${Math.random() * 100}%`;
      flake.style.fontSize = `${5 + Math.random() * 8}px`;
      flake.style.opacity = `${0.3 + Math.random() * 0.6}`;
      flake.style.animationDuration = `${9 + Math.random() * 13}s`;
      flake.style.animationDelay = `${Math.random() * -20}s`;
      flake.style.setProperty('--drift', `${Math.random() * 90 - 45}px`);
      snowLayer.append(flake);
    }
  }

  const menuToggle = document.querySelector('.menu-toggle');
  const mainNav = document.getElementById('main-nav');
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const open = mainNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });
    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const pageDirectory = window.location.href.slice(0, window.location.href.lastIndexOf('/') + 1);
  document.querySelectorAll('a[href$=".html"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (link.target && link.target !== '_self') return;
      if (!link.href.startsWith(pageDirectory) || link.href === window.location.href) return;
      event.preventDefault();
      if (mainNav && menuToggle) {
        mainNav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
      if (reduceMotion) {
        window.location.href = link.href;
        return;
      }
      document.body.classList.add('page-leaving');
      window.setTimeout(() => { window.location.href = link.href; }, 220);
    });
  });
  window.addEventListener('pageshow', () => { document.body.classList.remove('page-leaving'); });

  const cursor = document.querySelector('.sparkle-cursor');
  if (cursor && !isTouch && !reduceMotion) {
    document.addEventListener('pointermove', (event) => {
      cursor.style.opacity = '1';
      cursor.style.transform = `translate(${event.clientX + 8}px, ${event.clientY + 8}px)`;
    }, { passive: true });
    document.addEventListener('pointerleave', () => { cursor.style.opacity = '0'; });
  }

  const audio = document.getElementById('background-music');
  const musicToggle = document.getElementById('music-toggle');
  if (audio && musicToggle) {
    musicToggle.addEventListener('click', async () => {
      if (audio.paused) {
        try {
          await audio.play();
          musicToggle.setAttribute('aria-pressed', 'true');
          musicToggle.setAttribute('aria-label', 'Pause Christmas music');
          musicToggle.querySelector('.music-label').textContent = 'Pause';
        } catch {
          musicToggle.setAttribute('aria-pressed', 'false');
          musicToggle.setAttribute('aria-label', 'Music file not added yet');
          musicToggle.querySelector('.music-label').textContent = 'Add music';
        }
      } else {
        audio.pause();
        musicToggle.setAttribute('aria-pressed', 'false');
        musicToggle.setAttribute('aria-label', 'Play Christmas music');
        musicToggle.querySelector('.music-label').textContent = 'Music';
      }
    });
    audio.addEventListener('error', () => {
      musicToggle.setAttribute('aria-pressed', 'false');
      musicToggle.setAttribute('aria-label', 'Music file not added yet');
      musicToggle.querySelector('.music-label').textContent = 'Add music';
    });
  }

  document.querySelectorAll('.photo-card').forEach((card) => {
    const image = card.querySelector('img');
    const placeholder = card.querySelector('.photo-placeholder');
    const showLoaded = () => {
      if (image.naturalWidth > 1) {
        image.classList.add('loaded');
        placeholder.hidden = true;
      } else {
        image.hidden = true;
      }
    };
    image.addEventListener('load', showLoaded);
    image.addEventListener('error', () => { image.hidden = true; });
    if (image.complete) showLoaded();
    card.addEventListener('click', () => {
      if (image.naturalWidth <= 1) return;
      const lightbox = document.getElementById('lightbox');
      document.getElementById('lightbox-image').src = card.dataset.photo;
      document.getElementById('lightbox-image').alt = image.alt;
      document.getElementById('lightbox-caption').textContent = card.dataset.caption;
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });

  document.querySelectorAll('.surprise-photo').forEach((image) => {
    const fallbackPath = 'pictures/photo1.jpeg';
    const showPhoto = () => {
      if (image.naturalWidth > 1) {
        image.classList.add('loaded');
        image.previousElementSibling.hidden = true;
      } else if (image.getAttribute('src') !== fallbackPath) {
        image.setAttribute('src', fallbackPath);
      } else {
        image.hidden = true;
      }
    };
    image.addEventListener('load', showPhoto);
    image.addEventListener('error', () => {
      if (image.getAttribute('src') !== fallbackPath) image.setAttribute('src', fallbackPath);
      else image.hidden = true;
    });
    if (image.complete) showPhoto();
  });

  const lightbox = document.getElementById('lightbox');
  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.getElementById('lightbox-image').src = '';
    document.body.style.overflow = '';
  };
  if (lightbox) {
    lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !lightbox.hidden) closeLightbox();
    });
    document.querySelectorAll('.surprise-photo-open').forEach((button) => {
      button.addEventListener('click', () => {
        const image = button.querySelector('.surprise-photo');
        if (image.naturalWidth <= 1) return;
        document.getElementById('lightbox-image').src = image.currentSrc || image.src;
        document.getElementById('lightbox-image').alt = image.alt;
        document.getElementById('lightbox-caption').textContent = button.closest('.surprise-card').querySelector('h2').textContent;
        lightbox.hidden = false;
        document.body.style.overflow = 'hidden';
      });
    });
  }

  const letterParagraphs = [
    `Alam mo, ang dami kong gustong sabihin sa'yo, pero hindi ko rin alam kung saan sisimulan. Kaya ngayong Christmas, gusto ko lang sabihin kung gaano ako ka-thankful na dumating ka sa buhay ko. Hindi lang dahil sa masasayang moments natin, kundi dahil ikaw yung taong nakilala ko, natutunan kong mahalin, at patuloy na gustong makasama.`,
    `Minsan naiisip ko kung gaano ka-random na nagkakilala tayo. From simpleng conversations at random kwentos hanggang tawanan, calls, games, at kahit mga araw na hindi tayo nagkakaintindihan—lahat naging parte ng story natin. Hindi ko inexpect na magiging ganito ka ka-special sa'kin, pero sobrang glad ako na nakilala kita.`,
    `Baby, naa-appreciate kita nang sobra. Napapansin ko yung pag-aalala mo sa'kin, yung oras na binibigay mo para mag-usap tayo, yung random updates mo, at yung mga kwento mo kahit minsan ang haba HAHAHA. Kahit simpleng marinig lang kung kumusta araw mo, masaya na ako. Hindi mo kailangang gumawa ng malaking bagay para mapasaya ako; yung presence mo pa lang, mahalaga na sa'kin.`,
    `Thank you kasi hinahayaan mo akong makilala ka nang mas malalim. Kapag nagkukwento ka sa'kin tungkol sa iniisip mo, worries mo, o mga bagay na hindi madaling sabihin, hindi ko yun tine-take for granted. Interesado ako sa buong ikaw—hindi lang kapag masaya ka, kundi pati sa mga araw na tahimik, pagod, o hindi mo alam kung paano ie-explain yung nararamdaman mo.`,
    `At please, huwag mong isipin na kailangan mong maging okay palagi kapag kausap mo ako. Hindi mo kailangang magpanggap o itago lahat para lang maging madali. Gusto kong makinig, kahit paulit-ulit mo pang ikwento. Baka hindi ko palaging alam yung perfect na sasabihin, pero gusto kong subukang intindihin ka at samahan ka sa good days pati sa mahihirap.`,
    `Alam kong hindi perfect yung journey natin. May misunderstandings, may mga salitang hindi natin gustong makasakit, at may times na hindi ko alam kung paano i-express yung nararamdaman ko. I'm sorry sa mga pagkakataong naparamdam ko sa'yo na hindi kita naiintindihan o hindi ko napapansin yung efforts mo. Ayokong puro sorry lang tayo; gusto kong matuto tayong makinig, mag-usap kahit mahirap, at ayusin yung mga bagay nang magkasama.`,
    `Seryoso ako sa'yo, baby. Hindi kita nakikita bilang taong dumaan lang sa buhay ko. Gusto kitang makasama sa simpleng bagay, suportahan yung mga pangarap mo, at gumawa pa tayo ng memories habang pareho tayong naggo-grow. Ayokong madagdagan yung pressure na nararamdaman mo. Gusto ko lang dumating tayo sa point na pareho tayong secure, malinaw, at panatag sa isa't isa.`,
    `Gustong-gusto ko yung pagiging ikaw mo—yung sensitive, makulit, expressive, random thoughts, at yung mga little habits mo. Hindi mo kailangang baguhin yung sarili mo para lang maging easier kang mahalin. Gusto pa kitang makilala, marinig yung mga kwento mo, at malaman yung mga bagay na nagpapasaya sa'yo pati yung mga bagay na minsan mahirap intindihin.`,
    `Ngayong Christmas, wish ko na maging mas gentle yung buhay sa'yo. Sana makuha mo yung mga bagay na hinihiling mo, maging proud ka rin sa small wins mo, makapagpahinga ka, at magkaroon ka ng peace of mind at maraming dahilan para ngumiti. Deserve mong makatanggap ng care, love, at appreciation—hindi lang ikaw yung laging nagbibigay nun sa iba.`,
    `And for us, gusto ko pa ng maraming dates, pictures, random gala, calls, games, late-night kwentos, at ordinary days na nagiging special dahil magkasama tayo. Hindi ko alam lahat ng mangyayari sa future, pero alam kong gusto kitang makasama habang tinatahak natin yun. Ayokong puro promises lang—gusto kong makita mo sa actions ko na pinapahalagahan kita at gusto kong maging mas mabuting partner para sa'yo.`,
    `Lastly, thank you, baby. Thank you sa patience mo, efforts mo, kwento mo, at sa pagkakataong maging parte ng buhay mo. Proud ako sa'yo, grateful ako sa'yo, at excited ako sa mga bagay na hindi pa natin nararanasan together. Sana maramdaman mo kung gaano ka kahalaga sa'kin, kahit hindi ako palaging magaling magsabi.`,
    `Merry Christmas, my Lele. Mahal na mahal kita, baby. I appreciate you, I value you, at gusto ko pa rin yung lahat ng little at big things sa buhay na pwede nating pagsaluhan. 🤍`
  ];
  const envelope = document.getElementById('envelope');
  const letterModal = document.getElementById('letter-modal');
  if (envelope && letterModal) {
    let letterOpened = false;
    const openLetter = () => {
      envelope.classList.add('is-open');
      envelope.setAttribute('aria-expanded', 'true');
      letterModal.hidden = false;
      document.body.style.overflow = 'hidden';
      if (letterOpened) return;
      letterOpened = true;
      const output = document.getElementById('typed-letter');
      const signoff = letterModal.querySelector('.letter-signoff');
      const greeting = document.createElement('p');
      const greetingText = 'Merry Christmas, baby ko! 🤍';
      greeting.className = 'letter-greeting';
      output.append(greeting);
      signoff.classList.remove('is-visible');
      let index = 0;
      const typeGreeting = () => {
        greeting.textContent += greetingText[index];
        index += 1;
        if (index < greetingText.length) {
          window.setTimeout(typeGreeting, 28);
          return;
        }
        greeting.classList.add('is-complete');
        letterParagraphs.forEach((text, paragraphIndex) => {
          const paragraph = document.createElement('p');
          paragraph.className = 'letter-paragraph';
          paragraph.textContent = text;
          output.append(paragraph);
          window.setTimeout(() => paragraph.classList.add('is-visible'), paragraphIndex * 170);
        });
        window.setTimeout(() => signoff.classList.add('is-visible'), letterParagraphs.length * 170 + 120);
        createHeart(window.innerWidth / 2, window.innerHeight * .72);
      };
      typeGreeting();
    };
    const closeLetter = () => {
      letterModal.hidden = true;
      document.body.style.overflow = '';
    };
    envelope.addEventListener('click', openLetter);
    document.getElementById('open-letter').addEventListener('click', openLetter);
    letterModal.querySelector('.modal-close').addEventListener('click', closeLetter);
    letterModal.addEventListener('click', (event) => {
      if (event.target === letterModal) closeLetter();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !letterModal.hidden) closeLetter();
    });
  }

  const gift = document.getElementById('gift');
  if (gift) {
    gift.addEventListener('click', (event) => {
      const button = event.currentTarget;
      const reveal = document.getElementById('gift-reveal');
      const opened = reveal.hidden;
      reveal.hidden = !opened;
      button.classList.toggle('is-open', opened);
      button.setAttribute('aria-expanded', String(opened));
      if (opened) window.setTimeout(() => reveal.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' }), 80);
      createHeartFromElement(button);
    });
  }
  const tapHeart = document.getElementById('tap-heart');
  if (tapHeart) {
    tapHeart.addEventListener('click', (event) => {
      const button = event.currentTarget;
      const reveal = document.getElementById('heart-reveal');
      const opened = reveal.hidden;
      reveal.hidden = !opened;
      button.setAttribute('aria-expanded', String(opened));
      button.classList.toggle('is-loved', opened);
      if (opened) {
        void button.offsetWidth;
        window.setTimeout(() => reveal.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' }), 80);
        createHeartFromElement(button);
        window.setTimeout(() => button.classList.remove('is-loved'), 500);
      }
    });
  }

  const tapStar = document.getElementById('tap-star');
  if (tapStar) {
    const starReveal = document.getElementById('star-reveal');
    const starMessage = document.getElementById('star-message');
    const starNotes = [
      'I love how you share your random thoughts with me. Kahit simpleng kwento mo sa araw mo, gusto kong pakinggan kasi ikaw yung nagkukwento.',
      'I love your sensitive, makulit, expressive, wonderfully ikaw self. Hindi mo kailangang baguhin yun para mahalin kita.',
      'I want to keep showing up for us—not with perfect promises, but with effort, better listening, and actions that make you feel appreciated.',
      'I want more calls, games, random gala, late-night kwentos, and ordinary days na masaya kasi magkasama tayo.'
    ];
    let previousNote = -1;
    let starAnimationTimer;
    tapStar.addEventListener('click', () => {
      starReveal.hidden = false;
      tapStar.setAttribute('aria-expanded', 'true');
      tapStar.classList.remove('is-shining');
      void tapStar.offsetWidth;
      tapStar.classList.add('is-shining');
      window.clearTimeout(starAnimationTimer);
      starAnimationTimer = window.setTimeout(() => tapStar.classList.remove('is-shining'), 900);
      let nextNote;
      do { nextNote = Math.floor(Math.random() * starNotes.length); } while (starNotes.length > 1 && nextNote === previousNote);
      previousNote = nextNote;
      starMessage.textContent = starNotes[nextNote];
      starReveal.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' });
      createHeartFromElement(tapStar);
    });
  }

  const secretOrnament = document.getElementById('secret-ornament');
  if (secretOrnament) {
    secretOrnament.addEventListener('click', (event) => {
      const message = document.getElementById('secret-message');
      const visible = message.classList.toggle('is-visible');
      message.setAttribute('aria-hidden', String(!visible));
      event.currentTarget.classList.toggle('discovered');
      createHeartFromElement(secretOrnament);
    });
  }
  const oneMore = document.getElementById('one-more');
  if (oneMore) {
    const moreMessages = [
      'Tonight, tomorrow, every Christmas: I choose you. ♥',
      'My favorite gift is every little moment I get with you. ✨',
      'If home had a face, it would look a lot like yours. ♡',
      'You are the best thing that ever happened to my ordinary days.'
    ];
    let previousMore = -1;
    oneMore.addEventListener('click', () => {
      let next;
      do { next = Math.floor(Math.random() * moreMessages.length); } while (next === previousMore);
      previousMore = next;
      document.getElementById('one-more-message').textContent = moreMessages[next];
      createHeartFromElement(oneMore);
    });
  }

  const huntScene = document.getElementById('hunt-scene');
  if (huntScene) {
    const ornaments = [...huntScene.querySelectorAll('.hunt-ornament')];
    const notes = [
      'You make the simplest days feel like my favorite story.',
      'Your smile is my favorite little light.',
      'I love how safe and understood I feel with you.',
      'You are the person I want beside me for every adventure.',
      'My favorite place will always be wherever you are.'
    ];
    const foundCount = document.getElementById('found-count');
    const attemptCount = document.getElementById('attempt-count');
    const hintCount = document.getElementById('hint-count');
    const status = document.getElementById('hunt-message');
    const winPanel = document.getElementById('hunt-win');
    const hintButton = document.getElementById('use-hint');
    const bestScore = document.getElementById('best-score');
    let found = 0;
    let attempts = 0;
    let hints = 3;
    let targets = new Map();
    const shuffle = (items) => {
      for (let i = items.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [items[i], items[j]] = [items[j], items[i]];
      }
      return items;
    };
    const savedBest = () => {
      try { return Number(sessionStorage.getItem('ornament-hunt-best')) || 0; } catch { return 0; }
    };
    const showBest = () => {
      const best = savedBest();
      bestScore.textContent = best ? `Your best: ${best} ornaments checked` : '';
    };
    const startHunt = () => {
      found = 0;
      attempts = 0;
      hints = 3;
      targets = new Map(shuffle([...ornaments]).slice(0, 5).map((button, index) => [button, notes[index]]));
      ornaments.forEach((button) => {
        button.disabled = false;
        button.classList.remove('is-found', 'is-checked', 'hint-glow');
        button.removeAttribute('aria-pressed');
        button.setAttribute('aria-label', 'Check this ornament');
      });
      foundCount.textContent = '0';
      attemptCount.textContent = '0';
      hintCount.textContent = '3 left';
      hintButton.disabled = false;
      winPanel.hidden = true;
      status.textContent = 'The tree is all yours. Pick an ornament to see if it has a note from me.';
      showBest();
    };
    ornaments.forEach((button) => {
      button.addEventListener('click', () => {
        if (button.disabled || found === 5) return;
        attempts += 1;
        attemptCount.textContent = String(attempts);
        button.disabled = true;
        button.setAttribute('aria-pressed', 'true');
        if (targets.has(button)) {
          found += 1;
          button.classList.add('is-found');
          button.setAttribute('aria-label', `Found love note ${found}`);
          status.textContent = `Love note ${found} of 5: “${targets.get(button)}”`;
          foundCount.textContent = String(found);
          if (found === 5) {
            status.textContent = 'All five notes are yours. I hope you kept them close.';
            ornaments.forEach((ornament) => { ornament.disabled = true; });
            winPanel.hidden = false;
            const best = savedBest();
            if (!best || attempts < best) {
              try { sessionStorage.setItem('ornament-hunt-best', String(attempts)); } catch {}
            }
            showBest();
          }
        } else {
          button.classList.add('is-checked');
          button.setAttribute('aria-label', 'A pretty decoration, but not a love note');
          status.textContent = 'Just a pretty decoration. Keep looking, love—you will find one.';
        }
      });
    });
    hintButton.addEventListener('click', () => {
      if (hints <= 0) {
        status.textContent = 'You used all your hints. Take your time—you can still find every note.';
        return;
      }
      const remaining = [...targets.keys()].filter((button) => !button.disabled);
      if (!remaining.length) return;
      hints -= 1;
      hintCount.textContent = `${hints} left`;
      if (hints === 0) hintButton.disabled = true;
      const target = remaining[Math.floor(Math.random() * remaining.length)];
      target.classList.add('hint-glow');
      status.textContent = 'A little sparkle is pointing you toward one of my notes.';
      window.setTimeout(() => target.classList.remove('hint-glow'), 1800);
    });
    document.getElementById('reset-hunt').addEventListener('click', startHunt);
    startHunt();
  }

  function createHeart(x, y) {
    if (reduceMotion) return;
    const heart = document.createElement('span');
    heart.className = 'floating-heart';
    heart.textContent = Math.random() > 0.5 ? '♥' : '♡';
    heart.style.left = `${x}px`;
    heart.style.top = `${y}px`;
    heart.style.fontSize = `${12 + Math.random() * 12}px`;
    heart.style.setProperty('--side', `${Math.random() * 90 - 45}px`);
    document.body.append(heart);
    heart.addEventListener('animationend', () => heart.remove(), { once: true });
  }
  function createHeartFromElement(element) {
    const rect = element.getBoundingClientRect();
    createHeart(rect.left + rect.width / 2, rect.top + rect.height / 2);
  }
})();
