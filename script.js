document.addEventListener('DOMContentLoaded', function() {
  // Accordion toggle
  document.querySelectorAll('.accordion-item').forEach(function(item) {
    item.querySelector('.accordion-title').addEventListener('click', function() {
      var parent = this.closest('.accordion-list');
      parent.querySelectorAll('.accordion-item').forEach(function(i) { i.classList.remove('accordion-item--active'); });
      item.classList.add('accordion-item--active');
    });
  });

  // Tab switching
  document.querySelectorAll('.tab').forEach(function(tab) {
    tab.addEventListener('click', function() {
      this.closest('.tab-list').querySelectorAll('.tab').forEach(function(t) {
        t.classList.remove('tab--active');
        var bar = t.querySelector('.load-bar');
        if (bar) bar.remove();
      });
      this.classList.add('tab--active');
      var base = this.querySelector('.load-bar-base');
      if (base && !base.querySelector('.load-bar')) {
        var b = document.createElement('span');
        b.className = 'load-bar';
        base.appendChild(b);
      }
    });
  });

  // Blog tab switching
  document.querySelectorAll('.tab-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      this.closest('.tab-list--blog').querySelectorAll('.tab-btn').forEach(function(b) { b.classList.remove('tab-btn--active'); });
      this.classList.add('tab-btn--active');
    });
  });

  // Duplicate marquee content for infinite scroll
  var marquee = document.querySelector('.marquee-content');
  if (marquee) {
    marquee.innerHTML += marquee.innerHTML;
  }
});
