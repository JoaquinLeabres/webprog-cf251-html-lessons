/* vue.js: the Vue 3 app. Uses Embla Carousel + Autoplay. Needs js.js loaded first. */
const Carousel = {
  props: ["items", "paused"],
  emits: ["open"],
  template: `<div class="emb" ref="root"><div class="embc"><div class="sl" v-for="it in items" :key="it.t">
    <button class="mc" :style="{background:it.bg}" :aria-label="'Open '+it.t" @click="$emit('open',it)">
    <span class="ph">{{it.t.charAt(0)}}<img :src="it.src" alt="" @error="$event.target.remove()"></span></button></div></div></div>`,
  mounted() {
    this.api = EmblaCarousel(this.$refs.root, { loop: true, align: "start" }, [
      EmblaCarouselAutoplay({
        delay: 2200,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    ]);
  },
  beforeUnmount() {
    if (this.api) this.api.destroy();
  },
  watch: {
    paused(p) {
      const a = this.api && this.api.plugins().autoplay;
      if (!a) return;
      p ? a.stop() : a.play();
    },
  },
};

Vue.createApp({
  components: { Carousel },
  data() {
    return {
      sel: 0,
      cat: null,
      card: null,
      lb: null,
      count: 4,
      gname: "",
      gmsg: "",
      err: "",
      book: [],
      showTop: false,
      cats: ["PLAY", "LISTEN", "WATCH"],
      edu: EDU,
      gall: GALLERY,
    };
  },
  computed: {
    items() {
      return DATA[this.cat] || [];
    },
    shown() {
      return this.gall.slice(0, this.count);
    },
  },
  methods: {
    more() {
      this.count = Math.min(this.count + 4, this.gall.length);
    },
    toTop: scrollToTop,
    sign() {
      if (!this.gname || !this.gmsg) {
        this.err = "Please add a name and a message.";
        return;
      }
      this.err = "";
      this.book.unshift({
        id: Date.now(),
        n: this.gname,
        m: this.gmsg,
        d: new Date().toLocaleDateString(),
      });
      this.gname = this.gmsg = "";
      saveBook(this.book);
    },
  },
  watch: {
    card(v) {
      if (v) this.$nextTick(() => this.$refs.xb && this.$refs.xb.focus());
    },
  },
  mounted() {
    this.book = loadBook();
    window.addEventListener(
      "scroll",
      () => {
        this.showTop = window.scrollY > 500;
      },
      { passive: true },
    );
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        this.card = null;
        this.lb = null;
      }
    });
    if ("IntersectionObserver" in window)
      new IntersectionObserver(
        (en) => {
          if (en[0].isIntersecting) this.more();
        },
        { rootMargin: "200px" },
      ).observe(this.$refs.sent);
  },
}).mount("#app");
