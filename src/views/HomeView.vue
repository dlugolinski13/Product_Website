<template>
  <section>
    <h1>Acme Wholesale Co.</h1>
    <p>We supply quality products to retailers and businesses nationwide. Log in to browse our current catalog, place new orders, and reload past orders with ease.</p>
    <RouterLink class="cta" to="/products">View products</RouterLink>
    <footer class="company-contact">
      <span>5777 Brookside Rd, Independence OH 44131</span>
      <span class="contact-sep">&bull;</span>
      <span>321-591-0093</span>
    </footer>
  </section>
</template>

<style scoped>
.company-contact {
  margin-top: 2rem;
  font-size: 0.875rem;
  color: #666;
}

.contact-sep {
  margin: 0 0.4rem;
}
</style>
