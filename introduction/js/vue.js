const footerApp = document.getElementById("vue-footer");

if (footerApp && window.Vue) {
  const { createApp } = Vue;

  createApp({
    data() {
      return {
        currentYear: new Date().getFullYear()
      };
    }
  }).mount("#vue-footer");
}
