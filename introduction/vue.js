// Small Vue 3 enhancement: automatically display the current year in the footer.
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
