<template>
  <section class="cliente">
    
    <div class="embedsocial-hashtag" data-ref="d2af451107cacea9281ee290e31d7c4679da5b2a">
      
    </div>
  </section>
</template>

<script>
export default {
  name: 'Cliente',
  mounted() {
    if (!document.getElementById('EmbedSocialHashtagScript')) {
      const js = document.createElement('script');
      js.id = 'EmbedSocialHashtagScript';
      js.src = 'https://embedsocial.com/cdn/ht.js';
      document.head.appendChild(js);
    }
  }
};
</script>

<style scoped>
.cliente {
  width: 90vw;
  max-width: 100vw;
  min-height: 60vh;
  margin-top: 120px;
  padding: 1rem 10;
  background: inherit;
  box-sizing: border-box;
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
}
.embedsocial-hashtag {
  width: 90%;
  max-width: 90vw;
  box-sizing: border-box;
  display: flex;
  justify-content: center;
  margin-top: 2rem;
}
</style>
