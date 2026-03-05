gsap.registerPlugin(ScrollTrigger);

   
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.to('#eyebrow',       { opacity: 1, y: 0, duration: .8, delay: .3 })
      .to('#headline span', { opacity: 1, y: 0, duration: .55, stagger: .045 }, '-=.4')
      .to('#heroSub',       { opacity: 1, y: 0, duration: .7 }, '-=.3')
      .to('.stat-card',     { opacity: 1, y: 0, duration: .5, stagger: .11 }, '-=.4')
      .to('#scrollHint',    { opacity: 1, duration: .9 }, '-=.2');

    const car      = document.getElementById('car');
    const trail    = document.getElementById('trail');
    const letters  = gsap.utils.toArray('.road-letter');
    const roadText = document.getElementById('roadText');
    const carW     = 120;
    const endX     = window.innerWidth - carW - 20;

    let lc = [];
    function calcLetters() {
      const base = roadText.getBoundingClientRect().left;
      lc = letters.map(l => {
        const r = l.getBoundingClientRect();
        return r.left - base + roadText.offsetLeft + r.width / 2;
      });
    }
    window.addEventListener('resize', calcLetters);
    setTimeout(calcLetters, 120);

    gsap.to(car, {
      scrollTrigger: {
        trigger: '#scrollSection',
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
        pin: '#track',
        anticipatePin: 1,
      },
      x: endX,
      ease: 'none',
      onUpdate() {
        const cx = gsap.getProperty(car, 'x') + carW / 2;
        letters.forEach((l, i) => l.style.opacity = cx >= lc[i] ? '1' : '0');
        gsap.set(trail, { width: cx });
      }
    });


    [['#sb1','top+=300 top','top+=500 top'],
     ['#sb2','top+=500 top','top+=700 top'],
     ['#sb3','top+=700 top','top+=900 top'],
     ['#sb4','top+=900 top','top+=1100 top']
    ].forEach(([el, s, e]) => {
      gsap.to(el, {
        scrollTrigger: { trigger: '#scrollSection', start: s, end: e, scrub: true },
        opacity: 1,
      });
    });